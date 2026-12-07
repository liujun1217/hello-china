/* Huai'an expansion: three attractions and a three-day route. */
(function () {
  "use strict";
  var city = (window.HELLO_CHINA_CITIES && window.HELLO_CHINA_CITIES.cities || []).filter(function (c) {
    return c.id === "huaian";
  })[0];
  if (!city) return;

  city.attractions.push(
    {
      id: "huaian-government-office", zh: "淮安府署", kind: "palace", palette: "stone", hours: 1.5, ticket: "¥50", photosPending: true,
      photos: ["/uploads/real/bing-ha-office-2.jpg"], photoCredit: "Bing Images",
      name: { en: "Huai'an Government Office", es: "Oficina de Gobierno de Huai'an", ja: "淮安府署", ko: "화이안 부서", fr: "Bureau du gouvernement de Huai'an", de: "Regierungsamt Huai'an", ru: "Правительственная управа Хуайаня", ar: "مكتب حكومة هوايان" },
      blurb: {
        en: "A restored Qing-era government compound with courtrooms, gardens and exhibitions on local administration.",
        es: "Un complejo gubernamental Qing restaurado con salas de justicia, jardines y exposiciones sobre la administración local.",
        ja: "清代の官庁施設を復元。法廷、庭園、地域行政の展示があります。",
        ko: "청나라 관청 건물을 복원. 법정, 정원, 지역 행정 전시가 있습니다.",
        fr: "Un ensemble administratif Qing restauré avec salles d'audience, jardins et expositions sur l'administration locale.",
        de: "Ein restaurierter Qing-Verwaltungskomplex mit Gerichtssälen, Gärten und Ausstellungen zur lokalen Verwaltung.",
        ru: "Восстановленный административный комплекс эпохи Цин с залами суда, садами и выставками.",
        ar: "مجمع إداري من عهد تشينغ مرمم بقاعات محكمة وحدائق ومعارض عن الإدارة المحلية."
      }
    },
    {
      id: "qingjiangpu-canal", zh: "清江浦里运河", kind: "water", palette: "dusk", hours: 1.5, ticket: "free", photosPending: true,
      photos: ["/uploads/real/bing-ha-canal-2.jpg"], photoCredit: "Bing Images",
      name: { en: "Qingjiangpu Canal", es: "Canal de Qingjiangpu", ja: "清江浦里運河", ko: "칭장푸 운하", fr: "Canal de Qingjiangpu", de: "Qingjiangpu-Kanal", ru: "Канал Цинцзянпу", ar: "قناة تشينغجيانغبو" },
      blurb: {
        en: "The historic section of the Grand Canal through Huai'an, with night lights, bridges and riverside walks.",
        es: "La sección histórica del Gran Canal por Huai'an, con luces nocturnas, puentes y paseos ribereños.",
        ja: "淮安を通る大運河の歴史的区間。夜のライト、橋、川沿いの散歩道があります。",
        ko: "화이안을 지나는 대운하의 역사 구간. 야간 조명, 다리, 강변 산책로가 있습니다.",
        fr: "La section historique du Grand Canal à Huai'an, avec lumières nocturnes, ponts et promenades.",
        de: "Der historische Abschnitt des Großen Kanals durch Huai'an mit Nachtlichtern, Brücken und Uferwegen.",
        ru: "Исторический участок Великого канала через Хуайань с ночной подсветкой, мостами и набережной.",
        ar: "المقطع التاريخي للقناة الكبرى عبر هوايان، بأضواء ليلية وجسور وممرات على الضفة."
      }
    },
    {
      id: "hongze-lake", zh: "洪泽湖", kind: "water", palette: "jade", hours: 3, ticket: "free", photosPending: true,
      photos: ["/uploads/real/bing-ha-hongze-2.jpg"], photoCredit: "Bing Images",
      name: { en: "Hongze Lake", es: "Lago Hongze", ja: "洪沢湖", ko: "훙쩌호", fr: "Lac Hongze", de: "Hongze-See", ru: "Озеро Хунцзэ", ar: "بحيرة هونغتسي" },
      blurb: {
        en: "China's fourth-largest freshwater lake, with wetlands, fishing villages and spectacular sunset views.",
        es: "El cuarto lago de agua dulce más grande de China, con humedales, pueblos pesqueros y atardeceres espectaculares.",
        ja: "中国で4番目に大きい淡水湖。湿地、漁村、見事な夕日があります。",
        ko: "중국에서 네 번째로 큰 담수호. 습지, 어촌, 멋진 노을이 있습니다.",
        fr: "Le quatrième plus grand lac d'eau douce de Chine, avec zones humides, villages de pêcheurs et couchers de soleil.",
        de: "Chinas viertgrößter Süßwassersee mit Feuchtgebieten, Fischerdörfern und spektakulären Sonnenuntergängen.",
        ru: "Четвёртое по величине пресноводное озеро Китая с водно-болотными угодьями, рыболовецкими деревнями и закатами.",
        ar: "رابع أكبر بحيرة عذبة في الصين، بمستنقعات وقرى صيادين وغروب خلاب."
      }
    }
  );

  city.route = [
    { stops: [
      { id: "zhou-enlai-memorial", hours: 1.5, transport: "taxi" },
      { id: "hexia-ancient-town", hours: 1.5, transport: "walk" },
      { id: "huaian-government-office", hours: 1.5, transport: "taxi" }
    ] },
    { stops: [
      { id: "canal-museum", hours: 2, transport: "taxi" },
      { id: "qingjiangpu-canal", hours: 1.5, transport: "walk" }
    ] },
    { stops: [{ id: "hongze-lake", hours: 3, transport: "taxi" }] }
  ];
})();
