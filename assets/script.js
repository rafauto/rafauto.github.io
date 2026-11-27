// Talks, panels and research: edit this list to add or update entries.
// Text fields accept a string or { pt, en, es, ja }. "link", "year" and "image" are optional.
const TALKS = [
  {
    cat: "research",
    featured: 3,
    type: { pt: "Artigo aceito", en: "Accepted paper", es: "Artículo aceptado", ja: "採択論文" },
    title: "Dynamic Capabilities and Supply Chain Integration: Enhancing Innovation Performance in Brazilian Startups",
    org: { pt: "ICPR-A 2026, International Conference on Production Research – Americas. Coautoria, PPGEPS/PUCPR e GOPED", en: "ICPR-A 2026, International Conference on Production Research – Americas. Co-author, PPGEPS/PUCPR and GOPED", es: "ICPR-A 2026, International Conference on Production Research – Americas. Coautoría, PPGEPS/PUCPR y GOPED", ja: "ICPR-A 2026（International Conference on Production Research – Americas）。共著、PPGEPS/PUCPR・GOPED" },
    year: "2026",
    link: "https://lnkd.in/p/dNdqtiam",
    image: "assets/img/icpra-2026.jpg",
    alt: { pt: "Arte de divulgação do artigo aceito no ICPR-A 2026, com os nomes dos autores", en: "Announcement artwork for the paper accepted at ICPR-A 2026, with the authors' names", es: "Arte de difusión del artículo aceptado en el ICPR-A 2026, con los nombres de los autores", ja: "ICPR-A 2026 採択論文の告知画像（著者名入り）" }
  },
  {
    cat: "research",
    type: { pt: "Defesa de mestrado", en: "Master's defense", es: "Defensa de máster", ja: "修士論文審査" },
    title: "Startups and Dynamic Capability View: Investigating Critical Success Factors and Supply Chain Integration",
    org: { pt: "PPGEPS/PUCPR e GOPED. Como startups desenvolvem capacidades dinâmicas para crescer e inovar sob incerteza", en: "PPGEPS/PUCPR and GOPED. How startups build dynamic capabilities to grow and innovate under uncertainty", es: "PPGEPS/PUCPR y GOPED. Cómo las startups desarrollan capacidades dinámicas para crecer e innovar en la incertidumbre", ja: "PPGEPS/PUCPR・GOPED。スタートアップが不確実性の中で成長し革新するために、ダイナミック・ケイパビリティをどう築くか" },
    year: "01/2026",
    link: "https://lnkd.in/p/dNNWjN2j",
    image: "assets/img/defesa-mestrado.jpg",
    alt: { pt: "Arte de divulgação da defesa de mestrado de Rafaela Uto", en: "Announcement artwork for Rafaela Uto's master's defense", es: "Arte de difusión de la defensa de máster de Rafaela Uto", ja: "Rafaela Uto の修士論文審査の告知画像" }
  },
  {
    cat: "research",
    type: { pt: "Artigo publicado", en: "Published paper", es: "Artículo publicado", ja: "発表論文" },
    title: { pt: "O desenvolvimento das capacidades dinâmicas nas startups a partir da abordagem de contingência e tomada de decisão multicritério", en: "The development of dynamic capabilities in startups through the contingency approach and multi-criteria decision-making (in Portuguese)", es: "El desarrollo de las capacidades dinámicas en las startups a partir del enfoque de contingencia y la toma de decisiones multicriterio (en portugués)", ja: "コンティンジェンシー・アプローチと多基準意思決定によるスタートアップのダイナミック・ケイパビリティの発展（ポルトガル語）" },
    org: { pt: "15º Congresso Brasileiro de Inovação e Gestão de Desenvolvimento de Produto (CBGDP), UFRGS, Porto Alegre", en: "15th Brazilian Congress of Innovation and Product Development Management (CBGDP), UFRGS, Porto Alegre", es: "15º Congreso Brasileño de Innovación y Gestión del Desarrollo de Producto (CBGDP), UFRGS, Porto Alegre", ja: "第15回ブラジル・イノベーションおよび製品開発マネジメント会議（CBGDP）、UFRGS、ポルト・アレグレ" },
    year: "2025",
    link: "https://www.even3.com.br/anais/congresso-brasileiro-inovacao-desenvolvimento-produto/1154310-o-desenvolvimento-das-capacidades-dinamicas-nas-startups-a-partir-da-abordagem-de-contingencia-e-tomada-de-decis/",
    linkLabel: { pt: "Ler o artigo", en: "Read the paper", es: "Leer el artículo", ja: "論文を読む" },
    link2: "https://lnkd.in/p/dNvwjpZi",
    image: "assets/img/cbgdp-2025.jpg",
    alt: { pt: "Apresentação do artigo no 15º CBGDP, com o slide de título projetado", en: "Paper presentation at the 15th CBGDP, with the title slide on screen", es: "Presentación del artículo en el 15º CBGDP, con la diapositiva de título proyectada", ja: "第15回 CBGDP での論文発表（タイトルスライドを投影）" }
  },
  {
    cat: "talks",
    featured: 1,
    type: { pt: "Workshop", en: "Workshop", es: "Taller", ja: "ワークショップ" },
    title: { pt: "IA para Análise de Dados: prompts de análise e integração Claude + Power BI", en: "AI for Data Analysis: analysis prompts and Claude + Power BI integration", es: "IA para Análisis de Datos: prompts de análisis e integración Claude + Power BI", ja: "データ分析のための AI：分析プロンプトと Claude × Power BI 連携" },
    org: { pt: "Treinamento interno na Kietec", en: "Internal training at Kietec", es: "Formación interna en Kietec", ja: "Kietec 社内研修" },
    year: "09/2026",
    link: "https://lnkd.in/p/djf9_Emr",
    image: "assets/img/workshop-ia-dados.jpg",
    alt: { pt: "Rafaela Uto no workshop de IA para Análise de Dados", en: "Rafaela Uto at the AI for Data Analysis workshop", es: "Rafaela Uto en el taller de IA para Análisis de Datos", ja: "データ分析のための AI ワークショップで話す Rafaela Uto" }
  },
  {
    cat: "talks",
    featured: 2,
    type: { pt: "Palestra", en: "Talk", es: "Charla", ja: "講演" },
    title: { pt: "Do protótipo ao propósito: um caminho de inovação das ideias à prática", en: "From prototype to purpose: an innovation path from ideas to practice", es: "Del prototipo al propósito: un camino de innovación de las ideas a la práctica", ja: "プロトタイプからパーパスへ：アイデアを実践につなげるイノベーションの道のり" },
    org: "Poli Week, PUCPR",
    link: "https://lnkd.in/p/dKZ_JFHD",
    image: "assets/img/poliweek-prototipo-proposito.jpg",
    alt: { pt: "Arte da palestra Do protótipo ao propósito, com o auditório da Poli Week ao fundo", en: "Artwork for the talk From prototype to purpose, with the Poli Week auditorium in the background", es: "Arte de la charla Del prototipo al propósito, con el auditorio de la Poli Week al fondo", ja: "講演「プロトタイプからパーパスへ」の画像。背景は Poli Week の会場" }
  },
  {
    cat: "panels",
    type: { pt: "Banca avaliadora", en: "Pitch judge", es: "Jurado", ja: "審査員" },
    title: { pt: "Avaliação de 17 pitches de startups, com 2 selecionadas para microseed e mentoria", en: "Judged 17 startup pitches, with 2 selected for micro-seed funding and mentoring", es: "Evaluación de 17 pitches de startups, con 2 seleccionadas para microseed y mentoría", ja: "スタートアップ17社のピッチを審査し、2社がマイクロシード投資とメンタリングに選出" },
    org: { pt: "PIBEP Garage, PUCPR e Sebrae", en: "PIBEP Garage, PUCPR and Sebrae", es: "PIBEP Garage, PUCPR y Sebrae", ja: "PIBEP Garage（PUCPR・Sebrae）" },
    year: "2025",
    link: "https://lnkd.in/p/dbm2m5qt",
    image: "assets/img/pibep-garage-2025.jpg",
    alt: { pt: "Banca avaliadora e participantes do PIBEP Garage 2025", en: "Judges and participants of PIBEP Garage 2025", es: "Jurado y participantes del PIBEP Garage 2025", ja: "PIBEP Garage 2025 の審査員と参加者" }
  },
  {
    cat: "panels",
    type: { pt: "Painel", en: "Panel", es: "Panel", ja: "パネルディスカッション" },
    title: { pt: "Empregabilidade em Engenharia de Produção", en: "Employability in Production Engineering", es: "Empleabilidad en Ingeniería de Producción", ja: "生産工学分野のキャリアと就職" },
    org: { pt: "Disciplina de Sustentabilidade, PUCPR", en: "Sustainability course, PUCPR", es: "Asignatura de Sostenibilidad, PUCPR", ja: "PUCPR サステナビリティ講義" },
    link: "https://lnkd.in/p/dTxraamY",
    image: "assets/img/painel-empregabilidade.jpg",
    alt: { pt: "Painelistas no painel de empregabilidade em Engenharia de Produção na PUCPR", en: "Panelists at the Production Engineering employability panel at PUCPR", es: "Panelistas en el panel de empleabilidad en Ingeniería de Producción en la PUCPR", ja: "PUCPR での生産工学キャリアパネルの登壇者" }
  },
  {
    cat: "talks",
    type: { pt: "Palestra online", en: "Online talk", es: "Charla en línea", ja: "オンライン講演" },
    title: { pt: "Vozes femininas: inovação, startups e o futuro criado por mulheres", en: "Women's voices: innovation, startups and the future created by women", es: "Voces femeninas: innovación, startups y el futuro creado por mujeres", ja: "女性たちの声：イノベーション、スタートアップ、女性がつくる未来" },
    org: { pt: "Diretoria da Mulher, DCE PUCPR (online)", en: "Women's Board, DCE PUCPR (online)", es: "Dirección de la Mujer, DCE PUCPR (en línea)", ja: "DCE PUCPR 女性部（オンライン）" },
    link: "https://lnkd.in/p/dgiKfV9r",
    image: "assets/img/vozes-femininas.jpg",
    alt: { pt: "Arte de divulgação da palestra Vozes Femininas, com Rafaela Uto como palestrante", en: "Promotional artwork for the Women's Voices talk, with Rafaela Uto as speaker", es: "Arte de difusión de la charla Voces Femeninas, con Rafaela Uto como ponente", ja: "講演「女性たちの声」の告知画像（講演者 Rafaela Uto）" }
  },
  {
    cat: "panels",
    type: { pt: "Painel", en: "Panel", es: "Panel", ja: "パネルディスカッション" },
    title: { pt: "ESG, sustentabilidade e diversidade de gênero", en: "ESG, sustainability and gender diversity", es: "ESG, sostenibilidad y diversidad de género", ja: "ESG、サステナビリティ、ジェンダーの多様性" },
    org: { pt: "GOPED-PUCPR, Disciplina de Sustentabilidade", en: "GOPED-PUCPR, Sustainability course", es: "GOPED-PUCPR, asignatura de Sostenibilidad", ja: "GOPED-PUCPR、サステナビリティ講義" },
    year: "08/2024",
    link: "https://www.instagram.com/s/aGlnaGxpZ2h0OjE3ODU4MTA3MTkxMTg3ODk2?story_media_id=3429812677033207661_58325647893",
    linkLabel: { pt: "Ver no Instagram", en: "View on Instagram", es: "Ver en Instagram", ja: "Instagram で見る" },
    image: "assets/img/painel-esg-goped.jpg",
    alt: { pt: "Painelistas no painel de ESG, sustentabilidade e diversidade de gênero do GOPED-PUCPR", en: "Panelists at the GOPED-PUCPR panel on ESG, sustainability and gender diversity", es: "Panelistas en el panel de ESG, sostenibilidad y diversidad de género del GOPED-PUCPR", ja: "GOPED-PUCPR の ESG・サステナビリティ・ジェンダー多様性パネルの登壇者" }
  },
  {
    cat: "talks",
    type: { pt: "Seminário", en: "Seminar", es: "Seminario", ja: "セミナー" },
    title: { pt: "Boas práticas e data storytelling para visualização de dados", en: "Best practices and data storytelling for data visualization", es: "Buenas prácticas y data storytelling para la visualización de datos", ja: "データ可視化のベストプラクティスとデータストーリーテリング" },
    org: { pt: "GOPED-PUCPR. Escolha de gráficos, boas práticas, cores acessíveis e narrativa com dados", en: "GOPED-PUCPR. Choosing charts, best practices, accessible colors and narrative with data", es: "GOPED-PUCPR. Elección de gráficos, buenas prácticas, colores accesibles y narrativa con datos", ja: "GOPED-PUCPR。グラフの選び方、ベストプラクティス、アクセシブルな配色、データで語るストーリー" },
    year: "08/2024",
    image: "assets/img/seminario-data-storytelling.jpg",
    alt: { pt: "Capa do seminário Boas práticas e data storytelling para visualização de dados, do GOPED", en: "Cover of the GOPED seminar on best practices and data storytelling for data visualization", es: "Portada del seminario del GOPED sobre buenas prácticas y data storytelling para la visualización de datos", ja: "GOPED のセミナー「データ可視化のベストプラクティスとデータストーリーテリング」の表紙" }
  },
  {
    cat: "research",
    type: { pt: "Seminário de pesquisa", en: "Research seminar", es: "Seminario de investigación", ja: "研究セミナー" },
    title: { pt: "Método de diferenças em diferenças", en: "The difference-in-differences method", es: "El método de diferencias en diferencias", ja: "差分の差分法（DiD）" },
    org: { pt: "Grupo de Estatística Tōkei, GOPED-PUCPR", en: "Tōkei Statistics Group, GOPED-PUCPR", es: "Grupo de Estadística Tōkei, GOPED-PUCPR", ja: "統計グループ「Tōkei」、GOPED-PUCPR" },
    year: "06/2024",
    link: "https://www.instagram.com/s/aGlnaGxpZ2h0OjE3OTU4NzE0OTIwNzM2MzMw?story_media_id=3392669952178569091_58325647893",
    linkLabel: { pt: "Ver no Instagram", en: "View on Instagram", es: "Ver en Instagram", ja: "Instagram で見る" },
    image: "assets/img/seminario-did-goped.jpg",
    alt: { pt: "Arte do seminário Método de Diferenças em Diferenças do GOPED, com participantes da chamada online", en: "Artwork for the GOPED difference-in-differences seminar, with online participants", es: "Arte del seminario del GOPED sobre el método de diferencias en diferencias, con participantes de la llamada en línea", ja: "GOPED の差分の差分法セミナーの画像（オンライン参加者入り）" }
  },
  {
    cat: "leadership",
    type: { pt: "Projeto voluntário", en: "Volunteer project", es: "Proyecto voluntario", ja: "ボランティア活動" },
    title: { pt: "Lançamento da Diretoria da Mulher do DCE PUCPR", en: "Launch of the DCE PUCPR Women's Board", es: "Lanzamiento de la Dirección de la Mujer del DCE PUCPR", ja: "DCE PUCPR 女性部の立ち上げ" },
    org: { pt: "Apoio a alunas em situação de vulnerabilidade, com aconselhamento psicológico e eventos de prevenção. O primeiro evento, sobre psicologia e direito na proteção das mulheres, foi transmitido a todos os campi", en: "Support for students in vulnerable situations, with psychological counseling and prevention events. The first event, on psychology and law in protecting women, was streamed to every campus", es: "Apoyo a alumnas en situación de vulnerabilidad, con orientación psicológica y eventos de prevención. El primer evento, sobre psicología y derecho en la protección de las mujeres, se transmitió a todos los campus", ja: "困難な状況にある女子学生を、心理カウンセリングや予防イベントで支援。心理学と法律の視点から女性の保護を考える最初のイベントは、全キャンパスに配信されました" },
    link: "https://lnkd.in/p/d7vaVKXt",
    image: "assets/img/diretoria-mulher.jpg",
    alt: { pt: "Equipe e convidadas no primeiro evento da Diretoria da Mulher, com uma palestrante participando por vídeo", en: "Team and guests at the Women's Board's first event, with a speaker joining by video", es: "Equipo e invitadas en el primer evento de la Dirección de la Mujer, con una ponente participando por vídeo", ja: "女性部の最初のイベントに集まったチームとゲスト（講演者の一人はビデオで参加）" }
  },
  {
    cat: "leadership",
    type: { pt: "Liderança estudantil", en: "Student leadership", es: "Liderazgo estudiantil", ja: "学生リーダーシップ" },
    title: { pt: "Posse da gestão 2022/2023 do DCE PUCPR, eleita com 52,21% dos votos", en: "Inauguration of the 2022/2023 DCE PUCPR board, elected with 52.21% of the votes", es: "Toma de posesión de la gestión 2022/2023 del DCE PUCPR, elegida con el 52,21% de los votos", ja: "DCE PUCPR 2022/2023年度執行部の就任式（得票率52.21%で選出）" },
    org: { pt: "Diretora da Escola Politécnica no Diretório Central dos Estudantes, com posse junto ao Conselho Universitário", en: "Polytechnic School director at the Central Student Board, inaugurated alongside the University Council", es: "Directora de la Escuela Politécnica en el Directorio Central de Estudiantes, con toma de posesión ante el Consejo Universitario", ja: "学生自治会（DCE）の工学部ディレクターとして、大学評議会とともに就任" },
    year: "08/2022",
    link: "https://lnkd.in/p/dudkAaQE",
    image: "assets/img/dce-posse-2022.jpg",
    alt: { pt: "Mesa da cerimônia de posse do DCE e do Conselho Universitário da PUCPR", en: "Head table at the DCE and PUCPR University Council inauguration ceremony", es: "Mesa de la ceremonia de toma de posesión del DCE y del Consejo Universitario de la PUCPR", ja: "PUCPR の DCE と大学評議会の就任式の壇上" }
  },
  {
    cat: "leadership",
    type: { pt: "Representação discente", en: "Student representative", es: "Representación estudiantil", ja: "学生代表" },
    title: { pt: "Grupo Focal Service-Learning e Pacto Educativo Global", en: "Service-Learning and Global Compact on Education focus group", es: "Grupo focal Service-Learning y Pacto Educativo Global", ja: "サービス・ラーニングとグローバル教育協定に関するフォーカスグループ" },
    org: { pt: "Pró-Reitoria de Missão, Identidade e Extensão da PUCPR. Discussão sobre educação humanista e aprendizagem em serviço", en: "PUCPR Office of Mission, Identity and Outreach. A discussion on humanistic education and service-learning", es: "Vicerrectoría de Misión, Identidad y Extensión de la PUCPR. Debate sobre educación humanista y aprendizaje-servicio", ja: "PUCPR ミッション・アイデンティティ・社会連携部。人間中心の教育とサービス・ラーニングについての議論" },
    year: "05/2023",
    link: "https://lnkd.in/p/dcNaHzpu",
    image: "assets/img/grupo-focal-2023.jpg",
    alt: { pt: "Declaração de participação de Rafaela Uto no Grupo Focal Service-Learning e Pacto Educativo Global", en: "Certificate of Rafaela Uto's participation in the Service-Learning and Global Compact on Education focus group", es: "Constancia de participación de Rafaela Uto en el grupo focal Service-Learning y Pacto Educativo Global", ja: "フォーカスグループへの Rafaela Uto の参加証明書" }
  },
  {
    cat: "research",
    type: { pt: "Defesa de TCC", en: "Undergraduate thesis defense", es: "Defensa del trabajo de fin de grado", ja: "卒業論文審査" },
    title: { pt: "Ecossistemas de inovação em startups 4.0", en: "Innovation ecosystems in Startups 4.0", es: "Ecosistemas de innovación en startups 4.0", ja: "スタートアップ 4.0 におけるイノベーション・エコシステム" },
    org: { pt: "Engenharia de Produção, PUCPR. Nota 10 e indicação ao prêmio CREA-PR 2023", en: "Production Engineering, PUCPR. Top grade (10/10) and nominated for the CREA-PR 2023 award", es: "Ingeniería de Producción, PUCPR. Nota máxima (10/10) y nominación al premio CREA-PR 2023", ja: "PUCPR 生産工学科。満点（10/10）を獲得し、CREA-PR 2023 賞にノミネート" },
    year: "11/2023",
    link: "https://www.instagram.com/s/aGlnaGxpZ2h0OjE4MzMzOTU4MTA1MDk3ODQz?story_media_id=3237498910477843017_58325647893",
    linkLabel: { pt: "Ver no Instagram", en: "View on Instagram", es: "Ver en Instagram", ja: "Instagram で見る" },
    image: "assets/img/tcc-2023.jpg",
    alt: { pt: "Rafaela Uto na defesa do TCC Ecossistemas de inovação em startups 4.0", en: "Rafaela Uto at her undergraduate thesis defense on innovation ecosystems in Startups 4.0", es: "Rafaela Uto en la defensa de su trabajo de fin de grado sobre ecosistemas de innovación en startups 4.0", ja: "卒業論文審査で発表する Rafaela Uto" }
  },
  {
    cat: "research",
    type: { pt: "Iniciação científica", en: "Undergraduate research", es: "Investigación de grado", ja: "学部生研究" },
    title: { pt: "A vulnerabilidade do homem e da natureza diante do poder da técnica", en: "The vulnerability of humankind and nature in the face of the power of technology", es: "La vulnerabilidad del ser humano y de la naturaleza ante el poder de la técnica", ja: "技術の力を前にした人間と自然の脆弱性" },
    org: { pt: "Bolsista PIBIC da Fundação Araucária (08/2020 – 08/2021). Pesquisa a partir da filosofia de Hans Jonas, apresentada no Seminário de Iniciação Científica da PUCPR", en: "PIBIC research fellow funded by Fundação Araucária (08/2020 – 08/2021). Research based on Hans Jonas's philosophy, presented at the PUCPR Undergraduate Research Seminar", es: "Becaria PIBIC de la Fundação Araucária (08/2020 – 08/2021). Investigación basada en la filosofía de Hans Jonas, presentada en el Seminario de Investigación de Grado de la PUCPR", ja: "Fundação Araucária の PIBIC 奨学生（2020年8月〜2021年8月）。ハンス・ヨナスの哲学にもとづく研究で、PUCPR 学部生研究セミナーで発表" },
    year: "2021",
    link: "https://share.google/NnIfDsWMgL75kMcYC",
    image: "assets/img/semic-pucpr.jpg",
    alt: { pt: "Slide de abertura da apresentação no Seminário de Iniciação Científica da PUCPR", en: "Opening slide of the presentation at the PUCPR Undergraduate Research Seminar", es: "Diapositiva de apertura de la presentación en el Seminario de Investigación de Grado de la PUCPR", ja: "PUCPR 学部生研究セミナーでの発表の表紙スライド" }
  },
];


