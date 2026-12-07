/* Changsha expansion: two attractions and a two-day route. */
(function () {
  "use strict";
  var city = (window.HELLO_CHINA_CITIES && window.HELLO_CHINA_CITIES.cities || []).filter(function (c) {
    return c.id === "changsha";
  })[0];
  if (!city) return;

  city.attractions.push(
    {
      id: "yuelu-mountain", zh: "岳麓山", kind: "mountain", palette: "jade", hours: 3, ticket: "free", photosPending: true,
      photos: ["/uploads/real/bing-cs-yuelu-1.jpg"], photoCredit: "Bing Images",
      name: { en: "Yuelu Mountain", es: "Monte Yuelu", ja: "岳麓山", ko: "웨루산", fr: "Mont Yuelu", de: "Yuelu-Berg", ru: "Гора Юэлу", ar: "جبل يويلي" },
      blurb: {
        en: "A wooded hill above the Xiang River with ancient academies, temples, tombs and autumn maples.",
        es: "Una colina boscosa sobre el río Xiang con academias antiguas, templos, tumbas y arces otoñales.",
        ja: "湘江を見下ろす森の丘。古い書院、寺、墓、秋の紅葉があります。",
        ko: "샹장강을 내려다보는 숲 언덕. 옛 서원, 사원, 묘, 가을 단풍이 있습니다.",
        fr: "Une colline boisée au-dessus de la rivière Xiang avec d'anciennes académies, temples, tombes et érables d'automne.",
        de: "Ein bewaldeter Hügel über dem Xiang-Fluss mit alten Akademien, Tempeln, Gräbern und Herbstahorn.",
        ru: "Лесистый холм над рекой Сян с древними академиями, храмами, гробницами и осенними клёнами.",
        ar: "تل مشجر فوق نهر شيانغ بأكاديميات قديمة ومعابد ومقابر وقيقب خريفي."
      }
    },
    {
      id: "taiping-old-street", zh: "太平老街", kind: "lane", palette: "clay", hours: 1.5, ticket: "free", photosPending: true,
      photos: ["/uploads/real/bing-cs-taiping-1.jpg"], photoCredit: "Bing Images",
      name: { en: "Taiping Old Street", es: "Calle Antigua de Taiping", ja: "太平老街", ko: "타이핑 옛 거리", fr: "Vieille rue de Taiping", de: "Taiping-Altstadtstraße", ru: "Старая улица Тайпин", ar: "شارع تايبينغ القديم" },
      blurb: {
        en: "A preserved Qing-era street of grey-brick shops, snack stalls and teahouses in the old city.",
        es: "Una calle preservada de la era Qing con tiendas de ladrillo gris, puestos de aperitivos y casas de té.",
        ja: "清代の街並みを残す通り。灰色レンガの店、小吃屋台、茶館が並びます。",
        ko: "청나라 거리를 보존한 거리. 회색 벽돌 가게, 간식 노점, 찻집이 있습니다.",
        fr: "Une rue Qing préservée avec boutiques en brique grise, stands de snacks et maisons de thé.",
        de: "Eine erhaltene Straße aus der Qing-Zeit mit grauen Backsteinläden, Imbissständen und Teehäusern.",
        ru: "Сохранённая улица эпохи Цин с серыми кирпичными лавками, закусочными и чайными.",
        ar: "شارع محفوظ من عهد تشينغ بمتاجر طوب رمادي وأكشاك وجبات خفيفة ومقاهي شاي."
      }
    }
  );

  city.route = [
    { stops: [
      { id: "yuelu-academy", hours: 1.5, transport: "taxi" },
      { id: "yuelu-mountain", hours: 3, transport: "walk" },
      { id: "orange-isle", hours: 2, transport: "taxi" }
    ] },
    { stops: [
      { id: "hunan-museum", hours: 2.5, transport: "taxi" },
      { id: "taiping-old-street", hours: 1.5, transport: "taxi" }
    ] }
  ];
})();
