import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Content-Type': 'application/json; charset=utf-8'
};

const bucketName = 'selection-photos';
const supabaseUrl = Deno.env.get('SUPABASE_URL');
const secretKeysJson = Deno.env.get('SUPABASE_SECRET_KEYS');

if (!supabaseUrl || !secretKeysJson) {
  throw new Error('SUPABASE_URL and SUPABASE_SECRET_KEYS must be available to the Edge Function.');
}

let parsedSecretKeys: unknown;
try {
  parsedSecretKeys = JSON.parse(secretKeysJson);
} catch {
  throw new Error('SUPABASE_SECRET_KEYS must contain a valid JSON object.');
}

if (!parsedSecretKeys || typeof parsedSecretKeys !== 'object' || Array.isArray(parsedSecretKeys)) {
  throw new Error('SUPABASE_SECRET_KEYS must contain a valid JSON object.');
}

const secretKeys = parsedSecretKeys as Record<string, unknown>;
if (typeof secretKeys.default !== 'string' || !secretKeys.default) {
  throw new Error('The default Supabase secret key is not available to the Edge Function.');
}

const admin = createClient(supabaseUrl, secretKeys.default, {
  auth: { autoRefreshToken: false, persistSession: false }
});

function respond(body: Record<string, unknown>, status = 200) {
  return new Response(JSON.stringify(body), { status, headers: corsHeaders });
}

function normalizeCode(value: unknown) {
  return typeof value === 'string' ? value.trim().toUpperCase() : '';
}

async function findPublishedAlbum(code: string) {
  const { data: album, error: albumError } = await admin
    .from('selection_albums')
    .select('id, title, access_code, included_photos, extra_photo_price_cents')
    .eq('access_code', code)
    .eq('is_published', true)
    .maybeSingle();

  if (albumError) throw albumError;
  if (!album) return null;

  const [{ data: photos, error: photosError }, { data: response, error: responseError }] =
    await Promise.all([
      admin
        .from('selection_photos')
        .select('id, object_path, original_name, display_order')
        .eq('album_id', album.id)
        .order('display_order')
        .order('created_at'),
      admin
        .from('selection_responses')
        .select('customer_name, selected_photo_ids, photo_comments, final_comment, extra_photos, extra_price_per_photo_cents, extra_total_cents, submitted_at')
        .eq('album_id', album.id)
        .maybeSingle()
    ]);

  if (photosError) throw photosError;
  if (responseError) throw responseError;
  return { album, photos: photos || [], response };
}

async function getAlbum(code: string) {
  const result = await findPublishedAlbum(code);
  if (!result) return respond({ error: 'Álbum não encontrado ou indisponível.' }, 404);

  const photos = await Promise.all(result.photos.map(async photo => {
    const { data, error } = await admin.storage
      .from(bucketName)
      .createSignedUrl(photo.object_path, 86400);
    if (error || !data?.signedUrl) throw error || new Error('Não foi possível gerar o acesso à foto.');
    return {
      id: photo.id,
      order: photo.display_order,
      originalName: photo.original_name,
      url: new URL(data.signedUrl, supabaseUrl).toString()
    };
  }));

  return respond({
    album: {
      title: result.album.title,
      includedPhotos: result.album.included_photos,
      extraPhotoPriceCents: result.album.extra_photo_price_cents
    },
    photos,
    response: result.response
  });
}

async function submitSelection(code: string, body: Record<string, unknown>) {
  const result = await findPublishedAlbum(code);
  if (!result) return respond({ error: 'Álbum não encontrado ou indisponível.' }, 404);

  const selectedPhotoIds = body.selectedPhotoIds;
  if (
    !Array.isArray(selectedPhotoIds)
    || selectedPhotoIds.some(id => typeof id !== 'string')
    || new Set(selectedPhotoIds).size !== selectedPhotoIds.length
  ) {
    return respond({ error: 'A seleção enviada não é válida.' }, 400);
  }

  if (
    (body.customerName !== undefined && typeof body.customerName !== 'string')
    || (body.finalComment !== undefined && typeof body.finalComment !== 'string')
    || (body.photoComments !== undefined
      && (!body.photoComments || typeof body.photoComments !== 'object' || Array.isArray(body.photoComments)))
  ) {
    return respond({ error: 'Os comentários enviados não são válidos.' }, 400);
  }

  const photoIds = new Set(result.photos.map(photo => photo.id));
  if (selectedPhotoIds.some(id => !photoIds.has(id))) {
    return respond({ error: 'A seleção contém fotos que não pertencem a este álbum.' }, 400);
  }

  const customerName = typeof body.customerName === 'string' ? body.customerName.trim() : '';
  const finalComment = typeof body.finalComment === 'string' ? body.finalComment.trim() : '';
  const photoCommentsInput = body.photoComments && typeof body.photoComments === 'object'
    && !Array.isArray(body.photoComments)
    ? body.photoComments as Record<string, unknown>
    : {};

  if (customerName.length > 160 || finalComment.length > 5000) {
    return respond({ error: 'O nome ou comentário geral excede o limite permitido.' }, 400);
  }

  const selectedSet = new Set(selectedPhotoIds as string[]);
  const photoComments: Record<string, string> = {};
  for (const [photoId, comment] of Object.entries(photoCommentsInput)) {
    if (!selectedSet.has(photoId) || typeof comment !== 'string') {
      return respond({ error: 'Os comentários individuais precisam pertencer às fotos selecionadas.' }, 400);
    }
    if (comment.trim().length > 1000) {
      return respond({ error: 'Um comentário individual excede o limite de 1.000 caracteres.' }, 400);
    }
    if (comment.trim()) photoComments[photoId] = comment.trim();
  }

  const extraPhotos = Math.max(0, selectedPhotoIds.length - result.album.included_photos);
  const extraTotalCents = extraPhotos * result.album.extra_photo_price_cents;
  const { error } = await admin
    .from('selection_responses')
    .upsert({
      album_id: result.album.id,
      customer_name: customerName,
      selected_photo_ids: selectedPhotoIds,
      photo_comments: photoComments,
      final_comment: finalComment,
      extra_photos: extraPhotos,
      extra_price_per_photo_cents: result.album.extra_photo_price_cents,
      extra_total_cents: extraTotalCents,
      submitted_at: new Date().toISOString()
    }, { onConflict: 'album_id' });

  if (error) throw error;

  return respond({
    success: true,
    selectedPhotos: selectedPhotoIds.length,
    extraPhotos,
    extraTotalCents
  });
}

Deno.serve(async request => {
  if (request.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders });
  if (request.method !== 'POST') return respond({ error: 'Método não permitido.' }, 405);

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return respond({ error: 'Requisição inválida.' }, 400);
  }
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return respond({ error: 'Requisição inválida.' }, 400);
  }

  const action = body.action;
  const code = normalizeCode(body.code);
  if (!/^[A-HJ-NP-Z2-9]{4}-[A-HJ-NP-Z2-9]{4}-[A-HJ-NP-Z2-9]{4}$/.test(code)) {
    return respond({ error: 'Código de acesso inválido.' }, 400);
  }

  try {
    if (action === 'get') return await getAlbum(code);
    if (action === 'submit') return await submitSelection(code, body);
    return respond({ error: 'Ação inválida.' }, 400);
  } catch (error) {
    console.error('Selection API error:', error);
    return respond({ error: 'Não foi possível concluir a operação. Tente novamente.' }, 500);
  }
});
