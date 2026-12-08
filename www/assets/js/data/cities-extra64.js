/* Jiuzhaigou expansion: two attractions and a three-day route. */
(function () {
  "use strict";
  var city = (window.HELLO_CHINA_CITIES && window.HELLO_CHINA_CITIES.cities || []).filter(function (c) {
    return c.id === "jiuzhaigou";
  })[0];
  if (!city) return;

  city.attractions.push(
    {
      id: "shenxianchi", zh: "神仙池", kind: "water", palette: "jade", hours: 3, ticket: "¥100", photosPending: true,
      photos: ["/uploads/real/bing-jzg-shenxian-2.jpg"], photoCredit: "Bing Images",
      name: { en: "Shenxianchi", es: "Shenxianchi", ja: "神仙池", ko: "선선츠", fr: "Shenxianchi", de: "Shenxianchi", ru: "Шэньсяньчи", ar: "شينشيانتشي" },
      blurb: {
        en: "A quieter valley of turquoise travertine pools, waterfalls and forest trails near Jiuzhaigou.",
        es: "Un valle más tranquilo con pozas turquesas de travertino, cascadas y senderos forestales.",
        ja: "九寨溝近くの静かな渓谷。ターコイズ色の石灰華池、滝、森林遊歩道があります。",
        ko: "주자이거우 근처의 조용한 계곡. 청록색 석회화 못, 폭포, 숲길이 있습니다.",
        fr: "Une vallée plus calme de bassins turquoise de travertin, cascades et sentiers forestiers.",
        de: "Ein ruhigeres Tal mit türkisfarbenen Sinterbecken, Wasserfällen und Waldwegen.",
        ru: "Более тихая долина с бирюзовыми травертиновыми ваннами, водопадами и лесными тропами.",
        ar: "وادٍ أهدأ ببرك ترافرتين فيروزية وشلالات وممرات غابات."
      }
    },
    {
      id: "jiuzhaigou-tibetan-village", zh: "九寨沟藏寨", kind: "lane", palette: "clay", hours: 2, ticket: "free", photosPending: true,
      photos: ["/uploads/real/bing-jzg-village-1.jpg"], photoCredit: "Bing Images",
      name: { en: "Jiuzhaigou Tibetan Village", es: "Aldea Tibetana de Jiuzhaigou", ja: "九寨溝チベット村", ko: "주자이거우 티베트 마을", fr: "Village tibétain de Jiuzhaigou", de: "Tibetisches Dorf Jiuzhaigou", ru: "Тибетская деревня Цзючжайгоу", ar: "قرية جيوتشايقو التبتية" },
      blurb: {
        en: "A traditional Tibetan village of stone houses, prayer flags and terraced barley fields in the valley.",
        es: "Una aldea tibetana tradicional de casas de piedra, banderas de oración y campos de cebada en terrazas.",
        ja: "石造りの家、 prayer flags、段々の麦畑がある伝統的なチベット村。",
        ko: "돌집, 기도 깃발, 계단식 보리밭이 있는 전통 티베트 마을.",
        fr: "Un village tibétain traditionnel avec maisons en pierre, drapeaux de prière et champs d'orge en terrasses.",
        de: "Ein traditionelles tibetisches Dorf mit Steinhäusern, Gebetsfahnen und Terrassengerstenfeldern.",
        ru: "Традиционная тибетская деревня с каменными домами, молитвенными флажками и террасными полями ячменя.",
        ar: "قرية تبتية تقليدية ببيوت حجرية وأعلام صلاة وحقول شعير مدرجة."
      }
    }
  );

  city.route = [
    { stops: [
      { id: "jiuzhaigou-valley", hours: 6, transport: "taxi" },
      { id: "zharu-valley", hours: 2, transport: "taxi" }
    ] },
    { stops: [
      { id: "huanglong", hours: 4, transport: "taxi" },
      { id: "shenxianchi", hours: 3, transport: "taxi" }
    ] },
    { stops: [{ id: "jiuzhaigou-tibetan-village", hours: 2, transport: "taxi" }] }
  ];
})();
