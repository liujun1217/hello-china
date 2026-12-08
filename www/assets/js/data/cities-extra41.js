/* Qingdao expansion: two attractions and a three-day route. */
(function () {
  "use strict";
  var city = (window.HELLO_CHINA_CITIES && window.HELLO_CHINA_CITIES.cities || []).filter(function (c) {
    return c.id === "qingdao";
  })[0];
  if (!city) return;

  city.attractions.push(
    {
      id: "laoshan", zh: "崂山", kind: "mountain", palette: "jade", hours: 5, ticket: "¥120", photosPending: true,
      photos: ["/uploads/real/bing-qd-laoshan-2.jpg"], photoCredit: "Bing Images",
      name: { en: "Mount Lao", es: "Monte Lao", ja: "崂山", ko: "라오산", fr: "Mont Lao", de: "Lao-Berg", ru: "Гора Лаошань", ar: "جبل لاو" },
      blurb: {
        en: "A sacred Taoist mountain rising straight from the sea, with temples, springs and coastal hiking trails.",
        es: "Una montaña taoísta sagrada que surge del mar, con templos, manantiales y senderos costeros.",
        ja: "海からそびえる道教の聖山。寺、泉、海岸のハイキングコースがあります。",
        ko: "바다에서 솟은 도교 성산. 사원, 샘, 해안 산책로가 있습니다.",
        fr: "Une montagne taoïste sacrée qui sort de la mer, avec temples, sources et sentiers côtiers.",
        de: "Ein heiliger daoistischer Berg, der direkt aus dem Meer aufsteigt, mit Tempeln, Quellen und Küstenwegen.",
        ru: "Священная даосская гора, поднимающаяся прямо из моря, с храмами, источниками и прибрежными тропами.",
        ar: "جبل طاوي مقدس يرتفع من البحر، بمعابد وينابيع وممرات ساحلية."
      }
    },
    {
      id: "st-michaels-cathedral", zh: "青岛天主教堂", kind: "temple", palette: "gold", hours: 1, ticket: "¥10", photosPending: true,
      photos: ["/uploads/real/bing-qd-cathedral-2.jpg"], photoCredit: "Bing Images",
      name: { en: "St. Michael's Cathedral", es: "Catedral de San Miguel", ja: "聖ミカエル大聖堂", ko: "성 미카엘 대성당", fr: "Cathédrale Saint-Michel", de: "St.-Michael-Kathedrale", ru: "Собор Святого Михаила", ar: "كاتدرائية القديس ميخائيل" },
      blurb: {
        en: "A twin-spired Gothic church in the old German concession, one of Qingdao's best-known landmarks.",
        es: "Una iglesia gótica de dos torres en la antigua concesión alemana, uno de los símbolos de Qingdao.",
        ja: "旧ドイツ租界にある双塔のゴシック教会。青島を代表するランドマークです。",
        ko: "옛 독일 조계의 쌍탑 고딕 교회. 칭다오의 대표 명소입니다.",
        fr: "Une église gothique à deux flèches de l'ancienne concession allemande, l'un des symboles de Qingdao.",
        de: "Eine gotische Kirche mit zwei Türmen in der alten deutschen Konzession, eines der Wahrzeichen Qingdaos.",
        ru: "Готическая церковь с двумя шпилями в бывшей немецкой концессии, одна из главных достопримечательностей Циндао.",
        ar: "كنيسة قوطية ببرجين في الامتياز الألماني القديم، من أشهر معالم تشينغداو."
      }
    }
  );

  city.route = [
    { stops: [
      { id: "zhanqiao-pier", hours: 1.5, transport: "walk" },
      { id: "st-michaels-cathedral", hours: 1, transport: "walk" },
      { id: "badaguan", hours: 2, transport: "taxi" }
    ] },
    { stops: [{ id: "tsingtao-brewery", hours: 2, transport: "taxi" }] },
    { stops: [{ id: "laoshan", hours: 5, transport: "taxi" }] }
  ];
})();
