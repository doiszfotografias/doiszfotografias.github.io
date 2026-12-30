# Guia de Manutenção — Dois Z Fotografias

Este guia explica como adicionar novas fotografias, criar novos eventos/categorias e acompanhar os eventos do Google Analytics 4 (GA4).

---

## 1. Como adicionar novas fotografias ao portfólio

Toda a galeria da página inicial (`/`), dos eventos e da página `/portfolio/` lê os dados centralizados em `data/portfolio-data.js`. Não é necessário alterar nenhum arquivo HTML ou CSS.

### Passo 1 — Otimizar as imagens (recomendado)
1. Salve os arquivos originais (JPG, JPEG, PNG ou WebP) dentro da pasta `assets/Portfólio/<Categoria>/`.
   - Categorias mapeadas automaticamente: `Esportivo`, `Corporativo`, `Casamento`, `Aniversário/Infantil`, `Aniversário/Adulto`, `Eventos`, `Ensaios`.
2. Execute o script de otimização no Terminal (na raiz do projeto):
   ```bash
   python3 scripts/optimize-portfolio.py
   ```
   Ele gera versões leves em `.avif` e `.jpg` nos tamanhos **miniatura (720px)** e **ampliado/lightbox (1800px)** dentro de `assets/portfolio/<categoria>/`, mantendo as proporções originais e registrando largura e altura em `scripts/optimized-manifest.json`.

> **Observação:** Caso prefira adicionar manualmente uma imagem única (`.jpg`, `.jpeg`, `.png`, `.webp` ou `.avif`) em `assets/portfolio/<categoria>/`, também funciona — basta informar `media: '/assets/portfolio/<categoria>/minha-foto.webp'` no cadastro abaixo.

### Passo 2 — Cadastrar os metadados em `data/portfolio-data.js`
1. Se for um evento novo, adicione um bloco em `EVENTS`:
   ```js
   {
     id: 'nome-do-evento-2026',
     title: 'Nome do Evento',
     date: '2026-12-10',
     dateLabel: '10 de Dezembro de 2026',
     location: 'Curitiba, PR',
     category: 'corridas',
     categoryLabel: 'Esportes & Corridas',
     summary: 'Resumo curto da cobertura realizada.',
     coverPhotoId: 'id-da-foto-capa',
     externalAlbumUrl: null // ou URL da Banlek / Foco Radical
   }
   ```
2. Adicione cada fotografia ao array `PHOTOS`:
   ```js
   {
     id: 'corrida-exemplo-01',
     title: 'Título descritivo da fotografia',
     description: 'Breve contexto para o modo ampliado (Lightbox).',
     alt: 'Texto alternativo descritivo e específico para acessibilidade e SEO',
     category: 'corridas',
     categories: ['esportes', 'corridas'],
     eventId: 'nome-do-evento-2026',
     eventName: 'Nome do Evento',
     date: '2026-12-10',
     location: 'Curitiba, PR',
     featured: true, // exibe em Trabalhos em Destaque na Home
     media: p('esportivo', 'corrida-exemplo-01', 1800, 1200, 720, 480)
   }
   ```
3. Para incluir uma nova modalidade/categoria de filtro, adicione um objeto `{ id: 'nova-categoria', label: 'Nome Exibido', description: '...' }` em `CATEGORIES`.

---

## 2. Google Analytics 4 (GA4) — Eventos Monitorados

A propriedade existente **`G-THW66MFXLY`** foi preservada em todas as páginas (`/`, `/portfolio/` e `/links/`).

| Evento | Quando é disparado | Parâmetros principais |
| :--- | :--- | :--- |
| `page_origin` | Ao carregar qualquer página | `page_type`, `canal_origem`, `utm_source`, `utm_medium`, `utm_campaign`, `utm_content_custom`, `fbclid_presente` |
| `home_view` | Ao abrir a página inicial `/` | `page_title`, parâmetros de origem |
| `portfolio_view` | Ao abrir `/portfolio/` | `page_title`, parâmetros de origem |
| `portfolio_category_select` | Ao clicar em um filtro de categoria | `category_id`, `category_name`, `results_count` |
| `portfolio_event_select` | Ao filtrar por um evento | `event_id`, `event_name`, `category` |
| `photo_open` | Ao abrir uma foto no Lightbox | `photo_id`, `photo_title`, `category`, `event_name` |
| `photo_navigation` | Ao avançar/voltar no Lightbox | `direction` (`next`/`prev`), `method` (`button`/`keyboard`/`swipe`), `photo_id`, `event_name` |
| `quote_cta_click` | Cliques em botões de orçamento | `location`, `label`, `link_url` |
| `whatsapp_click` | Cliques em links do WhatsApp | `location`, `label`, `link_url` |
| `instagram_click` | Cliques para o Instagram | `location`, `label`, `link_url` |
| `contact_click` | Cliques em WhatsApp, E-mail ou Telefone | `channel` (`whatsapp`/`email`/`phone`), `location`, `label` |
| `external_link_click` | Cliques em links externos (Banlek, Instagram, etc.) | `location`, `link_label`, `link_url` |
| `link_click` | Cliques nos cards da página `/links/` | `event_category`, `event_label`, `link_url`, `canal_origem` |

