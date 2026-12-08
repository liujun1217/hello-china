/* Taiyuan expansion: five text-first attractions with pending photos. */
(function () {
  "use strict";
  var city = (window.HELLO_CHINA_CITIES && window.HELLO_CHINA_CITIES.cities || []).filter(function (c) {
    return c.id === "taiyuan";
  })[0];
  if (!city) return;

  city.attractions.push(
    {
      id: "tianlongshan-grottoes", zh: "天龙山石窟", kind: "mountain", palette: "stone", hours: 2.5, ticket: "¥50", photos: [], photosPending: true,
      name: { en: "Tianlongshan Grottoes", es: "Grutas de Tianlongshan", ja: "天龍山石窟", ko: "톈룽산 석굴", fr: "Grottes de Tianlongshan", de: "Tianlongshan-Grotten", ru: "Гроты Тяньлуншань", ar: "كهوف تيانلونغشان" },
      blurb: {
        en: "Buddhist cave temples carved into a forested mountain south of Taiyuan, with restored sculptures and valley views.",
        es: "Templos rupestres budistas excavados en una montaña boscosa al sur de Taiyuan, con esculturas restauradas y vistas al valle.",
        ja: "太原南の森の山に彫られた仏教石窟。修復された仏像と谷の眺めがあります。",
        ko: "타이위안 남쪽 숲산에 새겨진 불교 석굴. 복원된 불상과 계곡 전망이 있습니다.",
        fr: "Des temples rupestres bouddhistes creusés dans une montagne boisée au sud de Taiyuan, avec sculptures restaurées et vues sur la vallée.",
        de: "Buddhistische Höhlentempel in einem bewaldeten Berg südlich von Taiyuan mit restaurierten Skulpturen und Talblick.",
        ru: "Буддийские пещерные храмы в лесистой горе к югу от Тайюаня с отреставрированными скульптурами и видом на долину.",
        ar: "معابد كهفية بوذية منحوتة في جبل حرجي جنوب تاييوان بمنحوتات مرممة وإطلالات على الوادي."
      }
    },
    {
      id: "juweishan", zh: "崛围山", kind: "mountain", palette: "jade", hours: 3, ticket: "¥30", photos: [], photosPending: true,
      name: { en: "Juewei Mountain", es: "Monte Juewei", ja: "崛囲山", ko: "줴웨이산", fr: "Mont Juewei", de: "Juewei-Berg", ru: "Гора Цзюэвэй", ar: "جبل جووي" },
      blurb: {
        en: "A hill northwest of the city known for autumn maples, Duofu Temple and views over the Fen River valley.",
        es: "Una colina al noroeste de la ciudad conocida por sus arces otoñales, el Templo Duofu y vistas al valle del río Fen.",
        ja: "市北西の丘。秋の紅葉、多福寺、汾河渓谷の眺めで知られます。",
        ko: "도시 북서쪽 언덕. 가을 단풍, 다푸사, 펀허 계곡 전망으로 유명합니다.",
        fr: "Une colline au nord-ouest de la ville connue pour ses érables d'automne, le temple Duofu et les vues sur la vallée de la Fen.",
        de: "Ein Hügel nordwestlich der Stadt, bekannt für Herbstahorn, Duofu-Tempel und Blick auf das Fen-Tal.",
        ru: "Холм к северо-западу от города, известный осенними клёнами, храмом Дофу и видом на долину Фэньхэ.",
        ar: "تل شمال غرب المدينة يشتهر بقيقب الخريف ومعبد دوفو وإطلالات على وادي نهر فين."
      }
    },
    {
      id: "fenhe-park", zh: "汾河公园", kind: "water", palette: "jade", hours: 2, ticket: "free", photos: [], photosPending: true,
      name: { en: "Fenhe River Park", es: "Parque del Río Fenhe", ja: "汾河公園", ko: "펀허 공원", fr: "Parc de la rivière Fenhe", de: "Fenhe-Fluss-Park", ru: "Парк реки Фэньхэ", ar: "حديقة نهر فينهي" },
      blurb: {
        en: "A long riverside park through central Taiyuan with lawns, cycling paths, bridges and evening fountains.",
        es: "Un largo parque fluvial por el centro de Taiyuan con céspedes, carriles para bicicletas, puentes y fuentes nocturnas.",
        ja: "太原中心を流れる長い河畔公園。芝生、サイクリングコース、橋、夜の噴水があります。",
        ko: "타이위안 중심을 지나는 긴 강변 공원. 잔디, 자전거길, 다리, 야간 분수가 있습니다.",
        fr: "Un long parc fluvial traversant le centre de Taiyuan avec pelouses, pistes cyclables, ponts et fontaines du soir.",
        de: "Ein langer Flusspark durch das Zentrum von Taiyuan mit Rasen, Radwegen, Brücken und Abendfontänen.",
        ru: "Длинный прибрежный парк через центр Тайюаня с газонами, велодорожками, мостами и вечерними фонтанами.",
        ar: "حديقة نهرية طويلة عبر وسط تاييوان بمسطحات خضراء ومسارات دراجات وجسور ونوافير مسائية."
      }
    },
    {
      id: "coal-museum", zh: "中国煤炭博物馆", kind: "palace", palette: "stone", hours: 1.5, ticket: "¥60", photos: [], photosPending: true,
      name: { en: "China Coal Museum", es: "Museo del Carbón de China", ja: "中国石炭博物館", ko: "중국 석탄 박물관", fr: "Musée chinois du charbon", de: "China-Kohlemuseum", ru: "Музей угля Китая", ar: "متحف الفحم الصيني" },
      blurb: {
        en: "A museum of coal geology and mining, with a simulated underground mine tour and machinery exhibits.",
        es: "Un museo de geología y minería del carbón, con una mina subterránea simulada y exposiciones de maquinaria.",
        ja: "石炭地質と採掘の博物館。模擬坑道ツアーと機械展示があります。",
        ko: "석탄 지질과 채굴 박물관. 모의 지하 광산 투어와 기계 전시가 있습니다.",
        fr: "Un musée de géologie et d'exploitation du charbon, avec visite simulée de mine souterraine et machines.",
        de: "Ein Museum zu Kohlegeologie und Bergbau mit simulierter Untertageführung und Maschinen.",
        ru: "Музей геологии и добычи угля с имитацией подземной шахты и техникой.",
        ar: "متحف لجيولوجيا الفحم والتعدين بجولة منجم تحت الأرض ومعدات."
      }
    },
    {
      id: "donghu-vinegar", zh: "东湖醋园", kind: "palace", palette: "earth", hours: 1.5, ticket: "¥30", photos: [], photosPending: true,
      name: { en: "Donghu Vinegar Garden", es: "Jardín del Vinagre Donghu", ja: "東湖酢園", ko: "둥후 식초원", fr: "Jardin du vinaigre Donghu", de: "Donghu-Essiggarten", ru: "Уксусный сад Дунху", ar: "حديقة خل دونغهو" },
      blurb: {
        en: "A working vinegar workshop and museum in Taiyuan, showing Shanxi aged vinegar fermentation and tasting.",
        es: "Un taller y museo del vinagre en Taiyuan, que muestra la fermentación del vinagre añejo de Shanxi y su degustación.",
        ja: "太原の稼働する酢工房と博物館。山西老陳酢の発酵と試飲があります。",
        ko: "타이위안의 운영 중인 식초 공방과 박물관. 산시 노초 발효와 시음이 있습니다.",
        fr: "Un atelier et musée du vinaigre à Taiyuan, présentant la fermentation du vinaigre vieux du Shanxi et la dégustation.",
        de: "Eine aktive Essigwerkstatt und ein Museum in Taiyuan zur Fermentation von Shanxi-Altessig und Verkostung.",
        ru: "Действующая уксусная мастерская и музей в Тайюане: ферментация шаньсийского выдержанного уксуса и дегустация.",
        ar: "ورشة ومتحف خل عامل في تاييوان يعرض تخمير خل شانشي المعتق وتذوقه."
      }
    }
  );

  city.route = [
    { stops: [
      { id: "jinci-temple", hours: 2.5, transport: "taxi" },
      { id: "tianlongshan-grottoes", hours: 2.5, transport: "taxi" }
    ] },
    { stops: [
      { id: "shanxi-museum", hours: 2, transport: "taxi" },
      { id: "coal-museum", hours: 1.5, transport: "taxi" },
      { id: "fenhe-park", hours: 2, transport: "walk" }
    ] },
    { stops: [
      { id: "yongzuo-temple", hours: 1.5, transport: "taxi" },
      { id: "donghu-vinegar", hours: 1.5, transport: "taxi" },
      { id: "taiyuan-ancient-county", hours: 2.5, transport: "taxi" }
    ] },
    { stops: [
      { id: "mengshan-buddha", hours: 2.5, transport: "taxi" },
      { id: "juweishan", hours: 3, transport: "taxi" }
    ] }
  ];
})();
