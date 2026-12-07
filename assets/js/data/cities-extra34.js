/* Hohhot expansion: two attractions and a two-day route. */
(function () {
  "use strict";
  var city = (window.HELLO_CHINA_CITIES && window.HELLO_CHINA_CITIES.cities || []).filter(function (c) {
    return c.id === "hohhot";
  })[0];
  if (!city) return;

  city.attractions.push(
    {
      id: "saishang-old-street", zh: "塞上老街", kind: "lane", palette: "clay", hours: 1.5, ticket: "free", photosPending: true,
      photos: ["/uploads/real/bing-hh-street-1.jpg"], photoCredit: "Bing Images",
      name: { en: "Saishang Old Street", es: "Calle Antigua de Saishang", ja: "塞上老街", ko: "싸이샹 옛 거리", fr: "Vieille rue de Saishang", de: "Saishang-Altstadtstraße", ru: "Старая улица Сайшан", ar: "شارع سايشانغ القديم" },
      blurb: {
        en: "A rebuilt Qing-style street beside Dazhao Temple, with Mongolian crafts, snacks and teahouses.",
        es: "Una calle reconstruida de estilo Qing junto al Templo Dazhao, con artesanía mongola, aperitivos y casas de té.",
        ja: "大召寺の隣にある清代風の再建通り。モンゴル工芸、小吃、茶館があります。",
        ko: "다자오사 옆 청나라풍 재건 거리. 몽골 공예품, 간식, 찻집이 있습니다.",
        fr: "Une rue reconstruite de style Qing près du temple Dazhao, avec artisanat mongol, snacks et maisons de thé.",
        de: "Eine wiederaufgebaute Straße im Qing-Stil beim Dazhao-Tempel mit mongolischem Kunsthandwerk, Imbissen und Teehäusern.",
        ru: "Восстановленная улица в стиле Цин у храма Дачжао с монгольскими ремёслами, закусками и чайными.",
        ar: "شارع أعيد بناؤه على طراز تشينغ بجوار معبد داتشاو، بحرف مغولية ووجبات خفيفة ومقاهي شاي."
      }
    },
    {
      id: "zhaojun-museum", zh: "昭君博物院", kind: "palace", palette: "stone", hours: 2, ticket: "free", photosPending: true,
      photos: ["/uploads/real/bing-hh-zhaojun-1.jpg"], photoCredit: "Bing Images",
      name: { en: "Zhaojun Museum", es: "Museo Zhaojun", ja: "昭君博物院", ko: "자오쥔 박물관", fr: "Musée Zhaojun", de: "Zhaojun-Museum", ru: "Музей Чжаоцзюнь", ar: "متحف جاو جون" },
      blurb: {
        en: "A museum and tomb complex honouring Wang Zhaojun, the Han-dynasty woman who married a Xiongnu leader.",
        es: "Un museo y complejo funerario dedicado a Wang Zhaojun, la mujer Han que se casó con un líder xiongnu.",
        ja: "匈奴の指導者に嫁いだ漢代の王昭君を記念する博物館と墓所。",
        ko: "흉노 지도자와 결혼한 한나라 왕소군을 기리는 박물관과 묘역.",
        fr: "Un musée et un complexe funéraire dédiés à Wang Zhaojun, la femme Han mariée à un chef xiongnu.",
        de: "Ein Museum und Grabungskomplex zu Ehren von Wang Zhaojun, der Han-Frau, die einen Xiongnu-Führer heiratete.",
        ru: "Музей и погребальный комплекс в честь Ван Чжаоцзюнь, ханьской женщины, вышедшей замуж за вождя сюнну.",
        ar: "متحف ومجمع مقبرة تكريماً لوانغ جاو جون، المرأة من عهد هان التي تزوجت زعيم شيونغ نو."
      }
    }
  );

  city.route = [
    { stops: [
      { id: "dazhao-temple", hours: 1.5, transport: "walk" },
      { id: "saishang-old-street", hours: 1.5, transport: "walk" },
      { id: "inner-mongolia-museum", hours: 2, transport: "taxi" }
    ] },
    { stops: [
      { id: "zhaojun-museum", hours: 2, transport: "taxi" },
      { id: "huitengxile-grassland", hours: 4, transport: "taxi" }
    ] }
  ];
})();