### Como acompanhar no painel do GA4
1. Acesse **Relatórios → Engajamento → Eventos** para visualizar a contagem de cada evento acima.
2. Para validar em tempo real após publicar ou testar com parâmetros UTM, abra **Admin → DebugView** ou **Relatórios → Tempo real**.
3. Caso queira usar os parâmetros customizados (`canal_origem`, `category_name`, `event_name`, `photo_title`) em explorações, cadastre-os em **Admin → Definições personalizadas → Criar dimensão personalizada**.

---

## 3. Seleção de fotos por álbum

O fluxo de seleção usa Supabase para armazenar os álbuns, as respostas e os arquivos privados. O cliente recebe um link com código; o painel do estúdio permite configurar a quantidade incluída, o valor por foto extra, enviar as fotos e consultar a seleção recebida.

### Configuração inicial do Supabase

1. Crie um projeto Supabase e obtenha a **Project URL** e a chave **publishable** (`sb_publishable_...`) em **Project Settings → API Keys**.
2. No Supabase, crie um usuário do estúdio em **Authentication → Users**. Desative o cadastro público de usuários em **Authentication → Settings**.
3. Na raiz do projeto, instale/execute a CLI do Supabase e vincule o projeto:
   ```bash
   supabase login
   supabase link --project-ref SEU_PROJECT_REF
   supabase db push
   ```
   A migração cria as tabelas com políticas de acesso, um bucket privado e as regras de armazenamento.
4. Confirme em **Project Settings → API Keys** que há uma chave secreta chamada `default`. O Supabase disponibiliza essa chave à Edge Function por meio de `SUPABASE_SECRET_KEYS`; ela não precisa ser copiada para o site nem compartilhada. Depois publique a função:
   ```bash
   supabase functions deploy selection-api
   ```
   A função usa a chave secreta injetada pelo Supabase para acessar as fotos privadas e gravar respostas. **Nunca** coloque uma chave `sb_secret_...` ou a antiga `service_role` em arquivos do site ou no Git. A chave `sb_publishable_...` é pública e é usada no navegador.
5. Preencha `supabaseUrl` e `supabasePublishableKey` em `js/selection-config.js` usando a Project URL e a chave pública.
6. Publique o site. Entre em `https://doiszfotografias.com.br/selecao/gestao/` para criar um álbum, adicionar fotos e publicá-lo. O painel gera o link e o código para compartilhar com o cliente.
   As fotos enviadas após a atualização exibem o número extraído do nome original do arquivo. Fotos já enviadas não têm esse nome salvo e continuam usando a numeração pela ordem do álbum.

### Operação

- Crie um álbum por cliente/cobertura, defina as fotos incluídas e o preço unitário das extras.
- Carregue JPG, PNG ou outros formatos de imagem suportados pelo bucket; as fotos permanecem privadas.
- Só publique depois que as imagens estiverem prontas. Um álbum despublicado não abre pelo código.
- O cliente seleciona, comenta as fotos, escreve uma observação geral, revisa os extras e envia. O painel apresenta a quantidade, o valor das extras e os comentários.
- Se houver valor extra, a confirmação permite escolher Pix, dinheiro ou cartão. Pix mostra o QR Code, o total e os dados de Paulo Gustavo Zanese e orienta enviar o comprovante pelo WhatsApp; dinheiro e cartão direcionam ao WhatsApp para combinar o pagamento.
- O cliente pode abrir novamente o mesmo link e enviar uma seleção atualizada.
- Para apagar um álbum, selecione-o no painel e use **Excluir álbum e fotos**. A ação exige confirmação e remove os arquivos do Storage, além dos registros, comentários e seleção recebida; não é reversível.
- Configure o limite de tamanho dos arquivos do bucket **selection-photos** conforme o tamanho das imagens originais que serão usadas.
