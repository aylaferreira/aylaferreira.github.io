/* =====================================================================
   CONTEÚDO DO SITE  ·  Ayla Ferreira
   ---------------------------------------------------------------------
   Este é o ÚNICO arquivo que você precisa editar para atualizar o site.

   Regras de ouro (se o site ficar em branco, quase sempre é uma delas):
   1. Todo texto fica entre aspas retas: "assim".
   2. Para aspas DENTRO de um texto, use aspas curvas: “assim”.
   3. Cada bloco { ... } termina com vírgula depois da chave:  },
   4. Datas no formato ano-mês-dia: "2026-11-01" (ou só ano-mês: "2026-11").
   5. Para esconder algo, deixe as aspas vazias: ""
   ===================================================================== */


/* ---------------------------------------------------------------------
   1. PERFIL  (topo do site, "Sobre" e "Contato")
   --------------------------------------------------------------------- */
const PERFIL = {
  nome: "Ayla Ferreira",
  apresentacao: "Repórter em Belém, no Pará. Escrevo sobre ciência, cultura e cidades.",
  complemento: "Estagiária de reportagem no jornal O Liberal, onde já publiquei mais de 500 textos, e formanda em Jornalismo pela UFPA.",
  foto: "imagens/ayla-ferreira.jpg",
  publicadoEm: ["O Liberal", "Agência Pará", "Parauaras", "UniTV"],

  // Contatos: deixe "" para não aparecer
  email: "aylarebecca29@gmail.com",
  linkedin: "https://www.linkedin.com/in/ayla-ferreira-5226372b8",
  whatsapp: "",        // só números, com 55 + DDD. Ex.: "5591999999999"
  instagram: "",       // link completo. Ex.: "https://www.instagram.com/seuperfil"
  disponibilidade: "", // aparece em destaque no topo. Ex.: "Disponível para freelas"
  fraseContato: "Para pautas, colaborações e oportunidades, escreva para mim.",

  // Cada parágrafo entre aspas, separados por vírgula
  bio: [
    "Divulgação científica, jornalismo socioambiental, cultura e inovação são os temas que mais me interessam no jornalismo. Mas, como uma alma curiosa, estou sempre buscando aprender e conhecer outras possibilidades da profissão.",
    "Na universidade, experimentei o rádio, a TV e a revista impressa, e escrevi para o Parauaras, veículo alternativo criado por jovens jornalistas paraenses para olhar a cultura e a vida social do Pará de outro jeito."
  ],

  trajetoria: [
    {
      periodo: "2025 – hoje",
      lugar: "O Liberal",
      cargo: "Estagiária de reportagem, núcleo de Cidades",
      descricao: "Matérias para o portal e o impresso, principalmente sobre saúde, comportamento e serviço, e textos eventuais na editoria de Polícia. Também ajudo na produção de pautas."
    },
    {
      periodo: "2023 – 2025",
      lugar: "Fundação Guamá (PCT Guamá)",
      cargo: "Estagiária de comunicação",
      descricao: "Textos sobre ciência, tecnologia, empreendedorismo e inovação para a Agência Pará e o site do Parque de Ciência e Tecnologia Guamá, além de Instagram, Twitter e newsletter da instituição."
    },
  ],

  formacao: "Comunicação Social – Jornalismo, Universidade Federal do Pará (UFPA). Conclusão prevista para janeiro de 2027.",
};


/* ---------------------------------------------------------------------
   2. TRABALHOS
   ---------------------------------------------------------------------
   • A lista do site se organiza sozinha por data (mais recente primeiro).
   • destaque: true  → aparece em "Destaques". O PRIMEIRO destaque desta
     lista vira a matéria principal. Use 3 destaques (ou 1, ou 5).
   • tipo: "texto", "video", "audio" ou "projeto"  (define o filtro).
   • imagem: arquivo da pasta imagens  (ex.: "imagens/minha-foto.jpg")
     ou endereço de uma imagem na internet. Sem imagem, o site cria
     uma capa só com texto.
   • nota: crédito opcional (coautoria, supervisão, seção do jornal).

   MODELO PARA COPIAR (cole logo abaixo da linha "const TRABALHOS = [")

  {
    titulo: "",
    linhaFina: "",
    veiculo: "O Liberal",
    data: "2027-01-15",
    tipo: "texto",
    link: "",
    imagem: "",
    nota: "",
    destaque: false,
  },
   --------------------------------------------------------------------- */
