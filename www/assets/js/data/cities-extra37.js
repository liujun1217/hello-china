/* Harbin expansion: two attractions and a two-day route. */
(function () {
  "use strict";
  var city = (window.HELLO_CHINA_CITIES && window.HELLO_CHINA_CITIES.cities || []).filter(function (c) {
    return c.id === "harbin";
  })[0];
  if (!city) return;

  city.attractions.push(
    {
      id: "sun-island", zh: "太阳岛", kind: "park", palette: "jade", hours: 3, ticket: "¥60", photosPending: true,
      photos: ["/uploads/real/bing-hrb-sun-2.jpg"], photoCredit: "Bing Images",
      name: { en: "Sun Island", es: "Isla del Sol", ja: "太陽島", ko: "타이양섬", fr: "Île du Soleil", de: "Sonneninsel", ru: "Солнечный остров", ar: "جزيرة الشمس" },
      blurb: {
        en: "A large island park on the Songhua River with gardens, wetlands and winter snow-sculpture displays.",
        es: "Un gran parque insular en el río Songhua con jardines, humedales y esculturas de nieve en invierno.",
        ja: "松花江の大きな島公園。庭園、湿地、冬の雪像展示があります。",
        ko: "쑹화강의 큰 섬 공원. 정원, 습지, 겨울 눈조각 전시가 있습니다.",
        fr: "Un grand parc insulaire sur la Songhua avec jardins, zones humides et sculptures de neige en hiver.",
        de: "Ein großer Inselpark am Songhua mit Gärten, Feuchtgebieten und Schneeskulpturen im Winter.",
        ru: "Большой островной парк на Сунгари с садами, водно-болотными угодьями и зимними снежными скульптурами.",
        ar: "حديقة جزيرة كبيرة على نهر سونغهوا بحدائق ومستنقعات ومنحوتات ثلجية شتوية."
      }
    },
    {
      id: "siberian-tiger-park", zh: "东北虎林园", kind: "park", palette: "stone", hours: 2, ticket: "¥110", photosPending: true,
      photos: ["/uploads/real/bing-hrb-tiger-3.jpg"], photoCredit: "Bing Images",
      name: { en: "Siberian Tiger Park", es: "Parque del Tigre Siberiano", ja: "東北虎林園", ko: "시베리아 호랑이 공원", fr: "Parc du tigre de Sibérie", de: "Sibirischer Tigerpark", ru: "Парк сибирских тигров", ar: "حديقة النمور السيبيرية" },
      blurb: {
        en: "A conservation park for Amur tigers, visited by protected bus through large forest enclosures.",
        es: "Un parque de conservación de tigres de Amur, visitado en autobús protegido por grandes recintos forestales.",
        ja: "アムールトラの保護公園。大型の森の囲いを保護バスで見学します。",
        ko: "아무르 호랑이 보호 공원. 보호 버스로 큰 숲 우리를 관람합니다.",
        fr: "Un parc de conservation pour les tigres de l'Amour, visité en bus protégé dans de grands enclos forestiers.",
        de: "Ein Schutzpark für Amurtiger, den man mit dem geschützten Bus durch große Waldgehege besucht.",
        ru: "Заповедный парк амурских тигров; осмотр на защищённом автобусе по большим лесным вольерам.",
        ar: "حديقة لحماية نمور آمور، تُزار بحافلة محمية عبر أحواض غابات كبيرة."
      }
    }
  );

  city.route = [
    { stops: [
      { id: "saint-sophia", hours: 1, transport: "walk" },
      { id: "central-street", hours: 1.5, transport: "walk" },
      { id: "sun-island", hours: 3, transport: "taxi" }
    ] },
    { stops: [
      { id: "ice-snow-world", hours: 3, transport: "taxi" },
      { id: "siberian-tiger-park", hours: 2, transport: "taxi" }
    ] }
  ];
})();
