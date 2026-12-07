/* Chengdu expansion: six popular attractions and four-day city-and-countryside route. */
(function () {
  "use strict";
  var city = (window.HELLO_CHINA_CITIES && window.HELLO_CHINA_CITIES.cities || []).filter(function (c) {
    return c.id === "chengdu";
  })[0];
  if (!city) return;

  city.attractions.push(
    {
      id: "jinli", zh: "锦里", kind: "lane", palette: "clay", hours: 1.5, ticket: "free", photosPending: true,
      photos: ["/uploads/real/bing-cd-jinli-1.jpg"], photoCredit: "Bing Images",
      name: { en: "Jinli", es: "Jinli", ja: "錦里", ko: "진리", fr: "Jinli", de: "Jinli", ru: "Цзиньли", ar: "جينلي" },
      blurb: {
        en: "A lantern-lit pedestrian street beside Wuhou Shrine, packed with Sichuan snacks, teahouses and souvenirs.",
        es: "Una calle peatonal iluminada por farolillos junto al Templo Wuhou, llena de aperitivos, casas de té y recuerdos.",
        ja: "武侯祠の隣にある提灯の路地。四川小吃、茶館、土産物店が並びます。",
        ko: "우허우사 옆의 등불 거리. 쓰촨 간식, 찻집, 기념품점이 가득합니다.",
        fr: "Une rue piétonne illuminée de lanternes près du temple Wuhou, avec snacks du Sichuan, maisons de thé et souvenirs.",
        de: "Eine von Laternen beleuchtete Fußgängerstraße beim Wuhou-Tempel mit Sichuan-Snacks, Teehäusern und Souvenirs.",
        ru: "Пешеходная улица с фонарями у храма Ухоу: сычуаньские закуски, чайные и сувениры.",
        ar: "شارع للمشاة مضاء بالفوانيس بجوار معبد ووهو، يضم وجبات خفيفة سيتشوانية ومقاهي شاي وتذكارات."
      }
    },
    {
      id: "dufu-cottage", zh: "杜甫草堂", kind: "garden", palette: "jade", hours: 1.5, ticket: "¥50", photosPending: true,
      photos: ["/uploads/real/bing-cd-dufu-3.jpg"], photoCredit: "Bing Images",
      name: { en: "Du Fu Thatched Cottage", es: "Choza de Du Fu", ja: "杜甫草堂", ko: "두보 초당", fr: "Chaumière de Du Fu", de: "Du-Fu-Strohhütte", ru: "Соломенная хижина Ду Фу", ar: "كوخ دو فو" },
      blurb: {
        en: "The restored Tang-era cottage and garden where poet Du Fu lived; quiet paths, bamboo and a small museum.",
        es: "La casa y el jardín restaurados de la era Tang donde vivió el poeta Du Fu; senderos tranquilos, bambú y un pequeño museo.",
        ja: "詩人杜甫が暮らした唐時代の草堂と庭園。静かな小道、竹林、小さな博物館があります。",
        ko: "시인 두보가 살았던 당나라 시대 초당과 정원. 조용한 길, 대나무, 작은 박물관이 있습니다.",
        fr: "La chaumière et le jardin restaurés de l'époque Tang où vécut le poète Du Fu ; sentiers calmes, bambous et petit musée.",
        de: "Die restaurierte Strohhütte und der Garten aus der Tang-Zeit, in denen der Dichter Du Fu lebte; stille Wege, Bambus und ein kleines Museum.",
        ru: "Восстановленная хижина и сад эпохи Тан, где жил поэт Ду Фу: тихие тропы, бамбук и небольшой музей.",
        ar: "كوخ وحديقة من عهد تانغ أعيد ترميمهما حيث عاش الشاعر دو فو؛ ممرات هادئة وخيزران ومتحف صغير."
      }
    },
    {
      id: "dujiangyan", zh: "都江堰", kind: "water", palette: "jade", hours: 3, ticket: "¥80", photosPending: true,
      photos: ["/uploads/real/bing-cd-dujiangyan-1.jpg"], photoCredit: "Bing Images",
      name: { en: "Dujiangyan", es: "Dujiangyan", ja: "都江堰", ko: "두장옌", fr: "Dujiangyan", de: "Dujiangyan", ru: "Дуцзянъянь", ar: "دوجيانغيان" },
      blurb: {
        en: "A 2,200-year-old irrigation system still working today, with river views, temples and a suspension bridge.",
        es: "Un sistema de riego de hace 2.200 años que aún funciona, con vistas al río, templos y un puente colgante.",
        ja: "2200年前の灌漑施設が今も現役。川の眺め、寺、吊り橋があります。",
        ko: "2200년 전 관개 시설이 지금도 작동합니다. 강 전망, 사원, 현수교가 있습니다.",
        fr: "Un système d'irrigation vieux de 2 200 ans toujours en service, avec vues sur la rivière, temples et pont suspendu.",
        de: "Ein 2.200 Jahre altes Bewässerungssystem, das noch heute funktioniert, mit Flussblick, Tempeln und Hängebrücke.",
        ru: "Ирригационная система возрастом 2200 лет, действующая до сих пор: виды на реку, храмы и подвесной мост.",
        ar: "نظام ري عمره 2200 عام لا يزال يعمل، مع إطلالات على النهر ومعابد وجسر معلق."
      }
    },
    {
      id: "qingcheng-mountain", zh: "青城山", kind: "mountain", palette: "mist", hours: 3, ticket: "¥80", photosPending: true,
      photos: ["/uploads/real/bing-cd-qingcheng-3.jpg"], photoCredit: "Bing Images",
      name: { en: "Mount Qingcheng", es: "Monte Qingcheng", ja: "青城山", ko: "칭청산", fr: "Mont Qingcheng", de: "Qingcheng-Berg", ru: "Гора Цинчэн", ar: "جبل تشينغتشنغ" },
      blurb: {
        en: "A sacred Taoist mountain of misty forest trails, temples and cable cars, about an hour from Dujiangyan.",
        es: "Una montaña taoísta sagrada con senderos boscosos, templos y teleférico, a una hora de Dujiangyan.",
        ja: "霧深い森の小道、寺、ロープウェイがある道教の聖山。都江堰から約1時間。",
        ko: "안개 낀 숲길과 사원, 케이블카가 있는 도교 성지. 두장옌에서 약 1시간.",
        fr: "Une montagne taoïste sacrée avec sentiers brumeux, temples et téléphérique, à une heure de Dujiangyan.",
        de: "Ein heiliger daoistischer Berg mit nebligen Waldwegen, Tempeln und Seilbahn, etwa eine Stunde von Dujiangyan.",
        ru: "Священная даосская гора с туманными лесными тропами, храмами и канатной дорогой, около часа от Дуцзянъяня.",
        ar: "جبل طاوي مقدس بممرات غابات ضبابية ومعابد وتلفريك، على بعد نحو ساعة من دوجيانغيان."
      }
    },
    {
      id: "chunxi-taikoo-li", zh: "春熙路·太古里", kind: "skyline", palette: "night", hours: 1.5, ticket: "free", photosPending: true,
      photos: ["/uploads/real/bing-cd-chunxi-2.jpg"], photoCredit: "Bing Images",
      name: { en: "Chunxi Road & Taikoo Li", es: "Chunxi Road y Taikoo Li", ja: "春熙路・太古里", ko: "춘시루·타이쿠리", fr: "Chunxi Road et Taikoo Li", de: "Chunxi Road & Taikoo Li", ru: "Чуньси-роуд и Тайку-ли", ar: "تشنشي رود وتايكو لي" },
      blurb: {
        en: "Chengdu's modern shopping heart: department stores, luxury boutiques and the low-rise Taikoo Li lanes.",
        es: "El corazón comercial moderno de Chengdu: grandes almacenes, boutiques de lujo y las calles de Taikoo Li.",
        ja: "成都の現代的なショッピング街。百貨店、高級ブティック、低層の太古里が並びます。",
        ko: "청두의 현대 쇼핑 중심지. 백화점, 명품 부티크, 저층 타이쿠리 거리가 있습니다.",
        fr: "Le cœur commercial moderne de Chengdu : grands magasins, boutiques de luxe et ruelles de Taikoo Li.",
        de: "Chengdus modernes Einkaufszentrum: Kaufhäuser, Luxusboutiquen und die niedrigen Gassen von Taikoo Li.",
        ru: "Современный торговый центр Чэнду: универмаги, бутики и невысокие кварталы Тайку-ли.",
        ar: "قلب تشنغدو التجاري الحديث: متاجر كبيرة وبوتيكات فاخرة وأزقة تايكو لي المنخفضة."
      }
    },
    {
      id: "jinsha-site-museum", zh: "金沙遗址博物馆", kind: "palace", palette: "gold", hours: 2, ticket: "¥70", photosPending: true,
      photos: ["/uploads/real/bing-cd-jinsha-1.jpg"], photoCredit: "Bing Images",
      name: { en: "Jinsha Site Museum", es: "Museo del Yacimiento de Jinsha", ja: "金沙遺跡博物館", ko: "진사 유적 박물관", fr: "Musée du site de Jinsha", de: "Jinsha-Stättenmuseum", ru: "Музей городища Цзиньша", ar: "متحف موقع جينشا" },
      blurb: {
        en: "A museum over a 3,000-year-old Shu kingdom site, famous for its gold sun-bird disc and jade artefacts.",
        es: "Un museo sobre un yacimiento del reino Shu de hace 3.000 años, famoso por su disco solar de oro y sus jade.",
        ja: "3000年前の蜀王国遺跡の上に建つ博物館。金の太陽神鳥と玉器で知られます。",
        ko: "3000년 전 촉나라 유적 위에 세운 박물관. 금 태양신조와 옥기로 유명합니다.",
        fr: "Un musée sur un site du royaume Shu vieux de 3 000 ans, célèbre pour son disque solaire en or et ses jades.",
        de: "Ein Museum über einer 3.000 Jahre alten Shu-Stätte, berühmt für die goldene Sonnenvogel-Scheibe und Jade-Artefakte.",
        ru: "Музей на месте городища царства Шу возрастом 3000 лет, известный золотым диском с солнечной птицей и нефритом.",
        ar: "متحف فوق موقع مملكة شو عمره 3000 عام، يشتهر بقرص الشمس الذهبي وقطع اليشم."
      }
    }
  );

  city.route = [
    { stops: [
      { id: "panda-base", hours: 3, transport: "taxi" },
      { id: "jinsha-site-museum", hours: 2, transport: "metro" },
      { id: "chunxi-taikoo-li", hours: 1.5, transport: "metro" }
    ] },
    { stops: [
      { id: "kuanzhai-alley", hours: 1.5, transport: "walk" },
      { id: "jinli", hours: 1.5, transport: "taxi" },
      { id: "wuhou-shrine", hours: 1.5, transport: "walk" }
    ] },
    { stops: [
      { id: "dujiangyan", hours: 3, transport: "taxi" },
      { id: "qingcheng-mountain", hours: 3, transport: "taxi" }
    ] },
    { stops: [{ id: "dufu-cottage", hours: 1.5, transport: "metro" }] }
  ];
})();