const TRABALHOS = [

  // ---- DESTAQUES (nesta ordem) ----
  {
    titulo: "No Pará, arte e utilidade se entrelaçam na produção de cuias ornamentadas",
    linhaFina: "A dimensão artística como parte dos saberes e das práticas de quem produz cuias no estado.",
    veiculo: "O Liberal",
    data: "2026-11-01",
    tipo: "texto",
    link: "https://www.oliberal.com/para/no-para-arte-e-utilidade-se-entrelacam-na-producao-de-cuias-ornamentadas-1.1188312",
    imagem: "imagens/cuias.jpg",
    nota: "Com colaboração de Lívia Ximenes",
    destaque: true,
  },
  {
    titulo: "Pesquisadores descobrem potencial farmacêutico e industrial inédito no Parque Estadual do Utinga",
    linhaFina: "Microrganismos do parque podem dar origem a medicamentos, enzimas industriais e ativos cosméticos.",
    veiculo: "Agência Pará",
    data: "2025-02-27",
    tipo: "texto",
    link: "https://agenciapara.com.br/noticia/64905/pesquisadores-descobrem-potencial-farmaceutico-e-industrial-inedito-no-parque-estadual-do-utinga",
    imagem: "imagens/utinga.jpg",
    nota: "Texto produzido no PCT Guamá, com supervisão de Sérgio Moraes",
    destaque: true,
  },
  {
    titulo: "Municípios do Pará integram projeto nacional de redução de risco geológico",
    linhaFina: "Planos municipais de redução de riscos ajudam as cidades a propor medidas de prevenção e planejamento.",
    veiculo: "O Liberal",
    data: "2026-10-03",
    tipo: "texto",
    link: "https://www.oliberal.com/para/municipios-do-para-integram-projeto-nacional-de-reducao-de-risco-geologico-1.1175179",
    imagem: "imagens/risco-geologico.jpg",
    nota: "",
    destaque: true,
  },

  // ---- O LIBERAL ----
  {
    titulo: "Passagem Deus é Bom Pai apresenta buracos e falta de segurança, diz Maria Xavier",
    linhaFina: "Moradora do Mangueirão relata buracos, pouca iluminação e assaltos em uma via mantida pelos próprios vizinhos.",
    veiculo: "O Liberal",
    data: "2026-11-29",
    tipo: "texto",
    link: "https://www.oliberal.com/voce-reporter/passagem-deus-e-bom-pai-apresenta-buracos-e-falta-de-seguranca-diz-maria-xavier-1.1198520",
    imagem: "imagens/passagem-deus-e-bom-pai.jpg",
    nota: "Seção Você Repórter",
  },
  {
    titulo: "Banda siberiana Ploho faz show inédito em Belém neste domingo (8)",
    linhaFina: "A noite tem abertura da banda Nevvoa e sets dos DJs Bionica e Jonn Noir.",
    veiculo: "O Liberal",
    data: "2026-11-05",
    tipo: "texto",
    link: "https://www.oliberal.com/cultura/banda-siberiana-ploho-faz-show-inedito-em-belem-neste-domingo-8-1.1190817",
    imagem: "imagens/ploho.jpg",
    nota: "",
  },
  {
    titulo: "Cinetose digital: quando o movimento na tela se transforma em tontura e mal-estar no mundo real",
    linhaFina: "O que é o cybersickness, o enjoo provocado pelo movimento nas telas, e por que ele acontece.",
    veiculo: "O Liberal",
    data: "2026-09-06",
    tipo: "texto",
    link: "https://www.oliberal.com/saude/cinetose-digital-quando-o-movimento-na-tela-se-transforma-em-tontura-e-mal-estar-no-mundo-real-1.1165263",
    imagem: "imagens/cinetose.jpg",
    nota: "",
  },
  {
    titulo: "Documentário Gritos de Agonia revisita história do movimento punk e hardcore em Belém",
    linhaFina: "Produzido ao longo de cerca de dez anos, o filme reúne fases do punk belenense e gravações raras.",
    veiculo: "O Liberal",
    data: "2026-09-05",
    tipo: "texto",
    link: "https://www.oliberal.com/cultura/documentario-gritos-de-agonia-revisita-historia-do-movimento-punk-e-hardcore-em-belem-1.1165297",
    imagem: "imagens/gritos-de-agonia.jpg",
    nota: "",
  },
  {
    titulo: "Conheça a história das festividades dos santos juninos",
    linhaFina: "As festas de junho como expressão da cultura popular, entre a fé e as apresentações artísticas.",
    veiculo: "O Liberal",
    data: "2025-06-01",
    tipo: "texto",
    link: "https://www.oliberal.com/brasil/conheca-a-historia-das-festividades-dos-santos-juninos-1.970808",
    imagem: "imagens/santos-juninos.jpg",
    nota: "",
  },

  // ---- AGÊNCIA PARÁ (assessoria do PCT Guamá) ----
  {
    titulo: "Feito no PCT Guamá, curativo à base de óleos amazônicos é alternativa para área da Saúde",
    linhaFina: "Biocurativo feito com andiroba, buriti, castanha e mucajá protege lesões na pele e acelera a cicatrização.",
    veiculo: "Agência Pará",
    data: "2024-07-29",
    tipo: "texto",
    link: "https://agenciapara.com.br/noticia/58336/feito-no-pct-guama-curativo-a-base-de-oleos-amazonicos-e-alternativa-para-area-da-saude",
    imagem: "imagens/curativo.jpg",
    nota: "Texto produzido no PCT Guamá, com supervisão de Sérgio Moraes",
  },
  {
    titulo: "Pesquisa feita no PCT Guamá identifica propriedades benéficas à saúde no chocolate paraense e subprodutos do cacau",
    linhaFina: "Segundo o estudo, o consumo pode ajudar na prevenção de doenças como diabetes, câncer e Alzheimer.",
    veiculo: "Agência Pará",
    data: "2024-02-06",
    tipo: "texto",
    link: "https://agenciapara.com.br/noticia/51255/pesquisa-feita-no-pct-guama-identifica-propriedades-beneficas-a-saude-no-chocolate-paraense-e-subprodutos-do-cacau",
    imagem: "imagens/chocolate.jpg",
    nota: "Texto produzido no PCT Guamá, com supervisão de Sérgio Moraes",
  },
  {
    titulo: "Pesquisadores estudam propriedades medicinais de óleo de bicho marajoara no PCT Guamá",
    linhaFina: "A pesquisa investiga o uso terapêutico do óleo extraído de larvas de besouro, tradicional no Marajó.",
    veiculo: "Agência Pará",
    data: "2023-10-03",
    tipo: "texto",
    link: "https://agenciapara.com.br/noticia/47896/pesquisadores-estudam-propriedades-medicinais-de-oleo-de-bicho-marajoara-no-pct-guama",
    imagem: "imagens/oleo-de-bicho.jpg",
    nota: "Texto produzido no PCT Guamá, com supervisão de Sérgio Moraes",
  },
  {
    titulo: "Ventilador mecânico, que funciona sem energia elétrica, pode auxiliar pacientes em comunidades distantes",
    linhaFina: "Desenvolvido na UFPA, o equipamento funciona com ar comprimido e pode levar suporte respiratório a áreas remotas.",
    veiculo: "Agência Pará",
    data: "2023-07-20",
    tipo: "texto",
    link: "https://agenciapara.com.br/noticia/45628/ventilador-mecanico-que-funciona-sem-energia-eletrica-pode-auxiliar-pacientes-em-comunidades-distantes",
    imagem: "imagens/ventilador.jpg",
    nota: "Texto produzido no PCT Guamá, com supervisão de Sérgio Moraes",
  },

  // ---- PRODUÇÕES ACADÊMICAS (UFPA) ----
  {
    titulo: "Olhares sobre a mandioca: ancestralidade e cultura alimentar",
    linhaFina: "A mandioca como herança ancestral e base da subsistência de muitas famílias do Norte do país.",
    veiculo: "Parauaras",
    data: "2025-09-15",
    tipo: "texto",
    link: "https://parauaras.com/2025/09/15/olhares-sobre-a-mandioca-ancestralidade-e-cultura-alimentar/",
    imagem: "imagens/mandioca-ancestralidade.jpg",
    nota: "Com Douglas Borges",
  },
  {
    titulo: "Olhares sobre a mandioca: culinária, memórias e histórias",
    linhaFina: "Do tucupi ao tacacá, a mandioca guarda memórias e tradições paraenses, como as da tacacazeira Neide Sobrinho.",
    veiculo: "Parauaras",
    data: "2025-09-13",
    tipo: "texto",
    link: "https://parauaras.com/2025/09/13/olhares-sobre-a-mandioca-culinaria-memorias-e-historias/",
    imagem: "imagens/mandioca-culinaria.jpg",
    nota: "Com Douglas Borges e Evelyn Ludovina",
  },
  {
    titulo: "Estudantes de Engenharia da UFPA constroem avião não tripulado",
    linhaFina: "Reportagem apresentada no telejornal da turma, feito no Laboratório de Introdução ao Telejornalismo da UFPA.",
    veiculo: "UniTV (UFPA)",
    data: "2025-10-07",
    tipo: "video",
    link: "https://www.instagram.com/reel/DPgnPs7DbQF/",
    imagem: "",
    capa: "UniTV",
    nota: "Produção e edição de João Paulo Costa",
  },
  {
    titulo: "Café com Notícias",
    linhaFina: "Podcast de notícias produzido e apresentado como trabalho final da disciplina de Radiojornalismo.",
    veiculo: "Radiojornalismo UFPA",
    data: "2023-12-12",
    tipo: "audio",
    duracao: "33 min",
    link: "https://open.spotify.com/episode/2sERKrfUZNvlIq9afxcIP8",
    imagem: "imagens/cafe-com-noticias.jpg",
    nota: "",
  },
  {
    titulo: "Rios de Fatos",
    linhaFina: "Revista experimental da disciplina Laboratório de Produção e Linguagem Jornalística 1.",
    veiculo: "Revista laboratório UFPA",
    data: "",
    tipo: "projeto",
    link: "",
    imagem: "",
    capa: "Rios de Fatos",
    nota: "Editora-chefe, ao lado de Bruno Cunha, e repórter da matéria “Rotações entre o presente e o passado”",
  },

];
