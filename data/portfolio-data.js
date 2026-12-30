/**
 * Dois Z Fotografias — Catálogo Centralizado de Portfólio e Eventos
 *
 * Atualizado exclusivamente com as 102 fotografias da seleção oficial.
 * Categorias com subcategorias: Esportivo (Kart, Treino, Corrida) e Aniversário (Adulto, Infantil).
 * Exibição focada em fotografia com local e data (sem títulos ou descrições).
 */
(function (window) {
  'use strict';

  var CATEGORIES = [
    { id: 'todos', label: 'Todos', description: 'Todas as fotografias selecionadas do portfólio Dois Z.' },
    {
      id: 'esportivo',
      label: 'Esportivo',
      description: 'Cobertura esportiva: kart, treinos ao ar livre e corridas de rua.',
      subcategories: [
        { id: 'todos', label: 'Todos' },
        { id: 'kart', label: 'Kart' },
        { id: 'treino', label: 'Treino' },
        { id: 'corrida', label: 'Corrida' }
      ]
    },
    {
      id: 'aniversario',
      label: 'Aniversário',
      description: 'Celebrações adultas e infantis em família.',
      subcategories: [
        { id: 'todos', label: 'Todos' },
        { id: 'adulto', label: 'Adulto' },
        { id: 'infantil', label: 'Infantil' }
      ]
    },
    { id: 'ensaios', label: 'Ensaios', description: 'Retratos profissionais, posicionamento de marca e ensaios personalizados.' },
    { id: 'eventos', label: 'Eventos', description: 'Cobertura documental de eventos culturais, sociais e celebrações.' },
    { id: 'corporativo', label: 'Corporativo', description: 'Masterclasses, workshops, palestras e documentação de clínicas e empresas.' },
    { id: 'casamentos', label: 'Casamentos', description: 'Cerimônias religiosas, votos e registros espontâneos do grande dia.' }
  ];

  var EVENTS = [
    {
      id: 'kart-gt-pinhais-2026',
      title: 'KartGT — Pinhais',
      date: '2026-12-22',
      dateLabel: '22 de Dezembro de 2026',
      location: 'Kartódromo de Pinhais • Pinhais, PR',
      category: 'esportivo',
      subcategory: 'kart',
      categoryLabel: 'Esportivo • Kart',
      summary: 'Baterias noturnas de kart com velocidade, ultrapassagens e celebração na pista de Pinhais.',
      coverPhotoId: 'kartgt-pinhais-4',
      externalAlbumUrl: null
    },
    {
      id: 'casamento-priscila-e-givanilton-2026',
      title: 'Casamento Priscila e Givanilton',
      date: '2026-11-14',
      dateLabel: '14 de Novembro de 2026',
      location: 'Curitiba & Região, PR',
      category: 'casamentos',
      categoryLabel: 'Casamentos & Social',
      summary: 'Emoção genuína no altar, oração, abraços e retratos espontâneos de Priscila e Givanilton após a celebração.',
      coverPhotoId: 'casamento-priscila-e-givanilton-5',
      externalAlbumUrl: null
    },
    {
      id: 'treino-parque-nautico-2026',
      title: 'Treino Esportivo — Parque Náutico',
      date: '2026-12-12',
      dateLabel: '12 de Dezembro de 2026',
      location: 'Parque Náutico • Curitiba, PR',
      category: 'esportivo',
      subcategory: 'treino',
      categoryLabel: 'Esportivo • Treino',
      summary: 'Registros dinâmicos de corredores, ciclistas, patinadora e atletas ao ar livre na pista do Parque Náutico.',
      coverPhotoId: 'treino-parque-nautico-16',
      externalAlbumUrl: null
    },
    {
      id: 'corrida-bope-2026',
      title: '5ª Corrida do BOPE — Vá e Vença',
      date: '2026-11-01',
      dateLabel: '01 de Novembro de 2026',
      location: 'Curitiba, PR',
      category: 'esportivo',
      subcategory: 'corrida',
      categoryLabel: 'Esportivo • Corrida',
      summary: 'Atletas, pelotão, medalhas, viaturas históricas e premiação no pódio da 5ª edição da Corrida do BOPE.',
      coverPhotoId: 'corrida-bope-2',
      externalAlbumUrl: null
    },
    {
      id: 'masterclass-gessica-thomas-2026',
      title: '1ª Masterclass — Preenchimento Labial e Anestesia',
      date: '2026-10-30',
      dateLabel: '30 de Outubro de 2026',
      location: 'Clínica Dra. Géssica Thomas • Curitiba, PR',
      category: 'corporativo',
      categoryLabel: 'Corporativo & Masterclass',
      summary: 'Cobertura editorial de aula prática, demonstração clínica, bastidores e interação com alunas durante a 1ª Masterclass.',
      coverPhotoId: 'gessica-thomas-47',
      externalAlbumUrl: 'https://banlek.com/album/29eca4',
      externalAlbumLabel: 'Ver álbum completo na Banlek'
    },
    {
      id: 'ensaio-arquiteta-nicole-2026',
      title: 'Ensaio Profissional — Arquiteta Nicole',
      date: '2026-07-04',
      dateLabel: '04 de Julho de 2026',
      location: 'Curitiba, PR',
      category: 'ensaios',
      categoryLabel: 'Ensaios & Branding',
      summary: 'Retratos editoriais de posicionamento profissional em ambiente arquitetônico e acompanhamento em obra.',
      coverPhotoId: 'arquiteta-nicole-5',
      externalAlbumUrl: null
    },
    {
      id: 'cine-craft-jockey-plaza-2026',
      title: 'Cine Craft — Outubro Rosa',
      date: '2026-10-24',
      dateLabel: '24 de Outubro de 2026',
      location: 'Cinépolis Jockey Plaza Shopping • Curitiba, PR',
      category: 'eventos',
      categoryLabel: 'Eventos Culturais',
      summary: 'Encontro especial de crochê na sala de cinema em apoio ao Outubro Rosa, unindo arte manual, acolhimento e sorrisos.',
      coverPhotoId: 'cine-craft-jockey-plaza-4',
      externalAlbumUrl: 'https://banlek.com/album/29356b',
      externalAlbumLabel: 'Ver álbum completo na Banlek'
    },
    {
      id: 'aniversario-mariana-3-anos-2026',
      title: 'Aniversário Mariana — 3 Anos',
      date: '2026-08-16',
      dateLabel: '16 de Agosto de 2026',
      location: 'Curitiba & Região, PR',
      category: 'aniversario',
      subcategory: 'infantil',
      categoryLabel: 'Aniversário • Infantil',
      summary: 'Festa infantil repleta de afeto em família, retratos espontâneos e a alegria das brincadeiras nos 3 anos da Mariana.',
      coverPhotoId: 'mariana-3-anos-68',
      externalAlbumUrl: null
    },
    {
      id: 'aniversario-60-anos-2026',
      title: 'Celebração de 60 Anos',
      date: '2026-07-18',
      dateLabel: '18 de Julho de 2026',
      location: 'Curitiba & Região, PR',
      category: 'aniversario',
      subcategory: 'adulto',
      categoryLabel: 'Aniversário • Adulto',
      summary: 'Momentos de fé, música com sanfona, abraços em família e confraternização ao ar livre na celebração de 60 anos.',
      coverPhotoId: 'aniversario-60-anos-8',
      externalAlbumUrl: null
    }
  ];

  var SITE_BASE = (function () {
    if (document.currentScript && document.currentScript.src) {
      try {
        return new URL('../', document.currentScript.src).href;
      } catch (e) {
        // fallback abaixo
      }
    }
    var rootAttr = document.body && document.body.getAttribute('data-root');
    return (rootAttr || '.') + '/';
  })();

  function p(folder, slug, width, height, thumbWidth, thumbHeight) {
    return {
      fullAvif: SITE_BASE + 'assets/portfolio/' + folder + '/' + slug + '.avif',
      fullJpg: SITE_BASE + 'assets/portfolio/' + folder + '/' + slug + '.jpg',
      thumbAvif: SITE_BASE + 'assets/portfolio/' + folder + '/' + slug + '-thumb.avif',
      thumbJpg: SITE_BASE + 'assets/portfolio/' + folder + '/' + slug + '-thumb.jpg',
      width: width,
      height: height,
      thumbWidth: thumbWidth,
      thumbHeight: thumbHeight
    };
  }

  var PHOTOS = [
    {
      id: 'aniversario-60-anos-1',
      alt: 'Músico tocando sanfona Todeschini em frente a arco de balões azuis e verdes',
      category: 'aniversario',
      subcategory: 'adulto',
      categories: ['aniversario', 'eventos'],
      eventId: 'aniversario-60-anos-2026',
      eventName: 'Celebração de 60 Anos',
      date: '2026-07-18',
      location: 'Curitiba & Região, PR',
      featured: false,
      media: p('aniversario', 'aniversario-60-anos-1', 1200, 1800, 480, 720)
    },
    {
      id: 'aniversario-60-anos-2',
      alt: 'Aniversariante atento durante bênção ao ar livre ao lado de imagem religiosa de Santo Antônio',
      category: 'aniversario',
      subcategory: 'adulto',
      categories: ['aniversario', 'eventos'],
      eventId: 'aniversario-60-anos-2026',
      eventName: 'Celebração de 60 Anos',
      date: '2026-07-18',
      location: 'Curitiba & Região, PR',
      featured: false,
      media: p('aniversario', 'aniversario-60-anos-2', 1200, 1800, 480, 720)
    },
    {
      id: 'aniversario-60-anos-3',
      alt: 'Quatro amigos sorrindo juntos na tenda de churrasco durante a festa de aniversário de 60 anos',
      category: 'aniversario',
      subcategory: 'adulto',
      categories: ['aniversario', 'eventos'],
      eventId: 'aniversario-60-anos-2026',
      eventName: 'Celebração de 60 Anos',
      date: '2026-07-18',
      location: 'Curitiba & Região, PR',
      featured: false,
      media: p('aniversario', 'aniversario-60-anos-3', 1800, 1200, 720, 480)
    },
    {
      id: 'aniversario-60-anos-4',
      alt: 'Sacerdote lendo livro litúrgico à mesa de café colonial antes da bênção dos 60 anos',
      category: 'aniversario',
      subcategory: 'adulto',
      categories: ['aniversario', 'eventos'],
      eventId: 'aniversario-60-anos-2026',
      eventName: 'Celebração de 60 Anos',
      date: '2026-07-18',
      location: 'Curitiba & Região, PR',
      featured: false,
      media: p('aniversario', 'aniversario-60-anos-4', 1200, 1800, 480, 720)
    },
    {
      id: 'aniversario-60-anos-5',
      alt: 'Padre sorrindo espontaneamente com as mãos sobre a Bíblia à mesa',
      category: 'aniversario',
      subcategory: 'adulto',
      categories: ['aniversario', 'eventos'],
      eventId: 'aniversario-60-anos-2026',
      eventName: 'Celebração de 60 Anos',
      date: '2026-07-18',
      location: 'Curitiba & Região, PR',
      featured: false,
      media: p('aniversario', 'aniversario-60-anos-5', 1200, 1800, 480, 720)
    },
    {
      id: 'aniversario-60-anos-6',
      alt: 'Pai abraçando a filha com olhar carinhoso ao ar livre durante comemoração de 60 anos',
      category: 'aniversario',
      subcategory: 'adulto',
      categories: ['aniversario', 'eventos'],
      eventId: 'aniversario-60-anos-2026',
      eventName: 'Celebração de 60 Anos',
      date: '2026-07-18',
      location: 'Curitiba & Região, PR',
      featured: false,
      media: p('aniversario', 'aniversario-60-anos-6', 1800, 1200, 720, 480)
    },
    {
      id: 'aniversario-60-anos-7',
      alt: 'Sacerdote erguendo o cálice dourado diante do crucifixo no altar da celebração',
      category: 'aniversario',
      subcategory: 'adulto',
      categories: ['aniversario', 'eventos'],
      eventId: 'aniversario-60-anos-2026',
      eventName: 'Celebração de 60 Anos',
      date: '2026-07-18',
      location: 'Curitiba & Região, PR',
      featured: false,
      media: p('aniversario', 'aniversario-60-anos-7', 1800, 1200, 720, 480)
    },
    {
      id: 'aniversario-60-anos-8',
      alt: 'Casal abraçado de olhos fechados em momento emocionante de gratidão durante celebração de 60 anos',
      category: 'aniversario',
      subcategory: 'adulto',
      categories: ['aniversario', 'eventos'],
      eventId: 'aniversario-60-anos-2026',
      eventName: 'Celebração de 60 Anos',
      date: '2026-07-18',
      location: 'Curitiba & Região, PR',
      featured: false,
      media: p('aniversario', 'aniversario-60-anos-8', 1800, 1200, 720, 480)
    },
    {
      id: 'aniversario-60-anos-9',
      alt: 'Abraço emocionado entre familiares ao lado do altar com araucárias ao fundo',
      category: 'aniversario',
      subcategory: 'adulto',
      categories: ['aniversario', 'eventos'],
      eventId: 'aniversario-60-anos-2026',
      eventName: 'Celebração de 60 Anos',
      date: '2026-07-18',
      location: 'Curitiba & Região, PR',
      featured: false,
      media: p('aniversario', 'aniversario-60-anos-9', 1800, 1200, 720, 480)
    },
    {
      id: 'mariana-3-anos-7',
      alt: 'Menino de cabelos cacheados sorrindo com camiseta ilustrada durante festa infantil',
      category: 'aniversario',
      subcategory: 'infantil',
      categories: ['aniversario', 'eventos'],
      eventId: 'aniversario-mariana-3-anos-2026',
      eventName: 'Aniversário Mariana — 3 Anos',
      date: '2026-08-16',
      location: 'Curitiba & Região, PR',
      featured: false,
      media: p('aniversario', 'mariana-3-anos-7', 1200, 1800, 480, 720)
    },
    {
      id: 'mariana-3-anos-52',
      alt: 'Mãe segurando Mariana no colo ao lado de familiar e do bolo cor-de-rosa de aniversário',
      category: 'aniversario',
      subcategory: 'infantil',
      categories: ['aniversario', 'eventos'],
      eventId: 'aniversario-mariana-3-anos-2026',
      eventName: 'Aniversário Mariana — 3 Anos',
      date: '2026-08-16',
      location: 'Curitiba & Região, PR',
      featured: false,
      media: p('aniversario', 'mariana-3-anos-52', 1200, 1800, 480, 720)
    },
    {
      id: 'mariana-3-anos-56',
      alt: 'Aniversariante Mariana de 3 anos no colo da mãe com familiares ao redor do bolo rosa decorado com flores',
      category: 'aniversario',
      subcategory: 'infantil',
      categories: ['aniversario', 'eventos'],
      eventId: 'aniversario-mariana-3-anos-2026',
      eventName: 'Aniversário Mariana — 3 Anos',
      date: '2026-08-16',
      location: 'Curitiba & Região, PR',
      featured: false,
      media: p('aniversario', 'mariana-3-anos-56', 1800, 1258, 720, 503)
    },
    {
      id: 'mariana-3-anos-62',
      alt: 'Mãe e filha sorrindo juntas em retrato vertical diante de balões cor-de-rosa e painel ilustrado',
      category: 'aniversario',
      subcategory: 'infantil',
      categories: ['aniversario', 'eventos'],
      eventId: 'aniversario-mariana-3-anos-2026',
      eventName: 'Aniversário Mariana — 3 Anos',
      date: '2026-08-16',
      location: 'Curitiba & Região, PR',
      featured: false,
      media: p('aniversario', 'mariana-3-anos-62', 1458, 1800, 583, 720)
    },
    {
      id: 'mariana-3-anos-64',
      alt: 'Menina olhando curiosa para o alto ao lado do número 3 luminoso e vasinho de flores amarelas',
      category: 'aniversario',
      subcategory: 'infantil',
      categories: ['aniversario', 'eventos'],
      eventId: 'aniversario-mariana-3-anos-2026',
      eventName: 'Aniversário Mariana — 3 Anos',
      date: '2026-08-16',
      location: 'Curitiba & Região, PR',
      featured: false,
      media: p('aniversario', 'mariana-3-anos-64', 1307, 1800, 523, 720)
    },
    {
      id: 'mariana-3-anos-68',
      alt: 'Mariana sorrindo sentada em frente ao número 3 luminoso na decoração de sua festa infantil',
      category: 'aniversario',
      subcategory: 'infantil',
      categories: ['aniversario', 'eventos'],
      eventId: 'aniversario-mariana-3-anos-2026',
      eventName: 'Aniversário Mariana — 3 Anos',
      date: '2026-08-16',
      location: 'Curitiba & Região, PR',
      featured: false,
      media: p('aniversario', 'mariana-3-anos-68', 1286, 1800, 514, 720)
    },
    {
      id: 'mariana-3-anos-81',
      alt: 'Mariana com as mãos no rosto sorrindo divertida no brinquedão da festa infantil',
      category: 'aniversario',
      subcategory: 'infantil',
      categories: ['aniversario', 'eventos'],
      eventId: 'aniversario-mariana-3-anos-2026',
      eventName: 'Aniversário Mariana — 3 Anos',
      date: '2026-08-16',
      location: 'Curitiba & Região, PR',
      featured: false,
      media: p('aniversario', 'mariana-3-anos-81', 1712, 1800, 685, 720)
    },
    {
      id: 'mariana-3-anos-84',
      alt: 'Aniversariante sorrindo enquanto engatinha sobre tapete colorido no circuito infantil',
      category: 'aniversario',
      subcategory: 'infantil',
      categories: ['aniversario', 'eventos'],
      eventId: 'aniversario-mariana-3-anos-2026',
      eventName: 'Aniversário Mariana — 3 Anos',
      date: '2026-08-16',
      location: 'Curitiba & Região, PR',
      featured: false,
      media: p('aniversario', 'mariana-3-anos-84', 1278, 1800, 511, 720)
    },
    {
      id: 'mariana-3-anos-87',
      alt: 'Fotografia de ângulo superior de Mariana deitada sorrindo com braços abertos sobre colchão azul e laranja',
      category: 'aniversario',
      subcategory: 'infantil',
      categories: ['aniversario', 'eventos'],
      eventId: 'aniversario-mariana-3-anos-2026',
      eventName: 'Aniversário Mariana — 3 Anos',
      date: '2026-08-16',
      location: 'Curitiba & Região, PR',
      featured: false,
      media: p('aniversario', 'mariana-3-anos-87', 1800, 1215, 720, 486)
    },
    {
      id: 'mariana-3-anos-110',
      alt: 'Mariana sentada sorrindo na saída de tubo escorregador branco no buffet infantil',
      category: 'aniversario',
      subcategory: 'infantil',
      categories: ['aniversario', 'eventos'],
      eventId: 'aniversario-mariana-3-anos-2026',
      eventName: 'Aniversário Mariana — 3 Anos',
      date: '2026-08-16',
      location: 'Curitiba & Região, PR',
      featured: false,
      media: p('aniversario', 'mariana-3-anos-110', 1200, 1800, 480, 720)
    },
    {
      id: 'mariana-3-anos-121',
      alt: 'Menina escorregando sorridente pelo interior do túnel branco do brinquedo',
      category: 'aniversario',
      subcategory: 'infantil',
      categories: ['aniversario', 'eventos'],
      eventId: 'aniversario-mariana-3-anos-2026',
      eventName: 'Aniversário Mariana — 3 Anos',
      date: '2026-08-16',
      location: 'Curitiba & Região, PR',
      featured: false,
      media: p('aniversario', 'mariana-3-anos-121', 1200, 1800, 480, 720)
    },
    {
      id: 'mariana-3-anos-122',
      alt: 'Mariana sorrindo no alto do escorregador amarelo com apoio nas laterais vermelhas',
      category: 'aniversario',
      subcategory: 'infantil',
      categories: ['aniversario', 'eventos'],
      eventId: 'aniversario-mariana-3-anos-2026',
      eventName: 'Aniversário Mariana — 3 Anos',
      date: '2026-08-16',
      location: 'Curitiba & Região, PR',
      featured: false,
      media: p('aniversario', 'mariana-3-anos-122', 1200, 1800, 480, 720)
    },
    {
      id: 'mariana-3-anos-129',
      alt: 'Mãe segurando Mariana no colo diante de balões rosas e painel decorativo de aniversário',
      category: 'aniversario',
      subcategory: 'infantil',
      categories: ['aniversario', 'eventos'],
      eventId: 'aniversario-mariana-3-anos-2026',
      eventName: 'Aniversário Mariana — 3 Anos',
      date: '2026-08-16',
      location: 'Curitiba & Região, PR',
      featured: false,
      media: p('aniversario', 'mariana-3-anos-129', 1200, 1800, 480, 720)
    },
    {
      id: 'mariana-3-anos-169',
      alt: 'Mariana abraçando forte o rosto da mãe em retrato cheio de carinho na festa de 3 anos',
      category: 'aniversario',
      subcategory: 'infantil',
      categories: ['aniversario', 'eventos'],
      eventId: 'aniversario-mariana-3-anos-2026',
      eventName: 'Aniversário Mariana — 3 Anos',
      date: '2026-08-16',
      location: 'Curitiba & Região, PR',
      featured: false,
      media: p('aniversario', 'mariana-3-anos-169', 1200, 1800, 480, 720)
    },
    {
      id: 'casamento-priscila-e-givanilton-1',
      alt: 'Celebrante fazendo selfie sorridente com os noivos Priscila e Givanilton em jardim externo',
      category: 'casamentos',
      subcategory: null,
      categories: ['casamentos', 'eventos'],
      eventId: 'casamento-priscila-e-givanilton-2026',
      eventName: 'Casamento Priscila e Givanilton',
      date: '2026-11-14',
      location: 'Curitiba & Região, PR',
      featured: false,
      media: p('casamento', 'casamento-priscila-e-givanilton-1', 1200, 1800, 480, 720)
    },
    {
      id: 'casamento-priscila-e-givanilton-2',
      alt: 'Priscila e Givanilton trocando olhares sorridentes durante os votos na igreja com vitral ao fundo',
      category: 'casamentos',
      subcategory: null,
      categories: ['casamentos', 'eventos'],
      eventId: 'casamento-priscila-e-givanilton-2026',
      eventName: 'Casamento Priscila e Givanilton',
      date: '2026-11-14',
      location: 'Curitiba & Região, PR',
      featured: false,
      media: p('casamento', 'casamento-priscila-e-givanilton-2', 1200, 1800, 480, 720)
    },
    {
      id: 'casamento-priscila-e-givanilton-3',
      alt: 'Noivo Givanilton de terno claro e noiva Priscila de vestido branco em oração no altar da igreja',
      category: 'casamentos',
      subcategory: null,
      categories: ['casamentos', 'eventos'],
      eventId: 'casamento-priscila-e-givanilton-2026',
      eventName: 'Casamento Priscila e Givanilton',
      date: '2026-11-14',
      location: 'Curitiba & Região, PR',
      featured: false,
      media: p('casamento', 'casamento-priscila-e-givanilton-3', 1800, 1200, 720, 480)
    },
    {
      id: 'casamento-priscila-e-givanilton-4',
      alt: 'Noiva Priscila sorrindo emocionada durante abraço no noivo Givanilton no altar, com convidados aplaudindo ao fundo',
      category: 'casamentos',
      subcategory: null,
      categories: ['casamentos', 'eventos'],
      eventId: 'casamento-priscila-e-givanilton-2026',
      eventName: 'Casamento Priscila e Givanilton',
      date: '2026-11-14',
      location: 'Curitiba & Região, PR',
      featured: true,
      media: p('casamento', 'casamento-priscila-e-givanilton-4', 1800, 1200, 720, 480)
    },
    {
      id: 'casamento-priscila-e-givanilton-5',
      alt: 'Noivos Priscila e Givanilton se beijando no altar durante cerimônia de casamento religiosa, com buquê de rosas',
      category: 'casamentos',
      subcategory: null,
      categories: ['casamentos', 'eventos'],
      eventId: 'casamento-priscila-e-givanilton-2026',
      eventName: 'Casamento Priscila e Givanilton',
      date: '2026-11-14',
      location: 'Curitiba & Região, PR',
      featured: true,
      hero: true,
      heroSubtitle: 'Casamentos • Priscila & Givanilton no altar',
      media: p('casamento', 'casamento-priscila-e-givanilton-5', 1800, 1200, 720, 480)
    },
    {
      id: 'casamento-priscila-e-givanilton-6',
      alt: 'Retrato externo dos noivos Priscila e Givanilton sorrindo juntos após a cerimônia, emoldurados por folhagens verdes',
      category: 'casamentos',
      subcategory: null,
      categories: ['casamentos', 'eventos'],
      eventId: 'casamento-priscila-e-givanilton-2026',
      eventName: 'Casamento Priscila e Givanilton',
      date: '2026-11-14',
      location: 'Curitiba & Região, PR',
      featured: true,
      media: p('casamento', 'casamento-priscila-e-givanilton-6', 1800, 1200, 720, 480)
    },
    {
      id: 'gessica-thomas-34',
      alt: 'Aluna atenta à aula teórica da 1ª Masterclass sentada à mesa de estudos',
      category: 'corporativo',
      subcategory: null,
      categories: ['corporativo', 'eventos'],
      eventId: 'masterclass-gessica-thomas-2026',
      eventName: '1ª Masterclass — Preenchimento Labial e Anestesia',
      date: '2026-10-30',
      location: 'Clínica Dra. Géssica Thomas • Curitiba, PR',
      featured: false,
      media: p('corporativo', 'gessica-thomas-34', 1200, 1800, 480, 720)
    },
    {
      id: 'gessica-thomas-35',
      alt: 'Participante sorrindo levemente enquanto acompanha a apresentação da masterclass',
      category: 'corporativo',
      subcategory: null,
      categories: ['corporativo', 'eventos'],
      eventId: 'masterclass-gessica-thomas-2026',
      eventName: '1ª Masterclass — Preenchimento Labial e Anestesia',
      date: '2026-10-30',
      location: 'Clínica Dra. Géssica Thomas • Curitiba, PR',
      featured: false,
      media: p('corporativo', 'gessica-thomas-35', 1200, 1800, 480, 720)
    },
    {
      id: 'gessica-thomas-47',
      alt: 'Dra. Géssica Thomas apresentando com passador de slides durante a 1ª Masterclass de Preenchimento Labial',
      category: 'corporativo',
      subcategory: null,
      categories: ['corporativo', 'eventos'],
      eventId: 'masterclass-gessica-thomas-2026',
      eventName: '1ª Masterclass — Preenchimento Labial e Anestesia',
      date: '2026-10-30',
      location: 'Clínica Dra. Géssica Thomas • Curitiba, PR',
      featured: true,
      hero: true,
      heroSubtitle: 'Corporativo • 1ª Masterclass Clínica Dra. Géssica Thomas',
      media: p('corporativo', 'gessica-thomas-47', 1200, 1800, 480, 720)
    },
    {
      id: 'gessica-thomas-64',
      alt: 'Dra. Géssica Thomas conversando nos bastidores enquanto equipe capta imagens em smartphone',
      category: 'corporativo',
      subcategory: null,
      categories: ['corporativo', 'eventos'],
      eventId: 'masterclass-gessica-thomas-2026',
      eventName: '1ª Masterclass — Preenchimento Labial e Anestesia',
      date: '2026-10-30',
      location: 'Clínica Dra. Géssica Thomas • Curitiba, PR',
      featured: false,
      media: p('corporativo', 'gessica-thomas-64', 1200, 1800, 480, 720)
    },
    {
      id: 'gessica-thomas-69',
      alt: 'Retrato de perfil da Dra. Géssica Thomas em diálogo antes da etapa prática do curso',
      category: 'corporativo',
      subcategory: null,
      categories: ['corporativo', 'eventos'],
      eventId: 'masterclass-gessica-thomas-2026',
      eventName: '1ª Masterclass — Preenchimento Labial e Anestesia',
      date: '2026-10-30',
      location: 'Clínica Dra. Géssica Thomas • Curitiba, PR',
      featured: false,
      media: p('corporativo', 'gessica-thomas-69', 1200, 1800, 480, 720)
    },
    {
      id: 'gessica-thomas-78',
      alt: 'Paciente sorrindo diante do espelho enquanto conversa com a Dra. Géssica Thomas',
      category: 'corporativo',
      subcategory: null,
      categories: ['corporativo', 'eventos'],
      eventId: 'masterclass-gessica-thomas-2026',
      eventName: '1ª Masterclass — Preenchimento Labial e Anestesia',
      date: '2026-10-30',
      location: 'Clínica Dra. Géssica Thomas • Curitiba, PR',
      featured: false,
      media: p('corporativo', 'gessica-thomas-78', 1800, 1342, 720, 536)
    },
    {
      id: 'gessica-thomas-79',
      alt: 'Dra. Géssica Thomas realizando avaliação labial detalhada junto à paciente',
      category: 'corporativo',
      subcategory: null,
      categories: ['corporativo', 'eventos'],
      eventId: 'masterclass-gessica-thomas-2026',
      eventName: '1ª Masterclass — Preenchimento Labial e Anestesia',
      date: '2026-10-30',
      location: 'Clínica Dra. Géssica Thomas • Curitiba, PR',
      featured: false,
      media: p('corporativo', 'gessica-thomas-79', 1800, 1200, 720, 480)
    },
    {
      id: 'gessica-thomas-81',
      alt: 'Dra. Géssica Thomas sorrindo enquanto orienta atendimento clínico na masterclass',
      category: 'corporativo',
      subcategory: null,
      categories: ['corporativo', 'eventos'],
      eventId: 'masterclass-gessica-thomas-2026',
      eventName: '1ª Masterclass — Preenchimento Labial e Anestesia',
      date: '2026-10-30',
      location: 'Clínica Dra. Géssica Thomas • Curitiba, PR',
      featured: false,
      media: p('corporativo', 'gessica-thomas-81', 1274, 1800, 510, 720)
    },
    {
      id: 'gessica-thomas-85',
      alt: 'Dra. Géssica Thomas fotografando ângulo clínico de avaliação labial',
      category: 'corporativo',
      subcategory: null,
      categories: ['corporativo', 'eventos'],
      eventId: 'masterclass-gessica-thomas-2026',
      eventName: '1ª Masterclass — Preenchimento Labial e Anestesia',
      date: '2026-10-30',
      location: 'Clínica Dra. Géssica Thomas • Curitiba, PR',
      featured: false,
      media: p('corporativo', 'gessica-thomas-85', 1800, 1310, 720, 524)
    },
    {
      id: 'gessica-thomas-100',
      alt: 'Procedimento clínico de precisão sendo realizado pela Dra. Géssica Thomas durante aula prática',
      category: 'corporativo',
      subcategory: null,
      categories: ['corporativo', 'eventos'],
      eventId: 'masterclass-gessica-thomas-2026',
      eventName: '1ª Masterclass — Preenchimento Labial e Anestesia',
      date: '2026-10-30',
      location: 'Clínica Dra. Géssica Thomas • Curitiba, PR',
      featured: false,
      media: p('corporativo', 'gessica-thomas-100', 1800, 1200, 720, 480)
    },
    {
      id: 'gessica-thomas-108',
      alt: 'Aluna paramentada com jaleco e máscara observando demonstração clínica',
      category: 'corporativo',
      subcategory: null,
      categories: ['corporativo', 'eventos'],
      eventId: 'masterclass-gessica-thomas-2026',
      eventName: '1ª Masterclass — Preenchimento Labial e Anestesia',
      date: '2026-10-30',
      location: 'Clínica Dra. Géssica Thomas • Curitiba, PR',
      featured: false,
      media: p('corporativo', 'gessica-thomas-108', 1294, 1800, 517, 720)
    },
    {
      id: 'gessica-thomas-155',
      alt: 'Equipe e aluna analisando fotografia de detalhe labial na tela do smartphone',
      category: 'corporativo',
      subcategory: null,
      categories: ['corporativo', 'eventos'],
      eventId: 'masterclass-gessica-thomas-2026',
      eventName: '1ª Masterclass — Preenchimento Labial e Anestesia',
      date: '2026-10-30',
      location: 'Clínica Dra. Géssica Thomas • Curitiba, PR',
      featured: false,
      media: p('corporativo', 'gessica-thomas-155', 1200, 1800, 480, 720)
    },
    {
      id: 'gessica-thomas-157',
      alt: 'Dra. Géssica Thomas e aluna analisando resultado clínico pelo celular com a paciente',
      category: 'corporativo',
      subcategory: null,
      categories: ['corporativo', 'eventos'],
      eventId: 'masterclass-gessica-thomas-2026',
      eventName: '1ª Masterclass — Preenchimento Labial e Anestesia',
      date: '2026-10-30',
      location: 'Clínica Dra. Géssica Thomas • Curitiba, PR',
      featured: false,
      media: p('corporativo', 'gessica-thomas-157', 1800, 1200, 720, 480)
    },
    {
      id: 'gessica-thomas-163',
      alt: 'Duas participantes sorrindo nos bastidores da 1ª Masterclass em frente ao espelho da clínica',
      category: 'corporativo',
      subcategory: null,
      categories: ['corporativo', 'eventos'],
      eventId: 'masterclass-gessica-thomas-2026',
      eventName: '1ª Masterclass — Preenchimento Labial e Anestesia',
      date: '2026-10-30',
      location: 'Clínica Dra. Géssica Thomas • Curitiba, PR',
      featured: false,
      media: p('corporativo', 'gessica-thomas-163', 1800, 1200, 720, 480)
    },
    {
      id: 'gessica-thomas-191',
      alt: 'Retrato da Dra. Géssica Thomas concentrada durante atendimento prático na masterclass',
      category: 'corporativo',
      subcategory: null,
      categories: ['corporativo', 'eventos'],
      eventId: 'masterclass-gessica-thomas-2026',
      eventName: '1ª Masterclass — Preenchimento Labial e Anestesia',
      date: '2026-10-30',
      location: 'Clínica Dra. Géssica Thomas • Curitiba, PR',
      featured: false,
      media: p('corporativo', 'gessica-thomas-191', 1200, 1800, 480, 720)
    },
    {
      id: 'arquiteta-nicole-1',
      alt: 'Arquiteta Nicole sorrindo sentada no tapete com projetos arquitetônicos no chão',
      category: 'ensaios',
      subcategory: null,
      categories: ['ensaios'],
      eventId: 'ensaio-arquiteta-nicole-2026',
      eventName: 'Ensaio Profissional — Arquiteta Nicole',
      date: '2026-07-04',
      location: 'Curitiba, PR',
      featured: false,
      media: p('ensaios', 'arquiteta-nicole-1', 1200, 1800, 480, 720)
    },
    {
      id: 'arquiteta-nicole-2',
      alt: 'Retrato vertical da arquiteta Nicole sentada em poltrona verde-oliva com blazer azul-marinho',
      category: 'ensaios',
      subcategory: null,
      categories: ['ensaios'],
      eventId: 'ensaio-arquiteta-nicole-2026',
      eventName: 'Ensaio Profissional — Arquiteta Nicole',
      date: '2026-07-04',
      location: 'Curitiba, PR',
      featured: false,
      media: p('ensaios', 'arquiteta-nicole-2', 1200, 1800, 480, 720)
    },
    {
      id: 'arquiteta-nicole-3',
      alt: 'Close vertical da arquiteta Nicole sorrindo em luz natural suave',
      category: 'ensaios',
      subcategory: null,
      categories: ['ensaios'],
      eventId: 'ensaio-arquiteta-nicole-2026',
      eventName: 'Ensaio Profissional — Arquiteta Nicole',
      date: '2026-07-04',
      location: 'Curitiba, PR',
      featured: false,
      media: p('ensaios', 'arquiteta-nicole-3', 1200, 1800, 480, 720)
    },
    {
      id: 'arquiteta-nicole-4',
      alt: 'Arquiteta Nicole sentada em escadaria de mármore com conjunto bordô e capacete de obra branco',
      category: 'ensaios',
      subcategory: null,
      categories: ['ensaios'],
      eventId: 'ensaio-arquiteta-nicole-2026',
      eventName: 'Ensaio Profissional — Arquiteta Nicole',
      date: '2026-07-04',
      location: 'Curitiba, PR',
      featured: true,
      media: p('ensaios', 'arquiteta-nicole-4', 1200, 1800, 480, 720)
    },
    {
      id: 'arquiteta-nicole-5',
      alt: 'Arquiteta Nicole sorridente com blazer azul-marinho e plantas baixas sobre bancada de estúdio',
      category: 'ensaios',
      subcategory: null,
      categories: ['ensaios', 'corporativo'],
      eventId: 'ensaio-arquiteta-nicole-2026',
      eventName: 'Ensaio Profissional — Arquiteta Nicole',
      date: '2026-07-04',
      location: 'Curitiba, PR',
      featured: true,
      hero: true,
      heroSubtitle: 'Ensaios • Posicionamento Profissional Arquiteta Nicole',
      media: p('ensaios', 'arquiteta-nicole-5', 1800, 1200, 720, 480)
    },
    {
      id: 'arquiteta-nicole-6',
      alt: 'Arquiteta Nicole sorrindo com vestido camisero bordô em ambiente residencial contemporâneo',
      category: 'ensaios',
      subcategory: null,
      categories: ['ensaios'],
      eventId: 'ensaio-arquiteta-nicole-2026',
      eventName: 'Ensaio Profissional — Arquiteta Nicole',
      date: '2026-07-04',
      location: 'Curitiba, PR',
      featured: false,
      media: p('ensaios', 'arquiteta-nicole-6', 1200, 1800, 480, 720)
    },
    {
      id: 'arquiteta-nicole-7',
      alt: 'Arquiteta Nicole de capacete branco e camisa social medindo pontos elétricos na obra com trena',
      category: 'ensaios',
      subcategory: null,
      categories: ['ensaios'],
      eventId: 'ensaio-arquiteta-nicole-2026',
      eventName: 'Ensaio Profissional — Arquiteta Nicole',
      date: '2026-07-04',
      location: 'Curitiba, PR',
      featured: false,
      media: p('ensaios', 'arquiteta-nicole-7', 1200, 1800, 480, 720)
    },
    {
      id: 'arquiteta-nicole-8',
      alt: 'Arquiteta Nicole de camisa branca sorrindo no interior de obra em construção',
      category: 'ensaios',
      subcategory: null,
      categories: ['ensaios'],
      eventId: 'ensaio-arquiteta-nicole-2026',
      eventName: 'Ensaio Profissional — Arquiteta Nicole',
      date: '2026-07-04',
      location: 'Curitiba, PR',
      featured: false,
      media: p('ensaios', 'arquiteta-nicole-8', 1200, 1800, 480, 720)
    },
    {
      id: 'arquiteta-nicole-9',
      alt: 'Arquiteta Nicole de capacete branco medindo estrutura de madeira com trena amarela',
      category: 'ensaios',
      subcategory: null,
      categories: ['ensaios'],
      eventId: 'ensaio-arquiteta-nicole-2026',
      eventName: 'Ensaio Profissional — Arquiteta Nicole',
      date: '2026-07-04',
      location: 'Curitiba, PR',
      featured: false,
      media: p('ensaios', 'arquiteta-nicole-9', 1200, 1800, 480, 720)
    },
    {
      id: 'arquiteta-nicole-10',
      alt: 'Plano aberto da arquiteta Nicole apoiada em parede de concreto aparente segurando capacete branco',
      category: 'ensaios',
      subcategory: null,
      categories: ['ensaios'],
      eventId: 'ensaio-arquiteta-nicole-2026',
      eventName: 'Ensaio Profissional — Arquiteta Nicole',
      date: '2026-07-04',
      location: 'Curitiba, PR',
      featured: false,
      media: p('ensaios', 'arquiteta-nicole-10', 1800, 1084, 720, 433)
    },
    {
      id: 'arquiteta-nicole-11',
      alt: 'Arquiteta Nicole com capacete branco caminhando diante de fachada residencial em fase de acabamento',
      category: 'ensaios',
      subcategory: null,
      categories: ['ensaios'],
      eventId: 'ensaio-arquiteta-nicole-2026',
      eventName: 'Ensaio Profissional — Arquiteta Nicole',
      date: '2026-07-04',
      location: 'Curitiba, PR',
      featured: false,
      media: p('ensaios', 'arquiteta-nicole-11', 1200, 1800, 480, 720)
    },
    {
      id: 'corrida-bope-2',
      alt: 'Corredor de braços cruzados com camisa do BOPE e equipe tática alinhada ao fundo',
      category: 'esportivo',
      subcategory: 'corrida',
      categories: ['esportivo'],
      eventId: 'corrida-bope-2026',
      eventName: '5ª Corrida do BOPE — Vá e Vença',
      date: '2026-11-01',
      location: 'Curitiba, PR',
      featured: false,
      hero: true,
      heroSubtitle: 'Corridas & Esportes • 5ª Corrida do BOPE — Curitiba',
      media: p('esportivo', 'corrida-bope-2', 1800, 1200, 720, 480)
    },
    {
      id: 'corrida-bope-4',
      alt: 'Corredor de boné laranja e camiseta manga longa do BOPE posando entre o blindado e o painel da prova',
      category: 'esportivo',
      subcategory: 'corrida',
      categories: ['esportivo'],
      eventId: 'corrida-bope-2026',
      eventName: '5ª Corrida do BOPE — Vá e Vença',
      date: '2026-11-01',
      location: 'Curitiba, PR',
      featured: false,
      media: p('esportivo', 'corrida-bope-4', 1800, 1200, 720, 480)
    },
    {
      id: 'corrida-bope-5',
      alt: 'Dois corredores de braços cruzados com números de peito 508 e 22 diante do painel da 5ª Corrida do BOPE',
      category: 'esportivo',
      subcategory: 'corrida',
      categories: ['esportivo'],
      eventId: 'corrida-bope-2026',
      eventName: '5ª Corrida do BOPE — Vá e Vença',
      date: '2026-11-01',
      location: 'Curitiba, PR',
      featured: false,
      media: p('esportivo', 'corrida-bope-5', 1800, 1200, 720, 480)
    },
    {
      id: 'corrida-bope-6',
      alt: 'Dois corredores sorridentes exibindo medalhas da 5ª Corrida do BOPE com o letreiro BOPE ao fundo',
      category: 'esportivo',
      subcategory: 'corrida',
      categories: ['esportivo'],
      eventId: 'corrida-bope-2026',
      eventName: '5ª Corrida do BOPE — Vá e Vença',
      date: '2026-11-01',
      location: 'Curitiba, PR',
      featured: true,
      media: p('esportivo', 'corrida-bope-6', 1200, 1800, 480, 720)
    },
    {
      id: 'corrida-bope-8',
      alt: 'Homem e mulher corredores descansando na grama com medalhas da 5ª Corrida do BOPE',
      category: 'esportivo',
      subcategory: 'corrida',
      categories: ['esportivo'],
      eventId: 'corrida-bope-2026',
      eventName: '5ª Corrida do BOPE — Vá e Vença',
      date: '2026-11-01',
      location: 'Curitiba, PR',
      featured: false,
      media: p('esportivo', 'corrida-bope-8', 1200, 1800, 480, 720)
    },
    {
      id: 'corrida-bope-9',
      alt: 'Três corredoras sorridentes comemorando com braços erguidos no gramado da 5ª Corrida do BOPE',
      category: 'esportivo',
      subcategory: 'corrida',
      categories: ['esportivo'],
      eventId: 'corrida-bope-2026',
      eventName: '5ª Corrida do BOPE — Vá e Vença',
      date: '2026-11-01',
      location: 'Curitiba, PR',
      featured: false,
      media: p('esportivo', 'corrida-bope-9', 1200, 1800, 480, 720)
    },
    {
      id: 'corrida-bope-10',
      alt: 'Atleta sorridente de óculos escuros exibindo a medalha da 5ª Corrida do BOPE 2026',
      category: 'esportivo',
      subcategory: 'corrida',
      categories: ['esportivo'],
      eventId: 'corrida-bope-2026',
      eventName: '5ª Corrida do BOPE — Vá e Vença',
      date: '2026-11-01',
      location: 'Curitiba, PR',
      featured: false,
      media: p('esportivo', 'corrida-bope-10', 1800, 1200, 720, 480)
    },
    {
      id: 'corrida-bope-11',
      alt: 'Corredora sentada no para-choque do Fusca clássico da Polícia do Paraná segurando sua medalha do BOPE',
      category: 'esportivo',
      subcategory: 'corrida',
      categories: ['esportivo'],
      eventId: 'corrida-bope-2026',
      eventName: '5ª Corrida do BOPE — Vá e Vença',
      date: '2026-11-01',
      location: 'Curitiba, PR',
      featured: false,
      media: p('esportivo', 'corrida-bope-11', 1200, 1800, 480, 720)
    },
    {
      id: 'corrida-bope-12',
      alt: 'Atleta campeã sorrindo com troféu de 1º lugar geral 10 km da 5ª Corrida do BOPE',
      category: 'esportivo',
      subcategory: 'corrida',
      categories: ['esportivo'],
      eventId: 'corrida-bope-2026',
      eventName: '5ª Corrida do BOPE — Vá e Vença',
      date: '2026-11-01',
      location: 'Curitiba, PR',
      featured: false,
      media: p('esportivo', 'corrida-bope-12', 1200, 1800, 480, 720)
    },
    {
      id: 'corrida-bope-15',
      alt: 'Corredor Rodrigo nº 148 posando com troféu da 5ª Corrida do BOPE no pódio',
      category: 'esportivo',
      subcategory: 'corrida',
      categories: ['esportivo'],
      eventId: 'corrida-bope-2026',
      eventName: '5ª Corrida do BOPE — Vá e Vença',
      date: '2026-11-01',
      location: 'Curitiba, PR',
      featured: false,
      media: p('esportivo', 'corrida-bope-15', 1200, 1800, 480, 720)
    },
    {
      id: 'kartgt-pinhais-1',
      alt: 'Piloto de kart nº 14 sorrindo com capacete na largada do KartGT em Pinhais',
      category: 'esportivo',
      subcategory: 'kart',
      categories: ['esportivo'],
      eventId: 'kart-gt-pinhais-2026',
      eventName: 'KartGT — Pinhais',
      date: '2026-12-22',
      location: 'Kartódromo de Pinhais • Pinhais, PR',
      featured: false,
      media: p('esportivo', 'kartgt-pinhais-1', 1200, 1800, 480, 720)
    },
    {
      id: 'kartgt-pinhais-2',
      alt: 'Bateria noturna de kart no Kartódromo de Pinhais, PR',
      category: 'esportivo',
      subcategory: 'kart',
      categories: ['esportivo'],
      eventId: 'kart-gt-pinhais-2026',
      eventName: 'KartGT — Pinhais',
      date: '2026-12-22',
      location: 'Kartódromo de Pinhais • Pinhais, PR',
      featured: false,
      media: p('esportivo', 'kartgt-pinhais-2', 1200, 1800, 480, 720)
    },
    {
      id: 'kartgt-pinhais-3',
      alt: 'Bateria noturna de kart no Kartódromo de Pinhais, PR',
      category: 'esportivo',
      subcategory: 'kart',
      categories: ['esportivo'],
      eventId: 'kart-gt-pinhais-2026',
      eventName: 'KartGT — Pinhais',
      date: '2026-12-22',
      location: 'Kartódromo de Pinhais • Pinhais, PR',
      featured: false,
      media: p('esportivo', 'kartgt-pinhais-3', 1800, 1200, 720, 480)
    },
    {
      id: 'kartgt-pinhais-4',
      alt: 'Piloto de kart nº 9 fazendo sinal de vitória na pista iluminada do KartGT em Pinhais',
      category: 'esportivo',
      subcategory: 'kart',
      categories: ['esportivo'],
      eventId: 'kart-gt-pinhais-2026',
      eventName: 'KartGT — Pinhais',
      date: '2026-12-22',
      location: 'Kartódromo de Pinhais • Pinhais, PR',
      featured: true,
      media: p('esportivo', 'kartgt-pinhais-4', 1800, 1200, 720, 480)
    },
    {
      id: 'kartgt-pinhais-5',
      alt: 'Bateria noturna de kart no Kartódromo de Pinhais, PR',
      category: 'esportivo',
      subcategory: 'kart',
      categories: ['esportivo'],
      eventId: 'kart-gt-pinhais-2026',
      eventName: 'KartGT — Pinhais',
      date: '2026-12-22',
      location: 'Kartódromo de Pinhais • Pinhais, PR',
      featured: false,
      media: p('esportivo', 'kartgt-pinhais-5', 1800, 1200, 720, 480)
    },
    {
      id: 'kartgt-pinhais-6',
      alt: 'Bateria noturna de kart no Kartódromo de Pinhais, PR',
      category: 'esportivo',
      subcategory: 'kart',
      categories: ['esportivo'],
      eventId: 'kart-gt-pinhais-2026',
      eventName: 'KartGT — Pinhais',
      date: '2026-12-22',
      location: 'Kartódromo de Pinhais • Pinhais, PR',
      featured: false,
      media: p('esportivo', 'kartgt-pinhais-6', 1800, 1200, 720, 480)
    },
    {
      id: 'kartgt-pinhais-7',
      alt: 'Bateria noturna de kart no Kartódromo de Pinhais, PR',
      category: 'esportivo',
      subcategory: 'kart',
      categories: ['esportivo'],
      eventId: 'kart-gt-pinhais-2026',
      eventName: 'KartGT — Pinhais',
      date: '2026-12-22',
      location: 'Kartódromo de Pinhais • Pinhais, PR',
      featured: false,
      media: p('esportivo', 'kartgt-pinhais-7', 1200, 1800, 480, 720)
    },
    {
      id: 'kartgt-pinhais-8',
      alt: 'Piloto de kart nº 7 contornando curva em velocidade na pista noturna de Pinhais',
      category: 'esportivo',
      subcategory: 'kart',
      categories: ['esportivo'],
      eventId: 'kart-gt-pinhais-2026',
      eventName: 'KartGT — Pinhais',
      date: '2026-12-22',
      location: 'Kartódromo de Pinhais • Pinhais, PR',
      featured: true,
      media: p('esportivo', 'kartgt-pinhais-8', 1800, 1200, 720, 480)
    },
    {
      id: 'kartgt-pinhais-9',
      alt: 'Bateria noturna de kart no Kartódromo de Pinhais, PR',
      category: 'esportivo',
      subcategory: 'kart',
      categories: ['esportivo'],
      eventId: 'kart-gt-pinhais-2026',
      eventName: 'KartGT — Pinhais',
      date: '2026-12-22',
      location: 'Kartódromo de Pinhais • Pinhais, PR',
      featured: false,
      media: p('esportivo', 'kartgt-pinhais-9', 1800, 1200, 720, 480)
    },
    {
      id: 'kartgt-pinhais-10',
      alt: 'Bateria noturna de kart no Kartódromo de Pinhais, PR',
      category: 'esportivo',
      subcategory: 'kart',
      categories: ['esportivo'],
      eventId: 'kart-gt-pinhais-2026',
      eventName: 'KartGT — Pinhais',
      date: '2026-12-22',
      location: 'Kartódromo de Pinhais • Pinhais, PR',
      featured: false,
      media: p('esportivo', 'kartgt-pinhais-10', 1800, 1200, 720, 480)
    },
    {
      id: 'kartgt-pinhais-11',
      alt: 'Bateria noturna de kart no Kartódromo de Pinhais, PR',
      category: 'esportivo',
      subcategory: 'kart',
      categories: ['esportivo'],
      eventId: 'kart-gt-pinhais-2026',
      eventName: 'KartGT — Pinhais',
      date: '2026-12-22',
      location: 'Kartódromo de Pinhais • Pinhais, PR',
      featured: false,
      media: p('esportivo', 'kartgt-pinhais-11', 1800, 1200, 720, 480)
    },
    {
      id: 'kartgt-pinhais-12',
      alt: 'Piloto de kart nº 6 comemorando na reta principal durante bateria noturna em Pinhais',
      category: 'esportivo',
      subcategory: 'kart',
      categories: ['esportivo'],
      eventId: 'kart-gt-pinhais-2026',
      eventName: 'KartGT — Pinhais',
      date: '2026-12-22',
      location: 'Kartódromo de Pinhais • Pinhais, PR',
      featured: false,
      media: p('esportivo', 'kartgt-pinhais-12', 1800, 1200, 720, 480)
    },
    {
      id: 'kartgt-pinhais-13',
      alt: 'Bateria noturna de kart no Kartódromo de Pinhais, PR',
      category: 'esportivo',
      subcategory: 'kart',
      categories: ['esportivo'],
      eventId: 'kart-gt-pinhais-2026',
      eventName: 'KartGT — Pinhais',
      date: '2026-12-22',
      location: 'Kartódromo de Pinhais • Pinhais, PR',
      featured: false,
      media: p('esportivo', 'kartgt-pinhais-13', 1800, 1200, 720, 480)
    },
    {
      id: 'kartgt-pinhais-14',
      alt: 'Bateria noturna de kart no Kartódromo de Pinhais, PR',
      category: 'esportivo',
      subcategory: 'kart',
      categories: ['esportivo'],
      eventId: 'kart-gt-pinhais-2026',
      eventName: 'KartGT — Pinhais',
      date: '2026-12-22',
      location: 'Kartódromo de Pinhais • Pinhais, PR',
      featured: false,
      media: p('esportivo', 'kartgt-pinhais-14', 1800, 1200, 720, 480)
    },
    {
      id: 'kartgt-pinhais-15',
      alt: 'Piloto no grid de largada do KartGT em Pinhais antes da corrida noturna',
      category: 'esportivo',
      subcategory: 'kart',
      categories: ['esportivo'],
      eventId: 'kart-gt-pinhais-2026',
      eventName: 'KartGT — Pinhais',
      date: '2026-12-22',
      location: 'Kartódromo de Pinhais • Pinhais, PR',
      featured: false,
      media: p('esportivo', 'kartgt-pinhais-15', 1800, 1200, 720, 480)
    },
    {
      id: 'treino-parque-nautico-1',
      alt: 'Atleta masculino correndo de conjunto preto na pista do Parque Náutico sob árvores floridas',
      category: 'esportivo',
      subcategory: 'treino',
      categories: ['esportivo'],
      eventId: 'treino-parque-nautico-2026',
      eventName: 'Treino Esportivo — Parque Náutico',
      date: '2026-12-12',
      location: 'Parque Náutico • Curitiba, PR',
      featured: false,
      media: p('esportivo', 'treino-parque-nautico-1', 1200, 1800, 480, 720)
    },
    {
      id: 'treino-parque-nautico-2',
      alt: 'Corredora de boné bege em treino matinal na pista do Parque Náutico',
      category: 'esportivo',
      subcategory: 'treino',
      categories: ['esportivo'],
      eventId: 'treino-parque-nautico-2026',
      eventName: 'Treino Esportivo — Parque Náutico',
      date: '2026-12-12',
      location: 'Parque Náutico • Curitiba, PR',
      featured: false,
      media: p('esportivo', 'treino-parque-nautico-2', 1200, 1800, 480, 720)
    },
    {
      id: 'treino-parque-nautico-3',
      alt: 'Perfil de jovem corredor em movimento rápido diante do lago do Parque Náutico',
      category: 'esportivo',
      subcategory: 'treino',
      categories: ['esportivo'],
      eventId: 'treino-parque-nautico-2026',
      eventName: 'Treino Esportivo — Parque Náutico',
      date: '2026-12-12',
      location: 'Parque Náutico • Curitiba, PR',
      featured: false,
      media: p('esportivo', 'treino-parque-nautico-3', 1200, 1800, 480, 720)
    },
    {
      id: 'treino-parque-nautico-4',
      alt: 'Mulher patinando sobre patins inline na pista do Parque Náutico olhando sorridente para o lado',
      category: 'esportivo',
      subcategory: 'treino',
      categories: ['esportivo'],
      eventId: 'treino-parque-nautico-2026',
      eventName: 'Treino Esportivo — Parque Náutico',
      date: '2026-12-12',
      location: 'Parque Náutico • Curitiba, PR',
      featured: false,
      media: p('esportivo', 'treino-parque-nautico-4', 1200, 1800, 480, 720)
    },
    {
      id: 'treino-parque-nautico-5',
      alt: 'Ciclista de camisa verde-limão e capacete pedalando em bicicleta preta no Parque Náutico',
      category: 'esportivo',
      subcategory: 'treino',
      categories: ['esportivo'],
      eventId: 'treino-parque-nautico-2026',
      eventName: 'Treino Esportivo — Parque Náutico',
      date: '2026-12-12',
      location: 'Parque Náutico • Curitiba, PR',
      featured: false,
      media: p('esportivo', 'treino-parque-nautico-5', 1200, 1800, 480, 720)
    },
    {
      id: 'treino-parque-nautico-6',
      alt: 'Corredora de conjunto esportivo preto em movimento pela pista do Parque Náutico',
      category: 'esportivo',
      subcategory: 'treino',
      categories: ['esportivo'],
      eventId: 'treino-parque-nautico-2026',
      eventName: 'Treino Esportivo — Parque Náutico',
      date: '2026-12-12',
      location: 'Parque Náutico • Curitiba, PR',
      featured: false,
      media: p('esportivo', 'treino-parque-nautico-6', 1200, 1800, 480, 720)
    },
    {
      id: 'treino-parque-nautico-7',
      alt: 'Corredora de boné vermelho e top branco em plena passada na pista do Parque Náutico em Curitiba',
      category: 'esportivo',
      subcategory: 'treino',
      categories: ['esportivo'],
      eventId: 'treino-parque-nautico-2026',
      eventName: 'Treino Esportivo — Parque Náutico',
      date: '2026-12-12',
      location: 'Parque Náutico • Curitiba, PR',
      featured: true,
      media: p('esportivo', 'treino-parque-nautico-7', 1200, 1800, 480, 720)
    },
    {
      id: 'treino-parque-nautico-8',
      alt: 'Atleta sorridente de boné azul-marinho correndo pela pista do Parque Náutico',
      category: 'esportivo',
      subcategory: 'treino',
      categories: ['esportivo'],
      eventId: 'treino-parque-nautico-2026',
      eventName: 'Treino Esportivo — Parque Náutico',
      date: '2026-12-12',
      location: 'Parque Náutico • Curitiba, PR',
      featured: false,
      media: p('esportivo', 'treino-parque-nautico-8', 1200, 1800, 480, 720)
    },
    {
      id: 'treino-parque-nautico-9',
      alt: 'Mulher com jaqueta corta-vento azul sorrindo espontaneamente no Parque Náutico',
      category: 'esportivo',
      subcategory: 'treino',
      categories: ['esportivo'],
      eventId: 'treino-parque-nautico-2026',
      eventName: 'Treino Esportivo — Parque Náutico',
      date: '2026-12-12',
      location: 'Parque Náutico • Curitiba, PR',
      featured: false,
      media: p('esportivo', 'treino-parque-nautico-9', 1200, 1800, 480, 720)
    },
    {
      id: 'treino-parque-nautico-10',
      alt: 'Corredora de óculos esportivos azuis segurando garrafinha durante corrida no Parque Náutico',
      category: 'esportivo',
      subcategory: 'treino',
      categories: ['esportivo'],
      eventId: 'treino-parque-nautico-2026',
      eventName: 'Treino Esportivo — Parque Náutico',
      date: '2026-12-12',
      location: 'Parque Náutico • Curitiba, PR',
      featured: false,
      media: p('esportivo', 'treino-parque-nautico-10', 1200, 1800, 480, 720)
    },
    {
      id: 'treino-parque-nautico-11',
      alt: 'Homem correndo na pista do Parque Náutico acompanhado de seu cachorro dachshund na guia',
      category: 'esportivo',
      subcategory: 'treino',
      categories: ['esportivo'],
      eventId: 'treino-parque-nautico-2026',
      eventName: 'Treino Esportivo — Parque Náutico',
      date: '2026-12-12',
      location: 'Parque Náutico • Curitiba, PR',
      featured: true,
      media: p('esportivo', 'treino-parque-nautico-11', 1202, 1800, 481, 720)
    },
    {
      id: 'treino-parque-nautico-12',
      alt: 'Mulher sorrindo espontaneamente após série de corrida no Parque Náutico',
      category: 'esportivo',
      subcategory: 'treino',
      categories: ['esportivo'],
      eventId: 'treino-parque-nautico-2026',
      eventName: 'Treino Esportivo — Parque Náutico',
      date: '2026-12-12',
      location: 'Parque Náutico • Curitiba, PR',
      featured: false,
      media: p('esportivo', 'treino-parque-nautico-12', 1200, 1800, 480, 720)
    },
    {
      id: 'treino-parque-nautico-13',
      alt: 'Dois jovens andando de patinete elétrico na pista do Parque Náutico cercados por árvores',
      category: 'esportivo',
      subcategory: 'treino',
      categories: ['esportivo'],
      eventId: 'treino-parque-nautico-2026',
      eventName: 'Treino Esportivo — Parque Náutico',
      date: '2026-12-12',
      location: 'Parque Náutico • Curitiba, PR',
      featured: false,
      media: p('esportivo', 'treino-parque-nautico-13', 1196, 1800, 478, 720)
    },
    {
      id: 'treino-parque-nautico-14',
      alt: 'Ciclista sorridente abrindo os braços em comemoração sobre bicicleta cinza no Parque Náutico',
      category: 'esportivo',
      subcategory: 'treino',
      categories: ['esportivo'],
      eventId: 'treino-parque-nautico-2026',
      eventName: 'Treino Esportivo — Parque Náutico',
      date: '2026-12-12',
      location: 'Parque Náutico • Curitiba, PR',
      featured: false,
      media: p('esportivo', 'treino-parque-nautico-14', 1200, 1800, 480, 720)
    },
    {
      id: 'treino-parque-nautico-15',
      alt: 'Ciclista de camisa azul e óculos esportivos brancos pedalando bicicleta de estrada no parque',
      category: 'esportivo',
      subcategory: 'treino',
      categories: ['esportivo'],
      eventId: 'treino-parque-nautico-2026',
      eventName: 'Treino Esportivo — Parque Náutico',
      date: '2026-12-12',
      location: 'Parque Náutico • Curitiba, PR',
      featured: false,
      media: p('esportivo', 'treino-parque-nautico-15', 1200, 1800, 480, 720)
    },
    {
      id: 'treino-parque-nautico-16',
      alt: 'Ciclista com capacete escuro e bicicleta de estrada comemorando durante treino no Parque Náutico',
      category: 'esportivo',
      subcategory: 'treino',
      categories: ['esportivo'],
      eventId: 'treino-parque-nautico-2026',
      eventName: 'Treino Esportivo — Parque Náutico',
      date: '2026-12-12',
      location: 'Parque Náutico • Curitiba, PR',
      featured: false,
      media: p('esportivo', 'treino-parque-nautico-16', 1200, 1800, 480, 720)
    },
    {
      id: 'cine-craft-jockey-plaza-1',
      alt: 'Instrutor ensinando ponto de crochê com linha rosa para participante sentada na sala de cinema',
      category: 'eventos',
      subcategory: null,
      categories: ['eventos'],
      eventId: 'cine-craft-jockey-plaza-2026',
      eventName: 'Cine Craft — Outubro Rosa',
      date: '2026-10-24',
      location: 'Cinépolis Jockey Plaza Shopping • Curitiba, PR',
      featured: false,
      media: p('eventos', 'cine-craft-jockey-plaza-1', 1800, 1200, 720, 480)
    },
    {
      id: 'cine-craft-jockey-plaza-2',
      alt: 'Duas mulheres tricotando crochê cor-de-rosa juntas na poltrona da sala de cinema',
      category: 'eventos',
      subcategory: null,
      categories: ['eventos'],
      eventId: 'cine-craft-jockey-plaza-2026',
      eventName: 'Cine Craft — Outubro Rosa',
      date: '2026-10-24',
      location: 'Cinépolis Jockey Plaza Shopping • Curitiba, PR',
      featured: false,
      media: p('eventos', 'cine-craft-jockey-plaza-2', 1800, 1200, 720, 480)
    },
    {
      id: 'cine-craft-jockey-plaza-3',
      alt: 'Mulher de óculos sorrindo enquanto exibe peça de crochê cor-de-rosa na poltrona do cinema',
      category: 'eventos',
      subcategory: null,
      categories: ['eventos'],
      eventId: 'cine-craft-jockey-plaza-2026',
      eventName: 'Cine Craft — Outubro Rosa',
      date: '2026-10-24',
      location: 'Cinépolis Jockey Plaza Shopping • Curitiba, PR',
      featured: false,
      media: p('eventos', 'cine-craft-jockey-plaza-3', 1237, 1800, 494, 720)
    },
    {
      id: 'cine-craft-jockey-plaza-4',
      alt: 'Participante sorrindo na poltrona do Cinépolis Jockey Plaza segurando pilhas de quadradinhos de crochê rosa',
      category: 'eventos',
      subcategory: null,
      categories: ['eventos'],
      eventId: 'cine-craft-jockey-plaza-2026',
      eventName: 'Cine Craft — Outubro Rosa',
      date: '2026-10-24',
      location: 'Cinépolis Jockey Plaza Shopping • Curitiba, PR',
      featured: true,
      media: p('eventos', 'cine-craft-jockey-plaza-4', 1800, 1200, 720, 480)
    },
    {
      id: 'cine-craft-jockey-plaza-5',
      alt: 'Organizador de camisa rosa clara de braços cruzados sorrindo na sala de cinema vazia',
      category: 'eventos',
      subcategory: null,
      categories: ['eventos'],
      eventId: 'cine-craft-jockey-plaza-2026',
      eventName: 'Cine Craft — Outubro Rosa',
      date: '2026-10-24',
      location: 'Cinépolis Jockey Plaza Shopping • Curitiba, PR',
      featured: false,
      media: p('eventos', 'cine-craft-jockey-plaza-5', 1200, 1800, 480, 720)
    },
    {
      id: 'cine-craft-jockey-plaza-6',
      alt: 'Anfitrião sentado na poltrona A3 sorrindo enquanto conversa com a plateia na sessão Cine Craft',
      category: 'eventos',
      subcategory: null,
      categories: ['eventos'],
      eventId: 'cine-craft-jockey-plaza-2026',
      eventName: 'Cine Craft — Outubro Rosa',
      date: '2026-10-24',
      location: 'Cinépolis Jockey Plaza Shopping • Curitiba, PR',
      featured: false,
      media: p('eventos', 'cine-craft-jockey-plaza-6', 1200, 1800, 480, 720)
    }
  ];

  function resolveMedia(media) {
    if (typeof media === 'string') {
      return {
        fullAvif: null,
        fullJpg: media,
        thumbAvif: null,
        thumbJpg: media,
        width: null,
        height: null,
        thumbWidth: null,
        thumbHeight: null
      };
    }
    return media;
  }

  function getPhotoById(id) {
    return PHOTOS.find(function (item) {
      return item.id === id;
    }) || null;
  }

  function getEventById(id) {
    return EVENTS.find(function (ev) {
      return ev.id === id;
    }) || null;
  }

  function filterPhotos(options) {
    var opts = options || {};
    var category = opts.category || 'todos';
    var subcategory = opts.subcategory || 'todos';
    var eventId = opts.eventId || '';

    return PHOTOS.filter(function (photo) {
      var matchesCategory =
        category === 'todos' ||
        photo.category === category ||
        (Array.isArray(photo.categories) && photo.categories.indexOf(category) !== -1);
      var matchesSubcategory =
        !subcategory ||
        subcategory === 'todos' ||
        photo.subcategory === subcategory;
      var matchesEvent = !eventId || photo.eventId === eventId;
      return matchesCategory && matchesSubcategory && matchesEvent;
    });
  }

  function getFeaturedPhotos() {
    return PHOTOS.filter(function (photo) {
      return Boolean(photo.featured);
    });
  }

  function getHeroSlides() {
    return PHOTOS.filter(function (photo) {
      return Boolean(photo.hero);
    });
  }

  function getCategoryCount(categoryId) {
    return filterPhotos({ category: categoryId }).length;
  }

  function getSubcategoryCount(categoryId, subcategoryId) {
    return filterPhotos({ category: categoryId, subcategory: subcategoryId }).length;
  }

  function getEventPhotoCount(eventId) {
    return filterPhotos({ eventId: eventId }).length;
  }

  window.DoisZPortfolio = {
    schemaVersion: 3,
    siteBase: SITE_BASE,
    categories: CATEGORIES,
    events: EVENTS,
    photos: PHOTOS,
    resolveMedia: resolveMedia,
    getPhotoById: getPhotoById,
    getEventById: getEventById,
    filterPhotos: filterPhotos,
    getFeaturedPhotos: getFeaturedPhotos,
    getHeroSlides: getHeroSlides,
    getCategoryCount: getCategoryCount,
    getSubcategoryCount: getSubcategoryCount,
    getEventPhotoCount: getEventPhotoCount
  };
})(window);
