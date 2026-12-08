/* Emeishan expansion: one temple and a two-day route. */
(function () {
  "use strict";
  var city = (window.HELLO_CHINA_CITIES && window.HELLO_CHINA_CITIES.cities || []).filter(function (c) {
    return c.id === "emeishan";
  })[0];
  if (!city) return;

  city.attractions.push({
    id: "wannian-temple", zh: "万年寺", kind: "temple", palette: "gold", hours: 2, ticket: "¥10",
    photos: ["/uploads/real/wannian-temple-1.jpg", "/uploads/real/wannian-temple-2.jpg", "/uploads/real/wannian-temple-3.jpg"], photoCredit: "User-provided",
    name: { en: "Wannian Temple", es: "Templo Wannian", ja: "万年寺", ko: "만년사", fr: "Temple Wannian", de: "Wannian-Tempel", ru: "Храм Ваньнянь", ar: "معبد واننيان" },
    blurb: {
      en: "One of Emei's oldest temples, famous for its brick hall and the bronze elephant statue of Samantabhadra.",
      es: "Uno de los templos más antiguos de Emei, famoso por su sala de ladrillo y la estatua de bronce del elefante de Samantabhadra.",
      ja: "峨眉山最古の寺の一つ。煉瓦の堂と普賢菩薩の銅製象像で知られます。",
      ko: "어메이산에서 가장 오래된 사원 중 하나. 벽돌 법당과 보현보살 동상으로 유명합니다.",
      fr: "L'un des plus anciens temples d'Emei, célèbre pour sa salle de brique et sa statue de bronze de l'éléphant de Samantabhadra.",
      de: "Einer der ältesten Tempel Emeis, berühmt für seine Ziegelhalle und die bronzene Elefantenstatue des Samantabhadra.",
      ru: "Один из древнейших храмов Эмэйшаня, известный кирпичным залом и бронзовой статуей слона Самантабхадры.",
      ar: "أحد أقدم معابد إمى، يشتهر بقاعته الطوبية وتمثال الفيل البرونزي لسامانتابهادرا."
    }
  });

  city.route = [
    { stops: [
      { id: "baoguo-temple", hours: 1.5, transport: "walk" },
      { id: "wannian-temple", hours: 2, transport: "taxi" }
    ] },
    { stops: [
      { id: "emei-golden-summit", hours: 4, transport: "taxi" },
      { id: "emei-lake", hours: 1.5, transport: "taxi" }
    ] }
  ];
})();
