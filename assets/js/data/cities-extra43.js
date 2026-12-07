/* Wuhan expansion: two attractions and a two-day route. */
(function () {
  "use strict";
  var city = (window.HELLO_CHINA_CITIES && window.HELLO_CHINA_CITIES.cities || []).filter(function (c) {
    return c.id === "wuhan";
  })[0];
  if (!city) return;

  city.attractions.push(
    {
      id: "wuhan-yangtze-bridge", zh: "武汉长江大桥", kind: "skyline", palette: "dusk", hours: 1, ticket: "free", photosPending: true,
      photos: ["/uploads/real/bing-wh-bridge-1.jpg"], photoCredit: "Bing Images",
      name: { en: "Wuhan Yangtze River Bridge", es: "Puente del Yangtsé de Wuhan", ja: "武漢長江大橋", ko: "우한 장강대교", fr: "Pont sur le Yangtsé de Wuhan", de: "Wuhan-Jangtse-Brücke", ru: "Мост через Янцзы в Ухане", ar: "جسر نهر اليانغتسي في ووهان" },
      blurb: {
        en: "The first road-rail bridge across the Yangtze, with a walkway and classic views of the river and Yellow Crane Tower.",
        es: "El primer puente de carretera y ferrocarril sobre el Yangtsé, con pasarela y vistas clásicas del río y la Torre de la Grulla Amarilla.",
        ja: "長江初の道路・鉄道併用橋。歩道から川と黄鶴楼の眺めが楽しめます。",
        ko: "창장강 최초의 도로·철도 겸용 다리. 보행로에서 강과 황학루 전망을 즐길 수 있습니다.",
        fr: "Le premier pont route-rail sur le Yangtsé, avec une passerelle et des vues classiques sur le fleuve et la tour de la Grue jaune.",
        de: "Die erste Straßen- und Eisenbahnbrücke über den Yangtse mit Fußweg und klassischem Blick auf Fluss und Gelber-Kranich-Turm.",
        ru: "Первый автомобильно-железнодорожный мост через Янцзы с пешеходной дорожкой и видом на реку и башню Жёлтого журавля.",
        ar: "أول جسر للطرق والسكك عبر اليانغتسي، بممر مشي وإطلالات كلاسيكية على النهر وبرج الكركي الأصفر."
      }
    },
    {
      id: "tanhualin", zh: "昙华林", kind: "lane", palette: "clay", hours: 1.5, ticket: "free", photosPending: true,
      photos: ["/uploads/real/bing-wh-tanhualin-2.jpg"], photoCredit: "Bing Images",
      name: { en: "Tanhualin", es: "Tanhualin", ja: "曇華林", ko: "탄화린", fr: "Tanhualin", de: "Tanhualin", ru: "Таньхуалинь", ar: "تانهوالين" },
      blurb: {
        en: "A historic neighbourhood of old churches, schools, studios and cafés on a gentle hill near the river.",
        es: "Un barrio histórico con iglesias antiguas, escuelas, estudios y cafés en una colina suave junto al río.",
        ja: "川近くのなだらかな丘にある、古い教会、学校、スタジオ、カフェの歴史地区。",
        ko: "강 근처 완만한 언덕의 옛 교회, 학교, 스튜디오, 카페가 있는 역사 지구.",
        fr: "Un quartier historique avec anciennes églises, écoles, ateliers et cafés sur une colline douce près du fleuve.",
        de: "Ein historisches Viertel mit alten Kirchen, Schulen, Ateliers und Cafés auf einem sanften Hügel nahe dem Fluss.",
        ru: "Исторический квартал со старыми церквями, школами, мастерскими и кафе на пологом холме у реки.",
        ar: "حي تاريخي بكنائس قديمة ومدارس واستوديوهات ومقاهي على تل لطيف قرب النهر."
      }
    }
  );

  city.route = [
    { stops: [
      { id: "yellow-crane-tower", hours: 1.5, transport: "walk" },
      { id: "wuhan-yangtze-bridge", hours: 1, transport: "walk" },
      { id: "tanhualin", hours: 1.5, transport: "taxi" }
    ] },
    { stops: [
      { id: "hubei-museum", hours: 2.5, transport: "taxi" },
      { id: "east-lake", hours: 2, transport: "taxi" }
    ] }
  ];
})();
