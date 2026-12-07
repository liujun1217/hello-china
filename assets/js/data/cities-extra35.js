/* Dalian expansion: two attractions and a three-day route. */
(function () {
  "use strict";
  var city = (window.HELLO_CHINA_CITIES && window.HELLO_CHINA_CITIES.cities || []).filter(function (c) {
    return c.id === "dalian";
  })[0];
  if (!city) return;

  city.attractions.push(
    {
      id: "jinshitan", zh: "金石滩", kind: "water", palette: "jade", hours: 4, ticket: "free", photosPending: true,
      photos: ["/uploads/real/bing-dl-jinshitan-1.jpg"], photoCredit: "Bing Images",
      name: { en: "Jinshitan", es: "Jinshitan", ja: "金石灘", ko: "진스탄", fr: "Jinshitan", de: "Jinshitan", ru: "Цзиньшитань", ar: "جينشيتان" },
      blurb: {
        en: "A coastal resort of golden beaches, sea cliffs, rock formations and a geological park east of Dalian.",
        es: "Un destino costero de playas doradas, acantilados, formaciones rocosas y un parque geológico al este de Dalian.",
        ja: "大連東部の海岸リゾート。黄金のビーチ、海食崖、奇岩、地質公園があります。",
        ko: "다롄 동쪽 해안 휴양지. 황금빛 해변, 해식 절벽, 기암, 지질공원이 있습니다.",
        fr: "Une station côtière de plages dorées, falaises, formations rocheuses et parc géologique à l'est de Dalian.",
        de: "Ein Küstenort mit goldenen Stränden, Klippen, Felsformationen und Geopark östlich von Dalian.",
        ru: "Приморский курорт с золотыми пляжами, скалами, каменными образованиями и геопарком к востоку от Даляня.",
        ar: "منتجع ساحلي بشواطئ ذهبية وجروف وتشكيلات صخرية وحديقة جيولوجية شرق داليان."
      }
    },
    {
      id: "lushun", zh: "旅顺口", kind: "water", palette: "dusk", hours: 3, ticket: "free", photosPending: true,
      photos: ["/uploads/real/bing-dl-lushun-2.jpg"], photoCredit: "Bing Images",
      name: { en: "Lüshun", es: "Lüshun", ja: "旅順口", ko: "뤼순커우", fr: "Lüshun", de: "Lüshun", ru: "Люйшунь", ar: "لوشون" },
      blurb: {
        en: "A historic port at the tip of the Liaodong Peninsula, with forts, museums and dramatic coastal views.",
        es: "Un puerto histórico en la punta de la península de Liaodong, con fuertes, museos y vistas costeras.",
        ja: "遼東半島の先端にある歴史ある港。砲台、博物館、海岸の絶景があります。",
        ko: "랴오둥반도 끝의 역사 항구. 요새, 박물관, 해안 절경이 있습니다.",
        fr: "Un port historique à la pointe de la péninsule du Liaodong, avec forts, musées et vues côtières.",
        de: "Ein historischer Hafen an der Spitze der Liaodong-Halbinsel mit Festungen, Museen und Küstenblicken.",
        ru: "Исторический порт на оконечности Ляодунского полуострова с фортами, музеями и видами на море.",
        ar: "ميناء تاريخي عند طرف شبه جزيرة لياودونغ، بقلاع ومتاحف وإطلالات ساحلية."
      }
    }
  );

  city.route = [
    { stops: [
      { id: "xinghai-square", hours: 1.5, transport: "walk" },
      { id: "laohutan-ocean-park", hours: 3, transport: "taxi" },
      { id: "bangchuidao", hours: 2, transport: "taxi" }
    ] },
    { stops: [{ id: "jinshitan", hours: 4, transport: "taxi" }] },
    { stops: [{ id: "lushun", hours: 3, transport: "taxi" }] }
  ];
})();
