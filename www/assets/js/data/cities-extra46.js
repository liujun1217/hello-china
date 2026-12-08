/* Dali expansion: two attractions and a two-day route. */
(function () {
  "use strict";
  var city = (window.HELLO_CHINA_CITIES && window.HELLO_CHINA_CITIES.cities || []).filter(function (c) {
    return c.id === "dali";
  })[0];
  if (!city) return;

  city.attractions.push(
    {
      id: "cangshan", zh: "苍山", kind: "mountain", palette: "mist", hours: 4, ticket: "¥40", photosPending: true,
      photos: ["/uploads/real/bing-dali-cangshan-1.jpg"], photoCredit: "Bing Images",
      name: { en: "Cangshan", es: "Montaña Cangshan", ja: "蒼山", ko: "창산", fr: "Mont Cangshan", de: "Cangshan-Gebirge", ru: "Горы Цаншань", ar: "جبال تسانغشان" },
      blurb: {
        en: "A long mountain ridge above Erhai Lake, with cable cars, cloud forests and hiking trails.",
        es: "Una larga cordillera sobre el lago Erhai, con teleféricos, bosques nubosos y senderos.",
        ja: "洱海の上に連なる山脈。ロープウェイ、雲霧林、ハイキングコースがあります。",
        ko: "얼하이호 위로 이어지는 긴 산맥. 케이블카, 구름 숲, 등산로가 있습니다.",
        fr: "Une longue crête au-dessus du lac Erhai, avec téléphériques, forêts de nuages et sentiers.",
        de: "Ein langer Bergrücken über dem Erhai-See mit Seilbahnen, Wolkenwäldern und Wanderwegen.",
        ru: "Длинный хребет над озером Эрхай с канатными дорогами, облачными лесами и тропами.",
        ar: "سلسلة جبلية طويلة فوق بحيرة إرهاي، بقطارات هوائية وغابات سحابية وممرات مشي."
      }
    },
    {
      id: "xizhou-ancient-town", zh: "喜洲古镇", kind: "lane", palette: "clay", hours: 2, ticket: "free", photosPending: true,
      photos: ["/uploads/real/bing-dali-xizhou-1.jpg"], photoCredit: "Bing Images",
      name: { en: "Xizhou Ancient Town", es: "Ciudad Antigua de Xizhou", ja: "喜洲古鎮", ko: "시저우 고진", fr: "Vieille ville de Xizhou", de: "Altstadt Xizhou", ru: "Древний город Сичжоу", ar: "بلدة شيتشو القديمة" },
      blurb: {
        en: "A Bai minority town of ornate courtyard houses, market streets and the famous Xizhou baba flatbread.",
        es: "Un pueblo de la minoría bai con casas patios adornadas, calles de mercado y el famoso pan baba de Xizhou.",
        ja: "白族の町。装飾的な四合院、市場通り、名物の喜洲粑粑があります。",
        ko: "바이족 마을. 화려한 사합원, 시장 거리, 유명한 시저우 바바가 있습니다.",
        fr: "Une ville de l'ethnie bai avec de riches maisons à cour, des rues de marché et le célèbre pain baba de Xizhou.",
        de: "Eine Stadt der Bai mit prunkvollen Hofhäusern, Marktstraßen und dem berühmten Xizhou-Baba-Fladen.",
        ru: "Городок народности бай с богатыми дворами, рыночными улицами и знаменитой лепёшкой баба.",
        ar: "بلدة لقومية باي ببيوت فناء مزخرفة وأسواق وخبز بابا الشهير."
      }
    }
  );

  city.route = [
    { stops: [
      { id: "dali-ancient-city", hours: 2, transport: "walk" },
      { id: "three-pagodas", hours: 1.5, transport: "taxi" },
      { id: "cangshan", hours: 4, transport: "taxi" }
    ] },
    { stops: [
      { id: "erhai-lake", hours: 3, transport: "taxi" },
      { id: "xizhou-ancient-town", hours: 2, transport: "taxi" }
    ] }
  ];
})();