// EN, ES and JA dictionaries live in assets/i18n.js (loaded before this file).


const UI = {
  pt: { post: "Ver publicação", newTab: "abre em nova aba", play: "Reproduzir demonstração", pause: "Pausar demonstração", playShort: "Reproduzir", pauseShort: "Pausar", menuOpen: "Abrir menu", menuClose: "Fechar menu" },
  en: { post: "View post", newTab: "opens in a new tab", play: "Play demo", pause: "Pause demo", playShort: "Play", pauseShort: "Pause", menuOpen: "Open menu", menuClose: "Close menu" },
  es: { post: "Ver publicación", newTab: "se abre en una pestaña nueva", play: "Reproducir demostración", pause: "Pausar demostración", playShort: "Reproducir", pauseShort: "Pausar", menuOpen: "Abrir menú", menuClose: "Cerrar menú" },
  ja: { post: "投稿を見る", newTab: "新しいタブで開きます", play: "デモを再生", pause: "デモを一時停止", playShort: "再生", pauseShort: "一時停止", menuOpen: "メニューを開く", menuClose: "メニューを閉じる" }
};
const LANGS = ["pt", "en", "es", "ja"];
const HTML_LANG = { pt: "pt-BR", en: "en", es: "es", ja: "ja" };

const pick = (v, lang) => (typeof v === "string" ? v : (v[lang] || v.en || v.pt));

