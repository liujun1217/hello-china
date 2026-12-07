/* Gaoyou expansion: two attractions and a two-day route. */
(function () {
  "use strict";
  var city = (window.HELLO_CHINA_CITIES && window.HELLO_CHINA_CITIES.cities || []).filter(function (c) {
    return c.id === "gaoyou";
  })[0];
  if (!city) return;

  city.attractions.push(
    {
      id: "wenyoutai", zh: "文游台", kind: "palace", palette: "clay", hours: 1.5, ticket: "free", photosPending: true,
      photos: ["/uploads/real/bing-gy2-wenyoutai-2.jpg"], photoCredit: "Bing Images",
      name: { en: "Wenyoutai", es: "Wenyoutai", ja: "文游台", ko: "원유대", fr: "Wenyoutai", de: "Wenyoutai", ru: "Вэньютай", ar: "ونيويتاي" },
      blurb: {
        en: "A raised garden terrace and pavilion where Su Shi and friends gathered to write poetry.",
        es: "Una terraza ajardinada elevada donde Su Shi y sus amigos se reunían para escribir poesía.",
        ja: "蘇軾らが詩を詠んだ高台の庭園と東屋。",
        ko: "쑤시와 벗들이 시를 짓던 높은 정원 테라스와 정자.",
        fr: "Une terrasse-jardin surélevée où Su Shi et ses amis se réunissaient pour écrire des poèmes.",
        de: "Eine erhöhte Gartenterrasse, auf der Su Shi und Freunde Gedichte schrieben.",
        ru: "Приподнятая садовая терраса, где Су Ши и друзья слагали стихи.",
        ar: "شرفة حديقة مرتفعة كان سو شي وأصدقاؤه يجتمعون فيها لكتابة الشعر."
      }
    },
    {
      id: "zhenguo-temple-gaoyou", zh: "镇国寺", kind: "temple", palette: "gold", hours: 1.5, ticket: "free", photosPending: true,
      photos: ["/uploads/real/bing-gy2-zhenguo-1.jpg"], photoCredit: "Bing Images",
      name: { en: "Zhenguo Temple", es: "Templo Zhenguo", ja: "鎮国寺", ko: "전궈사", fr: "Temple Zhenguo", de: "Zhenguo-Tempel", ru: "Храм Чжэньго", ar: "معبد تشنغو" },
      blurb: {
        en: "A riverside temple on an island in Gaoyou Lake, reached by a long causeway.",
        es: "Un templo ribereño en una isla del lago Gaoyou, al que se llega por una larga calzada.",
        ja: "高郵湖の島にある川沿いの寺。長い堤道で渡ります。",
        ko: "가오유호 섬의 강변 사원. 긴 둑길로 건너갑니다.",
        fr: "Un temple fluvial sur une île du lac Gaoyou, accessible par une longue chaussée.",
        de: "Ein Ufertempel auf einer Insel im Gaoyou-See, erreichbar über einen langen Damm.",
        ru: "Прибрежный храм на острове озера Гаою, к которому ведёт длинная дамба.",
        ar: "معبد نهري على جزيرة في بحيرة غاويو، يُوصل إليه بجسر طويل."
      }
    }
  );

  city.route = [
    { stops: [
      { id: "gaoyou-lake", hours: 2.5, transport: "taxi" },
      { id: "yucheng-post", hours: 1.5, transport: "walk" },
      { id: "nanmen-street", hours: 1.5, transport: "walk" }
    ] },
    { stops: [
      { id: "wenyoutai", hours: 1.5, transport: "taxi" },
      { id: "zhenguo-temple-gaoyou", hours: 1.5, transport: "taxi" }
    ] }
  ];
})();
