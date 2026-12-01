/* Additional major city: Shenzhen. */
(function () {
  "use strict";
  if (!window.HELLO_CHINA_CITIES) return;
  var B = window.HELLO_CHINA_CITY_BLURBS;
  function L(en, es, ja, ko, fr, de, ru, ar) {
    return { en: en, es: es, ja: ja, ko: ko, fr: fr, de: de, ru: ru, ar: ar };
  }
  function N(en, zh, ja, ko) {
    return { en: en, es: en, ja: ja, ko: ko, fr: en, de: en, ru: en, ar: en };
  }

  window.HELLO_CHINA_CITIES.cities.push({
    id: "shenzhen", zh: "深圳",
    name: L("Shenzhen", "Shenzhen", "深圳", "선전", "Shenzhen", "Shenzhen", "Шэньчжэнь", "شنتشن"),
    tag: L("Tech city by the sea", "Ciudad tecnológica junto al mar", "海辺のテック都市", "바다의 기술 도시", "Ville tech au bord de la mer", "Technologiestadt am Meer", "Технологический город у моря", "مدينة تقنية على البحر"),
    intro: L(
      "A young megacity of skyline views, waterfront parks and theme-park fun.",
      "Una megaciudad joven con vistas al skyline, parques junto al mar y parques temáticos.",
      "スカイライン、海辺の公園、テーマパークが楽しめる若い大都市です。",
      "스카이라인과 해변 공원, 테마파크를 즐길 수 있는 젊은 대도시입니다.",
      "Une jeune mégapole avec skyline, parcs en bord de mer et parcs à thème.",
      "Eine junge Megastadt mit Skyline, Uferparks und Freizeitparks.",
      "Молодой мегаполис с небоскрёбами, набережными парками и парками развлечений.",
      "مدينة عملاقة شابة تضم أفقًا معماريًا وحدائق ساحلية ومدن ملاهٍ."
    ),
    kind: "skyline", palette: "dawn",
    heroPhoto: "/uploads/shenzhen-pingan-3.jpg", heroPhotoCredit: "Wikimedia Commons",
    attractions: [
      {
        id: "window-of-the-world", zh: "世界之窗",
        name: N("Window of the World", "世界之窗", "世界の窓", "세계의 창"),
        kind: "family", palette: "dusk", hours: 4, ticket: "¥220", blurb: B.family,
        photos: ["/uploads/shenzhen-window-1.jpg", "/uploads/shenzhen-window-2.jpg", "/uploads/shenzhen-window-3.jpg"],
        photoCredit: "Wikimedia Commons"
      },
      {
        id: "shenzhen-bay-park", zh: "深圳湾公园",
        name: N("Shenzhen Bay Park", "深圳湾公园", "深圳湾公園", "선전만 공원"),
        kind: "water", palette: "jade", hours: 3, ticket: "Free", blurb: B.nature,
        photos: ["/uploads/shenzhen-bay-1.jpg", "/uploads/shenzhen-bay-2.jpg", "/uploads/shenzhen-bay-3.jpg"],
        photoCredit: "Wikimedia Commons"
      },
      {
        id: "ping-an-finance-centre", zh: "平安金融中心",
        name: N("Ping An Finance Centre", "平安金融中心", "平安金融センター", "핑안 파이낸스 센터"),
        kind: "skyline", palette: "dusk", hours: 2, ticket: "¥200", blurb: B.view,
        photos: ["/uploads/shenzhen-pingan-3.jpg", "/uploads/shenzhen-pingan-1.jpg", "/uploads/shenzhen-pingan-2.jpg"],
        photoCredit: "Wikimedia Commons"
      }
    ],
    route: [
      { stops: [{ id: "window-of-the-world", hours: 4, transport: "taxi" }, { id: "shenzhen-bay-park", hours: 3, transport: "taxi" }] },
      { stops: [{ id: "ping-an-finance-centre", hours: 2, transport: "metro" }] }
    ],
    hotels: [
      { name: "Four Seasons Hotel Shenzhen", zh: "深圳四季酒店", area: "Futian", areaZh: "福田", stars: 5, price: "¥1,800", tags: ["foreign", "metro"] },
      { name: "The Langham, Shenzhen", zh: "深圳朗廷酒店", area: "Futian", areaZh: "福田", stars: 5, price: "¥1,200", tags: ["foreign"] }
    ]
  });
})();
