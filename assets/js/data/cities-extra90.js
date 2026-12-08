/* Kunming expansion: five text-first attractions with pending photos. */
(function () {
  "use strict";
  var city = (window.HELLO_CHINA_CITIES && window.HELLO_CHINA_CITIES.cities || []).filter(function (c) {
    return c.id === "kunming";
  })[0];
  if (!city) return;

  city.attractions.push(
    {
      id: "cuihu-park", zh: "翠湖公园", kind: "garden", palette: "jade", hours: 1.5, ticket: "free", photos: [], photosPending: true,
      name: { en: "Cuihu Park", es: "Parque Cuihu", ja: "翠湖公園", ko: "추이후 공원", fr: "Parc Cuihu", de: "Cuihu-Park", ru: "Парк Цуйху", ar: "حديقة تسويهو" },
      blurb: {
        en: "A central lake park with willow-lined causeways, winter seagulls, teahouses and old university streets nearby.",
        es: "Un parque lacustre central con paseos de sauces, gaviotas invernales, casas de té y calles universitarias cercanas.",
        ja: "柳の堤、冬のカモメ、茶館、大学街に近い中心部の湖公園。",
        ko: "버드나무 제방, 겨울 갈매기, 찻집, 대학가가 가까운 중심 호수 공원.",
        fr: "Un parc lacustre central avec allées de saules, mouettes hivernales, maisons de thé et rues universitaires.",
        de: "Ein zentraler Seepark mit Weidenalleen, Wintermöwen, Teehäusern und Universitätsstraßen.",
        ru: "Центральный озёрный парк с ивовыми аллеями, зимними чайками, чайными и университетскими улицами.",
        ar: "حديقة بحيرة مركزية بممرات صفصاف ونوارس شتوية ومقاهي شاي وشوارع جامعية قريبة."
      }
    },
    {
      id: "jinma-biji", zh: "金马碧鸡坊", kind: "lane", palette: "clay", hours: 1, ticket: "free", photos: [], photosPending: true,
      name: { en: "Jinma Biji Archways", es: "Arcos Jinma Biji", ja: "金馬碧鶏坊", ko: "진마비지 패방", fr: "Arches Jinma Biji", de: "Jinma-Biji-Bögen", ru: "Арки Цзиньма Бицзи", ar: "أقواس جينما بيجي" },
      blurb: {
        en: "Twin Ming-style archways at the heart of downtown, surrounded by shopping streets and evening food stalls.",
        es: "Dos arcos de estilo Ming en el centro, rodeados de calles comerciales y puestos de comida nocturnos.",
        ja: "市中心の明代風の双対牌坊。商店街と夜の屋台に囲まれています。",
        ko: "도심의 명나라 양식 쌍패방. 상점가와 야간 노점에 둘러싸여 있습니다.",
        fr: "Deux arches jumelles de style Ming au cœur du centre-ville, entourées de rues commerçantes et de stands du soir.",
        de: "Zwei Zwillingsbögen im Ming-Stil im Stadtzentrum, umgeben von Einkaufsstraßen und Abendimbissen.",
        ru: "Две парные арки в стиле Мин в центре города в окружении торговых улиц и вечерних закусочных.",
        ar: "قوسان توأمان على طراز مينغ في قلب وسط المدينة تحيط بهما شوارع تجارية وأكشاك مسائية."
      }
    },
    {
      id: "kunming-horticulture-expo", zh: "昆明世博园", kind: "garden", palette: "jade", hours: 3, ticket: "¥70", photos: [], photosPending: true,
      name: { en: "Kunming Horticulture Expo Garden", es: "Jardín de la Expo de Horticultura de Kunming", ja: "昆明世博園", ko: "쿤밍 원예박람원", fr: "Jardin de l'expo horticole de Kunming", de: "Kunming-Gartenbauausstellung", ru: "Сад садовой выставки Куньмина", ar: "حديقة معرض البستنة في كونمينغ" },
      blurb: {
        en: "The legacy garden of the 1999 horticulture expo, with Chinese provincial gardens, greenhouses and flower beds.",
        es: "El jardín heredado de la expo de horticultura de 1999, con jardines provinciales, invernaderos y parterres.",
        ja: "1999年園芸博覧会の庭園。中国各省の庭、温室、花壇があります。",
        ko: "1999년 원예박람회 유산 정원. 중국 각 성의 정원, 온실, 화단이 있습니다.",
        fr: "Le jardin hérité de l'expo horticole de 1999, avec jardins provinciaux chinois, serres et parterres.",
        de: "Der Vermächtnisgarten der Gartenbauausstellung 1999 mit chinesischen Provinzgärten, Gewächshäusern und Blumenbeeten.",
        ru: "Наследие садовой выставки 1999 года: сады провинций Китая, теплицы и цветники.",
        ar: "حديقة إرث معرض البستنة 1999 بحدائق المقاطعات الصينية وصوبات وأحواض زهور."
      }
    },
    {
      id: "jiuxiang", zh: "九乡风景区", kind: "canyon", palette: "stone", hours: 3.5, ticket: "¥90", photos: [], photosPending: true,
      name: { en: "Jiuxiang Scenic Area", es: "Área Escénica de Jiuxiang", ja: "九郷風景区", ko: "주샹 풍경구", fr: "Site de Jiuxiang", de: "Jiuxiang-Landschaftsgebiet", ru: "Живописный район Цзюсян", ar: "منطقة جيوشيانغ السياحية" },
      blurb: {
        en: "A karst area of limestone caves, underground rivers, sinkholes and boat rides in the hills east of Kunming.",
        es: "Una zona kárstica de cuevas calizas, ríos subterráneos, dolinas y paseos en barco al este de Kunming.",
        ja: "昆明東のカルスト地形。石灰岩洞、地下河、陥没穴、ボート遊びがあります。",
        ko: "쿤밍 동쪽 카르스트 지형. 석회암 동굴, 지하강, 돌리네, 보트가 있습니다.",
        fr: "Une zone karstique de grottes calcaires, rivières souterraines, dolines et balades en bateau à l'est de Kunming.",
        de: "Ein Karstgebiet mit Kalksteinhöhlen, unterirdischen Flüssen, Dolinen und Bootstouren östlich von Kunming.",
        ru: "Карстовая зона с известняковыми пещерами, подземными реками, воронками и лодками к востоку от Куньмина.",
        ar: "منطقة كارستية بكهوف جيرية وأنهار جوفية وحفر غرق ورحلات قوارب شرق كونمينغ."
      }
    },
    {
      id: "jiaozi-snow-mountain", zh: "轿子雪山", kind: "mountain", palette: "mist", hours: 5, ticket: "¥120", photos: [], photosPending: true,
      name: { en: "Jiaozi Snow Mountain", es: "Montaña Nevada Jiaozi", ja: "轎子雪山", ko: "자오쯔 설산", fr: "Montagne enneigée Jiaozi", de: "Jiaozi-Schneeberg", ru: "Снежная гора Цзяоцзы", ar: "جبل جياوزي الثلجي" },
      blurb: {
        en: "A high snow mountain north of Kunming with alpine meadows, rhododendron slopes, frozen lakes and cable cars.",
        es: "Una alta montaña nevada al norte de Kunming con praderas alpinas, laderas de rododendros, lagos helados y teleféricos.",
        ja: "昆明北の高山。高山草原、シャクナゲの斜面、凍った湖、ロープウェイがあります。",
        ko: "쿤밍 북쪽의 높은 설산. 고산 초원, 진달래 비탈, 얼어붙은 호수, 케이블카가 있습니다.",
        fr: "Une haute montagne enneigée au nord de Kunming avec prairies alpines, pentes de rhododendrons, lacs gelés et téléphériques.",
        de: "Ein hoher Schneeberg nördlich von Kunming mit Almen, Rhododendronhängen, gefrorenen Seen und Seilbahnen.",
        ru: "Высокая снежная гора к северу от Куньмина с альпийскими лугами, склонами рододендронов, замёрзшими озёрами и канатными дорогами.",
        ar: "جبل ثلجي مرتفع شمال كونمينغ بمراعٍ ألبية ومنحدرات رودودندرون وبحيرات متجمدة وتلفريك."
      }
    }
  );

  city.route = [
    { stops: [
      { id: "stone-forest", hours: 4, transport: "taxi" },
      { id: "yunnan-museum", hours: 2, transport: "taxi" },
      { id: "yunnan-ethnic-village", hours: 2.5, transport: "taxi" }
    ] },
    { stops: [
      { id: "dianchi-lake", hours: 2, transport: "taxi" },
      { id: "western-hills-dragon-gate", hours: 3, transport: "taxi" },
      { id: "cuihu-park", hours: 1.5, transport: "taxi" }
    ] },
    { stops: [
      { id: "jinma-biji", hours: 1, transport: "walk" },
      { id: "kunming-horticulture-expo", hours: 3, transport: "taxi" }
    ] },
    { stops: [
      { id: "jiuxiang", hours: 3.5, transport: "taxi" },
      { id: "jiaozi-snow-mountain", hours: 5, transport: "taxi" }
    ] }
  ];
})();
