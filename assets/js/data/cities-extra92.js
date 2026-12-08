/* Fuzhou expansion: five text-first attractions with pending photos. */
(function () {
  "use strict";
  var city = (window.HELLO_CHINA_CITIES && window.HELLO_CHINA_CITIES.cities || []).filter(function (c) {
    return c.id === "fuzhou";
  })[0];
  if (!city) return;

  city.attractions.push(
    {
      id: "pingtan-island", zh: "平潭岛", kind: "water", palette: "jade", hours: 5, ticket: "free", photos: [], photosPending: true,
      name: { en: "Pingtan Island", es: "Isla de Pingtan", ja: "平潭島", ko: "핑탄섬", fr: "Île de Pingtan", de: "Pingtan-Insel", ru: "Остров Пинтань", ar: "جزيرة بينغتان" },
      blurb: {
        en: "Fujian's largest island, known for wind-carved rocks, beaches, fishing villages and the 'blue tears' plankton glow.",
        es: "La mayor isla de Fujian, conocida por rocas erosionadas por el viento, playas, aldeas de pescadores y el brillo del plancton.",
        ja: "福建省最大の島。風食岩、ビーチ、漁村、プランクトンの「ブルーティアーズ」で知られます。",
        ko: "푸젠성 최대 섬. 바람이 깎은 바위, 해변, 어촌, 플랑크톤 '푸른 눈물'로 유명합니다.",
        fr: "La plus grande île du Fujian, connue pour ses rochers érodés, plages, villages de pêcheurs et le plancton lumineux.",
        de: "Fujians größte Insel, bekannt für windgeformte Felsen, Strände, Fischerdörfer und leuchtendes Plankton.",
        ru: "Крупнейший остров Фуцзяни, известный скалами, пляжами, рыбацкими деревнями и светящимся планктоном.",
        ar: "أكبر جزيرة في فوجيان، تشتهر بصخور نحتتها الرياح وشواطئ وقرى صيادين وتوهج العوالق."
      }
    },
    {
      id: "guling", zh: "鼓岭", kind: "mountain", palette: "jade", hours: 3, ticket: "free", photos: [], photosPending: true,
      name: { en: "Guling", es: "Guling", ja: "鼓嶺", ko: "구링", fr: "Guling", de: "Guling", ru: "Гулин", ar: "غولينغ" },
      blurb: {
        en: "A cool mountain retreat above Fuzhou with old stone villas, pine forest and views over the Min River.",
        es: "Un retiro de montaña fresco sobre Fuzhou con antiguas villas de piedra, pinos y vistas al río Min.",
        ja: "福州を見下ろす涼しい山の保養地。古い石造別荘、松林、閩江の眺めがあります。",
        ko: "푸저우를 내려다보는 시원한 산 휴양지. 오래된 석조 별장, 소나무숲, 민강 전망이 있습니다.",
        fr: "Une retraite de montagne fraîche au-dessus de Fuzhou avec vieilles villas en pierre, pins et vues sur la Min.",
        de: "Ein kühler Bergort über Fuzhou mit alten Steinvillen, Kiefernwald und Blick auf den Min-Fluss.",
        ru: "Прохладное горное место над Фучжоу со старыми каменными виллами, соснами и видом на реку Минь.",
        ar: "ملاذ جبلي بارد فوق فوتشو بفيلات حجرية قديمة وغابات صنوبر وإطلالات على نهر مين."
      }
    },
    {
      id: "yantai-hill", zh: "烟台山", kind: "garden", palette: "clay", hours: 2, ticket: "free", photos: [], photosPending: true,
      name: { en: "Yantai Hill", es: "Colina Yantai", ja: "煙台山", ko: "옌타이산", fr: "Colline Yantai", de: "Yantai-Hügel", ru: "Холм Яньтай", ar: "تل يانتاي" },
      blurb: {
        en: "A historic treaty-port quarter of consulates, churches and old villas on a hill above the Min River.",
        es: "Un barrio histórico de puerto tratado con consulados, iglesias y villas antiguas en una colina sobre el río Min.",
        ja: "閩江を見下ろす丘の旧租界地区。領事館、教会、古い別荘があります。",
        ko: "민강을 내려다보는 언덕의 옛 조계 지구. 영사관, 교회, 옛 별장이 있습니다.",
        fr: "Un quartier historique de port ouvert avec consulats, églises et vieilles villas sur une colline au-dessus de la Min.",
        de: "Ein historisches Vertragshafenviertel mit Konsulaten, Kirchen und alten Villen auf einem Hügel über dem Min.",
        ru: "Исторический квартал договорного порта с консульствами, церквями и старыми виллами на холме над Минь.",
        ar: "حي ميناء معاهدات تاريخي بقنصليات وكنائس وفيلات قديمة على تل فوق نهر مين."
      }
    },
    {
      id: "yunding", zh: "永泰云顶", kind: "mountain", palette: "jade", hours: 4, ticket: "¥120", photos: [], photosPending: true,
      name: { en: "Yongtai Yunding", es: "Yongtai Yunding", ja: "永泰雲頂", ko: "융타이 윈딩", fr: "Yongtai Yunding", de: "Yongtai Yunding", ru: "Юнтай Юньдин", ar: "يونغتاي يوندينغ" },
      blurb: {
        en: "A high grassland and waterfall area in Yongtai, with alpine meadows, canyon views and cable cars.",
        es: "Una zona alta de praderas y cascadas en Yongtai, con prados alpinos, vistas al cañón y teleféricos.",
        ja: "永泰の高山草原と滝の地域。高山草原、峡谷の眺め、ロープウェイがあります。",
        ko: "융타이의 고산 초원과 폭포 지역. 고산 초원, 협곡 전망, 케이블카가 있습니다.",
        fr: "Une zone de hautes prairies et cascades à Yongtai, avec alpages, vues sur le canyon et téléphériques.",
        de: "Ein Hochland aus Grasland und Wasserfällen in Yongtai mit Almen, Schluchtblick und Seilbahnen.",
        ru: "Высокогорные луга и водопады в Юнтае с альпийскими пастбищами, видом на каньон и канатными дорогами.",
        ar: "مراعٍ عالية وشلالات في يونغتاي بمراعٍ ألبية وإطلالات على الوادي وتلفريك."
      }
    },
    {
      id: "lin-zexu-memorial", zh: "林则徐纪念馆", kind: "palace", palette: "clay", hours: 1, ticket: "free", photos: [], photosPending: true,
      name: { en: "Lin Zexu Memorial Hall", es: "Sala Conmemorativa de Lin Zexu", ja: "林則徐記念館", ko: "린쩌쉬 기념관", fr: "Mémorial Lin Zexu", de: "Lin-Zexu-Gedenkhalle", ru: "Мемориальный зал Линь Цзэсюя", ar: "قاعة لين تسهشو التذكارية" },
      blurb: {
        en: "A courtyard memorial to the Qing official who destroyed opium at Humen, with letters, seals and family exhibits.",
        es: "Un memorial con patio al funcionario Qing que destruyó el opio en Humen, con cartas, sellos y exposiciones familiares.",
        ja: "虎門でアヘンを処分した清代官僚の記念館。書簡、印章、家族の展示があります。",
        ko: "후먼에서 아편을 소각한 청나라 관료 기념관. 편지, 인장, 가족 전시가 있습니다.",
        fr: "Un mémorial à cour du fonctionnaire Qing qui détruisit l'opium à Humen, avec lettres, sceaux et objets familiaux.",
        de: "Eine Hof-Gedenkstätte für den Qing-Beamten, der in Humen Opium zerstörte, mit Briefen, Siegeln und Familienstücken.",
        ru: "Мемориал с двором цинскому чиновнику, уничтожившему опиум в Хумэне, с письмами, печатями и семейными экспонатами.",
        ar: "نصب بفناء للمسؤول تشينغ الذي أحرق الأفيون في هومين، برسائل وأختام ومعروضات عائلية."
      }
    }
  );

  city.route = [
    { stops: [
      { id: "three-lanes-seven-alleys", hours: 2, transport: "walk" },
      { id: "lin-zexu-memorial", hours: 1, transport: "walk" },
      { id: "shangxiahang", hours: 1.5, transport: "taxi" }
    ] },
    { stops: [
      { id: "gushan", hours: 3, transport: "taxi" },
      { id: "guling", hours: 3, transport: "taxi" },
      { id: "jinshan-temple", hours: 1.5, transport: "taxi" }
    ] },
    { stops: [
      { id: "yantai-hill", hours: 2, transport: "taxi" },
      { id: "fuzhou-forest-park", hours: 2.5, transport: "taxi" }
    ] },
    { stops: [
      { id: "yunding", hours: 4, transport: "taxi" },
      { id: "pingtan-island", hours: 5, transport: "taxi" }
    ] }
  ];
})();