// Store the Portuguese text that is in the HTML, so the page can switch back.
const PT = {};
const nodes = document.querySelectorAll("[data-i18n]");
nodes.forEach((el) => { PT[el.dataset.i18n] = el.textContent; });
const ariaNodes = document.querySelectorAll("[data-i18n-aria]");
ariaNodes.forEach((el) => { PT[el.dataset.i18nAria] = el.getAttribute("aria-label"); });
const altNodes = document.querySelectorAll("[data-i18n-alt]");
altNodes.forEach((el) => { PT[el.dataset.i18nAlt] = el.getAttribute("alt"); });

const browserLang = (navigator.language || "pt").slice(0, 2).toLowerCase();
let lang = LANGS.includes(browserLang) ? browserLang : "en";
try {
  const saved = localStorage.getItem("lang");
  if (LANGS.includes(saved)) lang = saved;
} catch (e) { /* storage unavailable */ }

const TALK_CATS = ["talks", "research", "panels", "leadership"];
const CAT_LABEL = {
  pt: { talks: "Palestras e workshops", research: "Pesquisa e artigos", panels: "Painéis e bancas", leadership: "Liderança e voluntariado" },
  en: { talks: "Talks and workshops", research: "Research and papers", panels: "Panels and judging", leadership: "Leadership and volunteering" },
  es: { talks: "Charlas y talleres", research: "Investigación y artículos", panels: "Paneles y jurados", leadership: "Liderazgo y voluntariado" },
  ja: { talks: "講演・ワークショップ", research: "研究・論文", panels: "パネル・審査", leadership: "リーダーシップ・ボランティア" }
};

