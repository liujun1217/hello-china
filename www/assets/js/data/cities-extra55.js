/* Quanzhou expansion: two attractions and a two-day route. */
(function () {
  "use strict";
  var city = (window.HELLO_CHINA_CITIES && window.HELLO_CHINA_CITIES.cities || []).filter(function (c) {
    return c.id === "quanzhou";
  })[0];
  if (!city) return;

  city.attractions.push(
    {
      id: "qingyuan-mountain", zh: "清源山", kind: "mountain", palette: "jade", hours: 3, ticket: "¥70", photosPending: true,
      photos: ["/uploads/real/bing-qz-qingyuan-2.jpg"], photoCredit: "Bing Images",
      name: { en: "Qingyuan Mountain", es: "Monte Qingyuan", ja: "清源山", ko: "칭위안산", fr: "Mont Qingyuan", de: "Qingyuan-Berg", ru: "Гора Цинъюань", ar: "جبل تشينغيوان" },
      blurb: {
        en: "A Taoist mountain overlooking the city, famous for its giant Laozi stone statue and old cliff carvings.",
        es: "Una montaña taoísta sobre la ciudad, famosa por su gigantesca estatua de piedra de Laozi y sus grabados rupestres.",
        ja: "街を見下ろす道教の山。巨大な老子石像と古い磨崖刻で知られます。",
        ko: "도시를 내려다보는 도교 산. 거대한 노자 석상과 오래된 마애각으로 유명합니다.",
        fr: "Une montagne taoïste dominant la ville, célèbre pour son immense statue de Laozi et ses gravures rupestres.",
        de: "Ein daoistischer Berg über der Stadt, berühmt für seine riesige Laozi-Steinstatue und alten Felsritzungen.",
        ru: "Даосская гора над городом, знаменитая гигантской каменной статуей Лао-цзы и древними наскальными рельефами.",
        ar: "جبل طاوي يطل على المدينة، يشتهر بتمثال لاوتسي الحجري الضخم ونقوش صخرية قديمة."
      }
    },
    {
      id: "xunpu-village", zh: "蟳埔村", kind: "lane", palette: "clay", hours: 2, ticket: "free", photosPending: true,
      photos: ["/uploads/real/bing-qz-xunpu-1.jpg"], photoCredit: "Bing Images",
      name: { en: "Xunpu Village", es: "Aldea de Xunpu", ja: "蟳埔村", ko: "쉰푸 마을", fr: "Village de Xunpu", de: "Dorf Xunpu", ru: "Деревня Сюньпу", ar: "قرية شونبو" },
      blurb: {
        en: "A fishing village of oyster-shell walls, where women wear elaborate floral headdresses.",
        es: "Un pueblo pesquero de muros de conchas de ostra, donde las mujeres llevan elaborados tocados florales.",
        ja: "牡蠣殻の壁の漁村。女性が華やかな花飾りを身につけます。",
        ko: "굴 껍데기 벽의 어촌. 여성들이 화려한 꽃 머리 장식을 합니다.",
        fr: "Un village de pêcheurs aux murs de coquilles d'huîtres, où les femmes portent de riches coiffes fleuries.",
        de: "Ein Fischerdorf mit Austernschalenmauern, in dem Frauen kunstvolle Blumenkopfbedeckungen tragen.",
        ru: "Рыбацкая деревня с устричными стенами, где женщины носят пышные цветочные головные уборы.",
        ar: "قرية صيادين بجدران من أصداف المحار، حيث ترتدي النساء أغطية رأس زهرية مزخرفة."
      }
    }
  );

  city.route = [
    { stops: [
      { id: "kaiyuan-temple", hours: 1.5, transport: "walk" },
      { id: "west-street", hours: 1.5, transport: "walk" },
      { id: "qingyuan-mountain", hours: 3, transport: "taxi" }
    ] },
    { stops: [
      { id: "luoyang-bridge", hours: 1.5, transport: "taxi" },
      { id: "xunpu-village", hours: 2, transport: "taxi" }
    ] }
  ];
})();
