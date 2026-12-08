/* Quanzhou expansion: five text-first attractions with pending photos. */
(function () {
  "use strict";
  var city = (window.HELLO_CHINA_CITIES && window.HELLO_CHINA_CITIES.cities || []).filter(function (c) {
    return c.id === "quanzhou";
  })[0];
  if (!city) return;

  city.attractions.push(
    {
      id: "quanzhou-shaolin", zh: "泉州少林寺", kind: "temple", palette: "clay", hours: 1.5, ticket: "free", photos: [], photosPending: true,
      name: { en: "Quanzhou Shaolin Temple", es: "Templo Shaolin de Quanzhou", ja: "泉州少林寺", ko: "취안저우 소림사", fr: "Temple Shaolin de Quanzhou", de: "Quanzhou-Shaolin-Tempel", ru: "Шаолиньский храм Цюаньчжоу", ar: "معبد شاولين تشوانتشو" },
      blurb: {
        en: "A southern Shaolin temple at the foot of Qingyuan Mountain, with martial-arts training halls and stone pagodas.",
        es: "Un templo Shaolin del sur al pie del monte Qingyuan, con salas de artes marciales y pagodas de piedra.",
        ja: "清源山麓の南少林寺。武術道場と石塔があります。",
        ko: "칭위안산 기슭의 남소림사. 무술 도장과 석탑이 있습니다.",
        fr: "Un temple Shaolin du Sud au pied du mont Qingyuan, avec salles d'arts martiaux et pagodes de pierre.",
        de: "Ein Süd-Shaolin-Tempel am Fuß des Qingyuan-Bergs mit Kampfkunsthallen und Steinpagoden.",
        ru: "Южный Шаолинь у подножия горы Цинъюань с залами боевых искусств и каменными пагодами.",
        ar: "معبد شاولين جنوبي عند سفح جبل تشينغيوان بقاعات فنون قتالية وباغودات حجرية."
      }
    },
    {
      id: "tianhou-palace", zh: "泉州天后宫", kind: "temple", palette: "clay", hours: 1, ticket: "free", photos: [], photosPending: true,
      name: { en: "Quanzhou Tianhou Palace", es: "Palacio Tianhou de Quanzhou", ja: "泉州天后宮", ko: "취안저우 톈허우궁", fr: "Palais Tianhou de Quanzhou", de: "Tianhou-Palast Quanzhou", ru: "Дворец Тяньхоу в Цюаньчжоу", ar: "قصر تيانهو في تشوانتشو" },
      blurb: {
        en: "One of China's oldest Mazu temples, with carved beams, stone dragons and a hall facing the old commercial quarter.",
        es: "Uno de los templos Mazu más antiguos de China, con vigas talladas, dragones de piedra y una sala frente al antiguo barrio comercial.",
        ja: "中国最古級の媽祖廟。彫刻梁、石龍、旧商業街に面する大殿があります。",
        ko: "중국에서 가장 오래된 마조 사원 중 하나. 조각 들보, 석룡, 옛 상업 지구를 향한 전각이 있습니다.",
        fr: "L'un des plus anciens temples Mazu de Chine, avec poutres sculptées, dragons de pierre et salle face à l'ancien quartier commerçant.",
        de: "Einer der ältesten Mazu-Tempel Chinas mit geschnitzten Balken, Steindrachen und einer Halle zum alten Geschäftsviertel.",
        ru: "Один из старейших храмов Мацзу в Китае с резными балками, каменными драконами и залом, обращённым к старому торговому кварталу.",
        ar: "من أقدم معابد مازو في الصين بعوارض منقوشة وتنانين حجرية وقاعة تطل على الحي التجاري القديم."
      }
    },
    {
      id: "chongwu-fort", zh: "崇武古城", kind: "palace", palette: "stone", hours: 2.5, ticket: "¥45", photos: [], photosPending: true,
      name: { en: "Chongwu Ancient Fort", es: "Fuerte Antiguo de Chongwu", ja: "崇武古城", ko: "충우 고성", fr: "Ancien fort de Chongwu", de: "Alte Festung Chongwu", ru: "Древняя крепость Чунъу", ar: "قلعة تشونغوو القديمة" },
      blurb: {
        en: "A Ming-era granite coastal fort with intact walls, stone houses, temples and a beach of dark rocks.",
        es: "Un fuerte costero de granito de la era Ming con murallas intactas, casas de piedra, templos y una playa de rocas oscuras.",
        ja: "明時代の花崗岩の海防城。現存する城壁、石造家屋、寺、黒い岩の浜があります。",
        ko: "명나라 화강암 해안 요새. 온전한 성벽, 돌집, 사원, 검은 바위 해변이 있습니다.",
        fr: "Un fort côtier en granit de l'époque Ming avec remparts intacts, maisons de pierre, temples et plage de rochers sombres.",
        de: "Eine Granit-Küstenfestung aus der Ming-Zeit mit intakten Mauern, Steinhäusern, Tempeln und dunklem Felsstrand.",
        ru: "Гранитная береговая крепость эпохи Мин с целыми стенами, каменными домами, храмами и пляжем тёмных скал.",
        ar: "قلعة ساحلية من الغرانيت من عهد مينغ بأسوار سليمة وبيوت حجرية ومعابد وشاطئ صخور داكنة."
      }
    },
    {
      id: "caishi-residences", zh: "蔡氏古民居", kind: "lane", palette: "clay", hours: 1.5, ticket: "¥30", photos: [], photosPending: true,
      name: { en: "Cai Family Ancient Residences", es: "Antiguas Residencias de la Familia Cai", ja: "蔡氏古民居", ko: "차이씨 고민가", fr: "Anciennes demeures de la famille Cai", de: "Alte Wohnhäuser der Familie Cai", ru: "Древние дома семьи Цай", ar: "منازل عائلة تساي القديمة" },
      blurb: {
        en: "A late-Qing Minnan village of red-brick courtyard houses with carved stone, woodwork and swallowtail roofs.",
        es: "Una aldea Minnan de finales de Qing con casas de patio de ladrillo rojo, piedra tallada, madera y tejados de cola de golondrina.",
        ja: "清末の閩南集落。赤れんがの四合院、石彫、木彫、燕尾屋根があります。",
        ko: "청 말 민난 마을. 붉은 벽돌 안뜰 집, 석조·목조 장식, 제비꼬리 지붕이 있습니다.",
        fr: "Un village Minnan de la fin des Qing avec maisons à cour en brique rouge, pierre sculptée, bois et toits en queue d'hirondelle.",
        de: "Ein Minnan-Dorf der späten Qing-Zeit mit Rotziegel-Hofhäusern, Stein- und Holzschnitzerei und Schwalbenschwanzdächern.",
        ru: "Деревня Миньнань поздней Цин с краснокирпичными домами-дворами, резьбой по камню и дереву и крышами «ласточкин хвост».",
        ar: "قرية مينانية من أواخر تشينغ ببيوت فناء من الطوب الأحمر ونقوش حجرية وخشبية وأسطح ذيل السنونو."
      }
    },
    {
      id: "maritime-museum-quanzhou", zh: "泉州海外交通史博物馆", kind: "palace", palette: "mist", hours: 1.5, ticket: "free", photos: [], photosPending: true,
      name: { en: "Quanzhou Maritime Museum", es: "Museo Marítimo de Quanzhou", ja: "泉州海外交通史博物館", ko: "취안저우 해상교통사 박물관", fr: "Musée maritime de Quanzhou", de: "Quanzhou-Seefahrtsmuseum", ru: "Морской музей Цюаньчжоу", ar: "متحف تشوانتشو البحري" },
      blurb: {
        en: "A museum of Quanzhou's Song-Yuan maritime trade, with shipwrecks, navigation tools and religious stone carvings.",
        es: "Un museo del comercio marítimo de Quanzhou en las dinastías Song y Yuan, con naufragios, instrumentos de navegación y tallas religiosas.",
        ja: "宋元時代の泉州海洋貿易の博物館。沈没船、航海用具、宗教石刻があります。",
        ko: "송원 시대 취안저우 해상 무역 박물관. 난파선, 항해 도구, 종교 석각이 있습니다.",
        fr: "Un musée du commerce maritime de Quanzhou sous les Song et Yuan, avec épaves, instruments de navigation et sculptures religieuses.",
        de: "Ein Museum zum Seehandel Quanzhous in Song und Yuan mit Schiffswracks, Navigationsgeräten und religiösen Steinschnitzereien.",
        ru: "Музей морской торговли Цюаньчжоу эпох Сун и Юань с затонувшими кораблями, навигационными инструментами и религиозной резьбой.",
        ar: "متحف لتجارة تشوانتشو البحرية في عهدي سونغ ويوان بسفن غارقة وأدوات ملاحة ونقوش دينية."
      }
    }
  );

  city.route = [
    { stops: [
      { id: "kaiyuan-temple", hours: 1.5, transport: "walk" },
      { id: "west-street", hours: 1.5, transport: "walk" },
      { id: "tianhou-palace", hours: 1, transport: "walk" }
    ] },
    { stops: [
      { id: "quanzhou-shaolin", hours: 1.5, transport: "taxi" },
      { id: "qingyuan-mountain", hours: 3, transport: "taxi" },
      { id: "maritime-museum-quanzhou", hours: 1.5, transport: "taxi" }
    ] },
    { stops: [
      { id: "luoyang-bridge", hours: 1.5, transport: "taxi" },
      { id: "caishi-residences", hours: 1.5, transport: "taxi" }
    ] },
    { stops: [
      { id: "xunpu-village", hours: 2, transport: "taxi" },
      { id: "chongwu-fort", hours: 2.5, transport: "taxi" }
    ] }
  ];
})();