function talkCard(t) {
  const card = document.createElement("article");
  card.className = "talk";
  if (t.image) {
    const img = document.createElement("img");
    img.src = t.image; img.alt = t.alt ? pick(t.alt, lang) : ""; img.loading = "lazy";
    img.className = "talk-img";
    card.appendChild(img);
  }
  const body = document.createElement("div");
  body.className = "talk-body";
  const add = (parent, tag, cls, text) => {
    const el = document.createElement(tag);
    if (cls) el.className = cls;
    el.textContent = text;
    parent.appendChild(el);
    return el;
  };
  add(body, "p", "talk-type", pick(t.type, lang));
  add(body, "h3", "", pick(t.title, lang));
  add(body, "p", "talk-org", pick(t.org, lang));
  if (t.link || t.year) {
    const meta = document.createElement("div");
    meta.className = "talk-meta";
    if (t.link) {
      const a = document.createElement("a");
      const label = t.linkLabel ? pick(t.linkLabel, lang) : UI[lang].post;
      a.href = t.link; a.target = "_blank"; a.rel = "noopener";
      a.textContent = label;
      a.setAttribute("aria-label", `${label}: ${pick(t.title, lang)} (${UI[lang].newTab})`);
      meta.appendChild(a);
    }
    if (t.link2) {
      const a2 = document.createElement("a");
      a2.href = t.link2; a2.target = "_blank"; a2.rel = "noopener";
      a2.textContent = UI[lang].post;
      a2.setAttribute("aria-label", `${UI[lang].post}: ${pick(t.title, lang)} (${UI[lang].newTab})`);
      meta.appendChild(a2);
    }
    if (t.year) add(meta, "p", "talk-year", t.year);
    body.appendChild(meta);
  }
  card.appendChild(body);
  return card;
}

