/* Luoyang expansion: five text-first attractions with pending photos. */
(function () {
  "use strict";
  var city = (window.HELLO_CHINA_CITIES && window.HELLO_CHINA_CITIES.cities || []).filter(function (c) {
    return c.id === "luoyang";
  })[0];
  if (!city) return;

  city.attractions.push(
    {
      id: "yingtianmen", zh: "应天门", kind: "palace", palette: "clay", hours: 1.5, ticket: "¥30", photos: [], photosPending: true,
      name: { en: "Yingtianmen", es: "Yingtianmen", ja: "応天門", ko: "잉톈먼", fr: "Yingtianmen", de: "Yingtianmen", ru: "Интяньмэнь", ar: "ينغتيانمن" },
      blurb: {
        en: "The reconstructed south gate of the Sui-Tang Luoyang palace, with a museum, night lights and city-wall views.",
        es: "La puerta sur reconstruida del palacio Sui-Tang de Luoyang, con museo, luces nocturnas y vistas a la muralla.",
        ja: "隋唐洛陽城宮城の南門を復元。博物館、夜のライト、城壁の眺めがあります。",
        ko: "수당 낙양 궁성 남문 복원. 박물관, 야간 조명, 성벽 전망이 있습니다.",
        fr: "La porte sud reconstruite du palais Sui-Tang de Luoyang, avec musée, lumières nocturnes et vues sur les remparts.",
        de: "Das rekonstruierte Südtor des Sui-Tang-Palastes von Luoyang mit Museum, Abendbeleuchtung und Mauerblick.",
        ru: "Восстановленные южные ворота суйско-танского дворца Лояна с музеем, вечерней подсветкой и видом на стены.",
        ar: "البوابة الجنوبية المعاد بناؤها لقصر لويانغ من عهدي سوي وتانغ، بمتحف وإضاءة ليلية وإطلالات على السور."
      }
    },
    {
      id: "mingtang-tiantang", zh: "明堂天堂", kind: "palace", palette: "clay", hours: 2, ticket: "¥90", photos: [], photosPending: true,
      name: { en: "Mingtang & Tiantang", es: "Mingtang y Tiantang", ja: "明堂・天堂", ko: "명당·천당", fr: "Mingtang et Tiantang", de: "Mingtang und Tiantang", ru: "Минтан и Тяньтан", ar: "مينغتانغ وتيانتانغ" },
      blurb: {
        en: "Reconstructions of Wu Zetian's ceremonial hall and Buddhist tower, with exhibits on the Tang capital.",
        es: "Reconstrucciones de la sala ceremonial de Wu Zetian y su torre budista, con exposiciones sobre la capital Tang.",
        ja: "則天武后の儀礼殿と仏塔の復元。唐の都の展示があります。",
        ko: "측천무후의 의례전과 불탑 복원. 당나라 수도 전시가 있습니다.",
        fr: "Reconstructions de la salle cérémonielle de Wu Zetian et de sa tour bouddhiste, avec expositions sur la capitale Tang.",
        de: "Rekonstruktionen von Wu Zetians Zeremonienhalle und buddhistischem Turm mit Ausstellungen zur Tang-Hauptstadt.",
        ru: "Реконструкции церемониального зала У Цзэтянь и буддийской башни с экспозицией о столице Тан.",
        ar: "إعادة بناء قاعة وو زيتيان الاحتفالية وبرجها البوذي، بمعارض عن عاصمة تانغ."
      }
    },
    {
      id: "lijingmen", zh: "丽景门", kind: "palace", palette: "clay", hours: 1, ticket: "free", photos: [], photosPending: true,
      name: { en: "Lijingmen", es: "Lijingmen", ja: "麗景門", ko: "리징먼", fr: "Lijingmen", de: "Lijingmen", ru: "Лицзинмэнь", ar: "ليجينغمن" },
      blurb: {
        en: "A reconstructed west gate tower leading into the old town, with a long snack street and evening lights.",
        es: "Una torre de puerta oeste reconstruida que lleva al casco antiguo, con una larga calle de aperitivos y luces nocturnas.",
        ja: "旧市街へ続く復元西門楼。長い軽食街と夜の灯りがあります。",
        ko: "옛 거리로 이어지는 복원 서문루. 긴 간식 거리와 야간 조명이 있습니다.",
        fr: "Une tour de porte ouest reconstruite menant à la vieille ville, avec une longue rue de snacks et des lumières du soir.",
        de: "Ein rekonstruierter Westtorturm zur Altstadt mit langer Imbissstraße und Abendbeleuchtung.",
        ru: "Восстановленная западная воротная башня, ведущая в старый город, с длинной улицей закусок и вечерней подсветкой.",
        ar: "برج بوابة غربية معاد بناؤه يؤدي إلى البلدة القديمة، بشارع طعام طويل وإضاءة مسائية."
      }
    },
    {
      id: "luoyi-old-town", zh: "洛邑古城", kind: "lane", palette: "dusk", hours: 2, ticket: "free", photos: [], photosPending: true,
      name: { en: "Luoyi Ancient City", es: "Ciudad Antigua de Luoyi", ja: "洛邑古城", ko: "뤄이 고성", fr: "Vieille ville de Luoyi", de: "Altstadt Luoyi", ru: "Древний город Лои", ar: "مدينة لويي القديمة" },
      blurb: {
        en: "A night-time cultural quarter of Tang-style buildings, canals, hanfu shops and performances.",
        es: "Un barrio cultural nocturno de edificios de estilo Tang, canales, tiendas de hanfu y espectáculos.",
        ja: "唐風建築、運河、漢服店、公演が並ぶ夜の文化街区。",
        ko: "당나라 양식 건물, 운하, 한푸 상점, 공연이 있는 야간 문화 지구.",
        fr: "Un quartier culturel nocturne de bâtiments Tang, canaux, boutiques de hanfu et spectacles.",
        de: "Ein nächtliches Kulturviertel mit Tang-Bauten, Kanälen, Hanfu-Läden und Aufführungen.",
        ru: "Ночной культурный квартал с танскими зданиями, каналами, магазинами ханьфу и представлениями.",
        ar: "حي ثقافي ليلي بمبانٍ على طراز تانغ وقنوات ومتاجر هانفو وعروض."
      }
    },
    {
      id: "laojunshan", zh: "老君山", kind: "mountain", palette: "jade", hours: 5, ticket: "¥100", photos: [], photosPending: true,
      name: { en: "Laojun Mountain", es: "Monte Laojun", ja: "老君山", ko: "라오쥔산", fr: "Mont Laojun", de: "Laojun-Berg", ru: "Гора Лаоцзюнь", ar: "جبل لاوتشون" },
      blurb: {
        en: "A high Taoist mountain in Luanchuan with golden summit temples, sea-of-clouds views and long cable-car rides.",
        es: "Una alta montaña taoísta en Luanchuan con templos en la cumbre dorada, mares de nubes y largos teleféricos.",
        ja: "欒川の高い道教の山。金の山頂寺院、雲海、長いロープウェイがあります。",
        ko: "롼촨의 높은 도교 산. 금빛 정상 사원, 운해, 긴 케이블카가 있습니다.",
        fr: "Une haute montagne taoïste à Luanchuan avec temples dorés au sommet, mers de nuages et longs téléphériques.",
        de: "Ein hoher taoistischer Berg in Luanchuan mit goldenen Gipfeltempeln, Wolkenmeer und langen Seilbahnen.",
        ru: "Высокая даосская гора в Луаньчуане с золотыми храмами на вершине, морем облаков и длинными канатными дорогами.",
        ar: "جبل طاوي مرتفع في لوانتشوان بمعابد ذهبية على القمة وبحار سحب وتلفريك طويل."
      }
    }
  );

  city.route = [
    { stops: [
      { id: "longmen-grottoes", hours: 3, transport: "taxi" },
      { id: "luoyang-museum", hours: 2, transport: "taxi" },
      { id: "luoyi-old-town", hours: 2, transport: "taxi" }
    ] },
    { stops: [
      { id: "white-horse-temple", hours: 2, transport: "taxi" },
      { id: "guanlin", hours: 1.5, transport: "taxi" },
      { id: "lijingmen", hours: 1, transport: "taxi" }
    ] },
    { stops: [
      { id: "yingtianmen", hours: 1.5, transport: "walk" },
      { id: "mingtang-tiantang", hours: 2, transport: "walk" },
      { id: "luoyang-old-town", hours: 1.5, transport: "walk" }
    ] },
    { stops: [{ id: "laojunshan", hours: 5, transport: "taxi" }] }
  ];
})();
