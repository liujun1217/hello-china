/* Changchun expansion: five text-first attractions with pending photos. */
(function () {
  "use strict";
  var city = (window.HELLO_CHINA_CITIES && window.HELLO_CHINA_CITIES.cities || []).filter(function (c) {
    return c.id === "changchun";
  })[0];
  if (!city) return;

  city.attractions.push(
    {
      id: "changying-century-city", zh: "长影世纪城", kind: "palace", palette: "dusk", hours: 4, ticket: "¥240", photos: [], photosPending: true,
      name: { en: "Changying Century City", es: "Changying Century City", ja: "長影世紀城", ko: "창잉 세기성", fr: "Changying Century City", de: "Changying Century City", ru: "Чанъин Сенчури Сити", ar: "تشانغينغ سينتوري سيتي" },
      blurb: {
        en: "A film-themed park with studio sets, stunt shows, special-effects rides and a giant-screen cinema.",
        es: "Un parque temático de cine con decorados, espectáculos de acrobacias, atracciones de efectos especiales y cine gigante.",
        ja: "映画テーマパーク。撮影セット、スタントショー、特殊効果ライド、巨大スクリーンがあります。",
        ko: "영화 테마파크. 촬영 세트, 스턴트 쇼, 특수효과 놀이기구, 대형 스크린이 있습니다.",
        fr: "Un parc à thème cinématographique avec décors, spectacles de cascades, attractions à effets spéciaux et écran géant.",
        de: "Ein Film-Freizeitpark mit Kulissen, Stuntshows, Spezialeffekt-Fahrten und Großleinwandkino.",
        ru: "Кинотематический парк с декорациями, каскадёрскими шоу, аттракционами спецэффектов и большим экраном.",
        ar: "حديقة موضوعية سينمائية بديكورات وعروض ألعاب خطرة وألعاب مؤثرات خاصة وسينما ضخمة."
      }
    },
    {
      id: "zheyoushan", zh: "这有山", kind: "lane", palette: "dusk", hours: 2, ticket: "free", photos: [], photosPending: true,
      name: { en: "Zheyoushan", es: "Zheyoushan", ja: "這有山", ko: "저유산", fr: "Zheyoushan", de: "Zheyoushan", ru: "Чжэюшань", ar: "تشيوشان" },
      blurb: {
        en: "An indoor mountain-themed cultural complex with shops, teahouses, small theatres and photo spots.",
        es: "Un complejo cultural interior con tema de montaña, tiendas, casas de té, pequeños teatros y lugares para fotos.",
        ja: "山をテーマにした屋内文化施設。店、茶館、小劇場、撮影スポットがあります。",
        ko: "산을 주제로 한 실내 문화 복합시설. 상점, 찻집, 소극장, 사진 명소가 있습니다.",
        fr: "Un complexe culturel intérieur sur le thème de la montagne avec boutiques, maisons de thé, petits théâtres et spots photo.",
        de: "Ein bergthematischer Innenkulturkomplex mit Läden, Teehäusern, kleinen Theatern und Fotomotiven.",
        ru: "Крытый культурный комплекс в горной тематике с магазинами, чайными, малыми театрами и фотозонами.",
        ar: "مجمع ثقافي داخلي بطابع جبلي بمتاجر ومقاهي شاي ومسارح صغيرة وأماكن تصوير."
      }
    },
    {
      id: "siberian-tiger-park-changchun", zh: "东北虎园", kind: "park", palette: "jade", hours: 2, ticket: "¥80", photos: [], photosPending: true,
      name: { en: "Northeast Tiger Park", es: "Parque del Tigre del Noreste", ja: "東北虎園", ko: "동북호랑이 공원", fr: "Parc du tigre du Nord-Est", de: "Nordosttiger-Park", ru: "Парк северо-восточных тигров", ar: "حديقة نمر الشمال الشرقي" },
      blurb: {
        en: "A breeding and display park for Siberian tigers and other northeast wildlife, with safari buses.",
        es: "Un parque de cría y exhibición de tigres siberianos y otra fauna del noreste, con autobuses safari.",
        ja: "シベリアトラと東北の野生動物の繁殖・展示公園。サファリバスがあります。",
        ko: "시베리아호랑이와 동북 야생동물 번식·전시 공원. 사파리 버스가 있습니다.",
        fr: "Un parc d'élevage et de présentation de tigres de Sibérie et d'autres animaux du Nord-Est, avec bus safari.",
        de: "Ein Zucht- und Schaugehege für Sibirische Tiger und andere nordöstliche Wildtiere mit Safaribussen.",
        ru: "Парк разведения и показа сибирских тигров и другой фауны северо-востока с сафари-автобусами.",
        ar: "حديقة تربية وعرض لنمور سيبيريا وحياة برية شمال شرقية أخرى بحافلات سفاري."
      }
    },
    {
      id: "lianhuashan-ski", zh: "莲花山滑雪场", kind: "mountain", palette: "mist", hours: 4, ticket: "¥200", photos: [], photosPending: true,
      name: { en: "Lianhuashan Ski Resort", es: "Estación de Esquí de Lianhuashan", ja: "蓮花山スキー場", ko: "롄화산 스키장", fr: "Station de ski de Lianhuashan", de: "Lianhuashan-Skigebiet", ru: "Горнолыжный курорт Ляньхуашань", ar: "منتجع ليانهواشان للتزلج" },
      blurb: {
        en: "A ski area east of Changchun with groomed slopes, snow tubing and winter equipment rental.",
        es: "Una zona de esquí al este de Changchun con pistas preparadas, trineos de nieve y alquiler de equipo invernal.",
        ja: "長春東のスキー場。整備されたゲレンデ、スノーチュービング、冬装備レンタルがあります。",
        ko: "창춘 동쪽 스키장. 정비된 슬로프, 스노튜빙, 겨울 장비 대여가 있습니다.",
        fr: "Une zone de ski à l'est de Changchun avec pistes damées, luge sur neige et location d'équipement.",
        de: "Ein Skigebiet östlich von Changchun mit präparierten Pisten, Schneerodeln und Winterausrüstungsverleih.",
        ru: "Горнолыжная зона к востоку от Чанчуня с подготовленными склонами, тюбингом и прокатом снаряжения.",
        ar: "منطقة تزلج شرق تشانغتشون بمسارات مهيأة وتزحلق بالأنابيب وتأجير معدات شتوية."
      }
    },
    {
      id: "faw-hongqi-museum", zh: "一汽红旗文化展馆", kind: "palace", palette: "mist", hours: 1.5, ticket: "free", photos: [], photosPending: true,
      name: { en: "FAW Hongqi Culture Museum", es: "Museo Cultural FAW Hongqi", ja: "一汽紅旗文化館", ko: "FAW 홍치 문화관", fr: "Musée culturel FAW Hongqi", de: "FAW-Hongqi-Kulturmuseum", ru: "Культурный музей FAW Hongqi", ar: "متحف فاو هونغتشي الثقافي" },
      blurb: {
        en: "A museum of China's first carmaker and the Hongqi limousine, with classic models and factory history.",
        es: "Un museo del primer fabricante de automóviles de China y la limusina Hongqi, con modelos clásicos e historia de la fábrica.",
        ja: "中国初の自動車メーカーと紅旗リムジンの博物館。名車と工場史があります。",
        ko: "중국 최초 자동차 제조사와 홍치 리무진 박물관. 클래식 모델과 공장 역사가 있습니다.",
        fr: "Un musée du premier constructeur automobile chinois et de la limousine Hongqi, avec modèles classiques et histoire de l'usine.",
        de: "Ein Museum von Chinas erstem Autohersteller und der Hongqi-Limousine mit Klassikern und Werksgeschichte.",
        ru: "Музей первого китайского автозавода и лимузина Hongqi с классическими моделями и историей завода.",
        ar: "متحف أول صانع سيارات صيني وليموزين هونغتشي بطرازات كلاسيكية وتاريخ المصنع."
      }
    }
  );

  city.route = [
    { stops: [
      { id: "puppet-emperor-palace", hours: 2, transport: "taxi" },
      { id: "changchun-film-museum", hours: 1.5, transport: "taxi" },
      { id: "zheyoushan", hours: 2, transport: "taxi" }
    ] },
    { stops: [
      { id: "changchun-sculpture-park", hours: 2, transport: "taxi" },
      { id: "nanhu-park-changchun", hours: 1.5, transport: "walk" },
      { id: "faw-hongqi-museum", hours: 1.5, transport: "taxi" }
    ] },
    { stops: [
      { id: "jingyuetan", hours: 3, transport: "taxi" },
      { id: "siberian-tiger-park-changchun", hours: 2, transport: "taxi" }
    ] },
    { stops: [
      { id: "changying-century-city", hours: 4, transport: "taxi" },
      { id: "lianhuashan-ski", hours: 4, transport: "taxi" }
    ] }
  ];
})();
