/* Jingdezhen expansion: two attractions and a three-day route. */
(function () {
  "use strict";
  var city = (window.HELLO_CHINA_CITIES && window.HELLO_CHINA_CITIES.cities || []).filter(function (c) {
    return c.id === "jingdezhen";
  })[0];
  if (!city) return;

  city.attractions.push(
    {
      id: "yaoli-ancient-town", zh: "瑶里古镇", kind: "water", palette: "jade", hours: 3, ticket: "¥150", photosPending: true,
      photos: ["/uploads/real/bing-jd-yaoli-1.jpg"], photoCredit: "Bing Images",
      name: { en: "Yaoli Ancient Town", es: "Ciudad Antigua de Yaoli", ja: "瑶里古鎮", ko: "야오리 고진", fr: "Vieille ville de Yaoli", de: "Altstadt Yaoli", ru: "Древний город Яоли", ar: "بلدة ياولي القديمة" },
      blurb: {
        en: "A riverside porcelain town in the hills, with old kilns, stone bridges, tea fields and forest trails.",
        es: "Un pueblo de porcelana junto al río en las colinas, con hornos antiguos, puentes de piedra, campos de té y senderos.",
        ja: "山あいの川沿いの磁器の町。古窯、石橋、茶畑、森林遊歩道があります。",
        ko: "산속 강변의 도자기 마을. 옛 가마, 돌다리, 차밭, 숲길이 있습니다.",
        fr: "Une ville de porcelaine au bord de la rivière, avec anciens fours, ponts de pierre, théiers et sentiers forestiers.",
        de: "Eine Porzellanstadt am Fluss in den Hügeln mit alten Öfen, Steinbrücken, Teefeldern und Waldwegen.",
        ru: "Прибрежный фарфоровый городок в горах со старыми печами, каменными мостами, чайными полями и лесными тропами.",
        ar: "بلدة خزف على النهر في التلال، بأفران قديمة وجسور حجرية وحقول شاي وممرات غابات."
      }
    },
    {
      id: "fuliang-county-office", zh: "浮梁古县衙", kind: "palace", palette: "stone", hours: 1.5, ticket: "¥50", photosPending: true,
      photos: ["/uploads/real/bing-jd-fuliang-1.jpg"], photoCredit: "Bing Images",
      name: { en: "Fuliang Ancient County Office", es: "Oficina del Condado de Fuliang", ja: "浮梁古県衙", ko: "푸량 고현아", fr: "Ancien bureau du comté de Fuliang", de: "Altes Kreisamt Fuliang", ru: "Старая уездная управа Фуляна", ar: "مكتب مقاطعة فوليانغ القديم" },
      blurb: {
        en: "A restored Qing county government compound with court halls, prisons and exhibitions on local tea and porcelain.",
        es: "Un complejo gubernamental Qing restaurado con salas de justicia, prisiones y exposiciones sobre té y porcelana.",
        ja: "清代の県衙を復元。法廷、牢獄、茶と磁器の展示があります。",
        ko: "청나라 현아를 복원. 법정, 감옥, 차와 도자기 전시가 있습니다.",
        fr: "Un ensemble administratif Qing restauré avec salles d'audience, prisons et expositions sur le thé et la porcelaine.",
        de: "Ein restaurierter Qing-Verwaltungskomplex mit Gerichtssälen, Gefängnissen und Ausstellungen zu Tee und Porzellan.",
        ru: "Восстановленная уездная управа эпохи Цин с залами суда, тюрьмами и выставками о чае и фарфоре.",
        ar: "مجمع حكومي من عهد تشينغ مرمم بقاعات محكمة وسجون ومعارض عن الشاي والخزف."
      }
    }
  );

  city.route = [
    { stops: [
      { id: "imperial-kiln-museum", hours: 2, transport: "walk" },
      { id: "ancient-kiln-museum", hours: 2, transport: "taxi" },
      { id: "taoxichuan", hours: 1.5, transport: "taxi" }
    ] },
    { stops: [{ id: "yaoli-ancient-town", hours: 3, transport: "taxi" }] },
    { stops: [{ id: "fuliang-county-office", hours: 1.5, transport: "taxi" }] }
  ];
})();
