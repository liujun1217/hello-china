/* Changchun expansion: two attractions and a two-day route. */
(function () {
  "use strict";
  var city = (window.HELLO_CHINA_CITIES && window.HELLO_CHINA_CITIES.cities || []).filter(function (c) {
    return c.id === "changchun";
  })[0];
  if (!city) return;

  city.attractions.push(
    {
      id: "changchun-sculpture-park", zh: "长春世界雕塑公园", kind: "garden", palette: "jade", hours: 2, ticket: "¥60", photosPending: true,
      photos: ["/uploads/real/bing-cc-sculpture-3.jpg"], photoCredit: "Bing Images",
      name: { en: "Changchun World Sculpture Park", es: "Parque de Esculturas de Changchun", ja: "長春世界彫刻公園", ko: "창춘 세계 조각공원", fr: "Parc de sculptures de Changchun", de: "Changchun-Skulpturenpark", ru: "Парк скульптур Чанчуня", ar: "حديقة منحوتات تشانغتشون" },
      blurb: {
        en: "A large park of sculpture from around the world, with a lake, lawns and an indoor museum.",
        es: "Un gran parque de esculturas de todo el mundo, con lago, céspedes y museo interior.",
        ja: "世界各地の彫刻が並ぶ広い公園。湖、芝生、屋内博物館があります。",
        ko: "세계 각국의 조각이 있는 큰 공원. 호수, 잔디, 실내 박물관이 있습니다.",
        fr: "Un grand parc de sculptures du monde entier, avec lac, pelouses et musée intérieur.",
        de: "Ein großer Park mit Skulpturen aus aller Welt, See, Rasenflächen und Museum.",
        ru: "Большой парк скульптур со всего мира с озером, газонами и музеем.",
        ar: "حديقة كبيرة لمنحوتات من العالم، ببحيرة ومساحات خضراء ومتحف داخلي."
      }
    },
    {
      id: "nanhu-park-changchun", zh: "南湖公园", kind: "water", palette: "jade", hours: 1.5, ticket: "free", photosPending: true,
      photos: ["/uploads/real/bing-cc-nanhu-2.jpg"], photoCredit: "Bing Images",
      name: { en: "Nanhu Park", es: "Parque Nanhu", ja: "南湖公園", ko: "난후 공원", fr: "Parc Nanhu", de: "Nanhu-Park", ru: "Парк Наньху", ar: "حديقة نانهو" },
      blurb: {
        en: "A central lake park with willow-lined paths, pavilions and winter skating.",
        es: "Un parque central con lago, senderos de sauces, pabellones y patinaje invernal.",
        ja: "柳並木の小道、東屋、冬のスケートが楽しめる中央湖公園。",
        ko: "버드나무 길, 정자, 겨울 스케이트가 있는 중심 호수 공원.",
        fr: "Un parc central autour d'un lac avec saules, pavillons et patinage hivernal.",
        de: "Ein zentraler Seepark mit Weidenwegen, Pavillons und Wintereislauf.",
        ru: "Центральный озёрный парк с ивовыми аллеями, павильонами и зимним катанием.",
        ar: "حديقة بحيرة مركزية بممرات صفصاف وأجنحة وتزلج شتوي."
      }
    }
  );

  city.route = [
    { stops: [
      { id: "puppet-emperor-palace", hours: 2, transport: "taxi" },
      { id: "changchun-film-museum", hours: 1.5, transport: "taxi" },
      { id: "changchun-sculpture-park", hours: 2, transport: "taxi" }
    ] },
    { stops: [
      { id: "jingyuetan", hours: 3, transport: "taxi" },
      { id: "nanhu-park-changchun", hours: 1.5, transport: "taxi" }
    ] }
  ];
})();
