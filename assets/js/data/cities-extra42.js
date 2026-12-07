/* Luoyang expansion: two attractions and a two-day route. */
(function () {
  "use strict";
  var city = (window.HELLO_CHINA_CITIES && window.HELLO_CHINA_CITIES.cities || []).filter(function (c) {
    return c.id === "luoyang";
  })[0];
  if (!city) return;

  city.attractions.push(
    {
      id: "luoyang-museum", zh: "洛阳博物馆", kind: "palace", palette: "stone", hours: 2, ticket: "free", photosPending: true,
      photos: ["/uploads/real/bing-ly-museum-3.jpg"], photoCredit: "Bing Images",
      name: { en: "Luoyang Museum", es: "Museo de Luoyang", ja: "洛陽博物館", ko: "뤄양 박물관", fr: "Musée de Luoyang", de: "Luoyang-Museum", ru: "Музей Лояна", ar: "متحف لويانغ" },
      blurb: {
        en: "A museum of Luoyang's dynastic history, with bronzes, Tang tri-colour ceramics and Buddhist sculpture.",
        es: "Un museo de la historia dinástica de Luoyang, con bronces, cerámica tricolor Tang y escultura budista.",
        ja: "洛陽の王朝史を伝える博物館。青銅器、唐三彩、仏教彫刻があります。",
        ko: "뤄양의 왕조 역사를 다루는 박물관. 청동기, 당삼채, 불교 조각이 있습니다.",
        fr: "Un musée de l'histoire dynastique de Luoyang, avec bronzes, céramiques Tang tricolores et sculpture bouddhiste.",
        de: "Ein Museum der Dynastiegeschichte Luoyangs mit Bronzen, Tang-Sancai-Keramik und buddhistischer Skulptur.",
        ru: "Музей династической истории Лояна: бронза, танская трёхцветная керамика и буддийская скульптура.",
        ar: "متحف لتاريخ لويانغ الحضاري، ببرونزيات وخزف تانغ ثلاثي الألوان ونحت بوذي."
      }
    },
    {
      id: "guanlin", zh: "关林", kind: "temple", palette: "jade", hours: 1.5, ticket: "¥40", photosPending: true,
      photos: ["/uploads/real/bing-ly-guanlin-2.jpg"], photoCredit: "Bing Images",
      name: { en: "Guanlin Temple", es: "Templo Guanlin", ja: "関林", ko: "관린", fr: "Temple Guanlin", de: "Guanlin-Tempel", ru: "Храм Гуаньлинь", ar: "معبد غوانلين" },
      blurb: {
        en: "A Ming-Qing temple and tomb complex dedicated to the warrior Guan Yu, with ancient cypress trees.",
        es: "Un templo y complejo funerario Ming-Qing dedicado al guerrero Guan Yu, con cipreses centenarios.",
        ja: "武将・関羽を祀る明・清の寺と墓所。樹齢の長い糸杉があります。",
        ko: "무장 관우를 모시는 명·청 사원과 묘역. 오래된 측백나무가 있습니다.",
        fr: "Un temple et complexe funéraire Ming-Qing dédié au guerrier Guan Yu, avec des cyprès anciens.",
        de: "Ein Ming-Qing-Tempel und Grabkomplex für den Krieger Guan Yu mit alten Zypressen.",
        ru: "Храм и погребальный комплекс Мин-Цин, посвящённый воину Гуань Юю, с древними кипарисами.",
        ar: "معبد ومجمع مقبرة من عهدي مينغ وتشينغ مخصص للمحارب غوان يو، بأشجار سرو قديمة."
      }
    }
  );

  city.route = [
    { stops: [
      { id: "longmen-grottoes", hours: 3, transport: "taxi" },
      { id: "luoyang-museum", hours: 2, transport: "taxi" },
      { id: "luoyang-old-town", hours: 1.5, transport: "taxi" }
    ] },
    { stops: [
      { id: "white-horse-temple", hours: 2, transport: "taxi" },
      { id: "guanlin", hours: 1.5, transport: "taxi" }
    ] }
  ];
})();
