/* Urumqi expansion: two attractions and a two-day route. */
(function () {
  "use strict";
  var city = (window.HELLO_CHINA_CITIES && window.HELLO_CHINA_CITIES.cities || []).filter(function (c) {
    return c.id === "urumqi";
  })[0];
  if (!city) return;

  city.attractions.push(
    {
      id: "hongshan-park", zh: "红山公园", kind: "park", palette: "clay", hours: 1.5, ticket: "free", photosPending: true,
      photos: ["/uploads/real/bing-wlmq-hongshan-1.jpg"], photoCredit: "Bing Images",
      name: { en: "Hongshan Park", es: "Parque Hongshan", ja: "紅山公園", ko: "훙산 공원", fr: "Parc Hongshan", de: "Hongshan-Park", ru: "Парк Хуншань", ar: "حديقة هونغشان" },
      blurb: {
        en: "A rocky hill in the city centre with a red pagoda, gardens and views over Urumqi's skyline.",
        es: "Una colina rocosa en el centro con una pagoda roja, jardines y vistas al horizonte de Urumqi.",
        ja: "市中央の岩山。赤い塔、庭園、ウルムチの街並みの眺めがあります。",
        ko: "도심의 바위 언덕. 붉은 탑, 정원, 우루무치 스카이라인 전망이 있습니다.",
        fr: "Une colline rocheuse au centre-ville avec une pagode rouge, des jardins et des vues sur Urumqi.",
        de: "Ein felsiger Hügel im Stadtzentrum mit roter Pagode, Gärten und Blick auf Urumqis Skyline.",
        ru: "Скалистый холм в центре города с красной пагодой, садами и видом на Урумчи.",
        ar: "تل صخري في وسط المدينة بمعبد أحمر وحدائق وإطلالات على أفق أورومتشي."
      }
    },
    {
      id: "nanshan-pasture", zh: "南山牧场", kind: "mountain", palette: "jade", hours: 4, ticket: "¥60", photosPending: true,
      photos: ["/uploads/real/bing-wlmq-nanshan-1.jpg"], photoCredit: "Bing Images",
      name: { en: "Nanshan Pasture", es: "Pasto de Nanshan", ja: "南山牧場", ko: "난산 목장", fr: "Pâturage de Nanshan", de: "Nanshan-Weide", ru: "Пастбище Наньшань", ar: "مرعى نانشان" },
      blurb: {
        en: "Alpine meadows and spruce forests south of the city, with yurts, horses and cool summer air.",
        es: "Praderas alpinas y bosques de abetos al sur de la ciudad, con yurtas, caballos y aire fresco de verano.",
        ja: "市南部の高山草原とトウヒ林。ゲル、馬、涼しい夏の空気があります。",
        ko: "도시 남쪽의 고산 초원과 가문비숲. 유르트, 말, 시원한 여름 공기가 있습니다.",
        fr: "Des prairies alpines et forêts d'épicéas au sud de la ville, avec yourtes, chevaux et air frais.",
        de: "Almwiesen und Fichtenwälder südlich der Stadt mit Jurten, Pferden und kühler Sommerluft.",
        ru: "Альпийские луга и еловые леса к югу от города с юртами, лошадьми и прохладой.",
        ar: "مروج ألبية وغابات تنوب جنوب المدينة، بخيام ويورت وخيول وهواء صيفي بارد."
      }
    }
  );

  city.route = [
    { stops: [
      { id: "tianchi-lake", hours: 4, transport: "taxi" },
      { id: "xinjiang-museum", hours: 2, transport: "taxi" },
      { id: "grand-bazaar", hours: 2, transport: "taxi" }
    ] },
    { stops: [
      { id: "hongshan-park", hours: 1.5, transport: "walk" },
      { id: "nanshan-pasture", hours: 4, transport: "taxi" }
    ] }
  ];
})();
