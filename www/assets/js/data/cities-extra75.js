/* Harbin expansion: five text-first attractions with pending photos. */
(function () {
  "use strict";
  var city = (window.HELLO_CHINA_CITIES && window.HELLO_CHINA_CITIES.cities || []).filter(function (c) {
    return c.id === "harbin";
  })[0];
  if (!city) return;

  city.attractions.push(
    {
      id: "songhua-river", zh: "松花江畔", kind: "water", palette: "dusk", hours: 1.5, ticket: "free", photos: [], photosPending: true,
      name: { en: "Songhua River Waterfront", es: "Paseo del Río Songhua", ja: "松花江畔", ko: "쑹화강변", fr: "Front de la Songhua", de: "Songhua-Ufer", ru: "Набережная Сунгари", ar: "ضفاف نهر سونغهوا" },
      blurb: {
        en: "Harbin's riverfront promenade and Stalin Park, with ice-season views, bridges and sunset walks.",
        es: "El paseo fluvial de Harbin y el Parque Stalin, con vistas de la temporada de hielo, puentes y paseos al atardecer.",
        ja: "ハルビンの河畔遊歩道とスターリン公園。氷の季節の眺め、橋、夕日の散歩があります。",
        ko: "하얼빈 강변 산책로와 스탈린 공원. 얼음 시즌 전망, 다리, 일몰 산책이 있습니다.",
        fr: "La promenade fluviale de Harbin et le parc Staline, avec vues de la saison de glace, ponts et promenades au coucher du soleil.",
        de: "Harbins Uferpromenade und Stalin-Park mit Eissaison-Blick, Brücken und Sonnenuntergangsspaziergängen.",
        ru: "Набережная Харбина и парк Сталина с видами ледового сезона, мостами и прогулками на закате.",
        ar: "ممشى هاربين النهري وحديقة ستالين بإطلالات موسم الجليد والجسور ونزهات الغروب."
      }
    },
    {
      id: "volga-manor", zh: "伏尔加庄园", kind: "garden", palette: "jade", hours: 3, ticket: "¥150", photos: [], photosPending: true,
      name: { en: "Volga Manor", es: "Mansión Volga", ja: "ヴォルガ荘園", ko: "볼가 장원", fr: "Manoir Volga", de: "Wolga-Gut", ru: "Усадьба Волга", ar: "قصر فولغا" },
      blurb: {
        en: "A Russian-style park outside Harbin with wooden churches, manor houses, gardens and winter snow views.",
        es: "Un parque de estilo ruso cerca de Harbin con iglesias de madera, mansiones, jardines y nieve invernal.",
        ja: "ハルビン郊外のロシア風公園。木造教会、邸宅、庭園、冬の雪景色があります。",
        ko: "하얼빈 근교의 러시아풍 공원. 목조 교회, 저택, 정원, 겨울 설경이 있습니다.",
        fr: "Un parc de style russe près de Harbin avec églises en bois, manoirs, jardins et neige hivernale.",
        de: "Ein Park im russischen Stil bei Harbin mit Holzkirchen, Gutshäusern, Gärten und Winterschnee.",
        ru: "Парк в русском стиле под Харбином с деревянными церквями, усадьбами, садами и зимним снегом.",
        ar: "حديقة على الطراز الروسي قرب هاربين بكنائس خشبية وقصور وحدائق وثلوج شتوية."
      }
    },
    {
      id: "unit-731-museum", zh: "侵华日军第七三一部队罪证陈列馆", kind: "palace", palette: "stone", hours: 2, ticket: "free", photos: [], photosPending: true,
      name: { en: "Unit 731 Evidence Museum", es: "Museo de Pruebas de la Unidad 731", ja: "第七三一部隊罪証陳列館", ko: "731부대 죄증 진열관", fr: "Musée des preuves de l'unité 731", de: "Museum der Beweise der Einheit 731", ru: "Музей свидетельств отряда 731", ar: "متحف أدلة الوحدة 731" },
      blurb: {
        en: "A solemn museum at the former Japanese Unit 731 site, documenting biological warfare and its victims.",
        es: "Un museo solemne en el antiguo sitio de la Unidad 731 japonesa, que documenta la guerra biológica y sus víctimas.",
        ja: "旧日本軍第七三一部隊跡の厳粛な博物館。細菌戦と犠牲者を記録します。",
        ko: "옛 일본군 731부대 부지의 엄숙한 박물관. 세균전과 희생자를 기록합니다.",
        fr: "Un musée solennel sur l'ancien site de l'unité 731 japonaise, documentant la guerre biologique et ses victimes.",
        de: "Ein würdiges Museum am ehemaligen Standort der japanischen Einheit 731, das Biokrieg und Opfer dokumentiert.",
        ru: "Торжественный музей на месте японского отряда 731, документирующий биологическую войну и её жертв.",
        ar: "متحف مهيب في موقع الوحدة اليابانية 731، يوثق الحرب البيولوجية وضحاياها."
      }
    },
    {
      id: "laodaowai", zh: "老道外中华巴洛克", kind: "lane", palette: "clay", hours: 1.5, ticket: "free", photos: [], photosPending: true,
      name: { en: "Laodaowai Chinese Baroque", es: "Barroco Chino de Laodaowai", ja: "老道外中華バロック", ko: "라오다오와이 중화 바로크", fr: "Baroque chinois de Laodaowai", de: "Chinesischer Barock Laodaowai", ru: "Китайское барокко Лаодаовай", ar: "الباروك الصيني في لاوداواي" },
      blurb: {
        en: "A historic quarter of Chinese-Baroque shopfronts, old courtyards and traditional Harbin snack shops.",
        es: "Un barrio histórico de fachadas chino-barrocas, patios antiguos y tiendas de aperitivos tradicionales de Harbin.",
        ja: "中華バロックの店構え、古い中庭、ハルビンの伝統軽食店が残る歴史地区。",
        ko: "중화 바로크 상점가, 옛 안뜰, 하얼빈 전통 간식점이 있는 역사 지구.",
        fr: "Un quartier historique de façades baroques chinoises, vieilles cours et boutiques de snacks traditionnels de Harbin.",
        de: "Ein historisches Viertel mit chinesisch-barocken Fassaden, alten Höfen und traditionellen Harbiner Imbissen.",
        ru: "Исторический квартал с китайско-барочными фасадами, старыми дворами и традиционными харбинскими закусочными.",
        ar: "حي تاريخي بواجهات باروكية صينية وأفنية قديمة ومتاجر وجبات خفيفة هاربينية تقليدية."
      }
    },
    {
      id: "yabuli", zh: "亚布力滑雪场", kind: "mountain", palette: "mist", hours: 5, ticket: "¥300", photos: [], photosPending: true,
      name: { en: "Yabuli Ski Resort", es: "Estación de Esquí de Yabuli", ja: "亜布力スキー場", ko: "야부리 스키장", fr: "Station de ski de Yabuli", de: "Skigebiet Yabuli", ru: "Горнолыжный курорт Ябули", ar: "منتجع يابولي للتزلج" },
      blurb: {
        en: "China's largest ski resort, with long pistes, half-pipes, forest hotels and winter sports facilities.",
        es: "La mayor estación de esquí de China, con largas pistas, half-pipes, hoteles en el bosque e instalaciones de deportes de invierno.",
        ja: "中国最大のスキー場。長いゲレンデ、ハーフパイプ、森のホテル、ウィンタースポーツ施設があります。",
        ko: "중국 최대 스키장. 긴 슬로프, 하프파이프, 숲속 호텔, 겨울 스포츠 시설이 있습니다.",
        fr: "La plus grande station de ski de Chine, avec longues pistes, half-pipes, hôtels forestiers et sports d'hiver.",
        de: "Chinas größtes Skigebiet mit langen Pisten, Halfpipes, Waldhotels und Wintersportanlagen.",
        ru: "Крупнейший горнолыжный курорт Китая с длинными трассами, хафпайпами, лесными отелями и зимними видами спорта.",
        ar: "أكبر منتجع تزلج في الصين بمسارات طويلة ونصف أنابيب وفنادق غابات ومرافق رياضات شتوية."
      }
    }
  );

  city.route = [
    { stops: [
      { id: "saint-sophia", hours: 1, transport: "walk" },
      { id: "central-street", hours: 1.5, transport: "walk" },
      { id: "songhua-river", hours: 1.5, transport: "walk" }
    ] },
    { stops: [
      { id: "sun-island", hours: 3, transport: "taxi" },
      { id: "siberian-tiger-park", hours: 2, transport: "taxi" }
    ] },
    { stops: [
      { id: "ice-snow-world", hours: 3, transport: "taxi" },
      { id: "laodaowai", hours: 1.5, transport: "taxi" }
    ] },
    { stops: [
      { id: "unit-731-museum", hours: 2, transport: "taxi" },
      { id: "volga-manor", hours: 3, transport: "taxi" }
    ] },
    { stops: [{ id: "yabuli", hours: 5, transport: "taxi" }] }
  ];
})();
