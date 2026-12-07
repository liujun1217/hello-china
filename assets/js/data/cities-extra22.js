/* Suzhou expansion: four attractions and a four-day route. */
(function () {
  "use strict";
  var city = (window.HELLO_CHINA_CITIES && window.HELLO_CHINA_CITIES.cities || []).filter(function (c) {
    return c.id === "suzhou";
  })[0];
  if (!city) return;

  city.attractions.push(
    {
      id: "lingering-garden", zh: "留园", kind: "garden", palette: "jade", hours: 2, ticket: "¥55", photosPending: true,
      photos: ["/uploads/real/bing-su-lingering-2.jpg"], photoCredit: "Bing Images",
      name: { en: "Lingering Garden", es: "Jardín de la Persistencia", ja: "留園", ko: "류위안", fr: "Jardin de la Persévérance", de: "Lingering-Garten", ru: "Сад Лююань", ar: "حديقة لينغيرينغ" },
      blurb: {
        en: "A classical Suzhou garden of rockeries, covered corridors, bamboo and reflective ponds.",
        es: "Un jardín clásico de Suzhou con rocallas, corredores cubiertos, bambú y estanques reflectantes.",
        ja: "築山、回廊、竹林、水面を配した蘇州古典園林。",
        ko: "기암, 복도, 대나무, 반사 연못이 있는 쑤저우 고전 정원.",
        fr: "Un jardin classique de Suzhou avec rocailles, corridors couverts, bambous et bassins réfléchissants.",
        de: "Ein klassischer Suzhou-Garten mit Felsgrotten, überdachten Gängen, Bambus und Spiegelteichen.",
        ru: "Классический сучжоуский сад с скалами, крытыми галереями, бамбуком и прудами.",
        ar: "حديقة سوتشو كلاسيكية بصخور وممرات مسقوفة وخيزران وبِرَك عاكسة."
      }
    },
    {
      id: "suzhou-museum", zh: "苏州博物馆", kind: "palace", palette: "mist", hours: 2, ticket: "free", photosPending: true,
      photos: ["/uploads/real/bing-su-museum-3.jpg"], photoCredit: "Bing Images",
      name: { en: "Suzhou Museum", es: "Museo de Suzhou", ja: "蘇州博物館", ko: "쑤저우 박물관", fr: "Musée de Suzhou", de: "Suzhou-Museum", ru: "Музей Сучжоу", ar: "متحف سوتشو" },
      blurb: {
        en: "I. M. Pei's modern museum of Wu culture, calligraphy, ceramics and garden courtyards.",
        es: "El museo moderno de I. M. Pei sobre la cultura Wu, caligrafía, cerámica y patios ajardinados.",
        ja: "イオ・ミン・ペイ設計の近代博物館。呉文化、書道、陶磁器、庭園があります。",
        ko: "I. M. 페이가 설계한 현대 박물관. 오 문화, 서예, 도자기, 정원 안뜰이 있습니다.",
        fr: "Le musée moderne d'I. M. Pei consacré à la culture Wu, la calligraphie, la céramique et les jardins.",
        de: "I. M. Peis modernes Museum zur Wu-Kultur, Kalligrafie, Keramik und Gartenhöfen.",
        ru: "Современный музей И. М. Пея, посвящённый культуре У, каллиграфии, керамике и садам.",
        ar: "متحف حديث من تصميم آي إم باي لثقافة وو والخط والخزف والحدائق."
      }
    },
    {
      id: "shantang-street", zh: "山塘街", kind: "lane", palette: "dusk", hours: 1.5, ticket: "free", photosPending: true,
      photos: ["/uploads/real/bing-su-shantang-2.jpg"], photoCredit: "Bing Images",
      name: { en: "Shantang Street", es: "Calle Shantang", ja: "山塘街", ko: "산탕 거리", fr: "Rue Shantang", de: "Shantang-Straße", ru: "Улица Шаньтан", ar: "شارع شانتانغ" },
      blurb: {
        en: "A canal-side street of white houses, red lanterns, teahouses and boat rides near Tiger Hill.",
        es: "Una calle junto al canal con casas blancas, farolillos rojos, casas de té y paseos en barco cerca de la Colina del Tigre.",
        ja: "虎丘近くの運河沿いの通り。白壁の家、赤提灯、茶館、船遊びがあります。",
        ko: "호추 근처 운하변 거리. 흰 집, 홍등, 찻집, 뱃놀이가 있습니다.",
        fr: "Une rue au bord du canal avec maisons blanches, lanternes rouges, maisons de thé et bateaux près de la Colline du Tigre.",
        de: "Eine Straße am Kanal mit weißen Häusern, roten Laternen, Teehäusern und Booten nahe dem Tigerhügel.",
        ru: "Улица у канала с белыми домами, красными фонарями, чайными и лодками у Тигриного холма.",
        ar: "شارع على القناة ببيوت بيضاء وفوانيس حمراء ومقاهي شاي وقوارب قرب تل النمر."
      }
    },
    {
      id: "tongli-ancient-town", zh: "同里古镇", kind: "water", palette: "jade", hours: 3, ticket: "¥100", photosPending: true,
      photos: ["/uploads/real/bing-su-tongli-1.jpg"], photoCredit: "Bing Images",
      name: { en: "Tongli Ancient Town", es: "Ciudad Antigua de Tongli", ja: "同里古鎮", ko: "퉁리 고진", fr: "Vieille ville de Tongli", de: "Altstadt Tongli", ru: "Древний город Тунли", ar: "بلدة تونغلي القديمة" },
      blurb: {
        en: "A water town of canals, stone bridges, garden residences and small museums, about 40 minutes from Suzhou.",
        es: "Una ciudad de agua con canales, puentes de piedra, casas con jardín y pequeños museos, a unos 40 minutos de Suzhou.",
        ja: "運河、石橋、庭園邸宅、小さな博物館がある水郷。蘇州から約40分です。",
        ko: "운하, 돌다리, 정원 저택, 작은 박물관이 있는 수향. 쑤저우에서 약 40분.",
        fr: "Une ville d'eau avec canaux, ponts de pierre, demeures à jardin et petits musées, à environ 40 minutes de Suzhou.",
        de: "Eine Wasserstadt mit Kanälen, Steinbrücken, Gartenhäusern und kleinen Museen, etwa 40 Minuten von Suzhou.",
        ru: "Водный город с каналами, каменными мостами, усадьбами с садами и музеями, около 40 минут от Сучжоу.",
        ar: "بلدة مائية بقنوات وجسور حجرية ومنازل بحدائق ومتاحف صغيرة، على بعد نحو 40 دقيقة من سوتشو."
      }
    }
  );

  city.route = [
    { stops: [
      { id: "humble-administrators-garden", hours: 2.5, transport: "walk" },
      { id: "suzhou-museum", hours: 2, transport: "walk" },
      { id: "pingjiang-road", hours: 1.5, transport: "walk" }
    ] },
    { stops: [
      { id: "tiger-hill", hours: 2, transport: "taxi" },
      { id: "shantang-street", hours: 1.5, transport: "walk" }
    ] },
    { stops: [{ id: "lingering-garden", hours: 2, transport: "taxi" }] },
    { stops: [{ id: "tongli-ancient-town", hours: 3, transport: "taxi" }] }
  ];
})();
