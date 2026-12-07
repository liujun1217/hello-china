/* Taizhou expansion: two attractions and a three-day route. */
(function () {
  "use strict";
  var city = (window.HELLO_CHINA_CITIES && window.HELLO_CHINA_CITIES.cities || []).filter(function (c) {
    return c.id === "taizhou-js";
  })[0];
  if (!city) return;

  city.attractions.push(
    {
      id: "taizhou-old-street", zh: "泰州老街", kind: "lane", palette: "dusk", hours: 1.5, ticket: "free", photosPending: true,
      photos: ["/uploads/real/bing-tz-oldstreet-1.jpg"], photoCredit: "Bing Images",
      name: { en: "Taizhou Old Street", es: "Calle Antigua de Taizhou", ja: "泰州老街", ko: "타이저우 옛 거리", fr: "Vieille rue de Taizhou", de: "Altstadtstraße Taizhou", ru: "Старая улица Тайчжоу", ar: "شارع تايتشو القديم" },
      blurb: {
        en: "A restored Qing-style street of snack shops, teahouses and traditional medicine halls beside the city moat.",
        es: "Una calle restaurada de estilo Qing con tiendas de aperitivos, casas de té y farmacias tradicionales junto al foso.",
        ja: "城濠沿いの清代風の通り。小吃店、茶館、伝統薬局が並びます。",
        ko: "성곽 해자 옆 청나라풍 거리. 간식점, 찻집, 전통 약방이 있습니다.",
        fr: "Une rue restaurée de style Qing avec snacks, maisons de thé et pharmacies traditionnelles près des douves.",
        de: "Eine restaurierte Straße im Qing-Stil mit Imbissen, Teehäusern und traditionellen Apotheken am Stadtgraben.",
        ru: "Восстановленная улица в стиле Цин с закусочными, чайными и традиционными аптеками у городского рва.",
        ar: "شارع مرمم على طراز تشينغ بمتاجر وجبات خفيفة ومقاهي شاي وصيدليات تقليدية بجوار خندق المدينة."
      }
    },
    {
      id: "xinghua-qianduo", zh: "兴化千垛菜花", kind: "water", palette: "gold", hours: 3, ticket: "¥100", photosPending: true,
      photos: ["/uploads/real/bing-tz-xinghua-2.jpg"], photoCredit: "Bing Images",
      name: { en: "Xinghua Qianduo Rapeseed Fields", es: "Campos de Colza de Xinghua", ja: "興化千垛菜の花", ko: "싱화 첸둬 유채꽃", fr: "Champs de colza de Xinghua", de: "Xinghua-Rapsfelder", ru: "Рапсовые поля Синхуа", ar: "حقول اللفت في شينغهوا" },
      blurb: {
        en: "A spring landscape of raised rapeseed islands surrounded by canals, explored by boat and footbridge.",
        es: "Un paisaje primaveral de islas elevadas de colza rodeadas de canales, para recorrer en barco y pasarelas.",
        ja: "運河に囲まれた菜の花の島々が広がる春の景観。船と木道で巡ります。",
        ko: "운하에 둘러싸인 유채꽃 섬들이 펼쳐지는 봄 풍경. 배와 나무길로 둘러봅니다.",
        fr: "Un paysage printanier d'îles de colza entourées de canaux, à explorer en bateau et à pied.",
        de: "Eine Frühlingslandschaft aus erhöhten Rapsinseln in Kanälen, per Boot und Steg zu erkunden.",
        ru: "Весенний пейзаж островков рапса среди каналов; осматривают с лодки и по настилам.",
        ar: "منظر ربيعي لجزر اللفت المحاطة بالقنوات، يُستكشف بالقوارب والممرات."
      }
    }
  );

  city.route = [
    { stops: [
      { id: "fengcheng-river", hours: 1.5, transport: "walk" },
      { id: "mei-lanfang-memorial", hours: 1.5, transport: "walk" },
      { id: "qiaoyuan-garden", hours: 1.5, transport: "walk" }
    ] },
    { stops: [{ id: "taizhou-old-street", hours: 1.5, transport: "taxi" }] },
    { stops: [{ id: "xinghua-qianduo", hours: 3, transport: "taxi" }] }
  ];
})();
