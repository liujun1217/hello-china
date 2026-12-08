/* Xiamen expansion: two attractions and a three-day route. */
(function () {
  "use strict";
  var city = (window.HELLO_CHINA_CITIES && window.HELLO_CHINA_CITIES.cities || []).filter(function (c) {
    return c.id === "xiamen";
  })[0];
  if (!city) return;

  city.attractions.push(
    {
      id: "island-ring-road", zh: "环岛路", kind: "water", palette: "jade", hours: 2, ticket: "free", photosPending: true,
      photos: ["/uploads/real/bing-xm-ring-1.jpg"], photoCredit: "Bing Images",
      name: { en: "Island Ring Road", es: "Carretera Circular de la Isla", ja: "環島路", ko: "환도로", fr: "Route circulaire de l'île", de: "Inselringstraße", ru: "Кольцевая дорога острова", ar: "طريق الجزيرة الدائري" },
      blurb: {
        en: "A coastal boulevard of beaches, palms and sea views, popular for cycling and sunset walks.",
        es: "Un bulevar costero de playas, palmeras y vistas al mar, ideal para bicicleta y paseos al atardecer.",
        ja: "ビーチ、ヤシ、海の眺めが続く海岸道路。サイクリングと夕日の散歩に人気です。",
        ko: "해변, 야자수, 바다 전망이 이어지는 해안 도로. 자전거와 노을 산책에 인기입니다.",
        fr: "Un boulevard côtier de plages, palmiers et vues sur la mer, prisé pour le vélo et les promenades au coucher du soleil.",
        de: "Eine Küstenstraße mit Stränden, Palmen und Meerblick, beliebt zum Radfahren und für Sonnenuntergangsspaziergänge.",
        ru: "Прибрежный бульвар с пляжами, пальмами и видом на море; популярен для велосипедных прогулок и закатов.",
        ar: "شارع ساحلي بشواطئ ونخيل وإطلالات بحرية، مفضل للدراجات ونزهات الغروب."
      }
    },
    {
      id: "jimei-school-village", zh: "集美学村", kind: "palace", palette: "clay", hours: 2, ticket: "free", photosPending: true,
      photos: ["/uploads/real/bing-xm-jimei-1.jpg"], photoCredit: "Bing Images",
      name: { en: "Jimei School Village", es: "Aldea Escolar de Jimei", ja: "集美学村", ko: "지메이 학촌", fr: "Village scolaire de Jimei", de: "Jimei-Schuldorf", ru: "Школьный городок Цзимэй", ar: "قرية جيمي التعليمية" },
      blurb: {
        en: "A waterfront campus district founded by Tan Kah Kee, with distinctive Minnan-style roofs and bridges.",
        es: "Un distrito universitario junto al agua fundado por Tan Kah Kee, con tejados y puentes de estilo Minnan.",
        ja: "陳嘉庚が創設した水辺の学園地区。閩南風の屋根と橋が特徴です。",
        ko: "천자갱이 세운 수변 학원 지구. 민난풍 지붕과 다리가 특징입니다.",
        fr: "Un quartier universitaire en bord de mer fondé par Tan Kah Kee, aux toits et ponts de style Minnan.",
        de: "Ein von Tan Kah Kee gegründetes Campusviertel am Wasser mit Minnan-Dächern und Brücken.",
        ru: "Прибрежный университетский квартал, основанный Тан Каки, с крышами и мостами в стиле Миннань.",
        ar: "حي جامعي على الواجهة المائية أسسه تان كاه كي، بأسقف وجسور على طراز مينان."
      }
    }
  );

  city.route = [
    { stops: [
      { id: "gulangyu", hours: 4, transport: "walk" },
      { id: "island-ring-road", hours: 2, transport: "taxi" }
    ] },
    { stops: [
      { id: "nanputuo-temple", hours: 1.5, transport: "walk" },
      { id: "xiamen-botanical-garden", hours: 2.5, transport: "taxi" }
    ] },
    { stops: [{ id: "jimei-school-village", hours: 2, transport: "metro" }] }
  ];
})();
