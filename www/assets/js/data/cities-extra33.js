/* Datong expansion: two attractions and a two-day route. */
(function () {
  "use strict";
  var city = (window.HELLO_CHINA_CITIES && window.HELLO_CHINA_CITIES.cities || []).filter(function (c) {
    return c.id === "datong";
  })[0];
  if (!city) return;

  city.attractions.push(
    {
      id: "huayan-temple", zh: "华严寺", kind: "temple", palette: "gold", hours: 1.5, ticket: "¥50", photosPending: true,
      photos: ["/uploads/real/bing-dt-huayan-2.jpg"], photoCredit: "Bing Images",
      name: { en: "Huayan Temple", es: "Templo Huayan", ja: "華厳寺", ko: "화옌사", fr: "Temple Huayan", de: "Huayan-Tempel", ru: "Храм Хуаянь", ar: "معبد هوايان" },
      blurb: {
        en: "A Liao-dynasty Buddhist temple with a huge wooden hall, painted statues and a quiet courtyard.",
        es: "Un templo budista de la dinastía Liao con una enorme sala de madera, estatuas pintadas y un patio tranquilo.",
        ja: "遼代の仏教寺院。巨大な木造本堂、彩色像、静かな中庭があります。",
        ko: "요나라 불교 사원. 거대한 목조 법당, 채색 불상, 조용한 안뜰이 있습니다.",
        fr: "Un temple bouddhiste de la dynastie Liao avec une immense salle en bois, des statues peintes et une cour calme.",
        de: "Ein buddhistischer Tempel der Liao-Dynastie mit riesiger Holzhalle, bemalten Statuen und stillem Hof.",
        ru: "Буддийский храм эпохи Ляо с огромным деревянным залом, расписными статуями и тихим двором.",
        ar: "معبد بوذي من عهد لياو بقاعة خشبية ضخمة وتماثيل ملونة وفناء هادئ."
      }
    },
    {
      id: "nine-dragon-screen", zh: "九龙壁", kind: "palace", palette: "gold", hours: 1, ticket: "¥10", photosPending: true,
      photos: ["/uploads/real/bing-dt-dragon-1.jpg"], photoCredit: "Bing Images",
      name: { en: "Nine-Dragon Screen", es: "Pantalla de los Nueve Dragones", ja: "九龍壁", ko: "구룡벽", fr: "Mur des Neuf Dragons", de: "Neun-Drachen-Wand", ru: "Стена девяти драконов", ar: "جدار التنانين" },
      blurb: {
        en: "A Ming-dynasty glazed-tile screen with nine writhing dragons, the oldest and largest of its kind in China.",
        es: "Un biombo de tejas vidriadas Ming con nueve dragones serpenteantes, el más antiguo y grande de China.",
        ja: "九匹の龍が描かれた明代の瑠璃瓦スクリーン。中国で最古・最大です。",
        ko: "아홉 마리 용이 새겨진 명나라 유리기와 벽. 중국에서 가장 오래되고 큽니다.",
        fr: "Un écran de tuiles vernissées Ming avec neuf dragons, le plus ancien et le plus grand de Chine.",
        de: "Eine glasierte Ziegelwand aus der Ming-Zeit mit neun Drachen, die älteste und größte ihrer Art in China.",
        ru: "Минская стенка из глазурованной черепицы с девятью драконами, старейшая и крупнейшая в Китае.",
        ar: "جدار من القرميد المزجج من عهد مينغ بتسعة تنانين، الأقدم والأكبر في الصين."
      }
    }
  );

  city.route = [
    { stops: [
      { id: "yungang-grottoes", hours: 3, transport: "taxi" },
      { id: "huayan-temple", hours: 1.5, transport: "taxi" },
      { id: "datong-city-wall", hours: 1.5, transport: "walk" }
    ] },
    { stops: [
      { id: "hanging-temple", hours: 2, transport: "taxi" },
      { id: "nine-dragon-screen", hours: 1, transport: "taxi" }
    ] }
  ];
})();
