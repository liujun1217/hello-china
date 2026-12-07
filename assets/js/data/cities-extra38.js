/* Huangshan expansion: two attractions and a three-day route. */
(function () {
  "use strict";
  var city = (window.HELLO_CHINA_CITIES && window.HELLO_CHINA_CITIES.cities || []).filter(function (c) {
    return c.id === "huangshan";
  })[0];
  if (!city) return;

  city.attractions.push(
    {
      id: "xidi", zh: "西递", kind: "lane", palette: "clay", hours: 2.5, ticket: "¥104", photosPending: true,
      photos: ["/uploads/real/bing-hs-xidi-1.jpg"], photoCredit: "Bing Images",
      name: { en: "Xidi", es: "Xidi", ja: "西逓", ko: "시디", fr: "Xidi", de: "Xidi", ru: "Сиди", ar: "شيدي" },
      blurb: {
        en: "A UNESCO-listed Ming-Qing village of whitewashed houses, carved doors and narrow stone lanes.",
        es: "Un pueblo Ming-Qing declarado Patrimonio de la UNESCO, con casas encaladas, puertas talladas y callejones de piedra.",
        ja: "ユネスコ世界遺産の明清の村。白壁の家、彫刻扉、石畳の路地が残ります。",
        ko: "유네스코 세계유산인 명·청 마을. 흰 벽 집, 조각 문, 좁은 돌길이 있습니다.",
        fr: "Un village Ming-Qing classé UNESCO avec maisons blanches, portes sculptées et ruelles de pierre.",
        de: "Ein UNESCO-Dorf aus Ming und Qing mit weiß getünchten Häusern, geschnitzten Türen und Steingassen.",
        ru: "Включённая в ЮНЕСКО деревня эпох Мин и Цин с белыми домами, резными дверями и каменными переулками.",
        ar: "قرية من عهدي مينغ وتشينغ مدرجة في اليونسكو ببيوت بيضاء وأبواب منحوتة وأزقة حجرية."
      }
    },
    {
      id: "chengkan", zh: "呈坎", kind: "lane", palette: "jade", hours: 2, ticket: "¥107", photosPending: true,
      photos: ["/uploads/real/bing-hs-chengkan-3.jpg"], photoCredit: "Bing Images",
      name: { en: "Chengkan", es: "Chengkan", ja: "呈坎", ko: "청칸", fr: "Chengkan", de: "Chengkan", ru: "Чэнкань", ar: "تشينغكان" },
      blurb: {
        en: "An ancient village laid out on bagua principles, with ponds, bridges and well-preserved ancestral halls.",
        es: "Un pueblo antiguo trazado según los principios bagua, con estanques, puentes y salones ancestrales.",
        ja: "八卦の原理で配置された古村。池、橋、保存状態の良い祠堂があります。",
        ko: "팔괘 원리에 따라 배치된 옛 마을. 연못, 다리, 잘 보존된 사당이 있습니다.",
        fr: "Un village ancien organisé selon les principes du bagua, avec étangs, ponts et salles ancestrales.",
        de: "Ein altes Dorf nach Bagua-Prinzipien mit Teichen, Brücken und gut erhaltenen Ahnengalerien.",
        ru: "Древняя деревня, спланированная по принципам багуа, с прудами, мостами и родовыми залами.",
        ar: "قرية قديمة مخطط وفق مبادئ الباغوا، ببرك وجسور وقاعات أجداد محفوظة."
      }
    }
  );

  city.route = [
    { stops: [
      { id: "mount-huangshan", hours: 5, transport: "taxi" },
      { id: "tunxi-old-street", hours: 1.5, transport: "taxi" }
    ] },
    { stops: [
      { id: "hongcun", hours: 2.5, transport: "taxi" },
      { id: "xidi", hours: 2.5, transport: "taxi" }
    ] },
    { stops: [{ id: "chengkan", hours: 2, transport: "taxi" }] }
  ];
})();
