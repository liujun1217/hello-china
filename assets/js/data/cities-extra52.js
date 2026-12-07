/* Lijiang expansion: two attractions and a two-day route. */
(function () {
  "use strict";
  var city = (window.HELLO_CHINA_CITIES && window.HELLO_CHINA_CITIES.cities || []).filter(function (c) {
    return c.id === "lijiang";
  })[0];
  if (!city) return;

  city.attractions.push(
    {
      id: "shuhe-ancient-town", zh: "束河古镇", kind: "lane", palette: "clay", hours: 2, ticket: "free", photosPending: true,
      photos: ["/uploads/real/bing-lj-shuhe-3.jpg"], photoCredit: "Bing Images",
      name: { en: "Shuhe Ancient Town", es: "Ciudad Antigua de Shuhe", ja: "束河古鎮", ko: "수허 고진", fr: "Vieille ville de Shuhe", de: "Altstadt Shuhe", ru: "Древний город Шухэ", ar: "بلدة شوهي القديمة" },
      blurb: {
        en: "A quieter Naxi town on the old tea-horse road, with stone lanes, canals and wooden courtyard houses.",
        es: "Un pueblo naxi más tranquilo en la antigua ruta del té y los caballos, con callejones de piedra, canales y casas de madera.",
        ja: "茶馬古道沿いの静かなナシ族の町。石畳、運河、木造の四合院があります。",
        ko: "차마고도 길의 조용한 나시족 마을. 돌길, 운하, 목조 사합원이 있습니다.",
        fr: "Une ville naxi plus calme sur l'ancienne route du thé et des chevaux, avec ruelles de pierre, canaux et maisons en bois.",
        de: "Eine ruhigere Naxi-Stadt an der alten Tee-Pferde-Straße mit Steingassen, Kanälen und Holzhöfen.",
        ru: "Более тихий город народности наси на древнем чайно-лошадином пути с каменными переулками, каналами и деревянными дворами.",
        ar: "بلدة ناشي أكثر هدوءاً على طريق الشاي والخيول القديم، بأزقة حجرية وقنوات وبيوت خشبية."
      }
    },
    {
      id: "lashi-lake", zh: "拉市海", kind: "water", palette: "jade", hours: 3, ticket: "free", photosPending: true,
      photos: ["/uploads/real/bing-lj-lashi-2.jpg"], photoCredit: "Bing Images",
      name: { en: "Lashi Lake", es: "Lago Lashi", ja: "拉市海", ko: "라스하이", fr: "Lac Lashi", de: "Lashi-See", ru: "Озеро Лаши", ar: "بحيرة لاشي" },
      blurb: {
        en: "A highland lake and wetland south of Lijiang, popular for horse riding, boating and birdwatching.",
        es: "Un lago y humedal de altura al sur de Lijiang, popular para montar a caballo, navegar y observar aves.",
        ja: "麗江南部の高原湖と湿地。乗馬、ボート、野鳥観察で人気です。",
        ko: "리장 남쪽의 고원 호수와 습지. 승마, 보트, 조류 관찰로 인기입니다.",
        fr: "Un lac et une zone humide d'altitude au sud de Lijiang, prisés pour l'équitation, le bateau et l'observation des oiseaux.",
        de: "Ein Hochlandsee und Feuchtgebiet südlich von Lijiang, beliebt zum Reiten, Bootfahren und Vogelbeobachten.",
        ru: "Высокогорное озеро и водно-болотные угодья к югу от Лицзяна; популярны верховая езда, лодки и наблюдение за птицами.",
        ar: "بحيرة وأرض رطبة مرتفعة جنوب ليجيانغ، شهيرة بركوب الخيل والقوارب ومراقبة الطيور."
      }
    }
  );

  city.route = [
    { stops: [
      { id: "lijiang-old-town", hours: 2, transport: "walk" },
      { id: "black-dragon-pool", hours: 1.5, transport: "walk" },
      { id: "jade-dragon-mountain", hours: 4, transport: "taxi" }
    ] },
    { stops: [
      { id: "shuhe-ancient-town", hours: 2, transport: "taxi" },
      { id: "lashi-lake", hours: 3, transport: "taxi" }
    ] }
  ];
})();
