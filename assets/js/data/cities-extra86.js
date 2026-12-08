/* Xining expansion: five text-first attractions with pending photos. */
(function () {
  "use strict";
  var city = (window.HELLO_CHINA_CITIES && window.HELLO_CHINA_CITIES.cities || []).filter(function (c) {
    return c.id === "xining";
  })[0];
  if (!city) return;

  city.attractions.push(
    {
      id: "riyue-mountain", zh: "日月山", kind: "mountain", palette: "jade", hours: 2, ticket: "¥50", photos: [], photosPending: true,
      name: { en: "Riyue Mountain", es: "Monte Riyue", ja: "日月山", ko: "르웨산", fr: "Mont Riyue", de: "Riyue-Berg", ru: "Гора Жиюэ", ar: "جبل ريويه" },
      blurb: {
        en: "A windswept pass on the old Tang-Tibet road, with prayer flags, yak herds and views over Qinghai's highlands.",
        es: "Un paso azotado por el viento en la antigua ruta Tang-Tíbet, con banderas de oración, yaks y vistas a las tierras altas de Qinghai.",
        ja: "唐蕃古道の風の強い峠。祈祷旗、ヤクの群れ、青海高原の眺めがあります。",
        ko: "당번 고도의 바람 부는 고개. 기도 깃발, 야크 떼, 칭하이 고원 전망이 있습니다.",
        fr: "Un col venteux sur l'ancienne route Tang-Tibet, avec drapeaux de prière, yaks et vues sur les hauts plateaux du Qinghai.",
        de: "Ein windiger Pass an der alten Tang-Tibet-Straße mit Gebetsfahnen, Yaks und Blick auf Qinghais Hochland.",
        ru: "Ветреный перевал на старом танско-тибетском пути с молитвенными флагами, яками и видом на высокогорья Цинхая.",
        ar: "ممر عاصف على طريق تانغ-التبت القديم بأعلام صلاة وقطعان ياك وإطلالات على مرتفعات تشينغهاي."
      }
    },
    {
      id: "kanbula", zh: "坎布拉国家森林公园", kind: "canyon", palette: "stone", hours: 3, ticket: "¥100", photos: [], photosPending: true,
      name: { en: "Kanbula National Forest Park", es: "Parque Forestal Nacional de Kanbula", ja: "坎布拉国立森林公園", ko: "칸부라 국립삼림공원", fr: "Parc forestier national de Kanbula", de: "Kanbula-Nationalwaldpark", ru: "Национальный лесной парк Каньбула", ar: "حديقة كانبولا الوطنية الحرجية" },
      blurb: {
        en: "A red-cliff canyon above a turquoise reservoir, with forest, Tibetan villages and boat trips.",
        es: "Un cañón de acantilados rojos sobre un embalse turquesa, con bosque, aldeas tibetanas y paseos en barco.",
        ja: "ターコイズ色の貯水池を見下ろす赤い崖の峡谷。森、チベットの村、ボート遊びがあります。",
        ko: "청록색 저수지를 내려다보는 붉은 절벽 협곡. 숲, 티베트 마을, 보트가 있습니다.",
        fr: "Un canyon de falaises rouges au-dessus d'un réservoir turquoise, avec forêt, villages tibétains et bateaux.",
        de: "Eine Rothklamm-Schlucht über einem türkisfarbenen Stausee mit Wald, tibetischen Dörfern und Bootstouren.",
        ru: "Каньон красных скал над бирюзовым водохранилищем с лесом, тибетскими деревнями и лодками.",
        ar: "وادٍ من الجروف الحمراء فوق خزان فيروزي بغابة وقرى تبتية ورحلات قوارب."
      }
    },
    {
      id: "mengda-pool", zh: "孟达天池", kind: "water", palette: "jade", hours: 3, ticket: "¥65", photos: [], photosPending: true,
      name: { en: "Mengda Heavenly Pool", es: "Estanque Celestial de Mengda", ja: "孟達天池", ko: "멍다 천지", fr: "Étang céleste de Mengda", de: "Mengda-Himmelsteich", ru: "Небесный пруд Мэнда", ar: "بركة منغدا السماوية" },
      blurb: {
        en: "A forest-fringed alpine lake in a remote valley, known for clear water, ferns and quiet hiking.",
        es: "Un lago alpino rodeado de bosque en un valle remoto, conocido por su agua clara, helechos y senderismo tranquilo.",
        ja: "遠隔の谷にある森に囲まれた高山湖。澄んだ水、シダ、静かなハイキングで知られます。",
        ko: "외딴 계곡의 숲에 둘러싸인 고산 호수. 맑은 물, 양치식물, 조용한 등산으로 유명합니다.",
        fr: "Un lac alpin bordé de forêt dans une vallée isolée, connu pour son eau claire, ses fougères et ses randonnées calmes.",
        de: "Ein waldumsäumter Alpensee in einem abgelegenen Tal, bekannt für klares Wasser, Farne und ruhige Wanderungen.",
        ru: "Горное озеро в лесах в отдалённой долине, известное чистой водой, папоротниками и тихими походами.",
        ar: "بحيرة ألبية تحيط بها الغابات في وادٍ نائٍ، تشتهر بمياه صافية وسراخس ومشي هادئ."
      }
    },
    {
      id: "laoye-mountain", zh: "大通老爷山", kind: "mountain", palette: "jade", hours: 2, ticket: "¥40", photos: [], photosPending: true,
      name: { en: "Datong Laoye Mountain", es: "Monte Laoye de Datong", ja: "大通老爺山", ko: "다퉁 라오예산", fr: "Mont Laoye de Datong", de: "Datong-Laoye-Berg", ru: "Гора Лаое в Датуне", ar: "جبل لاوي في داتونغ" },
      blurb: {
        en: "A forested mountain north of Xining with Taoist and Buddhist temples, spring blossoms and valley trails.",
        es: "Una montaña boscosa al norte de Xining con templos taoístas y budistas, flores de primavera y senderos.",
        ja: "西寧北の森の山。道教・仏教寺院、春の花、谷の遊歩道があります。",
        ko: "시닝 북쪽의 숲산. 도교·불교 사원, 봄꽃, 계곡 산책로가 있습니다.",
        fr: "Une montagne boisée au nord de Xining avec temples taoïstes et bouddhistes, fleurs printanières et sentiers.",
        de: "Ein bewaldeter Berg nördlich von Xining mit taoistischen und buddhistischen Tempeln, Frühlingsblüten und Talwegen.",
        ru: "Лесистая гора к северу от Синина с даосскими и буддийскими храмами, весенними цветами и тропами.",
        ar: "جبل حرجي شمال شينينغ بمعابد طاوية وبوذية وزهور ربيعية وممرات وادي."
      }
    },
    {
      id: "plateau-wildlife-park", zh: "青藏高原野生动物园", kind: "park", palette: "jade", hours: 2.5, ticket: "¥80", photos: [], photosPending: true,
      name: { en: "Qinghai-Tibet Plateau Wildlife Park", es: "Parque de Vida Silvestre de la Meseta Qinghai-Tíbet", ja: "青藏高原野生動物園", ko: "칭장고원 야생동물원", fr: "Parc animalier du plateau Qinghai-Tibet", de: "Qinghai-Tibet-Plateau-Wildpark", ru: "Парк дикой природы Цинхай-Тибетского плато", ar: "حديقة حياة برية لهضبة تشينغهاي-التبت" },
      blurb: {
        en: "A high-altitude zoo and rescue centre for snow leopards, Tibetan antelope, yaks and plateau birds.",
        es: "Un zoológico y centro de rescate de altura para leopardos de las nieves, antílopes tibetanos, yaks y aves de meseta.",
        ja: "ユキヒョウ、チルー、ヤク、高原の鳥のための高山動物園・保護センター。",
        ko: "설표, 티베트영양, 야크, 고원 새를 위한 고산 동물원·구조센터.",
        fr: "Un zoo et centre de sauvetage d'altitude pour léopards des neiges, antilopes tibétaines, yaks et oiseaux du plateau.",
        de: "Ein Höhenzoo und Rettungszentrum für Schneeleoparden, Tibetantilopen, Yaks und Plateauvögel.",
        ru: "Высокогорный зоопарк и центр спасения снежных барсов, тибетских антилоп, яков и птиц плато.",
        ar: "حديقة حيوانات ومركز إنقاذ عالي الارتفاع لفهود الثلج وظباء التبت والياك وطيور الهضبة."
      }
    }
  );

  city.route = [
    { stops: [
      { id: "kumbum-monastery", hours: 2.5, transport: "taxi" },
      { id: "qinghai-museum", hours: 2, transport: "taxi" },
      { id: "dongguan-mosque", hours: 1, transport: "walk" }
    ] },
    { stops: [
      { id: "riyue-mountain", hours: 2, transport: "taxi" },
      { id: "qinghai-lake", hours: 3, transport: "taxi" }
    ] },
    { stops: [
      { id: "chaka-salt-lake", hours: 4, transport: "taxi" },
      { id: "laoye-mountain", hours: 2, transport: "taxi" }
    ] },
    { stops: [
      { id: "kanbula", hours: 3, transport: "taxi" },
      { id: "mengda-pool", hours: 3, transport: "taxi" }
    ] },
    { stops: [{ id: "plateau-wildlife-park", hours: 2.5, transport: "taxi" }] }
  ];
})();
