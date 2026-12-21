/**
 * Dois Z Fotografias — Catálogo Centralizado de Portfólio e Eventos
 *
 * Atualizado exclusivamente com as 87 fotografias da seleção oficial.
 * Para adicionar novas fotografias sem alterar os componentes da interface:
 * 1. Salve as imagens na pasta de origem e execute `python3 scripts/optimize-portfolio.py --source "<pasta>" --clean`
 *    (ou adicione diretamente em /assets/portfolio/<categoria>/ nos formatos JPG, JPEG, PNG, WebP ou AVIF).
 * 2. Cadastre o novo item no array `PHOTOS` abaixo com título, descrição, alt,
 *    categoria(s), evento e data.
 * 3. Opcionalmente defina `featured: true` para exibir nos Trabalhos em Destaque da Home.
 */
(function (window) {
  'use strict';

  var CATEGORIES = [
    { id: 'todos', label: 'Todos', description: 'Todas as fotografias selecionadas do portfólio Dois Z.' },
    { id: 'treinos', label: 'Treinos', description: 'Treinos ao ar livre, corrida, ciclismo, patins e preparação esportiva.' },
    { id: 'corridas', label: 'Corridas', description: 'Corridas de rua, largadas, medalhas e premiações no pódio.' },
    { id: 'ensaios', label: 'Ensaios', description: 'Retratos profissionais, posicionamento de marca e ensaios personalizados.' },
    { id: 'eventos', label: 'Eventos', description: 'Cobertura documental de eventos culturais, sociais e celebrações.' },
    { id: 'corporativo', label: 'Corporativo', description: 'Masterclasses, workshops, palestras e documentação de clínicas e empresas.' },
    { id: 'casamentos', label: 'Casamentos', description: 'Cerimônias religiosas, votos e registros espontâneos do grande dia.' },
    { id: 'aniversario-infantil', label: 'Infantil', description: 'Festas infantis, brincadeiras e momentos espontâneos em família.' },
    { id: 'aniversarios', label: 'Aniversários', description: 'Celebrações de adultos, festas de 60 anos e encontros em família.' }
  ];

  var EVENTS = [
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
      category: 'treinos',
      categoryLabel: 'Treinos Esportivos',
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
      category: 'corridas',
      categoryLabel: 'Corridas',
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
      category: 'aniversario-infantil',
      categoryLabel: 'Infantil',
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
      category: 'aniversarios',
      categoryLabel: 'Aniversários & Social',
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
    // =========================================================================
    // CASAMENTO PRISCILA E GIVANILTON (6 fotografias — 14/11/2026)
    // =========================================================================
    {
      id: 'casamento-priscila-e-givanilton-5',
      title: 'O Primeiro Beijo no Altar',
      description: 'Beijo de Priscila e Givanilton no altar durante a cerimônia religiosa, emoldurado por arranjos florais.',
      alt: 'Noivos Priscila e Givanilton se beijando no altar durante cerimônia de casamento religiosa, com buquê de rosas',
      category: 'casamentos',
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
      id: 'casamento-priscila-e-givanilton-4',
      title: 'Abraço de Emoção na Cerimônia',
      description: 'Momento íntimo e emocionante do abraço entre Priscila e Givanilton sob aplausos dos convidados.',
      alt: 'Noiva Priscila sorrindo emocionada durante abraço no noivo Givanilton no altar, com convidados aplaudindo ao fundo',
      category: 'casamentos',
      categories: ['casamentos', 'eventos'],
      eventId: 'casamento-priscila-e-givanilton-2026',
      eventName: 'Casamento Priscila e Givanilton',
      date: '2026-11-14',
      location: 'Curitiba & Região, PR',
      featured: true,
      media: p('casamento', 'casamento-priscila-e-givanilton-4', 1800, 1200, 720, 480)
    },
    {
      id: 'casamento-priscila-e-givanilton-6',
      title: 'Sorrisos no Jardim Após a Cerimônia',
      description: 'Retrato espontâneo de Priscila e Givanilton em área externa cercada por folhagens.',
      alt: 'Retrato externo dos noivos Priscila e Givanilton sorrindo juntos após a cerimônia, emoldurados por folhagens verdes',
      category: 'casamentos',
      categories: ['casamentos', 'eventos'],
      eventId: 'casamento-priscila-e-givanilton-2026',
      eventName: 'Casamento Priscila e Givanilton',
      date: '2026-11-14',
      location: 'Curitiba & Região, PR',
      featured: true,
      media: p('casamento', 'casamento-priscila-e-givanilton-6', 1800, 1200, 720, 480)
    },
    {
      id: 'casamento-priscila-e-givanilton-3',
      title: 'Momento de Oração no Altar',
      description: 'Registro silencioso e devoto dos noivos em oração durante a bênção matrimonial.',
      alt: 'Noivo Givanilton de terno claro e noiva Priscila de vestido branco em oração no altar da igreja',
      category: 'casamentos',
      categories: ['casamentos', 'eventos'],
      eventId: 'casamento-priscila-e-givanilton-2026',
      eventName: 'Casamento Priscila e Givanilton',
      date: '2026-11-14',
      location: 'Curitiba & Região, PR',
      featured: false,
      media: p('casamento', 'casamento-priscila-e-givanilton-3', 1800, 1200, 720, 480)
    },
    {
      id: 'casamento-priscila-e-givanilton-2',
      title: 'Troca de Olhares no Altar',
      description: 'Cúmplices e sorridentes, os noivos compartilham os votos diante do altar.',
      alt: 'Priscila e Givanilton trocando olhares sorridentes durante os votos na igreja com vitral ao fundo',
      category: 'casamentos',
      categories: ['casamentos', 'eventos'],
      eventId: 'casamento-priscila-e-givanilton-2026',
      eventName: 'Casamento Priscila e Givanilton',
      date: '2026-11-14',
      location: 'Curitiba & Região, PR',
      featured: false,
      media: p('casamento', 'casamento-priscila-e-givanilton-2', 1200, 1800, 480, 720)
    },
    {
      id: 'casamento-priscila-e-givanilton-1',
      title: 'Selfie Descontraída com o Celebrante',
      description: 'Registro leve e bem-humorado dos noivos posando para selfie com o celebrante após a cerimônia.',
      alt: 'Celebrante fazendo selfie sorridente com os noivos Priscila e Givanilton em jardim externo',
      category: 'casamentos',
      categories: ['casamentos', 'eventos'],
      eventId: 'casamento-priscila-e-givanilton-2026',
      eventName: 'Casamento Priscila e Givanilton',
      date: '2026-11-14',
      location: 'Curitiba & Região, PR',
      featured: false,
      media: p('casamento', 'casamento-priscila-e-givanilton-1', 1200, 1800, 480, 720)
    },

    // =========================================================================
    // ENSAIOS — ARQUITETA NICOLE (11 fotografias — 04/07/2026)
    // =========================================================================
    {
      id: 'arquiteta-nicole-5',
      title: 'Projetos e Presença no Estúdio',
      description: 'Arquiteta Nicole apoiada sobre bancada com plantas arquitetônicas em ambiente minimalista.',
      alt: 'Arquiteta Nicole sorridente com blazer azul-marinho e plantas baixas sobre bancada de estúdio',
      category: 'ensaios',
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
      id: 'arquiteta-nicole-1',
      title: 'Leveza Entre Plantas Baixas',
      description: 'Retrato editorial descontraído sentada no tapete do ambiente com projetos espalhados à frente.',
      alt: 'Arquiteta Nicole sorrindo sentada no tapete com projetos arquitetônicos no chão',
      category: 'ensaios',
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
      title: 'Retrato Editorial na Poltrona',
      description: 'Composição acolhedora em luz natural valorizando sofisticação e proximidade.',
      alt: 'Retrato vertical da arquiteta Nicole sentada em poltrona verde-oliva com blazer azul-marinho',
      category: 'ensaios',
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
      title: 'Retrato em Luz Suave',
      description: 'Expressão natural e confiante em close editorial para identidade visual profissional.',
      alt: 'Close vertical da arquiteta Nicole sorrindo em luz natural suave',
      category: 'ensaios',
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
      title: 'Capacete na Escadaria de Mármore',
      description: 'Transição simbólica entre o conceito em escritório e a vivência prática no canteiro de obras.',
      alt: 'Arquiteta Nicole sentada em escadaria de mármore com conjunto bordô e capacete de obra branco',
      category: 'ensaios',
      categories: ['ensaios'],
      eventId: 'ensaio-arquiteta-nicole-2026',
      eventName: 'Ensaio Profissional — Arquiteta Nicole',
      date: '2026-07-04',
      location: 'Curitiba, PR',
      featured: true,
      media: p('ensaios', 'arquiteta-nicole-4', 1200, 1800, 480, 720)
    },
    {
      id: 'arquiteta-nicole-6',
      title: 'Elegância em Ambiente Residencial',
      description: 'Retrato em tons quentes em frente à sala de jantar assinada com estética contemporânea.',
      alt: 'Arquiteta Nicole sorrindo com vestido camisero bordô em ambiente residencial contemporâneo',
      category: 'ensaios',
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
      title: 'Conferência de Medidas em Obra',
      description: 'Registro autêntico da arquiteta utilizando trena e capacete de segurança durante vistoria.',
      alt: 'Arquiteta Nicole de capacete branco e camisa social medindo pontos elétricos na obra com trena',
      category: 'ensaios',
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
      title: 'Retrato no Canteiro de Obras',
      description: 'Naturalidade e segurança no acompanhamento técnico da execução arquitetônica.',
      alt: 'Arquiteta Nicole de camisa branca sorrindo no interior de obra em construção',
      category: 'ensaios',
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
      title: 'Precisão no Detalhamento',
      description: 'Concentração ao conferir medidas em painel de madeira durante visita técnica.',
      alt: 'Arquiteta Nicole de capacete branco medindo estrutura de madeira com trena amarela',
      category: 'ensaios',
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
      title: 'Textura de Concreto e Minimalismo',
      description: 'Enquadramento panorâmico diante de parede em cimento queimado segurando o capacete de obra.',
      alt: 'Plano aberto da arquiteta Nicole apoiada em parede de concreto aparente segurando capacete branco',
      category: 'ensaios',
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
      title: 'Diante da Fachada em Construção',
      description: 'Retrato externo valorizando a arquitetura moderna em andamento ao fundo.',
      alt: 'Arquiteta Nicole com capacete branco caminhando diante de fachada residencial em fase de acabamento',
      category: 'ensaios',
      categories: ['ensaios'],
      eventId: 'ensaio-arquiteta-nicole-2026',
      eventName: 'Ensaio Profissional — Arquiteta Nicole',
      date: '2026-07-04',
      location: 'Curitiba, PR',
      featured: false,
      media: p('ensaios', 'arquiteta-nicole-11', 1200, 1800, 480, 720)
    },

    // =========================================================================
    // ESPORTIVO / CORRIDAS — TREINO PARQUE NÁUTICO (16 fotos — 12/12/2026)
    // =========================================================================
    {
      id: 'treino-parque-nautico-7',
      title: 'Passada Firme Sob a Copada Verde',
      description: 'Corredora em ritmo intenso na pista do Parque Náutico com o lago ao fundo.',
      alt: 'Corredora de boné vermelho e top branco em plena passada na pista do Parque Náutico em Curitiba',
      category: 'treinos',
      categories: ['treinos'],
      eventId: 'treino-parque-nautico-2026',
      eventName: 'Treino Esportivo — Parque Náutico',
      date: '2026-12-12',
      location: 'Parque Náutico • Curitiba, PR',
      featured: true,
      media: p('esportivo', 'treino-parque-nautico-7', 1200, 1800, 480, 720)
    },
    {
      id: 'treino-parque-nautico-16',
      title: 'Energia e Comemoração no Pedal',
      description: 'Ciclista celebra o ritmo do treino erguendo o punho fechado à beira do lago.',
      alt: 'Ciclista com capacete escuro e bicicleta de estrada comemorando durante treino no Parque Náutico',
      category: 'treinos',
      categories: ['treinos'],
      eventId: 'treino-parque-nautico-2026',
      eventName: 'Treino Esportivo — Parque Náutico',
      date: '2026-12-12',
      location: 'Parque Náutico • Curitiba, PR',
      featured: false,
      media: p('esportivo', 'treino-parque-nautico-16', 1200, 1800, 480, 720)
    },
    {
      id: 'treino-parque-nautico-11',
      title: 'Corrida Matinal com Companheiro de Quatro Patas',
      description: 'Atleta correndo em sincronia com seu cãozinho salsicha na pista do Parque Náutico.',
      alt: 'Homem correndo na pista do Parque Náutico acompanhado de seu cachorro dachshund na guia',
      category: 'treinos',
      categories: ['treinos'],
      eventId: 'treino-parque-nautico-2026',
      eventName: 'Treino Esportivo — Parque Náutico',
      date: '2026-12-12',
      location: 'Parque Náutico • Curitiba, PR',
      featured: true,
      media: p('esportivo', 'treino-parque-nautico-11', 1202, 1800, 481, 720)
    },
    {
      id: 'treino-parque-nautico-1',
      title: 'Ritmo Matinal Sob os Ipês',
      description: 'Corredor de preto em fase aérea da passada diante das árvores floridas do parque.',
      alt: 'Atleta masculino correndo de conjunto preto na pista do Parque Náutico sob árvores floridas',
      category: 'treinos',
      categories: ['treinos'],
      eventId: 'treino-parque-nautico-2026',
      eventName: 'Treino Esportivo — Parque Náutico',
      date: '2026-12-12',
      location: 'Parque Náutico • Curitiba, PR',
      featured: false,
      media: p('esportivo', 'treino-parque-nautico-1', 1200, 1800, 480, 720)
    },
    {
      id: 'treino-parque-nautico-2',
      title: 'Treino de Corrida à Beira do Lago',
      description: 'Atleta mantém a cadência pela pista avermelhada com o espelho d’água ao fundo.',
      alt: 'Corredora de boné bege em treino matinal na pista do Parque Náutico',
      category: 'treinos',
      categories: ['treinos'],
      eventId: 'treino-parque-nautico-2026',
      eventName: 'Treino Esportivo — Parque Náutico',
      date: '2026-12-12',
      location: 'Parque Náutico • Curitiba, PR',
      featured: false,
      media: p('esportivo', 'treino-parque-nautico-2', 1200, 1800, 480, 720)
    },
    {
      id: 'treino-parque-nautico-3',
      title: 'Perfil de Velocidade na Pista',
      description: 'Enquadramento lateral evidenciando amplitude da passada e foco no percurso.',
      alt: 'Perfil de jovem corredor em movimento rápido diante do lago do Parque Náutico',
      category: 'treinos',
      categories: ['treinos'],
      eventId: 'treino-parque-nautico-2026',
      eventName: 'Treino Esportivo — Parque Náutico',
      date: '2026-12-12',
      location: 'Parque Náutico • Curitiba, PR',
      featured: false,
      media: p('esportivo', 'treino-parque-nautico-3', 1200, 1800, 480, 720)
    },
    {
      id: 'treino-parque-nautico-4',
      title: 'Deslize Sobre Rodas no Parque',
      description: 'Patinadora inline aproveita a manhã ao ar livre com leveza e sorriso.',
      alt: 'Mulher patinando sobre patins inline na pista do Parque Náutico olhando sorridente para o lado',
      category: 'treinos',
      categories: ['treinos'],
      eventId: 'treino-parque-nautico-2026',
      eventName: 'Treino Esportivo — Parque Náutico',
      date: '2026-12-12',
      location: 'Parque Náutico • Curitiba, PR',
      featured: false,
      media: p('esportivo', 'treino-parque-nautico-4', 1200, 1800, 480, 720)
    },
    {
      id: 'treino-parque-nautico-5',
      title: 'Ciclismo de Manhã no Circuito',
      description: 'Ciclista equipado em treino contínuo na pista asfaltada do parque.',
      alt: 'Ciclista de camisa verde-limão e capacete pedalando em bicicleta preta no Parque Náutico',
      category: 'treinos',
      categories: ['treinos'],
      eventId: 'treino-parque-nautico-2026',
      eventName: 'Treino Esportivo — Parque Náutico',
      date: '2026-12-12',
      location: 'Parque Náutico • Curitiba, PR',
      featured: false,
      media: p('esportivo', 'treino-parque-nautico-5', 1200, 1800, 480, 720)
    },
    {
      id: 'treino-parque-nautico-6',
      title: 'Foco e Disciplina na Corrida',
      description: 'Movimento fluido capturado em alta velocidade de obturador durante o treino.',
      alt: 'Corredora de conjunto esportivo preto em movimento pela pista do Parque Náutico',
      category: 'treinos',
      categories: ['treinos'],
      eventId: 'treino-parque-nautico-2026',
      eventName: 'Treino Esportivo — Parque Náutico',
      date: '2026-12-12',
      location: 'Parque Náutico • Curitiba, PR',
      featured: false,
      media: p('esportivo', 'treino-parque-nautico-6', 1200, 1800, 480, 720)
    },
    {
      id: 'treino-parque-nautico-8',
      title: 'Sorriso Leve Entre Séries',
      description: 'Corredora em conjunto azul-marinho desfrutando o percurso arborizado.',
      alt: 'Atleta sorridente de boné azul-marinho correndo pela pista do Parque Náutico',
      category: 'treinos',
      categories: ['treinos'],
      eventId: 'treino-parque-nautico-2026',
      eventName: 'Treino Esportivo — Parque Náutico',
      date: '2026-12-12',
      location: 'Parque Náutico • Curitiba, PR',
      featured: false,
      media: p('esportivo', 'treino-parque-nautico-8', 1200, 1800, 480, 720)
    },
    {
      id: 'treino-parque-nautico-9',
      title: 'Alegria Pós-Treino na Pista',
      description: 'Atleta de corta-vento azul caminha sorridente após completar a sessão.',
      alt: 'Mulher com jaqueta corta-vento azul sorrindo espontaneamente no Parque Náutico',
      category: 'treinos',
      categories: ['treinos'],
      eventId: 'treino-parque-nautico-2026',
      eventName: 'Treino Esportivo — Parque Náutico',
      date: '2026-12-12',
      location: 'Parque Náutico • Curitiba, PR',
      featured: false,
      media: p('esportivo', 'treino-parque-nautico-9', 1200, 1800, 480, 720)
    },
    {
      id: 'treino-parque-nautico-10',
      title: 'Hidratação em Movimento',
      description: 'Corredora com óculos espelhados e garrafa flexível mantém o ritmo à beira da água.',
      alt: 'Corredora de óculos esportivos azuis segurando garrafinha durante corrida no Parque Náutico',
      category: 'treinos',
      categories: ['treinos'],
      eventId: 'treino-parque-nautico-2026',
      eventName: 'Treino Esportivo — Parque Náutico',
      date: '2026-12-12',
      location: 'Parque Náutico • Curitiba, PR',
      featured: false,
      media: p('esportivo', 'treino-parque-nautico-10', 1200, 1800, 480, 720)
    },
    {
      id: 'treino-parque-nautico-12',
      title: 'Descontração Entre Amigas no Treino',
      description: 'Risada espontânea na recuperação após o esforço no circuito.',
      alt: 'Mulher sorrindo espontaneamente após série de corrida no Parque Náutico',
      category: 'treinos',
      categories: ['treinos'],
      eventId: 'treino-parque-nautico-2026',
      eventName: 'Treino Esportivo — Parque Náutico',
      date: '2026-12-12',
      location: 'Parque Náutico • Curitiba, PR',
      featured: false,
      media: p('esportivo', 'treino-parque-nautico-12', 1200, 1800, 480, 720)
    },
    {
      id: 'treino-parque-nautico-13',
      title: 'Mobilidade Urbana Sobre Patinete',
      description: 'Jovens dividem patinete elétrico sorrindo pela ciclovia do parque.',
      alt: 'Dois jovens andando de patinete elétrico na pista do Parque Náutico cercados por árvores',
      category: 'treinos',
      categories: ['treinos'],
      eventId: 'treino-parque-nautico-2026',
      eventName: 'Treino Esportivo — Parque Náutico',
      date: '2026-12-12',
      location: 'Parque Náutico • Curitiba, PR',
      featured: false,
      media: p('esportivo', 'treino-parque-nautico-13', 1196, 1800, 478, 720)
    },
    {
      id: 'treino-parque-nautico-14',
      title: 'Liberdade Sem as Mãos na Bicicleta',
      description: 'Ciclista abre os braços em gesto de pura alegria e vitalidade sobre a bike.',
      alt: 'Ciclista sorridente abrindo os braços em comemoração sobre bicicleta cinza no Parque Náutico',
      category: 'treinos',
      categories: ['treinos'],
      eventId: 'treino-parque-nautico-2026',
      eventName: 'Treino Esportivo — Parque Náutico',
      date: '2026-12-12',
      location: 'Parque Náutico • Curitiba, PR',
      featured: false,
      media: p('esportivo', 'treino-parque-nautico-14', 1200, 1800, 480, 720)
    },
    {
      id: 'treino-parque-nautico-15',
      title: 'Cadência na Speed',
      description: 'Ciclista de camisa azul concentra-se na cadência durante treino de resistência.',
      alt: 'Ciclista de camisa azul e óculos esportivos brancos pedalando bicicleta de estrada no parque',
      category: 'treinos',
      categories: ['treinos'],
      eventId: 'treino-parque-nautico-2026',
      eventName: 'Treino Esportivo — Parque Náutico',
      date: '2026-12-12',
      location: 'Parque Náutico • Curitiba, PR',
      featured: false,
      media: p('esportivo', 'treino-parque-nautico-15', 1200, 1800, 480, 720)
    },

    // =========================================================================
    // ESPORTIVO / CORRIDAS — 5ª CORRIDA DO BOPE (10 fotos — 01/11/2026)
    // =========================================================================
    {
      id: 'corrida-bope-2',
      title: 'Prontidão e Presença na Largada',
      description: 'Atleta de número 592 posa com equipe tática alinhada ao fundo antes da prova.',
      alt: 'Corredor de braços cruzados com camisa do BOPE e equipe tática alinhada ao fundo',
      category: 'corridas',
      categories: ['corridas'],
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
      id: 'corrida-bope-6',
      title: 'Medalha Conquistada no Gramado do BOPE',
      description: 'Atletas exibem as medalhas da 5ª Corrida do BOPE com o letreiro no morro ao fundo.',
      alt: 'Dois corredores sorridentes exibindo medalhas da 5ª Corrida do BOPE com o letreiro BOPE ao fundo',
      category: 'corridas',
      categories: ['corridas'],
      eventId: 'corrida-bope-2026',
      eventName: '5ª Corrida do BOPE — Vá e Vença',
      date: '2026-11-01',
      location: 'Curitiba, PR',
      featured: true,
      media: p('esportivo', 'corrida-bope-6', 1200, 1800, 480, 720)
    },
    {
      id: 'corrida-bope-4',
      title: 'Retrato Individual Junto ao Painel',
      description: 'Corredor em destaque entre o veículo blindado e o banner oficial do evento.',
      alt: 'Corredor de boné laranja e camiseta manga longa do BOPE posando entre o blindado e o painel da prova',
      category: 'corridas',
      categories: ['corridas'],
      eventId: 'corrida-bope-2026',
      eventName: '5ª Corrida do BOPE — Vá e Vença',
      date: '2026-11-01',
      location: 'Curitiba, PR',
      featured: false,
      media: p('esportivo', 'corrida-bope-4', 1800, 1200, 720, 480)
    },
    {
      id: 'corrida-bope-5',
      title: 'Foco Antes da Largada',
      description: 'Dois atletas em pose firme diante do painel principal da 5ª Corrida do BOPE.',
      alt: 'Dois corredores de braços cruzados com números de peito 508 e 22 diante do painel da 5ª Corrida do BOPE',
      category: 'corridas',
      categories: ['corridas'],
      eventId: 'corrida-bope-2026',
      eventName: '5ª Corrida do BOPE — Vá e Vença',
      date: '2026-11-01',
      location: 'Curitiba, PR',
      featured: false,
      media: p('esportivo', 'corrida-bope-5', 1800, 1200, 720, 480)
    },
    {
      id: 'corrida-bope-8',
      title: 'Descanso e Celebração no Gramado',
      description: 'Dupla de atletas descontraindo na grama após completar o percurso com medalhas no peito.',
      alt: 'Homem e mulher corredores descansando na grama com medalhas da 5ª Corrida do BOPE',
      category: 'corridas',
      categories: ['corridas'],
      eventId: 'corrida-bope-2026',
      eventName: '5ª Corrida do BOPE — Vá e Vença',
      date: '2026-11-01',
      location: 'Curitiba, PR',
      featured: false,
      media: p('esportivo', 'corrida-bope-8', 1200, 1800, 480, 720)
    },
    {
      id: 'corrida-bope-9',
      title: 'Energia e Comemoração Entre Amigas',
      description: 'Trio de corredoras celebrando a chegada com braços erguidos e medalhas.',
      alt: 'Três corredoras sorridentes comemorando com braços erguidos no gramado da 5ª Corrida do BOPE',
      category: 'corridas',
      categories: ['corridas'],
      eventId: 'corrida-bope-2026',
      eventName: '5ª Corrida do BOPE — Vá e Vença',
      date: '2026-11-01',
      location: 'Curitiba, PR',
      featured: false,
      media: p('esportivo', 'corrida-bope-9', 1200, 1800, 480, 720)
    },
    {
      id: 'corrida-bope-10',
      title: 'Orgulho Pós-Prova com Medalha',
      description: 'Corredora celebra a conclusão da prova exibindo a medalha oficial no campo do batalhão.',
      alt: 'Atleta sorridente de óculos escuros exibindo a medalha da 5ª Corrida do BOPE 2026',
      category: 'corridas',
      categories: ['corridas'],
      eventId: 'corrida-bope-2026',
      eventName: '5ª Corrida do BOPE — Vá e Vença',
      date: '2026-11-01',
      location: 'Curitiba, PR',
      featured: false,
      media: p('esportivo', 'corrida-bope-10', 1800, 1200, 720, 480)
    },
    {
      id: 'corrida-bope-11',
      title: 'Retrato na Viatura Clássica da Polícia',
      description: 'Corredora sentada no capô do Fusca histórico da Polícia Militar exibindo a medalha conquistada.',
      alt: 'Corredora sentada no para-choque do Fusca clássico da Polícia do Paraná segurando sua medalha do BOPE',
      category: 'corridas',
      categories: ['corridas'],
      eventId: 'corrida-bope-2026',
      eventName: '5ª Corrida do BOPE — Vá e Vença',
      date: '2026-11-01',
      location: 'Curitiba, PR',
      featured: false,
      media: p('esportivo', 'corrida-bope-11', 1200, 1800, 480, 720)
    },
    {
      id: 'corrida-bope-12',
      title: 'Campeã dos 10 km Geral Feminino',
      description: 'Vencedora posa sorridente com o troféu de 1º Lugar Geral — 10 km no palco de premiação.',
      alt: 'Atleta campeã sorrindo com troféu de 1º lugar geral 10 km da 5ª Corrida do BOPE',
      category: 'corridas',
      categories: ['corridas'],
      eventId: 'corrida-bope-2026',
      eventName: '5ª Corrida do BOPE — Vá e Vença',
      date: '2026-11-01',
      location: 'Curitiba, PR',
      featured: false,
      media: p('esportivo', 'corrida-bope-12', 1200, 1800, 480, 720)
    },
    {
      id: 'corrida-bope-15',
      title: 'Premiação Categoria Militar Masculino',
      description: 'Atleta Rodrigo (nº 148) posa com o troféu da categoria Geral Militar — 10 km.',
      alt: 'Corredor Rodrigo nº 148 posando com troféu da 5ª Corrida do BOPE no pódio',
      category: 'corridas',
      categories: ['corridas'],
      eventId: 'corrida-bope-2026',
      eventName: '5ª Corrida do BOPE — Vá e Vença',
      date: '2026-11-01',
      location: 'Curitiba, PR',
      featured: false,
      media: p('esportivo', 'corrida-bope-15', 1200, 1800, 480, 720)
    },

    // =========================================================================
    // CORPORATIVO — 1ª MASTERCLASS DRA. GÉSSICA THOMAS (15 fotos — 30/10/2026)
    // =========================================================================
    {
      id: 'gessica-thomas-47',
      title: 'Palestra de Abertura da Masterclass',
      description: 'Dra. Géssica Thomas conduzindo a apresentação teórica com dinamismo e presença de palco.',
      alt: 'Dra. Géssica Thomas apresentando com passador de slides durante a 1ª Masterclass de Preenchimento Labial',
      category: 'corporativo',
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
      id: 'gessica-thomas-157',
      title: 'Avaliação e Registro em Tempo Real',
      description: 'Aluna, mentora e paciente observam juntas os detalhes estéticos do resultado.',
      alt: 'Dra. Géssica Thomas e aluna analisando resultado clínico pelo celular com a paciente',
      category: 'corporativo',
      categories: ['corporativo', 'eventos'],
      eventId: 'masterclass-gessica-thomas-2026',
      eventName: '1ª Masterclass — Preenchimento Labial e Anestesia',
      date: '2026-10-30',
      location: 'Clínica Dra. Géssica Thomas • Curitiba, PR',
      featured: false,
      media: p('corporativo', 'gessica-thomas-157', 1800, 1200, 720, 480)
    },
    {
      id: 'gessica-thomas-100',
      title: 'Prática Clínica em Alta Precisão',
      description: 'Registro aproximado da execução técnica durante demonstração prática na clínica.',
      alt: 'Procedimento clínico de precisão sendo realizado pela Dra. Géssica Thomas durante aula prática',
      category: 'corporativo',
      categories: ['corporativo', 'eventos'],
      eventId: 'masterclass-gessica-thomas-2026',
      eventName: '1ª Masterclass — Preenchimento Labial e Anestesia',
      date: '2026-10-30',
      location: 'Clínica Dra. Géssica Thomas • Curitiba, PR',
      featured: false,
      media: p('corporativo', 'gessica-thomas-100', 1800, 1200, 720, 480)
    },
    {
      id: 'gessica-thomas-191',
      title: 'Concentração no Atendimento Prático',
      description: 'Retrato vertical focado na expressão concentrada durante a etapa prática da mentoria.',
      alt: 'Retrato da Dra. Géssica Thomas concentrada durante atendimento prático na masterclass',
      category: 'corporativo',
      categories: ['corporativo', 'eventos'],
      eventId: 'masterclass-gessica-thomas-2026',
      eventName: '1ª Masterclass — Preenchimento Labial e Anestesia',
      date: '2026-10-30',
      location: 'Clínica Dra. Géssica Thomas • Curitiba, PR',
      featured: false,
      media: p('corporativo', 'gessica-thomas-191', 1200, 1800, 480, 720)
    },
    {
      id: 'gessica-thomas-34',
      title: 'Atenção e Engajamento em Sala',
      description: 'Participante acompanha atentamente a explanação teórica na mesa da clínica.',
      alt: 'Aluna atenta à aula teórica da 1ª Masterclass sentada à mesa de estudos',
      category: 'corporativo',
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
      title: 'Olhar Atento ao Conteúdo',
      description: 'Registro em profundidade de campo suave capturando a troca de conhecimento.',
      alt: 'Participante sorrindo levemente enquanto acompanha a apresentação da masterclass',
      category: 'corporativo',
      categories: ['corporativo', 'eventos'],
      eventId: 'masterclass-gessica-thomas-2026',
      eventName: '1ª Masterclass — Preenchimento Labial e Anestesia',
      date: '2026-10-30',
      location: 'Clínica Dra. Géssica Thomas • Curitiba, PR',
      featured: false,
      media: p('corporativo', 'gessica-thomas-35', 1200, 1800, 480, 720)
    },
    {
      id: 'gessica-thomas-64',
      title: 'Bastidores da Produção Audiovisual',
      description: 'Dra. Géssica Thomas nos bastidores enquanto equipe registra conteúdo institucional.',
      alt: 'Dra. Géssica Thomas conversando nos bastidores enquanto equipe capta imagens em smartphone',
      category: 'corporativo',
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
      title: 'Perfil e Bastidores do Evento',
      description: 'Preparação e diálogo antes da entrada em consultório para o módulo prático.',
      alt: 'Retrato de perfil da Dra. Géssica Thomas em diálogo antes da etapa prática do curso',
      category: 'corporativo',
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
      title: 'Sorriso ao Ver o Resultado no Espelho',
      description: 'Espontaneidade e satisfação da paciente ao conferir o procedimento no espelho.',
      alt: 'Paciente sorrindo diante do espelho enquanto conversa com a Dra. Géssica Thomas',
      category: 'corporativo',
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
      title: 'Avaliação Anatômica Detalhada',
      description: 'Demonstração guiada de marcação e planejamento anatômico facial.',
      alt: 'Dra. Géssica Thomas realizando avaliação labial detalhada junto à paciente',
      category: 'corporativo',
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
      title: 'Mentoria Próxima e Acolhedora',
      description: 'Explicação passo a passo com leveza e atenção individualizada.',
      alt: 'Dra. Géssica Thomas sorrindo enquanto orienta atendimento clínico na masterclass',
      category: 'corporativo',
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
      title: 'Documentação Clínica Fotográfica',
      description: 'Registro fotográfico de antes e depois em ambiente controlado da clínica.',
      alt: 'Dra. Géssica Thomas fotografando ângulo clínico de avaliação labial',
      category: 'corporativo',
      categories: ['corporativo', 'eventos'],
      eventId: 'masterclass-gessica-thomas-2026',
      eventName: '1ª Masterclass — Preenchimento Labial e Anestesia',
      date: '2026-10-30',
      location: 'Clínica Dra. Géssica Thomas • Curitiba, PR',
      featured: false,
      media: p('corporativo', 'gessica-thomas-85', 1800, 1310, 720, 524)
    },
    {
      id: 'gessica-thomas-108',
      title: 'Paramentação e Olhar de Aprendizado',
      description: 'Aluna paramentada acompanha cada etapa do procedimento com entusiasmo.',
      alt: 'Aluna paramentada com jaleco e máscara observando demonstração clínica',
      category: 'corporativo',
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
      title: 'Análise de Simetria em Tela',
      description: 'Revisão conjunta de detalhes anatômicos diretamente na imagem de referência.',
      alt: 'Equipe e aluna analisando fotografia de detalhe labial na tela do smartphone',
      category: 'corporativo',
      categories: ['corporativo', 'eventos'],
      eventId: 'masterclass-gessica-thomas-2026',
      eventName: '1ª Masterclass — Preenchimento Labial e Anestesia',
      date: '2026-10-30',
      location: 'Clínica Dra. Géssica Thomas • Curitiba, PR',
      featured: false,
      media: p('corporativo', 'gessica-thomas-155', 1200, 1800, 480, 720)
    },
    {
      id: 'gessica-thomas-163',
      title: 'Cumplicidade e Alegria nos Bastidores',
      description: 'Momento espontâneo de riso e celebração entre alunas após a prática.',
      alt: 'Duas participantes sorrindo nos bastidores da 1ª Masterclass em frente ao espelho da clínica',
      category: 'corporativo',
      categories: ['corporativo', 'eventos'],
      eventId: 'masterclass-gessica-thomas-2026',
      eventName: '1ª Masterclass — Preenchimento Labial e Anestesia',
      date: '2026-10-30',
      location: 'Clínica Dra. Géssica Thomas • Curitiba, PR',
      featured: false,
      media: p('corporativo', 'gessica-thomas-163', 1800, 1200, 720, 480)
    },

    // =========================================================================
    // EVENTOS — CINE CRAFT OUTUBRO ROSA JOCKEY PLAZA (6 fotos — 24/10/2026)
    // =========================================================================
    {
      id: 'cine-craft-jockey-plaza-4',
      title: 'Mantas de Crochê na Sala de Cinema',
      description: 'Alegria ao apresentar a produção coletiva de quadradinhos de crochê cor-de-rosa no evento Outubro Rosa.',
      alt: 'Participante sorrindo na poltrona do Cinépolis Jockey Plaza segurando pilhas de quadradinhos de crochê rosa',
      category: 'eventos',
      categories: ['eventos'],
      eventId: 'cine-craft-jockey-plaza-2026',
      eventName: 'Cine Craft — Outubro Rosa',
      date: '2026-10-24',
      location: 'Cinépolis Jockey Plaza Shopping • Curitiba, PR',
      featured: true,
      media: p('eventos', 'cine-craft-jockey-plaza-4', 1800, 1200, 720, 480)
    },
    {
      id: 'cine-craft-jockey-plaza-1',
      title: 'Troca de Pontos e Acolhimento',
      description: 'Demonstração próxima de crochê nas poltronas VIP durante a sessão Cine Craft.',
      alt: 'Instrutor ensinando ponto de crochê com linha rosa para participante sentada na sala de cinema',
      category: 'eventos',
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
      title: 'Entre Pipoca, Fios e Amizade',
      description: 'Duas participantes unem aprendizado manual e leveza durante o encontro no Jockey Plaza.',
      alt: 'Duas mulheres tricotando crochê cor-de-rosa juntas na poltrona da sala de cinema',
      category: 'eventos',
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
      title: 'Peça Concluída com Sorriso',
      description: 'Participante exibe orgulhosa o quadrado de crochê rosa finalizado durante a oficina.',
      alt: 'Mulher de óculos sorrindo enquanto exibe peça de crochê cor-de-rosa na poltrona do cinema',
      category: 'eventos',
      categories: ['eventos'],
      eventId: 'cine-craft-jockey-plaza-2026',
      eventName: 'Cine Craft — Outubro Rosa',
      date: '2026-10-24',
      location: 'Cinépolis Jockey Plaza Shopping • Curitiba, PR',
      featured: false,
      media: p('eventos', 'cine-craft-jockey-plaza-3', 1237, 1800, 494, 720)
    },
    {
      id: 'cine-craft-jockey-plaza-5',
      title: 'Retrato do Anfitrião na Sala VIP',
      description: 'Registro editorial antes da chegada do público na sala iluminada do Cinépolis.',
      alt: 'Organizador de camisa rosa clara de braços cruzados sorrindo na sala de cinema vazia',
      category: 'eventos',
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
      title: 'Condução e Acolhimento ao Público',
      description: 'Interação descontraída durante o evento Cine Craft Outubro Rosa.',
      alt: 'Anfitrião sentado na poltrona A3 sorrindo enquanto conversa com a plateia na sessão Cine Craft',
      category: 'eventos',
      categories: ['eventos'],
      eventId: 'cine-craft-jockey-plaza-2026',
      eventName: 'Cine Craft — Outubro Rosa',
      date: '2026-10-24',
      location: 'Cinépolis Jockey Plaza Shopping • Curitiba, PR',
      featured: false,
      media: p('eventos', 'cine-craft-jockey-plaza-6', 1200, 1800, 480, 720)
    },

    // =========================================================================
    // ANIVERSÁRIO INFANTIL — MARIANA 3 ANOS (14 fotos — 16/08/2026)
    // =========================================================================
    {
      id: 'mariana-3-anos-56',
      title: 'Família Reunida Junto ao Bolo',
      description: 'Mariana cercada pelo carinho da família na mesa decorada de seu aniversário de 3 anos.',
      alt: 'Aniversariante Mariana de 3 anos no colo da mãe com familiares ao redor do bolo rosa decorado com flores',
      category: 'aniversario-infantil',
      categories: ['aniversario-infantil', 'eventos'],
      eventId: 'aniversario-mariana-3-anos-2026',
      eventName: 'Aniversário Mariana — 3 Anos',
      date: '2026-08-16',
      location: 'Curitiba & Região, PR',
      featured: false,
      media: p('aniversario', 'mariana-3-anos-56', 1800, 1258, 720, 503)
    },
    {
      id: 'mariana-3-anos-169',
      title: 'Abraço Apertado de Mãe e Filha',
      description: 'Afeto puro capturado em retrato espontâneo entre mãe e filha durante a festa.',
      alt: 'Mariana abraçando forte o rosto da mãe em retrato cheio de carinho na festa de 3 anos',
      category: 'aniversario-infantil',
      categories: ['aniversario-infantil', 'eventos'],
      eventId: 'aniversario-mariana-3-anos-2026',
      eventName: 'Aniversário Mariana — 3 Anos',
      date: '2026-08-16',
      location: 'Curitiba & Região, PR',
      featured: false,
      media: p('aniversario', 'mariana-3-anos-169', 1200, 1800, 480, 720)
    },
    {
      id: 'mariana-3-anos-68',
      title: 'Retrato com o Número Luminoso',
      description: 'Sorriso radiante da aniversariante sentada em frente ao letreiro luminoso de 3 anos.',
      alt: 'Mariana sorrindo sentada em frente ao número 3 luminoso na decoração de sua festa infantil',
      category: 'aniversario-infantil',
      categories: ['aniversario-infantil', 'eventos'],
      eventId: 'aniversario-mariana-3-anos-2026',
      eventName: 'Aniversário Mariana — 3 Anos',
      date: '2026-08-16',
      location: 'Curitiba & Região, PR',
      featured: false,
      media: p('aniversario', 'mariana-3-anos-68', 1286, 1800, 514, 720)
    },
    {
      id: 'mariana-3-anos-7',
      title: 'Sorriso Espontâneo de Convidado',
      description: 'Retrato leve e expressivo de pequeno convidado aproveitando a comemoração.',
      alt: 'Menino de cabelos cacheados sorrindo com camiseta ilustrada durante festa infantil',
      category: 'aniversario-infantil',
      categories: ['aniversario-infantil', 'eventos'],
      eventId: 'aniversario-mariana-3-anos-2026',
      eventName: 'Aniversário Mariana — 3 Anos',
      date: '2026-08-16',
      location: 'Curitiba & Região, PR',
      featured: false,
      media: p('aniversario', 'mariana-3-anos-7', 1200, 1800, 480, 720)
    },
    {
      id: 'mariana-3-anos-52',
      title: 'Colo de Mãe na Mesa do Bolo',
      description: 'Três gerações e laços de carinho celebrando juntos os 3 anos da Mariana.',
      alt: 'Mãe segurando Mariana no colo ao lado de familiar e do bolo cor-de-rosa de aniversário',
      category: 'aniversario-infantil',
      categories: ['aniversario-infantil', 'eventos'],
      eventId: 'aniversario-mariana-3-anos-2026',
      eventName: 'Aniversário Mariana — 3 Anos',
      date: '2026-08-16',
      location: 'Curitiba & Região, PR',
      featured: false,
      media: p('aniversario', 'mariana-3-anos-52', 1200, 1800, 480, 720)
    },
    {
      id: 'mariana-3-anos-62',
      title: 'Alegria Entre Balões e Afeto',
      description: 'Sorrisos de mãe e filha em frente ao painel temático da festa.',
      alt: 'Mãe e filha sorrindo juntas em retrato vertical diante de balões cor-de-rosa e painel ilustrado',
      category: 'aniversario-infantil',
      categories: ['aniversario-infantil', 'eventos'],
      eventId: 'aniversario-mariana-3-anos-2026',
      eventName: 'Aniversário Mariana — 3 Anos',
      date: '2026-08-16',
      location: 'Curitiba & Região, PR',
      featured: false,
      media: p('aniversario', 'mariana-3-anos-62', 1458, 1800, 583, 720)
    },
    {
      id: 'mariana-3-anos-64',
      title: 'Um Olhar Cheio de Curiosidade',
      description: 'Registro espontâneo da aniversariante observando o movimento da festa.',
      alt: 'Menina olhando curiosa para o alto ao lado do número 3 luminoso e vasinho de flores amarelas',
      category: 'aniversario-infantil',
      categories: ['aniversario-infantil', 'eventos'],
      eventId: 'aniversario-mariana-3-anos-2026',
      eventName: 'Aniversário Mariana — 3 Anos',
      date: '2026-08-16',
      location: 'Curitiba & Região, PR',
      featured: false,
      media: p('aniversario', 'mariana-3-anos-64', 1307, 1800, 523, 720)
    },
    {
      id: 'mariana-3-anos-81',
      title: 'Surpresa e Risada no Brinquedo',
      description: 'Expressão genuína de encanto e diversão no espaço infantil.',
      alt: 'Mariana com as mãos no rosto sorrindo divertida no brinquedão da festa infantil',
      category: 'aniversario-infantil',
      categories: ['aniversario-infantil', 'eventos'],
      eventId: 'aniversario-mariana-3-anos-2026',
      eventName: 'Aniversário Mariana — 3 Anos',
      date: '2026-08-16',
      location: 'Curitiba & Região, PR',
      featured: false,
      media: p('aniversario', 'mariana-3-anos-81', 1712, 1800, 685, 720)
    },
    {
      id: 'mariana-3-anos-84',
      title: 'Brincando no Circuito de Cordas',
      description: 'Movimento e espontaneidade enquanto a aniversariante explora o brinquedão.',
      alt: 'Aniversariante sorrindo enquanto engatinha sobre tapete colorido no circuito infantil',
      category: 'aniversario-infantil',
      categories: ['aniversario-infantil', 'eventos'],
      eventId: 'aniversario-mariana-3-anos-2026',
      eventName: 'Aniversário Mariana — 3 Anos',
      date: '2026-08-16',
      location: 'Curitiba & Região, PR',
      featured: false,
      media: p('aniversario', 'mariana-3-anos-84', 1278, 1800, 511, 720)
    },
    {
      id: 'mariana-3-anos-87',
      title: 'Ângulo Lúdico no Colchão Azul',
      description: 'Perspectiva superior registrando a leveza e o sorriso da infância.',
      alt: 'Fotografia de ângulo superior de Mariana deitada sorrindo com braços abertos sobre colchão azul e laranja',
      category: 'aniversario-infantil',
      categories: ['aniversario-infantil', 'eventos'],
      eventId: 'aniversario-mariana-3-anos-2026',
      eventName: 'Aniversário Mariana — 3 Anos',
      date: '2026-08-16',
      location: 'Curitiba & Região, PR',
      featured: false,
      media: p('aniversario', 'mariana-3-anos-87', 1800, 1215, 720, 486)
    },
    {
      id: 'mariana-3-anos-110',
      title: 'Chegada Divertida pelo Túnel',
      description: 'Instante de pura alegria na saída do escorregador tubular.',
      alt: 'Mariana sentada sorrindo na saída de tubo escorregador branco no buffet infantil',
      category: 'aniversario-infantil',
      categories: ['aniversario-infantil', 'eventos'],
      eventId: 'aniversario-mariana-3-anos-2026',
      eventName: 'Aniversário Mariana — 3 Anos',
      date: '2026-08-16',
      location: 'Curitiba & Região, PR',
      featured: false,
      media: p('aniversario', 'mariana-3-anos-110', 1200, 1800, 480, 720)
    },
    {
      id: 'mariana-3-anos-121',
      title: 'Descida Cheia de Energia',
      description: 'Registro em movimento da diversão dentro do túnel do playground.',
      alt: 'Menina escorregando sorridente pelo interior do túnel branco do brinquedo',
      category: 'aniversario-infantil',
      categories: ['aniversario-infantil', 'eventos'],
      eventId: 'aniversario-mariana-3-anos-2026',
      eventName: 'Aniversário Mariana — 3 Anos',
      date: '2026-08-16',
      location: 'Curitiba & Região, PR',
      featured: false,
      media: p('aniversario', 'mariana-3-anos-121', 1200, 1800, 480, 720)
    },
    {
      id: 'mariana-3-anos-122',
      title: 'No Topo do Escorregador',
      description: 'Sorriso vibrante antes de descer pelo escorregador amarelo.',
      alt: 'Mariana sorrindo no alto do escorregador amarelo com apoio nas laterais vermelhas',
      category: 'aniversario-infantil',
      categories: ['aniversario-infantil', 'eventos'],
      eventId: 'aniversario-mariana-3-anos-2026',
      eventName: 'Aniversário Mariana — 3 Anos',
      date: '2026-08-16',
      location: 'Curitiba & Região, PR',
      featured: false,
      media: p('aniversario', 'mariana-3-anos-122', 1200, 1800, 480, 720)
    },
    {
      id: 'mariana-3-anos-129',
      title: 'Cumplicidade em Frente aos Balões',
      description: 'Retrato clássico de mãe e filha em frente ao painel pastel e balões.',
      alt: 'Mãe segurando Mariana no colo diante de balões rosas e painel decorativo de aniversário',
      category: 'aniversario-infantil',
      categories: ['aniversario-infantil', 'eventos'],
      eventId: 'aniversario-mariana-3-anos-2026',
      eventName: 'Aniversário Mariana — 3 Anos',
      date: '2026-08-16',
      location: 'Curitiba & Região, PR',
      featured: false,
      media: p('aniversario', 'mariana-3-anos-129', 1200, 1800, 480, 720)
    },

    // =========================================================================
    // ANIVERSÁRIO ADULTO — CELEBRAÇÃO DE 60 ANOS (9 fotos — 18/07/2026)
    // =========================================================================
    {
      id: 'aniversario-60-anos-8',
      title: 'Momento de Emoção e Gratidão',
      description: 'Abraço e prece compartilhados sob a luz dourada do dia durante a celebração de 60 anos.',
      alt: 'Casal abraçado de olhos fechados em momento emocionante de gratidão durante celebração de 60 anos',
      category: 'aniversarios',
      categories: ['aniversarios', 'eventos'],
      eventId: 'aniversario-60-anos-2026',
      eventName: 'Celebração de 60 Anos',
      date: '2026-07-18',
      location: 'Curitiba & Região, PR',
      featured: false,
      media: p('aniversario', 'aniversario-60-anos-8', 1800, 1200, 720, 480)
    },
    {
      id: 'aniversario-60-anos-1',
      title: 'Acordeon e Tradição na Festa',
      description: 'Música ao vivo com sanfona animando os convidados na celebração ao ar livre.',
      alt: 'Músico tocando sanfona Todeschini em frente a arco de balões azuis e verdes',
      category: 'aniversarios',
      categories: ['aniversarios', 'eventos'],
      eventId: 'aniversario-60-anos-2026',
      eventName: 'Celebração de 60 Anos',
      date: '2026-07-18',
      location: 'Curitiba & Região, PR',
      featured: false,
      media: p('aniversario', 'aniversario-60-anos-1', 1200, 1800, 480, 720)
    },
    {
      id: 'aniversario-60-anos-2',
      title: 'Fé e Devoção ao Ar Livre',
      description: 'Aniversariante acompanha a celebração religiosa junto à imagem de Santo Antônio no altar.',
      alt: 'Aniversariante atento durante bênção ao ar livre ao lado de imagem religiosa de Santo Antônio',
      category: 'aniversarios',
      categories: ['aniversarios', 'eventos'],
      eventId: 'aniversario-60-anos-2026',
      eventName: 'Celebração de 60 Anos',
      date: '2026-07-18',
      location: 'Curitiba & Região, PR',
      featured: false,
      media: p('aniversario', 'aniversario-60-anos-2', 1200, 1800, 480, 720)
    },
    {
      id: 'aniversario-60-anos-3',
      title: 'Brinde dos Amigos no Churrasco',
      description: 'Confraternização alegre sob a tenda reunindo churrasqueiros e amigos de longa data.',
      alt: 'Quatro amigos sorrindo juntos na tenda de churrasco durante a festa de aniversário de 60 anos',
      category: 'aniversarios',
      categories: ['aniversarios', 'eventos'],
      eventId: 'aniversario-60-anos-2026',
      eventName: 'Celebração de 60 Anos',
      date: '2026-07-18',
      location: 'Curitiba & Região, PR',
      featured: false,
      media: p('aniversario', 'aniversario-60-anos-3', 1800, 1200, 720, 480)
    },
    {
      id: 'aniversario-60-anos-4',
      title: 'Preparação da Bênção à Mesa',
      description: 'Padre revisando as leituras da celebração durante o café compartilhado em família.',
      alt: 'Sacerdote lendo livro litúrgico à mesa de café colonial antes da bênção dos 60 anos',
      category: 'aniversarios',
      categories: ['aniversarios', 'eventos'],
      eventId: 'aniversario-60-anos-2026',
      eventName: 'Celebração de 60 Anos',
      date: '2026-07-18',
      location: 'Curitiba & Região, PR',
      featured: false,
      media: p('aniversario', 'aniversario-60-anos-4', 1200, 1800, 480, 720)
    },
    {
      id: 'aniversario-60-anos-5',
      title: 'Leveza e Sorriso no Encontro',
      description: 'Instante acolhedor de diálogo e alegria antes do momento litúrgico.',
      alt: 'Padre sorrindo espontaneamente com as mãos sobre a Bíblia à mesa',
      category: 'aniversarios',
      categories: ['aniversarios', 'eventos'],
      eventId: 'aniversario-60-anos-2026',
      eventName: 'Celebração de 60 Anos',
      date: '2026-07-18',
      location: 'Curitiba & Região, PR',
      featured: false,
      media: p('aniversario', 'aniversario-60-anos-5', 1200, 1800, 480, 720)
    },
    {
      id: 'aniversario-60-anos-6',
      title: 'Olhar Orgulhoso em Família',
      description: 'Registro de afeto entre pai e filha sob a luz da manhã no jardim.',
      alt: 'Pai abraçando a filha com olhar carinhoso ao ar livre durante comemoração de 60 anos',
      category: 'aniversarios',
      categories: ['aniversarios', 'eventos'],
      eventId: 'aniversario-60-anos-2026',
      eventName: 'Celebração de 60 Anos',
      date: '2026-07-18',
      location: 'Curitiba & Região, PR',
      featured: false,
      media: p('aniversario', 'aniversario-60-anos-6', 1800, 1200, 720, 480)
    },
    {
      id: 'aniversario-60-anos-7',
      title: 'Elevação do Cálice no Altar',
      description: 'Solenidade da celebração eucarística ao ar livre em ação de graças pelos 60 anos.',
      alt: 'Sacerdote erguendo o cálice dourado diante do crucifixo no altar da celebração',
      category: 'aniversarios',
      categories: ['aniversarios', 'eventos'],
      eventId: 'aniversario-60-anos-2026',
      eventName: 'Celebração de 60 Anos',
      date: '2026-07-18',
      location: 'Curitiba & Região, PR',
      featured: false,
      media: p('aniversario', 'aniversario-60-anos-7', 1800, 1200, 720, 480)
    },
    {
      id: 'aniversario-60-anos-9',
      title: 'Abraço de Afeto Junto ao Altar',
      description: 'Encontro caloroso diante do altar ao ar livre emoldurado por araucárias ao fundo.',
      alt: 'Abraço emocionado entre familiares ao lado do altar com araucárias ao fundo',
      category: 'aniversarios',
      categories: ['aniversarios', 'eventos'],
      eventId: 'aniversario-60-anos-2026',
      eventName: 'Celebração de 60 Anos',
      date: '2026-07-18',
      location: 'Curitiba & Região, PR',
      featured: false,
      media: p('aniversario', 'aniversario-60-anos-9', 1800, 1200, 720, 480)
    }
  ];

  // Utilitário de normalização para suportar tanto string simples quanto objeto responsivo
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
    var eventId = opts.eventId || '';

    return PHOTOS.filter(function (photo) {
      var matchesCategory =
        category === 'todos' ||
        photo.category === category ||
        (Array.isArray(photo.categories) && photo.categories.indexOf(category) !== -1);
      var matchesEvent = !eventId || photo.eventId === eventId;
      return matchesCategory && matchesEvent;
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

  function getEventPhotoCount(eventId) {
    return filterPhotos({ eventId: eventId }).length;
  }

  window.DoisZPortfolio = {
    schemaVersion: 2,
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
    getEventPhotoCount: getEventPhotoCount
  };
})(window);