// Home shows the featured talks (in "featured" order); palestras.html shows all, grouped by type.
function renderTalks() {
  const box = document.getElementById("talks");
  if (!box) return;
  box.innerHTML = "";
  if (box.dataset.mode === "all") {
    TALK_CATS.forEach((cat) => {
      const items = TALKS.filter((t) => t.cat === cat);
      if (!items.length) return;
      const group = document.createElement("section");
      group.className = "talk-group";
      const h = document.createElement("h2");
      h.className = "talk-group-title";
      h.textContent = `${CAT_LABEL[lang][cat]} (${items.length})`;
      group.appendChild(h);
      const grid = document.createElement("div");
      grid.className = "talks";
      items.forEach((t) => grid.appendChild(talkCard(t)));
      group.appendChild(grid);
      box.appendChild(group);
    });
  } else {
    TALKS.filter((t) => t.featured).sort((x, y) => x.featured - y.featured)
      .forEach((t) => box.appendChild(talkCard(t)));
  }
}

function applyLang() {
  const dict = DICTS[lang];
  const pickDict = (key) => (dict && dict[key]) || PT[key];
  nodes.forEach((el) => { const v = pickDict(el.dataset.i18n); if (v) el.textContent = v; });
  ariaNodes.forEach((el) => { const v = pickDict(el.dataset.i18nAria); if (v) el.setAttribute("aria-label", v); });
  altNodes.forEach((el) => { const v = pickDict(el.dataset.i18nAlt); if (v) el.setAttribute("alt", v); });
  document.documentElement.lang = HTML_LANG[lang];
  langSel.value = lang;
  const menuLabel = menuBtn.querySelector(".sr-only");
  if (menuLabel) menuLabel.textContent = navLinks.classList.contains("open") ? UI[lang].menuClose : UI[lang].menuOpen;
  document.querySelectorAll(".video-toggle").forEach(updateToggle);
  renderTalks();
}

