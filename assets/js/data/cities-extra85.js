/* Lhasa expansion: five text-first attractions with pending photos. */
(function () {
  "use strict";
  var city = (window.HELLO_CHINA_CITIES && window.HELLO_CHINA_CITIES.cities || []).filter(function (c) {
    return c.id === "lhasa";
  })[0];
  if (!city) return;

  city.attractions.push(
    {
      id: "drepung-monastery", zh: "哲蚌寺", kind: "temple", palette: "clay", hours: 2, ticket: "¥60", photos: [], photosPending: true,
      name: { en: "Drepung Monastery", es: "Monasterio de Drepung", ja: "デプン寺", ko: "드레풍사", fr: "Monastère de Drepung", de: "Drepung-Kloster", ru: "Монастырь Дрепунг", ar: "دير دريبونغ" },
      blurb: {
        en: "A vast hillside Gelug monastery west of Lhasa, with white chapels, pilgrimage paths and valley views.",
        es: "Un vasto monasterio Gelug en una colina al oeste de Lhasa, con capillas blancas, senderos de peregrinación y vistas al valle.",
        ja: "ラサ西の丘にある大規模なゲルク派寺院。白い堂宇、巡礼路、谷の眺めがあります。",
        ko: "라싸 서쪽 언덕의 거대한 겔룩파 사원. 흰 법당, 순례길, 계곡 전망이 있습니다.",
        fr: "Un vaste monastère Gelug sur une colline à l'ouest de Lhassa, avec chapelles blanches, chemins de pèlerinage et vues sur la vallée.",
        de: "Ein großes Gelug-Kloster am Hang westlich von Lhasa mit weißen Kapellen, Pilgerwegen und Talblick.",
        ru: "Огромный монастырь Гелуг на холме к западу от Лхасы с белыми часовнями, паломническими тропами и видом на долину.",
        ar: "دير غيلوغ واسع على تل غرب لاسا بكنائس بيضاء ومسارات حج وإطلالات على الوادي."
      }
    },
    {
      id: "ganden-monastery", zh: "甘丹寺", kind: "temple", palette: "clay", hours: 2.5, ticket: "¥50", photos: [], photosPending: true,
      name: { en: "Ganden Monastery", es: "Monasterio de Ganden", ja: "ガンデン寺", ko: "간덴사", fr: "Monastère de Ganden", de: "Ganden-Kloster", ru: "Монастырь Ганден", ar: "دير غاندن" },
      blurb: {
        en: "The mother monastery of the Gelug school, set on a high ridge east of Lhasa with sweeping valley views.",
        es: "El monasterio madre de la escuela Gelug, situado en una cresta alta al este de Lhasa con amplias vistas al valle.",
        ja: "ゲルク派の母寺。ラサ東の高い尾根にあり、谷の大パノラマが広がります。",
        ko: "겔룩파의 모사. 라싸 동쪽 높은 능선에 있어 계곡 전망이 탁월합니다.",
        fr: "Le monastère mère de l'école Gelug, sur une haute crête à l'est de Lhassa avec de vastes vues sur la vallée.",
        de: "Das Mutterkloster der Gelug-Schule auf einem hohen Grat östlich von Lhasa mit weitem Talblick.",
        ru: "Материнский монастырь школы Гелуг на высоком хребте к востоку от Лхасы с широкими видами на долину.",
        ar: "الدير الأم لمدرسة غيلوغ على حافة عالية شرق لاسا بإطلالات واسعة على الوادي."
      }
    },
    {
      id: "namtso", zh: "纳木错", kind: "water", palette: "jade", hours: 5, ticket: "¥120", photos: [], photosPending: true,
      name: { en: "Namtso Lake", es: "Lago Namtso", ja: "ナムツォ", ko: "남초 호수", fr: "Lac Namtso", de: "Namtso-See", ru: "Озеро Намцо", ar: "بحيرة نامتسو" },
      blurb: {
        en: "A high-altitude turquoise lake north of Lhasa, with snow peaks, prayer flags and nomad grasslands.",
        es: "Un lago turquesa de gran altitud al norte de Lhasa, con picos nevados, banderas de oración y praderas nómadas.",
        ja: "ラサ北の高山にあるターコイズブルーの湖。雪山、祈祷旗、遊牧の草原があります。",
        ko: "라싸 북쪽 고산의 청록색 호수. 설봉, 기도 깃발, 유목 초원이 있습니다.",
        fr: "Un lac turquoise d'altitude au nord de Lhassa, avec sommets enneigés, drapeaux de prière et steppes nomades.",
        de: "Ein türkisfarbener Hochgebirgssee nördlich von Lhasa mit Schneegipfeln, Gebetsfahnen und Nomadensteppe.",
        ru: "Высокогорное бирюзовое озеро к северу от Лхасы со снежными вершинами, молитвенными флагами и кочевыми степями.",
        ar: "بحيرة فيروزية عالية الارتفاع شمال لاسا بقمم ثلجية وأعلام صلاة وسهوب رعوية."
      }
    },
    {
      id: "yamdrok-lake", zh: "羊卓雍措", kind: "water", palette: "jade", hours: 3, ticket: "¥60", photos: [], photosPending: true,
      name: { en: "Yamdrok Lake", es: "Lago Yamdrok", ja: "ヤムドク湖", ko: "얌드록 호수", fr: "Lac Yamdrok", de: "Yamdrok-See", ru: "Озеро Ямдрок", ar: "بحيرة يامدروك" },
      blurb: {
        en: "A branching turquoise lake on the road to Shigatse, ringed by barren mountains and glacier-fed streams.",
        es: "Un lago turquesa ramificado en la carretera a Shigatse, rodeado de montañas áridas y arroyos glaciares.",
        ja: "シガツェへの道沿いの枝分かれしたターコイズブルーの湖。荒涼とした山と氷河の流れに囲まれています。",
        ko: "시가체로 가는 길의 갈라진 청록색 호수. 황량한 산과 빙하 물줄기에 둘러싸여 있습니다.",
        fr: "Un lac turquoise ramifié sur la route de Shigatse, entouré de montagnes arides et de torrents glaciaires.",
        de: "Ein verzweigter türkisfarbener See an der Straße nach Shigatse, umgeben von kahlen Bergen und Gletscherbächen.",
        ru: "Разветвлённое бирюзовое озеро на дороге в Шигадзе в окружении бесплодных гор и ледниковых ручьёв.",
        ar: "بحيرة فيروزية متفرعة على طريق شيكاتسي تحيط بها جبال قاحلة وجداول جليدية."
      }
    },
    {
      id: "tibet-museum", zh: "西藏博物馆", kind: "palace", palette: "mist", hours: 2, ticket: "free", photos: [], photosPending: true,
      name: { en: "Tibet Museum", es: "Museo del Tíbet", ja: "チベット博物館", ko: "티베트 박물관", fr: "Musée du Tibet", de: "Tibet-Museum", ru: "Музей Тибета", ar: "متحف التبت" },
      blurb: {
        en: "A modern museum of Tibetan history, religion, textiles and art, with thangkas, manuscripts and goldwork.",
        es: "Un museo moderno de historia, religión, textiles y arte tibetanos, con thangkas, manuscritos y orfebrería.",
        ja: "チベットの歴史、宗教、織物、芸術の近代博物館。タンカ、写本、金工があります。",
        ko: "티베트 역사, 종교, 직물, 예술의 현대 박물관. 탕카, 필사본, 금속 공예가 있습니다.",
        fr: "Un musée moderne d'histoire, de religion, de textiles et d'art tibétains, avec thangkas, manuscrits et orfèvrerie.",
        de: "Ein modernes Museum zu tibetischer Geschichte, Religion, Textilien und Kunst mit Thangkas, Manuskripten und Goldschmiedearbeiten.",
        ru: "Современный музей тибетской истории, религии, текстиля и искусства с тханками, рукописями и золотыми изделиями.",
        ar: "متحف حديث لتاريخ التبت ودينها ومنسوجاتها وفنها بثانغكا ومخطوطات وأعمال ذهبية."
      }
    }
  );

  city.route = [
    { stops: [
      { id: "potala-palace", hours: 2.5, transport: "walk" },
      { id: "jokhang-temple", hours: 1.5, transport: "walk" },
      { id: "barkhor-street", hours: 1.5, transport: "walk" }
    ] },
    { stops: [
      { id: "sera-monastery", hours: 2, transport: "taxi" },
      { id: "drepung-monastery", hours: 2, transport: "taxi" },
      { id: "norbulingka", hours: 2, transport: "taxi" }
    ] },
    { stops: [
      { id: "tibet-museum", hours: 2, transport: "taxi" },
      { id: "ganden-monastery", hours: 2.5, transport: "taxi" }
    ] },
    { stops: [
      { id: "yamdrok-lake", hours: 3, transport: "taxi" },
      { id: "namtso", hours: 5, transport: "taxi" }
    ] }
  ];
})();
