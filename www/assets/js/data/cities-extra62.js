/* Nanchang expansion: two attractions and a two-day route. */
(function () {
  "use strict";
  var city = (window.HELLO_CHINA_CITIES && window.HELLO_CHINA_CITIES.cities || []).filter(function (c) {
    return c.id === "nanchang";
  })[0];
  if (!city) return;

  city.attractions.push(
    {
      id: "nanchang-star-wheel", zh: "南昌之星摩天轮", kind: "skyline", palette: "dusk", hours: 1.5, ticket: "¥50", photosPending: true,
      photos: ["/uploads/real/bing-nc-wheel-2.jpg"], photoCredit: "Bing Images",
      name: { en: "Nanchang Star Ferris Wheel", es: "Noria Estrella de Nanchang", ja: "南昌之星観覧車", ko: "난창 스타 관람차", fr: "Grande roue Star de Nanchang", de: "Nanchang-Star-Riesenrad", ru: "Колесо обозрения «Звезда Наньчана»", ar: "عجلة نانتشانغ ستار" },
      blurb: {
        en: "A giant riverside Ferris wheel with glass cabins and sweeping views over the Gan River and city lights.",
        es: "Una noria gigante junto al río con cabinas de cristal y vistas al río Gan y las luces de la ciudad.",
        ja: "川沿いの巨大観覧車。ガラスゴンドラから赣江と街の灯りを望めます。",
        ko: "강변의 거대 관람차. 유리 캐빈에서 간장강과 도시 야경을 볼 수 있습니다.",
        fr: "Une grande roue au bord du fleuve avec cabines vitrées et vues sur la rivière Gan et les lumières de la ville.",
        de: "Ein riesiges Riesenrad am Fluss mit Glaskabinen und Blick auf den Gan-Fluss und die Stadtlichter.",
        ru: "Гигантское колесо обозрения у реки со стеклянными кабинами и видом на Ганьцзян и огни города.",
        ar: "عجلة عملاقة على ضفة النهر بمقصورات زجاجية وإطلالات على نهر غان وأضواء المدينة."
      }
    },
    {
      id: "haihunhou-museum", zh: "海昏侯国遗址博物馆", kind: "palace", palette: "gold", hours: 2.5, ticket: "¥60", photosPending: true,
      photos: ["/uploads/real/bing-nc-haihun-2.jpg"], photoCredit: "Bing Images",
      name: { en: "Haihunhou State Museum", es: "Museo del Estado de Haihunhou", ja: "海昏侯国遺跡博物館", ko: "하이훈후국 유적박물관", fr: "Musée de l'État de Haihunhou", de: "Haihunhou-Staatsmuseum", ru: "Музей государства Хайхуньхоу", ar: "متحف دولة هايهونهو" },
      blurb: {
        en: "A museum of the Western Han Marquis of Haihun tomb, displaying gold, bronzes, bamboo slips and coffins.",
        es: "Un museo de la tumba del marqués de Haihun de los Han Occidentales, con oro, bronces, tablillas de bambú y ataúdes.",
        ja: "前漢・海昏侯墓の博物館。金器、青銅器、竹簡、棺を展示します。",
        ko: "전한 해혼후 묘의 박물관. 금기, 청동기, 죽간, 관을 전시합니다.",
        fr: "Un musée de la tombe du marquis de Haihun des Han occidentaux, avec or, bronzes, lamelles de bambou et cercueils.",
        de: "Ein Museum zum Grab des Markgrafen von Haihun der Westlichen Han mit Gold, Bronzen, Bambusstreifen und Särgen.",
        ru: "Музей гробницы маркиза Хайхуньхоу Западной Хань с золотом, бронзой, бамбуковыми дощечками и гробами.",
        ar: "متحف مقبرة ماركيز هايهونهو من هان الغربية، يعرض الذهب والبرونز وشرائح الخيزران والتوابيت."
      }
    }
  );

  city.route = [
    { stops: [
      { id: "tengwang-pavilion", hours: 1.5, transport: "walk" },
      { id: "bayi-square", hours: 1, transport: "walk" },
      { id: "jiangxi-museum", hours: 2, transport: "taxi" }
    ] },
    { stops: [
      { id: "nanchang-star-wheel", hours: 1.5, transport: "taxi" },
      { id: "haihunhou-museum", hours: 2.5, transport: "taxi" }
    ] }
  ];
})();
