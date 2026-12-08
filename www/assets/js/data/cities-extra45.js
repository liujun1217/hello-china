/* Guiyang expansion: two attractions and a two-day route. */
(function () {
  "use strict";
  var city = (window.HELLO_CHINA_CITIES && window.HELLO_CHINA_CITIES.cities || []).filter(function (c) {
    return c.id === "guiyang";
  })[0];
  if (!city) return;

  city.attractions.push(
    {
      id: "tianhe-pool", zh: "天河潭", kind: "water", palette: "jade", hours: 3, ticket: "¥80", photosPending: true,
      photos: ["/uploads/real/bing-gy-tianhe-1.jpg"], photoCredit: "Bing Images",
      name: { en: "Tianhe Pool", es: "Piscina Tianhe", ja: "天河潭", ko: "톈허탄", fr: "Bassin Tianhe", de: "Tianhe-Becken", ru: "Тяньхэтань", ar: "تيانهي بول" },
      blurb: {
        en: "A karst valley of waterfalls, caves, stone bridges and clear pools south of Guiyang.",
        es: "Un valle kárstico de cascadas, cuevas, puentes de piedra y pozas claras al sur de Guiyang.",
        ja: "貴陽南部の滝、洞窟、石橋、清流が集まるカルスト渓谷。",
        ko: "구이양 남쪽의 폭포, 동굴, 돌다리, 맑은 못이 있는 카르스트 계곡.",
        fr: "Une vallée karstique de cascades, grottes, ponts de pierre et bassins clairs au sud de Guiyang.",
        de: "Ein Karsttal mit Wasserfällen, Höhlen, Steinbrücken und klaren Becken südlich von Guiyang.",
        ru: "Карстовая долина с водопадами, пещерами, каменными мостами и чистыми водоёмами к югу от Гуйяна.",
        ar: "وادٍ كارستي بشلالات وكهوف وجسور حجرية وبِرَك صافية جنوب غوييانغ."
      }
    },
    {
      id: "guizhou-museum", zh: "贵州省博物馆", kind: "palace", palette: "mist", hours: 2, ticket: "free", photosPending: true,
      photos: ["/uploads/real/bing-gy-museum-2.jpg"], photoCredit: "Bing Images",
      name: { en: "Guizhou Provincial Museum", es: "Museo Provincial de Guizhou", ja: "貴州省博物館", ko: "구이저우성 박물관", fr: "Musée provincial du Guizhou", de: "Provinzmuseum Guizhou", ru: "Провинциальный музей Гуйчжоу", ar: "متحف قويتشو الإقليمي" },
      blurb: {
        en: "A museum of Guizhou's ethnic cultures, fossils, bronzes and folk textiles.",
        es: "Un museo de las culturas étnicas de Guizhou, fósiles, bronces y textiles populares.",
        ja: "貴州の民族文化、化石、青銅器、民族織物の博物館。",
        ko: "구이저우의 민족 문화, 화석, 청동기, 민속 직물 박물관.",
        fr: "Un musée des cultures ethniques du Guizhou, fossiles, bronzes et textiles populaires.",
        de: "Ein Museum zu Guizhous ethnischen Kulturen, Fossilien, Bronzen und Volkstextilien.",
        ru: "Музей этнических культур Гуйчжоу, окаменелостей, бронзы и народных тканей.",
        ar: "متحف لثقافات قويتشو العرقية والحفريات والبرونز والمنسوجات الشعبية."
      }
    }
  );

  city.route = [
    { stops: [
      { id: "jiaxiu-tower", hours: 1, transport: "walk" },
      { id: "qianling-park", hours: 2, transport: "taxi" },
      { id: "guizhou-museum", hours: 2, transport: "taxi" }
    ] },
    { stops: [
      { id: "qingyan-ancient-town", hours: 2.5, transport: "taxi" },
      { id: "tianhe-pool", hours: 3, transport: "taxi" }
    ] }
  ];
})();
