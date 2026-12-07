/* Fuzhou expansion: two attractions and a two-day route. */
(function () {
  "use strict";
  var city = (window.HELLO_CHINA_CITIES && window.HELLO_CHINA_CITIES.cities || []).filter(function (c) {
    return c.id === "fuzhou";
  })[0];
  if (!city) return;

  city.attractions.push(
    {
      id: "shangxiahang", zh: "上下杭", kind: "lane", palette: "clay", hours: 1.5, ticket: "free", photosPending: true,
      photos: ["/uploads/real/bing-fz-shangxiahang-2.jpg"], photoCredit: "Bing Images",
      name: { en: "Shangxiahang", es: "Shangxiahang", ja: "上下杭", ko: "상샤항", fr: "Shangxiahang", de: "Shangxiahang", ru: "Шансяхан", ar: "شانغشياهشيانغ" },
      blurb: {
        en: "A restored merchant quarter of riverside warehouses, guild halls and stone bridges in old Fuzhou.",
        es: "Un barrio mercantil restaurado con almacenes junto al río, salones gremiales y puentes de piedra.",
        ja: "川沿いの倉庫、会館、石橋が残る復元された商人街。",
        ko: "강변 창고, 회관, 돌다리가 남은 복원 상인 거리.",
        fr: "Un quartier marchand restauré avec entrepôts fluviaux, maisons de guildes et ponts de pierre.",
        de: "Ein restauriertes Händlerviertel mit Flusslagern, Zunfthäusern und Steinbrücken.",
        ru: "Восстановленный купеческий квартал с речными складами, гильдейскими домами и каменными мостами.",
        ar: "حي تجاري مرمم بمخازن نهرية وقاعات نقابات وجسور حجرية."
      }
    },
    {
      id: "fuzhou-forest-park", zh: "福州国家森林公园", kind: "garden", palette: "jade", hours: 2.5, ticket: "free", photosPending: true,
      photos: ["/uploads/real/bing-fz-forest-3.jpg"], photoCredit: "Bing Images",
      name: { en: "Fuzhou National Forest Park", es: "Parque Forestal Nacional de Fuzhou", ja: "福州国家森林公園", ko: "푸저우 국가삼림공원", fr: "Parc forestier national de Fuzhou", de: "Nationaler Waldpark Fuzhou", ru: "Национальный лесной парк Фучжоу", ar: "حديقة فوتشو الوطنية للغابات" },
      blurb: {
        en: "A hill forest of ancient banyans, bamboo groves and calm lakes north of the city.",
        es: "Un bosque de colinas con banianos antiguos, bambúes y lagos tranquilos al norte de la ciudad.",
        ja: "街の北にある古いガジュマル、竹林、静かな湖の丘陵森林。",
        ko: "도시 북쪽의 오래된 반얀나무, 대나무숲, 조용한 호수가 있는 구릉 숲.",
        fr: "Une forêt de collines avec d'anciens banians, des bambouseraies et des lacs calmes au nord de la ville.",
        de: "Ein Hügelwald mit alten Banyanbäumen, Bambushainen und stillen Seen nördlich der Stadt.",
        ru: "Холмистый лес со старыми баньянами, бамбуковыми рощами и тихими озёрами к северу от города.",
        ar: "غابة تلال بأشجار بانيان قديمة وبامبو وبحيرات هادئة شمال المدينة."
      }
    }
  );

  city.route = [
    { stops: [
      { id: "three-lanes-seven-alleys", hours: 2, transport: "walk" },
      { id: "shangxiahang", hours: 1.5, transport: "taxi" },
      { id: "jinshan-temple", hours: 1.5, transport: "taxi" }
    ] },
    { stops: [
      { id: "gushan", hours: 3, transport: "taxi" },
      { id: "fuzhou-forest-park", hours: 2.5, transport: "taxi" }
    ] }
  ];
})();
