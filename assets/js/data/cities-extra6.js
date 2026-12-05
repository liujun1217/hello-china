/* Beijing city-specific extensions: Summer Palace and Beihai Park. */
(function () {
  "use strict";
  var cities = (window.HELLO_CHINA_CITIES && window.HELLO_CHINA_CITIES.cities) || [];
  var city = cities.filter(function (c) { return c.id === "beijing"; })[0];
  if (!city) return;
  function L(en, es, ja, ko, fr, de, ru, ar) {
    return { en: en, es: es, ja: ja, ko: ko, fr: fr, de: de, ru: ru, ar: ar };
  }
  function N(en, zh, ja, ko) {
    return { en: en, es: en, ja: ja, ko: ko, fr: en, de: en, ru: en, ar: en };
  }
  var summer = {
    id: "summer-palace", zh: "颐和园",
    name: N("Summer Palace", "颐和园", "頤和園", "이허위안"),
    kind: "garden", palette: "jade", hours: 3, ticket: "¥30–60",
    blurb: L(
      "The Qing imperial garden around Kunming Lake: long corridors, a marble boat and hilltop views.",
      "El jardín imperial Qing alrededor del lago Kunming: largos corredores, un barco de mármol y vistas desde la colina.",
      "昆明湖を囲む清の離宮。長い回廊、大理石の舟、丘からの眺めが見どころです。",
      "쿤밍호를 둘러싼 청나라 황실 정원으로 긴 회랑, 대리석 배, 언덕 전망이 유명합니다.",
      "Le jardin impérial Qing autour du lac Kunming : longs couloirs, bateau de marbre et vues depuis la colline.",
      "Der kaiserliche Qing-Garten am Kunming-See: lange Korridore, Marmorboot und Aussicht vom Hügel.",
      "Императорский сад Цин у озера Куньмин: длинные галереи, мраморная лодка и виды с холма.",
      "حديقة إمبراطورية من عهد تشينغ حول بحيرة كونمينغ: ممرات طويلة وقارب رخامي وإطلالات من التل."
    ),
    photos: [
      "/uploads/real/beijing-summer-1.jpg",
      "/uploads/real/beijing-summer-2.jpg",
      "/uploads/real/beijing-summer-3.jpg"
    ],
    photoCredit: "Pexels"
  };
  var beihai = {
    id: "beihai-park", zh: "北海公园",
    name: N("Beihai Park", "北海公园", "北海公園", "베이하이 공원"),
    kind: "lake", palette: "jade", hours: 2, ticket: "¥10",
    blurb: L(
      "An imperial lake park with the White Dagoba, lotus ponds and boats just north of the Forbidden City.",
      "Un parque imperial junto al lago con la Dagoba Blanca, estanques de loto y barcas al norte de la Ciudad Prohibida.",
      "故宮の北にある皇帝の庭園。白塔、蓮池、ボート遊びが楽しめます。",
      "자금성 북쪽의 황실 호수 공원으로 흰 탑, 연못, 보트가 있습니다.",
      "Un parc impérial autour du lac avec la Dagoba blanche, des étangs de lotus et des bateaux au nord de la Cité interdite.",
      "Ein kaiserlicher Seepark mit Weißer Dagoba, Lotusbecken und Booten nördlich der Verbotenen Stadt.",
      "Императорский парк у озера с Белой пагодой, лотосовыми прудами и лодками к северу от Запретного города.",
      "حديقة إمبراطورية على البحيرة مع الداغوبا البيضاء وبرك اللوتس والقوارب شمال المدينة المحرمة."
    ),
    photos: [
      "/uploads/real/beijing-beihai-1.jpg",
      "/uploads/real/beijing-beihai-2.jpg",
      "/uploads/real/beijing-beihai-3.jpg"
    ],
    photoCredit: "Pexels"
  };
  if (!city.attractions.some(function (a) { return a.id === summer.id; })) city.attractions.push(summer);
  if (!city.attractions.some(function (a) { return a.id === beihai.id; })) city.attractions.push(beihai);
  if (city.route && !city.route.some(function (d) { return (d.stops || []).some(function (s) { return s.id === summer.id; }); })) {
    city.route.push({ stops: [
      { id: summer.id, hours: 3, transport: "taxi" },
      { id: beihai.id, hours: 2, transport: "taxi" }
    ] });
  }
})();
