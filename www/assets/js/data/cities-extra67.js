/* Nanchang expansion: five text-first attractions with pending photos. */
(function () {
  "use strict";
  var city = (window.HELLO_CHINA_CITIES && window.HELLO_CHINA_CITIES.cities || []).filter(function (c) {
    return c.id === "nanchang";
  })[0];
  if (!city) return;

  city.attractions.push(
    {
      id: "badashanren", zh: "八大山人梅湖景区", kind: "garden", palette: "jade", hours: 2, ticket: "free", photos: [], photosPending: true,
      name: { en: "Badashanren Meihu Scenic Area", es: "Área Escénica Badashanren Meihu", ja: "八大山人梅湖風景区", ko: "바다산런 메이후 풍경구", fr: "Site de Badashanren Meihu", de: "Badashanren-Meihu-Landschaftsgebiet", ru: "Живописный район Бадашаньжэнь Мэйху", ar: "منطقة باداشانرين مييهو السياحية" },
      blurb: {
        en: "A lake-and-garden memorial to the Ming painter Bada Shanren, with a museum, lotus ponds and wooded walks.",
        es: "Un memorial de lagos y jardines al pintor Ming Bada Shanren, con museo, estanques de loto y paseos arbolados.",
        ja: "明の画家・八大山人を記念する湖と庭園。博物館、蓮池、森の散歩道があります。",
        ko: "명나라 화가 팔대산인을 기리는 호수와 정원. 박물관, 연못, 숲길이 있습니다.",
        fr: "Un mémorial de lacs et jardins au peintre Ming Bada Shanren, avec musée, étangs de lotus et promenades boisées.",
        de: "Eine See- und Gartenanlage zum Gedenken an den Ming-Maler Bada Shanren mit Museum, Lotusbecken und Waldwegen.",
        ru: "Озёрно-садовый мемориал художника эпохи Мин Бада Шаньжэня с музеем, лотосовыми прудами и лесными аллеями.",
        ar: "نصب بحيرات وحدائق للرسام مينغ بادا شانرين بمتحف وبرك لوتس وممرات مشجرة."
      }
    },
    {
      id: "shengjin-tower", zh: "绳金塔", kind: "temple", palette: "clay", hours: 1.5, ticket: "¥30", photos: [], photosPending: true,
      name: { en: "Shengjin Tower", es: "Torre Shengjin", ja: "縄金塔", ko: "성진탑", fr: "Tour Shengjin", de: "Shengjin-Turm", ru: "Пагода Шэнцзинь", ar: "برج شنغجين" },
      blurb: {
        en: "A Tang-founded brick pagoda in the old city, surrounded by a temple and a lively snack street.",
        es: "Una pagoda de ladrillo fundada en la era Tang en el casco antiguo, rodeada de un templo y una animada calle de aperitivos.",
        ja: "唐代創建のれんが塔。寺と賑やかな軽食街に囲まれています。",
        ko: "당나라 때 세워진 벽돌 탑. 사원과 활기찬 간식 거리가 둘러싸고 있습니다.",
        fr: "Une pagode de brique fondée sous les Tang dans la vieille ville, entourée d'un temple et d'une rue de snacks animée.",
        de: "Eine in der Tang-Zeit gegründete Ziegelpagode in der Altstadt, umgeben von einem Tempel und einer lebhaften Imbissstraße.",
        ru: "Кирпичная пагода эпохи Тан в старом городе, окружённая храмом и оживлённой улицей закусок.",
        ar: "باغودا من الطوب من عهد تانغ في المدينة القديمة، تحيط بها معبد وشاطئ طعام مزدحم."
      }
    },
    {
      id: "wanshou-palace", zh: "万寿宫历史文化街区", kind: "lane", palette: "clay", hours: 1.5, ticket: "free", photos: [], photosPending: true,
      name: { en: "Wanshou Palace Historic Block", es: "Barrio Histórico del Palacio Wanshou", ja: "万寿宮歴史街区", ko: "완서우궁 역사거리", fr: "Quartier historique du palais Wanshou", de: "Wanshou-Palast-Historienviertel", ru: "Исторический квартал дворца Ваньшоу", ar: "حي قصر وانشو التاريخي" },
      blurb: {
        en: "A restored old commercial quarter of Gan-style shophouses, temples, teahouses and evening snack stalls.",
        es: "Un antiguo barrio comercial restaurado de casas de estilo Gan, templos, casas de té y puestos de comida nocturnos.",
        ja: "贛派の商店、寺、茶館、夜の屋台が並ぶ再整備された旧商業地区。",
        ko: "간 스타일 상점, 사원, 찻집, 야간 노점이 있는 복원된 옛 상업 지구.",
        fr: "Un ancien quartier commerçant restauré avec boutiques de style Gan, temples, maisons de thé et stands du soir.",
        de: "Ein restauriertes altes Geschäftsviertel mit Gan-Ladenhäusern, Tempeln, Teehäusern und Abendimbissen.",
        ru: "Восстановленный старый торговый квартал с лавками в стиле Гань, храмами, чайными и вечерними закусочными.",
        ar: "حي تجاري قديم مرمم بمتاجر على طراز غان ومعابد ومقاهي شاي وأكشاك مسائية."
      }
    },
    {
      id: "meiling", zh: "梅岭", kind: "mountain", palette: "jade", hours: 3, ticket: "free", photos: [], photosPending: true,
      name: { en: "Meiling", es: "Meiling", ja: "梅嶺", ko: "메이링", fr: "Meiling", de: "Meiling", ru: "Мэйлин", ar: "مييلينغ" },
      blurb: {
        en: "A forested mountain west of the city with summer waterfalls, old villas and hiking trails.",
        es: "Una montaña boscosa al oeste de la ciudad con cascadas de verano, villas antiguas y senderos.",
        ja: "市西の森の山。夏の滝、古い別荘、ハイキングコースがあります。",
        ko: "도시 서쪽의 숲산. 여름 폭포, 옛 별장, 등산로가 있습니다.",
        fr: "Une montagne boisée à l'ouest de la ville avec cascades estivales, vieilles villas et sentiers.",
        de: "Ein bewaldeter Berg westlich der Stadt mit Sommerwasserfällen, alten Villen und Wanderwegen.",
        ru: "Лесистая гора к западу от города с летними водопадами, старыми виллами и тропами.",
        ar: "جبل حرجي غرب المدينة بشلالات صيفية وفيلات قديمة وممرات مشي."
      }
    },
    {
      id: "poyang-lake-wetland", zh: "鄱阳湖国家湿地公园", kind: "water", palette: "jade", hours: 3, ticket: "¥80", photos: [], photosPending: true,
      name: { en: "Poyang Lake National Wetland Park", es: "Parque Nacional de Humedales del Lago Poyang", ja: "鄱陽湖国家湿地公園", ko: "포양호 국가습지공원", fr: "Parc national de zones humides du lac Poyang", de: "Poyang-See-Nationalfeuchtpark", ru: "Национальный парк водно-болотных угодий озера Поянху", ar: "حديقة بوياك الوطنية للأراضي الرطبة" },
      blurb: {
        en: "China's largest freshwater lake wetland, with reed beds, migratory birds, boats and winter crane flocks.",
        es: "El mayor humedal de lago de agua dulce de China, con cañaverales, aves migratorias, barcos y grullas invernales.",
        ja: "中国最大の淡水湖湿地。葦原、渡り鳥、ボート、冬のツルの群れがあります。",
        ko: "중국 최대 담수호 습지. 갈대밭, 철새, 보트, 겨울 두루미 떼가 있습니다.",
        fr: "La plus grande zone humide lacustre d'eau douce de Chine, avec roseaux, oiseaux migrateurs, bateaux et grues en hiver.",
        de: "Chinas größtes Süßwassersee-Feuchtgebiet mit Schilf, Zugvögeln, Booten und Winterkranichen.",
        ru: "Крупнейшее пресноводное озёрное угодье Китая с тростником, перелётными птицами, лодками и зимними журавлями.",
        ar: "أكبر أراضٍ رطبة بحيرية للمياه العذبة في الصين بقصب وطيور مهاجرة وقوارب وأسراب كركي شتوية."
      }
    }
  );

  city.route = [
    { stops: [
      { id: "tengwang-pavilion", hours: 2, transport: "walk" },
      { id: "bayi-square", hours: 1, transport: "taxi" },
      { id: "wanshou-palace", hours: 1.5, transport: "walk" }
    ] },
    { stops: [
      { id: "jiangxi-museum", hours: 2, transport: "taxi" },
      { id: "shengjin-tower", hours: 1.5, transport: "taxi" },
      { id: "nanchang-star-wheel", hours: 1.5, transport: "taxi" }
    ] },
    { stops: [
      { id: "haihunhou-museum", hours: 2.5, transport: "taxi" },
      { id: "badashanren", hours: 2, transport: "taxi" }
    ] },
    { stops: [
      { id: "meiling", hours: 3, transport: "taxi" },
      { id: "poyang-lake-wetland", hours: 3, transport: "taxi" }
    ] }
  ];
})();
