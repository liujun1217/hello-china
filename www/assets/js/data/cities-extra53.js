/* Kunming expansion: two attractions and a two-day route. */
(function () {
  "use strict";
  var city = (window.HELLO_CHINA_CITIES && window.HELLO_CHINA_CITIES.cities || []).filter(function (c) {
    return c.id === "kunming";
  })[0];
  if (!city) return;

  city.attractions.push(
    {
      id: "yunnan-ethnic-village", zh: "云南民族村", kind: "palace", palette: "jade", hours: 2.5, ticket: "¥90", photosPending: true,
      photos: ["/uploads/real/bing-km-village-3.jpg"], photoCredit: "Bing Images",
      name: { en: "Yunnan Ethnic Village", es: "Aldea Étnica de Yunnan", ja: "雲南民族村", ko: "윈난 민족촌", fr: "Village ethnique du Yunnan", de: "Ethnisches Dorf Yunnan", ru: "Этническая деревня Юньнани", ar: "قرية يونان العرقية" },
      blurb: {
        en: "A lakeside park of reconstructed villages representing Yunnan's many ethnic groups, with shows and crafts.",
        es: "Un parque junto al lago con aldeas reconstruidas de los grupos étnicos de Yunnan, con espectáculos y artesanía.",
        ja: "雲南の各民族の村を再現した湖畔公園。ショーと工芸があります。",
        ko: "윈난의 여러 민족 마을을 재현한 호숫가 공원. 공연과 공예가 있습니다.",
        fr: "Un parc au bord du lac avec des villages reconstitués des groupes ethniques du Yunnan, spectacles et artisanat.",
        de: "Ein Park am See mit nachgebauten Dörfern der ethnischen Gruppen Yunnans, mit Shows und Kunsthandwerk.",
        ru: "Прибрежный парк с реконструированными деревнями народов Юньнани, представлениями и ремёслами.",
        ar: "حديقة على ضفة البحيرة بقرى معاد بناؤها لمجموعات يونان العرقية، بعروض وحرف."
      }
    },
    {
      id: "western-hills-dragon-gate", zh: "西山龙门", kind: "mountain", palette: "stone", hours: 3, ticket: "¥40", photosPending: true,
      photos: ["/uploads/real/bing-km-xishan-1.jpg"], photoCredit: "Bing Images",
      name: { en: "Western Hills Dragon Gate", es: "Puerta del Dragón de las Colinas Occidentales", ja: "西山龍門", ko: "시산 용문", fr: "Porte du Dragon des Collines de l'Ouest", de: "Drachentor der Westberge", ru: "Драконьи ворота Западных холмов", ar: "بوابة التنين في التلال الغربية" },
      blurb: {
        en: "Cliffside grottoes and a stone gateway carved into the Western Hills, with panoramic views over Dianchi Lake.",
        es: "Grutas en el acantilado y una puerta de piedra tallada en las Colinas Occidentales, con vistas al lago Dianchi.",
        ja: "西山の断崖に刻まれた石窟と石門。滇池の全景を望めます。",
        ko: "시산 절벽에 새겨진 석굴과 돌문. 뎬치호 전망이 펼쳐집니다.",
        fr: "Des grottes et une porte de pierre taillées dans la falaise des Collines de l'Ouest, avec vue sur le lac Dianchi.",
        de: "In die Klippen der Westberge gehauene Grotten und ein Steintor mit Panoramablick auf den Dianchi-See.",
        ru: "Пещеры и каменные ворота, вырубленные в скалах Западных холмов, с панорамой озера Дяньчи.",
        ar: "كهوف وبوابة حجرية منقوشة في جروف التلال الغربية، بإطلالات بانورامية على بحيرة ديانتشي."
      }
    }
  );

  city.route = [
    { stops: [
      { id: "stone-forest", hours: 4, transport: "taxi" },
      { id: "yunnan-museum", hours: 2, transport: "taxi" },
      { id: "yunnan-ethnic-village", hours: 2.5, transport: "taxi" }
    ] },
    { stops: [
      { id: "dianchi-lake", hours: 2, transport: "taxi" },
      { id: "western-hills-dragon-gate", hours: 3, transport: "taxi" }
    ] }
  ];
})();
