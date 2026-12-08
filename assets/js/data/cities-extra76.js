/* Datong expansion: five text-first attractions with pending photos. */
(function () {
  "use strict";
  var city = (window.HELLO_CHINA_CITIES && window.HELLO_CHINA_CITIES.cities || []).filter(function (c) {
    return c.id === "datong";
  })[0];
  if (!city) return;

  city.attractions.push(
    {
      id: "shanhua-temple", zh: "善化寺", kind: "temple", palette: "clay", hours: 1.5, ticket: "¥50", photos: [], photosPending: true,
      name: { en: "Shanhua Temple", es: "Templo Shanhua", ja: "善化寺", ko: "산화사", fr: "Temple Shanhua", de: "Shanhua-Tempel", ru: "Храм Шаньхуа", ar: "معبد شانهوا" },
      blurb: {
        en: "A Liao-Jin Buddhist temple in the old city, with large halls, painted statues and a quiet courtyard.",
        es: "Un templo budista Liao-Jin en el casco antiguo, con grandes salas, estatuas pintadas y un patio tranquilo.",
        ja: "旧市街の遼金時代の仏教寺院。大伽藍、彩色仏像、静かな中庭があります。",
        ko: "옛 도시의 요금 시대 불교 사원. 대전각, 채색 불상, 조용한 안뜰이 있습니다.",
        fr: "Un temple bouddhiste Liao-Jin dans la vieille ville, avec grandes salles, statues peintes et cour calme.",
        de: "Ein buddhistischer Liao-Jin-Tempel in der Altstadt mit großen Hallen, bemalten Statuen und ruhigem Hof.",
        ru: "Буддийский храм эпох Ляо и Цзинь в старом городе с большими залами, расписными статуями и тихим двором.",
        ar: "معبد بوذي من عهدي لياو وجين في المدينة القديمة بقاعات كبيرة وتماثيل ملونة وفناء هادئ."
      }
    },
    {
      id: "yingxian-pagoda", zh: "应县木塔", kind: "temple", palette: "clay", hours: 1.5, ticket: "¥60", photos: [], photosPending: true,
      name: { en: "Yingxian Wooden Pagoda", es: "Pagoda de Madera de Yingxian", ja: "応県木塔", ko: "잉현 목탑", fr: "Pagode en bois de Yingxian", de: "Hölzerne Pagode von Yingxian", ru: "Деревянная пагода Инсянь", ar: "باغودا ينغشيانيان الخشبية" },
      blurb: {
        en: "China's oldest surviving wooden pagoda, a 67-metre Liao structure with dense bracket sets and Buddhist statues.",
        es: "La pagoda de madera más antigua de China, una estructura Liao de 67 metros con conjuntos de ménsulas y estatuas budistas.",
        ja: "中国最古の木塔。遼代の高さ67mの建造物で、組物と仏像があります。",
        ko: "중국에서 가장 오래된 목탑. 요나라 67m 건축물로 공포와 불상이 있습니다.",
        fr: "La plus ancienne pagode en bois de Chine, structure Liao de 67 mètres avec consoles et statues bouddhistes.",
        de: "Chinas älteste erhaltene Holzpagode, ein 67 Meter hoher Liao-Bau mit dichten Konsolen und Buddhastatuen.",
        ru: "Старейшая сохранившаяся деревянная пагода Китая, 67-метровое сооружение Ляо с множеством кронштейнов и статуй.",
        ar: "أقدم باغودا خشبية باقية في الصين، بناء من عهد لياو بارتفاع 67 متراً بأقواس كثيفة وتماثيل بوذية."
      }
    },
    {
      id: "hengshan", zh: "北岳恒山", kind: "mountain", palette: "jade", hours: 4, ticket: "¥55", photos: [], photosPending: true,
      name: { en: "Mount Hengshan", es: "Monte Hengshan", ja: "北岳恒山", ko: "베이웨 헝산", fr: "Mont Hengshan", de: "Hengshan-Berg", ru: "Гора Хэншань", ar: "جبل هنغشان" },
      blurb: {
        en: "One of China's Five Great Peaks, with Taoist temples, cliff paths and views over the Sanggan River valley.",
        es: "Uno de los Cinco Grandes Picos de China, con templos taoístas, senderos en acantilados y vistas al valle del Sanggan.",
        ja: "中国五岳の一つ。道教寺院、崖の道、桑乾河渓谷の眺めがあります。",
        ko: "중국 오악 중 하나. 도교 사원, 절벽 길, 상간허 계곡 전망이 있습니다.",
        fr: "L'un des Cinq Grands Pics de Chine, avec temples taoïstes, sentiers de falaise et vues sur la vallée de la Sanggan.",
        de: "Einer der Fünf Großen Gipfel Chinas mit taoistischen Tempeln, Klippenwegen und Blick auf das Sanggan-Tal.",
        ru: "Одна из пяти великих вершин Китая с даосскими храмами, тропами по скалам и видом на долину Санганьхэ.",
        ar: "من القمم الخمس الكبرى في الصين بمعابد طاوية وممرات جرفية وإطلالات على وادي سانغان."
      }
    },
    {
      id: "datong-volcanoes", zh: "大同火山群", kind: "mountain", palette: "earth", hours: 2.5, ticket: "free", photos: [], photosPending: true,
      name: { en: "Datong Volcanic Group", es: "Grupo Volcánico de Datong", ja: "大同火山群", ko: "다퉁 화산군", fr: "Groupe volcanique de Datong", de: "Datong-Vulkangruppe", ru: "Вулканическая группа Датуна", ar: "مجموعة براكين داتونغ" },
      blurb: {
        en: "A cluster of extinct volcanic cones on the Datong basin, with black lava fields and short hiking trails.",
        es: "Un grupo de conos volcánicos extintos en la cuenca de Datong, con campos de lava negra y senderos cortos.",
        ja: "大同盆地の死火山群。黒い溶岩原と短いハイキングコースがあります。",
        ko: "다퉁 분지의 사화산군. 검은 용암 지대와 짧은 등산로가 있습니다.",
        fr: "Un ensemble de cônes volcaniques éteints dans le bassin de Datong, avec champs de lave noire et courts sentiers.",
        de: "Eine Gruppe erloschener Vulkankegel im Datong-Becken mit schwarzen Lavafeldern und kurzen Wanderwegen.",
        ru: "Группа потухших вулканических конусов в Датунской котловине с чёрными лавовыми полями и короткими тропами.",
        ar: "مجموعة من المخاريط البركانية الخامدة في حوض داتونغ بحقول حمم سوداء وممرات مشي قصيرة."
      }
    },
    {
      id: "jinghuagong-mine", zh: "晋华宫矿山公园", kind: "palace", palette: "stone", hours: 2, ticket: "¥80", photos: [], photosPending: true,
      name: { en: "Jinghuagong Mine Park", es: "Parque Minero de Jinghuagong", ja: "晋華宮鉱山公園", ko: "진화궁 광산공원", fr: "Parc minier de Jinghuagong", de: "Jinghuagong-Bergwerkpark", ru: "Горный парк Цзиньхуагун", ar: "حديقة منجم جينهواغونغ" },
      blurb: {
        en: "A former coal mine turned industrial heritage park, with an underground mine tour and mining museum.",
        es: "Una antigua mina de carbón convertida en parque de patrimonio industrial, con visita a una mina subterránea y museo minero.",
        ja: "炭鉱跡を産業遺産公園に再生。坑道ツアーと鉱山博物館があります。",
        ko: "옛 탄광을 산업유산 공원으로 재생. 지하 광산 투어와 광산 박물관이 있습니다.",
        fr: "Une ancienne mine de charbon transformée en parc du patrimoine industriel, avec visite souterraine et musée minier.",
        de: "Ein ehemaliges Kohlebergwerk, heute Industriepatrimonialpark mit Untertageführung und Bergbaumuseum.",
        ru: "Бывшая угольная шахта, ставшая парком индустриального наследия, с подземной экскурсией и музеем.",
        ar: "منجم فحم سابق تحول إلى حديقة تراث صناعي بجولة تحت الأرض ومتحف تعدين."
      }
    }
  );

  city.route = [
    { stops: [
      { id: "yungang-grottoes", hours: 3, transport: "taxi" },
      { id: "huayan-temple", hours: 1.5, transport: "taxi" },
      { id: "datong-city-wall", hours: 1.5, transport: "walk" }
    ] },
    { stops: [
      { id: "shanhua-temple", hours: 1.5, transport: "walk" },
      { id: "nine-dragon-screen", hours: 1, transport: "walk" },
      { id: "jinghuagong-mine", hours: 2, transport: "taxi" }
    ] },
    { stops: [
      { id: "hanging-temple", hours: 2, transport: "taxi" },
      { id: "hengshan", hours: 4, transport: "taxi" }
    ] },
    { stops: [
      { id: "yingxian-pagoda", hours: 1.5, transport: "taxi" },
      { id: "datong-volcanoes", hours: 2.5, transport: "taxi" }
    ] }
  ];
})();
