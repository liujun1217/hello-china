/* Dunhuang expansion: two attractions and a two-day route. */
(function () {
  "use strict";
  var city = (window.HELLO_CHINA_CITIES && window.HELLO_CHINA_CITIES.cities || []).filter(function (c) {
    return c.id === "dunhuang";
  })[0];
  if (!city) return;

  city.attractions.push(
    {
      id: "yumen-pass", zh: "玉门关", kind: "palace", palette: "clay", hours: 2, ticket: "¥40", photosPending: true,
      photos: ["/uploads/real/bing-dh-yumen-2.jpg"], photoCredit: "Bing Images",
      name: { en: "Yumen Pass", es: "Paso Yumen", ja: "玉門関", ko: "위먼관", fr: "Col de Yumen", de: "Yumen-Pass", ru: "Застава Юймэнь", ar: "ممر يومن" },
      blurb: {
        en: "A lonely Han-dynasty frontier gate in the Gobi, once the western gateway of the Silk Road.",
        es: "Una solitaria puerta fronteriza de la dinastía Han en el Gobi, antigua entrada occidental de la Ruta de la Seda.",
        ja: "ゴビ砂漠に残る漢代の辺境の関所。かつてシルクロードの西の入口でした。",
        ko: "고비 사막에 남은 한나라 변경 관문. 한때 실크로드의 서쪽 입구였습니다.",
        fr: "Une porte frontalière isolée de la dynastie Han dans le Gobi, autrefois porte occidentale de la Route de la Soie.",
        de: "Ein einsames Grenztor der Han-Dynastie in der Wüste Gobi, einst das westliche Tor der Seidenstraße.",
        ru: "Одинокие пограничные ворота эпохи Хань в Гоби, когда-то западные ворота Шёлкового пути.",
        ar: "بوابة حدودية منعزلة من عهد هان في صحراء غوبي، كانت البوابة الغربية لطريق الحرير."
      }
    },
    {
      id: "yardang-geopark", zh: "雅丹国家地质公园", kind: "mountain", palette: "clay", hours: 3, ticket: "¥120", photosPending: true,
      photos: ["/uploads/real/bing-dh-yardang-1.jpg"], photoCredit: "Bing Images",
      name: { en: "Yardang National Geopark", es: "Geoparque Nacional Yardang", ja: "雅丹国家地質公園", ko: "야르당 국가지질공원", fr: "Géoparc national de Yardang", de: "Yardang-Nationalgeopark", ru: "Национальный геопарк Ярдан", ar: "حديقة ياردانغ الجيولوجية الوطنية" },
      blurb: {
        en: "Wind-carved desert formations that look like a ruined city, best seen at sunrise or sunset.",
        es: "Formaciones desérticas esculpidas por el viento que parecen una ciudad en ruinas, mejores al amanecer o al atardecer.",
        ja: "風が削った砂漠の奇岩群。廃墟の街のように見え、朝日や夕日が美しいです。",
        ko: "바람이 깎은 사막 기암군. 폐허 도시처럼 보이며 일출·일몰이 아름답습니다.",
        fr: "Des formations désertiques sculptées par le vent qui ressemblent à une ville en ruine, à voir au lever ou au coucher du soleil.",
        de: "Vom Wind geformte Wüstenformationen, die wie eine Ruinenstadt wirken, am schönsten bei Sonnenauf- oder -untergang.",
        ru: "Высеченные ветром пустынные формы, похожие на разрушенный город; лучше на рассвете или закате.",
        ar: "تشكيلات صحراوية نحتتها الرياح تشبه مدينة مهجورة، والأجمل عند الشروق أو الغروب."
      }
    }
  );

  city.route = [
    { stops: [
      { id: "mogao-caves", hours: 3, transport: "taxi" },
      { id: "mingsha-crescent", hours: 3, transport: "taxi" },
      { id: "shazhou-night-market", hours: 1.5, transport: "walk" }
    ] },
    { stops: [
      { id: "yumen-pass", hours: 2, transport: "taxi" },
      { id: "yardang-geopark", hours: 3, transport: "taxi" }
    ] }
  ];
})();
