/* Lianyungang expansion: three attractions and a three-day route. */
(function () {
  "use strict";
  var city = (window.HELLO_CHINA_CITIES && window.HELLO_CHINA_CITIES.cities || []).filter(function (c) {
    return c.id === "lianyungang";
  })[0];
  if (!city) return;

  city.attractions.push(
    {
      id: "kongwang-mountain", zh: "孔望山", kind: "mountain", palette: "stone", hours: 2, ticket: "¥40", photosPending: true,
      photos: ["/uploads/real/bing-lyg-kongwang-1.jpg"], photoCredit: "Bing Images",
      name: { en: "Kongwang Mountain", es: "Monte Kongwang", ja: "孔望山", ko: "쿵왕산", fr: "Mont Kongwang", de: "Kongwang-Berg", ru: "Гора Кунван", ar: "جبل كونغوانغ" },
      blurb: {
        en: "A small mountain of Han-dynasty rock carvings and Buddhist statues, with views over the old coast.",
        es: "Una pequeña montaña con tallas rupestres Han y estatuas budistas, con vistas a la antigua costa.",
        ja: "漢代の磨崖刻と仏像がある小さな山。古い海岸を見渡せます。",
        ko: "한나라 마애각과 불상이 있는 작은 산. 옛 해안을 조망할 수 있습니다.",
        fr: "Une petite montagne de gravures rupestres Han et de statues bouddhistes, avec vue sur l'ancienne côte.",
        de: "Ein kleiner Berg mit Han-Felsritzungen und Buddhastatuen und Blick auf die alte Küste.",
        ru: "Небольшая гора с ханьскими наскальными рельефами и буддийскими статуями, с видом на старый берег.",
        ar: "جبل صغير بنقوش صخرية من عهد هان وتماثيل بوذية، يطل على الساحل القديم."
      }
    },
    {
      id: "haizhou-ancient-town", zh: "海州古城", kind: "lane", palette: "clay", hours: 1.5, ticket: "free", photosPending: true,
      photos: ["/uploads/real/bing-lyg-haizhou-2.jpg"], photoCredit: "Bing Images",
      name: { en: "Haizhou Ancient Town", es: "Ciudad Antigua de Haizhou", ja: "海州古城", ko: "하이저우 고성", fr: "Vieille ville de Haizhou", de: "Altstadt Haizhou", ru: "Древний город Хайчжоу", ar: "بلدة هايتشو القديمة" },
      blurb: {
        en: "A restored old town of city gates, drum towers and stone streets at the foot of Jinping Mountain.",
        es: "Una ciudad antigua restaurada con puertas, torres de tambor y calles de piedra al pie del monte Jinping.",
        ja: "錦屏山の麓にある、城門、鼓楼、石畳の通りが残る再整備された古い町。",
        ko: "진핑산 기슭의 성문, 고루, 돌길이 있는 복원된 옛 마을.",
        fr: "Une vieille ville restaurée avec portes, tours de tambour et rues de pierre au pied du mont Jinping.",
        de: "Eine restaurierte Altstadt mit Stadttoren, Trommeltürmen und Steinstraßen am Fuß des Jinping-Bergs.",
        ru: "Восстановленный старый город с воротами, барабанными башнями и каменными улицами у горы Цзиньпин.",
        ar: "بلدة قديمة مرممة ببوابات وأبراج طبل وشوارع حجرية عند سفح جبل جينبينغ."
      }
    },
    {
      id: "dayi-mountain", zh: "大伊山", kind: "mountain", palette: "jade", hours: 2.5, ticket: "¥60", photosPending: true,
      photos: ["/uploads/real/bing-lyg-dayi-1.jpg"], photoCredit: "Bing Images",
      name: { en: "Dayi Mountain", es: "Monte Dayi", ja: "大伊山", ko: "다이산", fr: "Mont Dayi", de: "Dayi-Berg", ru: "Гора Даи", ar: "جبل دايي" },
      blurb: {
        en: "A forested hill in Guanyun with temples, a giant Buddha statue and walking trails.",
        es: "Una colina boscosa en Guanyun con templos, una estatua gigante de Buda y senderos.",
        ja: "灌雲の森の丘。寺、巨大な仏像、遊歩道があります。",
        ko: "관윈의 숲 언덕. 사원, 거대 불상, 산책로가 있습니다.",
        fr: "Une colline boisée à Guanyun avec temples, statue géante de Bouddha et sentiers.",
        de: "Ein bewaldeter Hügel in Guanyun mit Tempeln, einer riesigen Buddhastatue und Wanderwegen.",
        ru: "Лесистый холм в Гуаньюне с храмами, гигантской статуей Будды и тропами.",
        ar: "تل مشجر في غوانيون بمعابد وتمثال بوذا ضخم وممرات مشي."
      }
    }
  );

  city.route = [
    { stops: [
      { id: "huaguo-mountain", hours: 3, transport: "taxi" },
      { id: "kongwang-mountain", hours: 2, transport: "taxi" },
      { id: "haizhou-ancient-town", hours: 1.5, transport: "taxi" }
    ] },
    { stops: [
      { id: "liandao-beach", hours: 3, transport: "taxi" },
      { id: "yuntai-mountain", hours: 3, transport: "taxi" }
    ] },
    { stops: [{ id: "dayi-mountain", hours: 2.5, transport: "taxi" }] }
  ];
})();