const langSel = document.getElementById("langSel");
langSel.addEventListener("change", () => {
  lang = LANGS.includes(langSel.value) ? langSel.value : "pt";
  try { localStorage.setItem("lang", lang); } catch (e) { /* storage unavailable */ }
  applyLang();
});

// Mobile menu
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");
function setMenu(open) {
  navLinks.classList.toggle("open", open);
  menuBtn.setAttribute("aria-expanded", String(open));
  menuBtn.querySelector(".sr-only").textContent = open ? UI[lang].menuClose : UI[lang].menuOpen;
}
menuBtn.addEventListener("click", () => setMenu(!navLinks.classList.contains("open")));
navLinks.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setMenu(false)));
document.addEventListener("keydown", (e) => { if (e.key === "Escape" && navLinks.classList.contains("open")) { setMenu(false); menuBtn.focus(); } });

// Demo videos: autoplay only when the visitor has not asked for reduced motion,
// and always offer a pause/play control (WCAG 2.2.2).
const reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
function updateToggle(btn) {
  const video = btn.previousElementSibling;
  const playing = !video.paused;
  btn.textContent = playing ? UI[lang].pauseShort : UI[lang].playShort;
  btn.setAttribute("aria-label", playing ? UI[lang].pause : UI[lang].play);
}
document.querySelectorAll(".project-media").forEach((media) => {
  const video = media.querySelector("video");
  const btn = media.querySelector(".video-toggle");
  if (!video || !btn) return;
  if (!reduceMotion) { video.autoplay = true; video.play().catch(() => {}); }
  video.addEventListener("play", () => updateToggle(btn));
  video.addEventListener("pause", () => updateToggle(btn));
  btn.addEventListener("click", () => { if (video.paused) video.play().catch(() => {}); else video.pause(); });
  updateToggle(btn);
});

document.getElementById("year").textContent = new Date().getFullYear();
applyLang();

// ---------------------------------------------------------------
// Interaction layer: scroll reveal, cursor spotlight, hero tilt.
// Runs only when the visitor allows motion; content is fully visible without it.
// ---------------------------------------------------------------
(function () {
  const motionOK = !(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const finePointer = window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  if (!motionOK || !("IntersectionObserver" in window)) return;
  document.documentElement.classList.add("js-motion");

  // Scroll reveal, with a small stagger inside each group
  const revealIO = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); revealIO.unobserve(e.target); } });
  }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
  function markReveal(root) {
    const groups = [".ledger-row", ".project", ".case-item", ".talk", ".rec", ".flow-step", ".timeline li", ".logo-grid li", ".section h2", ".page-head h1", ".see-all"];
    groups.forEach((sel) => {
      root.querySelectorAll(sel).forEach((el, i) => {
        if (el.classList.contains("reveal")) return;
        el.classList.add("reveal");
        el.style.setProperty("--d", `${Math.min(i % 6, 5) * 0.06}s`);
        revealIO.observe(el);
      });
    });
  }
  markReveal(document);
  // Talk cards are re-rendered when the language changes: reveal them again
  const talksBox = document.getElementById("talks");
  if (talksBox) new MutationObserver(() => {
    talksBox.querySelectorAll(".talk").forEach((el) => el.classList.add("reveal", "in"));
  }).observe(talksBox, { childList: true, subtree: true });

  if (!finePointer) return;

  // Cursor spotlight on dark sections
  document.querySelectorAll(".hero, .section-dark").forEach((sec) => {
    sec.addEventListener("pointermove", (ev) => {
      const r = sec.getBoundingClientRect();
      sec.style.setProperty("--mx", `${ev.clientX - r.left}px`);
      sec.style.setProperty("--my", `${ev.clientY - r.top}px`);
    });
  });

  // Hero: the photo tilts toward the cursor and the result cards float at different depths
  const hero = document.querySelector(".hero");
  const stage = document.querySelector(".hero-stage");
  if (hero && stage) {
    let raf = 0;
    hero.addEventListener("pointermove", (ev) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const r = stage.getBoundingClientRect();
        const x = Math.max(-1, Math.min(1, (ev.clientX - (r.left + r.width / 2)) / (r.width / 2)));
        const y = Math.max(-1, Math.min(1, (ev.clientY - (r.top + r.height / 2)) / (r.height / 2)));
        stage.style.setProperty("--ry", `${x * 6}deg`);
        stage.style.setProperty("--rx", `${-y * 6}deg`);
        stage.style.setProperty("--px", x.toFixed(3));
        stage.style.setProperty("--py", y.toFixed(3));
      });
    });
    hero.addEventListener("pointerleave", () => {
      ["--rx", "--ry", "--px", "--py"].forEach((k) => stage.style.removeProperty(k));
    });
  }
})();
