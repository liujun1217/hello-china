/* Extra China city guides: Hong Kong, Macau, Taipei and the 13 Jiangsu cities.
   Loaded after cities.js; merged into window.HELLO_CHINA_CITIES. */
(function () {
  "use strict";
  if (!window.HELLO_CHINA_CITIES) return;

  function L(en, es, ja, ko, fr, de, ru, ar) {
    return { en: en, es: es, ja: ja, ko: ko, fr: fr, de: de, ru: ru, ar: ar };
  }
  function N(en, zh, ja, ko) {
    return { en: en, es: en, ja: ja || zh, ko: ko || en, fr: en, de: en, ru: en, ar: en };
  }

  var B = {
    view: L(
      "A viewpoint with sweeping city or harbour views, best around sunset.",
      "Un mirador con amplias vistas de la ciudad o del puerto, ideal al atardecer.",
      "街や港を見渡せる展望スポット。夕暮れ時がおすすめです。",
      "도시와 항구가 내려다보이는 전망 명소로, 해질 무렵이 가장 좋습니다.",
      "Un point de vue panoramique sur la ville ou le port, idéal au coucher du soleil.",
      "Ein Aussichtspunkt mit weitem Blick über Stadt oder Hafen, am schönsten bei Sonnenuntergang.",
      "Смотровая площадка с панорамным видом на город или гавань, лучше всего на закате.",
      "مكان مرتفع يطل على المدينة أو الميناء، والأفضل زيارته عند الغروب."
    ),
    landmark: L(
      "A landmark that carries the city's history and makes an easy first stop.",
      "Un monumento que resume la historia de la ciudad y es una primera parada sencilla.",
      "街の歴史を伝える名所で、最初に訪れやすいスポットです。",
      "도시의 역사를 담은 명소로, 첫 일정으로 들르기 좋습니다.",
      "Un monument qui raconte l'histoire de la ville et constitue une première étape facile.",
      "Ein Wahrzeichen mit der Geschichte der Stadt und ein guter erster Stopp.",
      "Достопримечательность, хранящая историю города, удобная для первого знакомства.",
      "معلم يحمل تاريخ المدينة ويعد محطة أولى سهلة."
    ),
    culture: L(
      "A cultural stop with local history, art and architecture.",
      "Una parada cultural con historia, arte y arquitectura local.",
      "地域の歴史・芸術・建築を味わえる文化スポットです。",
      "지역의 역사와 예술, 건축을 만날 수 있는 문화 명소입니다.",
      "Une étape culturelle entre histoire locale, art et architecture.",
      "Ein kultureller Stopp mit lokaler Geschichte, Kunst und Architektur.",
      "Культурная остановка с местной историей, искусством и архитектурой.",
      "محطة ثقافية تجمع تاريخ المنطقة وفنها وعمارتها."
    ),
    nature: L(
      "A green escape with walking paths and open views.",
      "Una escapada verde con senderos y amplias vistas.",
      "散策路と開けた景色が楽しめる緑のオアシスです。",
      "산책로와 탁 트인 경치를 즐길 수 있는 녹지 공간입니다.",
      "Une échappée verte avec des sentiers et de larges vues.",
      "Ein grüner Rückzugsort mit Wegen und offenen Ausblicken.",
      "Зелёное место для прогулок с широкими видами.",
      "مساحة خضراء للمشي والاستمتاع بإطلالات مفتوحة."
    ),
    garden: L(
      "A classical garden of pavilions, rockeries and quiet corners.",
      "Un jardín clásico de pabellones, rocallas y rincones tranquilos.",
      "楼閣、築山、静かな一角が魅力の古典庭園です。",
      "정자와 조경, 조용한 공간이 어우러진 고전 정원입니다.",
      "Un jardin classique de pavillons, rocailles et coins tranquilles.",
      "Ein klassischer Garten mit Pavillons, Felsgrotten und stillen Ecken.",
      "Классический сад с павильонами, камнями и тихими уголками.",
      "حديقة كلاسيكية تضم أجنحة وصخورًا وزوايا هادئة."
    ),
    oldtown: L(
      "Historic lanes with local snacks, shops and old facades.",
      "Callejones históricos con aperitivos locales, tiendas y fachadas antiguas.",
      "地元の小吃、店々、古い街並みが並ぶ歴史的な路地です。",
      "현지 간식과 상점, 오래된 건물이 이어지는 역사적인 골목입니다.",
      "Des ruelles historiques avec snacks locaux, boutiques et façades anciennes.",
      "Historische Gassen mit lokalen Snacks, Läden und alten Fassaden.",
      "Исторические переулки с местными закусками, лавками и старыми фасадами.",
      "أزقة تاريخية تضم وجبات خفيفة محلية ومتاجر وواجهات قديمة."
    ),
    food: L(
      "A lively market or food street for local specialties.",
      "Un mercado o calle gastronómica animada para probar especialidades locales.",
      "ご当地グルメが集まる活気ある市場や食べ歩きストリートです。",
      "현지 별미를 맛볼 수 있는 활기찬 시장이나 먹자골목입니다.",
      "Un marché ou une rue gourmande animée pour goûter les spécialités locales.",
      "Ein lebhafter Markt oder eine Food-Straße für lokale Spezialitäten.",
      "Оживлённый рынок или гастрономическая улица с местными блюдами.",
      "سوق أو شارع طعام نابض بالحياة لتجربة الأطباق المحلية."
    ),
    family: L(
      "A fun family stop with plenty to keep children busy.",
      "Una parada divertida en familia con mucho para entretener a los niños.",
      "子どもが楽しめる見どころが豊富なファミリースポットです。",
      "아이들이 즐길 거리가 많은 가족 나들이 명소입니다.",
      "Une étape familiale amusante avec de quoi occuper les enfants.",
      "Ein unterhaltsamer Familienstopp mit viel für Kinder.",
      "Весёлое место для всей семьи, где детям не будет скучно.",
      "محطة عائلية ممتعة فيها ما يشغل الأطفال."
    ),
    beach: L(
      "A sandy escape for swimming, seafood and sea views.",
      "Una escapada de arena para bañarse, comer marisco y ver el mar.",
      "海水浴、海鮮、海の景色が楽しめる砂浜です。",
      "수영과 해산물, 바다 전망을 즐길 수 있는 해변입니다.",
      "Une échappée de sable pour nager, manger des fruits de mer et admirer la mer.",
      "Ein Sandstrand zum Schwimmen, für Meeresfrüchte und Meerblick.",
      "Песчаный пляж для купания, морепродуктов и морских видов.",
      "شاطئ رملي للسباحة والمأكولات البحرية وإطلالات البحر."
    ),
    water: L(
      "A waterfront spot for a slow walk and river views.",
      "Un paseo junto al agua para caminar sin prisa y ver el río.",
      "川沿いをゆっくり歩き、水辺の景色を楽しめるスポットです。",
      "천천히 걷기 좋은 강변 명소로 물가 풍경을 즐길 수 있습니다.",
      "Un bord de l'eau pour flâner et admirer la rivière.",
      "Ein Uferplatz für einen langsamen Spaziergang mit Flussblick.",
      "Набережная для неспешной прогулки с видом на реку.",
      "مكان على الواجهة المائية للتنزه ببطء والاستمتاع بإطلالة النهر."
    )
  };

  var cities = [
    {
      id: "hong-kong", zh: "香港",
      name: L("Hong Kong", "Hong Kong", "香港", "홍콩", "Hong Kong", "Hongkong", "Гонконг", "هونغ كونغ"),
      tag: L("Harbour city", "Ciudad portuaria", "港都", "항구 도시", "Ville portuaire", "Hafenstadt", "Город-порт", "مدينة الميناء"),
      intro: L(
        "A dense harbour city where Peak views, street food and ferries sit beside old temples.",
        "Una ciudad portuaria densa donde las vistas desde el Peak, la comida callejera y los ferris conviven con templos antiguos.",
        "山頂からの眺め、屋台グルメ、フェリー、古い寺院が同居する密度の高い港町です。",
        "빅토리아 피크 전망과 길거리 음식, 페리, 오래된 사원이 어우러진 밀도 높은 항구 도시입니다.",
        "Une ville portuaire dense où les vues du Peak, la street food et les ferries côtoient de vieux temples.",
        "Eine dichte Hafenstadt, in der Peak-Ausblicke, Streetfood und Fähren neben alten Tempeln liegen.",
        "Плотный портовый город, где виды с Пика, уличная еда и паромы соседствуют со старыми храмами.",
        "مدينة ميناء كثيفة يجتمع فيها منظر القمة وطعام الشارع والعبارات مع المعابد القديمة."
      ),
      kind: "skyline", palette: "dusk",
      attractions: [
        { id: "victoria-peak", zh: "太平山", name: N("Victoria Peak", "太平山", "太平山", "빅토리아 피크"), kind: "skyline", palette: "dusk", hours: 3, ticket: "HK$52", blurb: B.view },
        { id: "star-ferry", zh: "天星小轮", name: N("Star Ferry", "天星小轮", "天星小輪", "스타 페리"), kind: "water", palette: "night", hours: 1, ticket: "HK$5", blurb: B.water },
        { id: "tian-tan-buddha", zh: "天坛大佛", name: N("Tian Tan Buddha", "天坛大佛", "天壇大仏", "톈탄 대불"), kind: "pagoda", palette: "jade", hours: 3, ticket: "HK$34", blurb: B.culture }
      ],
      route: [
        { stops: [{ id: "victoria-peak", hours: 3, transport: "taxi" }, { id: "star-ferry", hours: 1, transport: "walk" }] },
        { stops: [{ id: "tian-tan-buddha", hours: 3, transport: "metro" }] }
      ],
      hotels: [
        { name: "The Peninsula Hong Kong", zh: "半岛酒店", area: "Tsim Sha Tsui", areaZh: "尖沙咀", stars: 5, price: "HK$3,200", tags: ["foreign", "metro"] },
        { name: "Hotel ICON", zh: "唯港荟", area: "Tsim Sha Tsui East", areaZh: "尖沙咀东", stars: 5, price: "HK$1,800", tags: ["foreign", "metro"] }
      ]
    },
    {
      id: "macau", zh: "澳门",
      name: L("Macau", "Macao", "マカオ", "마카오", "Macao", "Macau", "Макао", "ماكاو"),
      tag: L("Luso-Asian heritage", "Herencia lusoasiática", "ポルトガル文化の街", "포르투갈 문화의 도시", "Héritage luso-asiatique", "Luso-asiatisches Erbe", "Лузо-азиатское наследие", "تراث لوسوآسيوي"),
      intro: L(
        "A compact former Portuguese trading port known for egg tarts, cobbled squares and grand casinos.",
        "Un antiguo puerto comercial portugués y compacto, famoso por sus pasteles de nata, plazas empedradas y grandes casinos.",
        "エッグタルト、石畳の広場、大きなカジノで知られる、かつてのポルトガル貿易港です。",
        "에그타르트와 돌바닥 광장, 대형 카지노로 유명한 옛 포르투갈 무역항입니다.",
        "Un ancien comptoir portugais compact, connu pour ses pastéis de nata, ses places pavées et ses grands casinos.",
        "Ein kompakter ehemaliger portugiesischer Handelshafen, bekannt für Pastéis de Nata, Kopfsteinpflaster und große Casinos.",
        "Компактный бывший португальский торговый порт, известный паштейшами, мощёными площадями и крупными казино.",
        "ميناء تجاري برتغالي سابق وصغير، يشتهر بفطائر البيض والساحات المرصوفة والكازينوهات الكبيرة."
      ),
      kind: "lanes", palette: "gold",
      attractions: [
        { id: "ruins-st-pauls", zh: "大三巴牌坊", name: N("Ruins of St. Paul's", "大三巴牌坊", "大三巴牌坊", "성 바울 성당 유적"), kind: "lanes", palette: "gold", hours: 2, ticket: "Free", blurb: B.landmark, photosPending: true },
        { id: "senado-square", zh: "议事亭前地", name: N("Senado Square", "议事亭前地", "議事亭前地", "세나도 광장"), kind: "lanes", palette: "earth", hours: 2, ticket: "Free", blurb: B.oldtown },
        { id: "macau-tower", zh: "澳门旅游塔", name: N("Macau Tower", "澳门旅游塔", "マカオタワー", "마카오 타워"), kind: "skyline", palette: "dusk", hours: 2, ticket: "MOP$165", blurb: B.view }
      ],
      route: [
        { stops: [{ id: "ruins-st-pauls", hours: 2, transport: "walk" }, { id: "senado-square", hours: 2, transport: "walk" }] },
        { stops: [{ id: "macau-tower", hours: 2, transport: "taxi" }] }
      ],
      hotels: [
        { name: "Grand Lisboa", zh: "新葡京酒店", area: "Macau Peninsula", areaZh: "澳门半岛", stars: 5, price: "MOP$1,900", tags: ["foreign"] },
        { name: "The Venetian Macao", zh: "威尼斯人", area: "Cotai", areaZh: "路氹城", stars: 5, price: "MOP$2,400", tags: ["foreign"] }
      ]
    },
    {
      id: "taipei", zh: "台北",
      name: L("Taipei", "Taipéi", "台北", "타이베이", "Taipei", "Taipeh", "Тайбэй", "تايبيه"),
      tag: L("Vibrant island capital", "Capital isleña vibrante", "活気ある島の首都", "활기찬 섬의 수도", "Capitale insulaire animée", "Lebendige Inselhauptstadt", "Яркая островная столица", "عاصمة جزيرة نابضة"),
      intro: L(
        "A friendly city of night markets, mountain trails and a skyline anchored by Taipei 101.",
        "Una ciudad acogedora de mercados nocturnos, senderos de montaña y un horizonte presidido por Taipei 101.",
        "夜市、山のトレイル、台北101が印象的な、親しみやすい街です。",
        "야시장과 산책로, 타이베이 101이 어우러진 친근한 도시입니다.",
        "Une ville accueillante de marchés nocturnes, de sentiers de montagne et d'une skyline dominée par Taipei 101.",
        "Eine freundliche Stadt mit Nachtmärkten, Bergwegen und einer von Taipei 101 geprägten Skyline.",
        "Дружелюбный город ночных рынков, горных троп и силуэта с Taipei 101.",
        "مدينة ودودة تضم أسواقًا ليلية ومسارات جبلية وأفقًا يتوسطه برج تايبيه 101."
      ),
      kind: "skyline", palette: "night",
      attractions: [
        { id: "taipei-101", zh: "台北101", name: N("Taipei 101", "台北101", "台北101", "타이베이 101"), kind: "skyline", palette: "night", hours: 2, ticket: "NT$600", blurb: B.view },
        { id: "national-palace-museum", zh: "故宫博物院", name: N("National Palace Museum", "故宫博物院", "国立故宮博物院", "국립고궁박물원"), kind: "palace", palette: "gold", hours: 3, ticket: "NT$350", blurb: B.culture },
        { id: "shilin-night-market", zh: "士林夜市", name: N("Shilin Night Market", "士林夜市", "士林夜市", "스린 야시장"), kind: "lanes", palette: "dusk", hours: 2, ticket: "Free", blurb: B.food }
      ],
      route: [
        { stops: [{ id: "taipei-101", hours: 2, transport: "metro" }, { id: "shilin-night-market", hours: 2, transport: "metro" }] },
        { stops: [{ id: "national-palace-museum", hours: 3, transport: "taxi" }] }
      ],
      hotels: [
        { name: "The Grand Hotel Taipei", zh: "圆山大饭店", area: "Zhongshan", areaZh: "中山", stars: 5, price: "NT$4,200", tags: ["foreign"] },
        { name: "Kimpton Da An", zh: "金普顿大安酒店", area: "Da'an", areaZh: "大安", stars: 5, price: "NT$5,000", tags: ["foreign", "metro"] }
      ]
    },
    {
      id: "nanjing", zh: "南京",
      name: L("Nanjing", "Nankín", "南京", "난징", "Nankin", "Nanjing", "Нанкин", "نانجينغ"),
      tag: L("Six-dynasty capital", "Capital de seis dinastías", "六朝の都", "육조의 도시", "Capitale des Six Dynasties", "Hauptstadt der Sechs Dynastien", "Столица шести династий", "عاصمة السلالات الست"),
      intro: L(
        "A former imperial capital of leafy boulevards, Ming walls and solemn memorials beside the Qinhuai River.",
        "Una antigua capital imperial de bulevares arbolados, murallas Ming y memoriales solemnes junto al río Qinhuai.",
        "並木道、明の城壁、秦淮河沿いの静かな記念碑が残る古都です。",
        "가로수길과 명나라 성벽, 친화이강변의 엄숙한 기념관이 있는 옛 수도입니다.",
        "Une ancienne capitale impériale de boulevards arborés, de remparts Ming et de mémoriaux solennels au bord de la rivière Qinhuai.",
        "Eine ehemalige Kaiserstadt mit Alleen, Ming-Stadtmauern und würdevollen Gedenkstätten am Qinhuai-Fluss.",
        "Бывшая имперская столица с аллеями, стенами Мин и торжественными мемориалами у реки Циньхуай.",
        "عاصمة إمبراطورية سابقة تضم شوارع مشجرة وأسوار مينغ ونصبًا تذكارية على ضفاف نهر تشينهواي."
      ),
      kind: "palace", palette: "earth",
      attractions: [
        { id: "sun-yat-sen-mausoleum", zh: "中山陵", name: N("Sun Yat-sen Mausoleum", "中山陵", "中山陵", "쑨원 묘"), kind: "terraces", palette: "jade", hours: 3, ticket: "Free", blurb: B.landmark },
        { id: "ming-xiaoling", zh: "明孝陵", name: N("Ming Xiaoling Mausoleum", "明孝陵", "明孝陵", "명효릉"), kind: "palace", palette: "earth", hours: 2, ticket: "¥70", blurb: B.culture },
        { id: "confucius-temple", zh: "夫子庙", name: N("Confucius Temple & Qinhuai River", "夫子庙秦淮河", "夫子廟と秦淮河", "공자묘와 친화이강"), kind: "lanes", palette: "gold", hours: 3, ticket: "Free", blurb: B.oldtown }
      ],
      route: [
        { stops: [{ id: "sun-yat-sen-mausoleum", hours: 3, transport: "metro" }, { id: "ming-xiaoling", hours: 2, transport: "walk" }] },
        { stops: [{ id: "confucius-temple", hours: 3, transport: "metro" }] }
      ],
      hotels: [
        { name: "Jinling Hotel Nanjing", zh: "金陵饭店", area: "Xinjiekou", areaZh: "新街口", stars: 5, price: "¥900", tags: ["foreign", "metro"] },
        { name: "The Ritz-Carlton Nanjing", zh: "南京丽思卡尔顿", area: "Jianye", areaZh: "建邺", stars: 5, price: "¥1,600", tags: ["foreign"] }
      ]
    },
    {
      id: "wuxi", zh: "无锡",
      name: L("Wuxi", "Wuxi", "無錫", "우시", "Wuxi", "Wuxi", "Уси", "ووشي"),
      tag: L("Lake and Buddha", "Lago y Buda", "湖と大仏", "호수와 대불", "Lac et Bouddha", "See und Buddha", "Озеро и Будда", "بحيرة وبوذا"),
      intro: L(
        "A relaxed lake city known for the giant Lingshan Buddha, classical gardens and sweet local food.",
        "Una ciudad tranquila junto al lago, famosa por el gran Buda de Lingshan, sus jardines clásicos y su cocina dulce.",
        "霊山大仏、古典庭園、甘めの地元料理で知られる、のどかな湖の街です。",
        "거대한 링산 대불과 고전 정원, 달콤한 향토 음식으로 유명한 한적한 호수 도시입니다.",
        "Une ville paisible au bord du lac, connue pour l'immense Bouddha de Lingshan, ses jardins classiques et sa cuisine sucrée.",
        "Eine entspannte Seenstadt, bekannt für den großen Lingshan-Buddha, klassische Gärten und süße lokale Küche.",
        "Спокойный озёрный город, известный гигантским Буддой Линшань, классическими садами и сладкой местной кухней.",
        "مدينة هادئة على البحيرة تشتهر ببوذا لينغشان العملاق والحدائق الكلاسيكية والمأكولات المحلية الحلوة."
      ),
      kind: "lake", palette: "jade",
      attractions: [
        { id: "lingshan-buddha", zh: "灵山大佛", name: N("Lingshan Grand Buddha", "灵山大佛", "霊山大仏", "링산 대불"), kind: "pagoda", palette: "gold", hours: 4, ticket: "¥210", blurb: B.culture },
        { id: "yuantouzhu", zh: "鼋头渚", name: N("Yuantouzhu", "鼋头渚", "鼋頭渚", "위안터우주"), kind: "lake", palette: "mist", hours: 3, ticket: "¥90", blurb: B.nature },
        { id: "xihui-park", zh: "锡惠公园", name: N("Xihui Park", "锡惠公园", "錫恵公園", "시후이 공원"), kind: "garden", palette: "jade", hours: 2, ticket: "¥70", blurb: B.garden }
      ],
      route: [
        { stops: [{ id: "lingshan-buddha", hours: 4, transport: "taxi" }] },
        { stops: [{ id: "yuantouzhu", hours: 3, transport: "taxi" }, { id: "xihui-park", hours: 2, transport: "taxi" }] }
      ],
      hotels: [
        { name: "Wuxi Marriott Hotel", zh: "无锡万豪酒店", area: "Liangxi", areaZh: "梁溪", stars: 5, price: "¥800", tags: ["foreign", "metro"] },
        { name: "Hubin Hotel Wuxi", zh: "无锡湖滨饭店", area: "Binhu", areaZh: "滨湖", stars: 5, price: "¥700", tags: ["foreign"] }
      ]
    },
    {
      id: "xuzhou", zh: "徐州",
      name: L("Xuzhou", "Xuzhou", "徐州", "쉬저우", "Xuzhou", "Xuzhou", "Сюйчжоу", "شوتشو"),
      tag: L("Han culture gateway", "Puerta de la cultura Han", "漢文化の玄関口", "한 문화의 관문", "Porte de la culture Han", "Tor zur Han-Kultur", "Врата культуры Хань", "بوابة ثقافة هان"),
      intro: L(
        "A northern Jiangsu hub with Han-dynasty tombs, a huge lake and hearty barbecue culture.",
        "Un centro del norte de Jiangsu con tumbas de la dinastía Han, un gran lago y una cultura de barbacoa contundente.",
        "漢代の墓、大きな湖、豪快なバーベキュー文化がある江蘇省北部の拠点です。",
        "한나라 고분과 거대한 호수, 푸짐한 바비큐 문화가 있는 장쑤성 북부의 중심지입니다.",
        "Un carrefour du nord du Jiangsu avec des tombes Han, un grand lac et une culture du barbecue généreuse.",
        "Ein Zentrum im Norden Jiangsus mit Han-Gräbern, einem großen See und herzhafter Grillkultur.",
        "Центр северного Цзянсу с гробницами Хань, большим озером и сытной культурой барбекю.",
        "مركز في شمال جيانغسو يضم مقابر من عهد هان وبحيرة كبيرة وثقافة شواء غنية."
      ),
      kind: "water", palette: "earth",
      attractions: [
        { id: "guishan-han-tomb", zh: "龟山汉墓", name: N("Guishan Han Tomb", "龟山汉墓", "亀山漢墓", "구이산 한묘"), kind: "terraces", palette: "earth", hours: 2, ticket: "¥80", blurb: B.culture },
        { id: "yunlong-lake", zh: "云龙湖", name: N("Yunlong Lake", "云龙湖", "雲龍湖", "윈룽호"), kind: "lake", palette: "mist", hours: 3, ticket: "Free", blurb: B.nature },
        { id: "xuzhou-museum", zh: "徐州博物馆", name: N("Xuzhou Museum", "徐州博物馆", "徐州博物館", "쉬저우 박물관"), kind: "palace", palette: "earth", hours: 2, ticket: "Free", blurb: B.culture }
      ],
      route: [
        { stops: [{ id: "guishan-han-tomb", hours: 2, transport: "taxi" }, { id: "xuzhou-museum", hours: 2, transport: "taxi" }] },
        { stops: [{ id: "yunlong-lake", hours: 3, transport: "walk" }] }
      ],
      hotels: [
        { name: "Hilton Xuzhou", zh: "徐州希尔顿酒店", area: "Yunlong", areaZh: "云龙", stars: 5, price: "¥700", tags: ["foreign"] },
        { name: "Hyatt Regency Xuzhou", zh: "徐州凯悦酒店", area: "Quanshan", areaZh: "泉山", stars: 5, price: "¥800", tags: ["foreign"] }
      ]
    },
    {
      id: "changzhou", zh: "常州",
      name: L("Changzhou", "Changzhou", "常州", "창저우", "Changzhou", "Changzhou", "Чанчжоу", "تشانغتشو"),
      tag: L("Dinosaur city", "Ciudad de los dinosaurios", "恐竜の街", "공룡 도시", "Ville des dinosaures", "Dinosaurierstadt", "Город динозавров", "مدينة الديناصورات"),
      intro: L(
        "A family-friendly Yangtze city with a dinosaur theme park, old lanes and a soaring pagoda.",
        "Una ciudad familiar junto al Yangtsé con un parque temático de dinosaurios, callejones antiguos y una pagoda altísima.",
        "恐竜テーマパーク、古い路地、高い塔がある、家族向けの長江沿いの街です。",
        "공룡 테마파크와 옛 골목, 높은 탑이 있는 가족 친화적인 양쯔강 도시입니다.",
        "Une ville familiale sur le Yangtsé avec un parc à thème sur les dinosaures, des ruelles anciennes et une grande pagode.",
        "Eine familienfreundliche Stadt am Yangtse mit Dinosaurierpark, alten Gassen und einer hohen Pagode.",
        "Город на Янцзы для семей: парк динозавров, старые переулки и высокая пагода.",
        "مدينة عائلية على نهر اليانغتسي تضم حديقة ديناصورات وأزقة قديمة وبرجًا مرتفعًا."
      ),
      kind: "skyline", palette: "dawn",
      attractions: [
        { id: "china-dinosaur-park", zh: "中华恐龙园", name: N("China Dinosaur Park", "中华恐龙园", "中華恐竜園", "차이나 다이노소어 파크"), kind: "skyline", palette: "dawn", hours: 5, ticket: "¥230", blurb: B.family },
        { id: "tianning-temple", zh: "天宁寺", name: N("Tianning Temple", "天宁寺", "天寧寺", "톈닝사"), kind: "pagoda", palette: "gold", hours: 2, ticket: "¥50", blurb: B.culture },
        { id: "qingguo-lane", zh: "青果巷", name: N("Qingguo Lane", "青果巷", "青果巷", "칭궈 골목"), kind: "lanes", palette: "earth", hours: 2, ticket: "Free", blurb: B.oldtown }
      ],
      route: [
        { stops: [{ id: "china-dinosaur-park", hours: 5, transport: "taxi" }] },
        { stops: [{ id: "tianning-temple", hours: 2, transport: "metro" }, { id: "qingguo-lane", hours: 2, transport: "walk" }] }
      ],
      hotels: [
        { name: "Changzhou Marriott Hotel", zh: "常州万豪酒店", area: "Xinbei", areaZh: "新北", stars: 5, price: "¥750", tags: ["foreign"] },
        { name: "Sheraton Changzhou Wujin", zh: "常州武进喜来登", area: "Wujin", areaZh: "武进", stars: 5, price: "¥700", tags: ["foreign"] }
      ]
    },
    {
      id: "suzhou", zh: "苏州",
      name: L("Suzhou", "Suzhou", "蘇州", "쑤저우", "Suzhou", "Suzhou", "Сучжоу", "سوتشو"),
      tag: L("Gardens and canals", "Jardines y canales", "庭園と運河", "정원과 운하", "Jardins et canaux", "Gärten und Kanäle", "Сады и каналы", "حدائق وقنوات"),
      intro: L(
        "A canal city of classical gardens, stone bridges and silk workshops that inspired Chinese poetry.",
        "Una ciudad de canales, jardines clásicos, puentes de piedra y talleres de seda que inspiraron la poesía china.",
        "古典庭園、石橋、絹織物の工房が詩に詠まれた運河の街です。",
        "고전 정원과 돌다리, 비단 공방이 시로 읊어진 운하 도시입니다.",
        "Une ville de canaux, jardins classiques, ponts de pierre et ateliers de soie qui ont inspiré la poésie chinoise.",
        "Eine Kanalstadt mit klassischen Gärten, Steinbrücken und Seidenwerkstätten, die die chinesische Poesie inspirierten.",
        "Город каналов, классических садов, каменных мостов и шелковых мастерских, вдохновлявших китайскую поэзию.",
        "مدينة قنوات وحدائق كلاسيكية وجسور حجرية وورش حرير ألهمت الشعر الصيني."
      ),
      kind: "garden", palette: "jade",
      attractions: [
        { id: "humble-administrators-garden", zh: "拙政园", name: N("Humble Administrator's Garden", "拙政园", "拙政園", "졸정원"), kind: "garden", palette: "jade", hours: 3, ticket: "¥80", blurb: B.garden },
        { id: "tiger-hill", zh: "虎丘", name: N("Tiger Hill", "虎丘", "虎丘", "후추"), kind: "pagoda", palette: "mist", hours: 2, ticket: "¥70", blurb: B.landmark },
        { id: "pingjiang-road", zh: "平江路", name: N("Pingjiang Road", "平江路", "平江路", "핑장루"), kind: "lanes", palette: "earth", hours: 2, ticket: "Free", blurb: B.oldtown }
      ],
      route: [
        { stops: [{ id: "humble-administrators-garden", hours: 3, transport: "walk" }, { id: "pingjiang-road", hours: 2, transport: "walk" }] },
        { stops: [{ id: "tiger-hill", hours: 2, transport: "taxi" }] }
      ],
      hotels: [
        { name: "Pan Pacific Suzhou", zh: "苏州泛太平洋酒店", area: "Gusu", areaZh: "姑苏", stars: 5, price: "¥900", tags: ["foreign"] },
        { name: "Suzhou Marriott Hotel", zh: "苏州万豪酒店", area: "Gusu", areaZh: "姑苏", stars: 5, price: "¥850", tags: ["foreign"] }
      ]
    },
    {
      id: "nantong", zh: "南通",
      name: L("Nantong", "Nantong", "南通", "난퉁", "Nantong", "Nantong", "Наньтун", "نانتونغ"),
      tag: L("River and sea", "Río y mar", "川と海", "강과 바다", "Fleuve et mer", "Fluss und Meer", "Река и море", "نهر وبحر"),
      intro: L(
        "A quiet Yangtze estuary city with a forested hill, China's first public museum and riverside walks.",
        "Una tranquila ciudad en el estuario del Yangtsé con una colina boscosa, el primer museo público de China y paseos junto al río.",
        "森の丘、中国初の公共博物館、川沿いの散歩道がある静かな長江デルタの街です。",
        "숲이 우거진 언덕과 중국 최초의 공립 박물관, 강변 산책로가 있는 조용한 양쯔강 하구 도시입니다.",
        "Une ville calme de l'estuaire du Yangtsé avec une colline boisée, le premier musée public de Chine et des promenades au bord de l'eau.",
        "Eine ruhige Stadt an der Yangtse-Mündung mit bewaldetem Hügel, Chinas erstem öffentlichen Museum und Uferwegen.",
        "Тихий город в устье Янцзы с лесистым холмом, первым публичным музеем Китая и набережной.",
        "مدينة هادئة عند مصب نهر اليانغتسي تضم تلة مشجرة وأول متحف عام في الصين وممرات على ضفة النهر."
      ),
      kind: "water", palette: "mist",
      attractions: [
        { id: "langshan", zh: "狼山", name: N("Langshan Scenic Area", "狼山", "狼山", "랑산"), kind: "pagoda", palette: "jade", hours: 3, ticket: "¥70", blurb: B.nature },
        { id: "nantong-museum", zh: "南通博物苑", name: N("Nantong Museum", "南通博物苑", "南通博物苑", "난퉁 박물관"), kind: "palace", palette: "earth", hours: 2, ticket: "Free", blurb: B.culture },
        { id: "haohe-river", zh: "濠河", name: N("Haohe River", "濠河", "濠河", "하오허강"), kind: "water", palette: "mist", hours: 2, ticket: "Free", blurb: B.water }
      ],
      route: [
        { stops: [{ id: "langshan", hours: 3, transport: "taxi" }, { id: "nantong-museum", hours: 2, transport: "taxi" }] },
        { stops: [{ id: "haohe-river", hours: 2, transport: "walk" }] }
      ],
      hotels: [
        { name: "Nantong Marriott Hotel", zh: "南通万豪酒店", area: "Chongchuan", areaZh: "崇川", stars: 5, price: "¥700", tags: ["foreign"] },
        { name: "Radisson Blu Nantong", zh: "南通丽笙酒店", area: "Chongchuan", areaZh: "崇川", stars: 5, price: "¥650", tags: ["foreign"] }
      ]
    },
    {
      id: "lianyungang", zh: "连云港",
      name: L("Lianyungang", "Lianyungang", "連雲港", "롄윈강", "Lianyungang", "Lianyungang", "Ляньюньган", "ليانيونغانغ"),
      tag: L("Mountain and sea", "Montaña y mar", "山と海", "산과 바다", "Montagne et mer", "Berg und Meer", "Горы и море", "جبل وبحر"),
      intro: L(
        "A coastal gateway to Mount Huaguo, with beaches, legend-soaked peaks and fresh seafood.",
        "Una puerta costera al monte Huaguo, con playas, picos legendarios y marisco fresco.",
        "花果山への玄関口。ビーチ、伝説の山々、新鮮な海鮮が楽しめる港町です。",
        "화과산으로 향하는 해안 관문으로 해변과 전설의 산, 신선한 해산물이 있습니다.",
        "Une porte côtière vers le mont Huaguo, avec plages, sommets légendaires et fruits de mer frais.",
        "Ein Küstentor zum Huaguo-Berg mit Stränden, sagenumwobenen Gipfeln und frischen Meeresfrüchten.",
        "Приморские ворота к горе Хуаго: пляжи, легендарные вершины и свежие морепродукты.",
        "بوابة ساحلية إلى جبل هواغو، مع شواطئ وقمم أسطورية ومأكولات بحرية طازجة."
      ),
      kind: "water", palette: "dawn",
      attractions: [
        { id: "huaguo-mountain", zh: "花果山", name: N("Huaguo Mountain", "花果山", "花果山", "화과산"), kind: "terraces", palette: "jade", hours: 4, ticket: "¥100", blurb: B.nature },
        { id: "liandao-beach", zh: "连岛海滨", name: N("Liandao Beach", "连岛海滨", "連島海岸", "롄다오 해변"), kind: "water", palette: "dawn", hours: 3, ticket: "¥50", blurb: B.beach },
        { id: "yuntai-mountain", zh: "云台山", name: N("Yuntai Mountain", "云台山", "雲台山", "윈타이산"), kind: "terraces", palette: "mist", hours: 3, ticket: "¥80", blurb: B.nature }
      ],
      route: [
        { stops: [{ id: "huaguo-mountain", hours: 4, transport: "taxi" }] },
        { stops: [{ id: "liandao-beach", hours: 3, transport: "taxi" }, { id: "yuntai-mountain", hours: 3, transport: "taxi" }] }
      ],
      hotels: [
        { name: "Lianyungang Marriott Hotel", zh: "连云港万豪酒店", area: "Haizhou", areaZh: "海州", stars: 5, price: "¥700", tags: ["foreign"] },
        { name: "Jinjiang Inn Lianyungang", zh: "连云港锦江之星", area: "Lianyun", areaZh: "连云", stars: 3, price: "¥300", tags: ["foreign"] }
      ]
    },
    {
      id: "huaian", zh: "淮安",
      name: L("Huai'an", "Huai'an", "淮安", "화이안", "Huai'an", "Huai'an", "Хуайань", "هوايان"),
      tag: L("Canal and cuisine", "Canal y cocina", "運河と美食", "운하와 미식", "Canal et cuisine", "Kanal und Küche", "Канал и кухня", "قناة ومطبخ"),
      intro: L(
        "A Grand Canal city known as the hometown of Zhou Enlai and for delicate Huaiyang cuisine.",
        "Una ciudad del Gran Canal, cuna de Zhou Enlai y de la delicada cocina Huaiyang.",
        "周恩来の故郷であり、繊細な淮揚料理で知られる大運河の街です。",
        "저우언라이의 고향이자 섬세한 화이양 요리로 유명한 대운하 도시입니다.",
        "Une ville du Grand Canal, berceau de Zhou Enlai et de la délicate cuisine Huaiyang.",
        "Eine Stadt am Großen Kanal, Geburtsort von Zhou Enlai und der feinen Huaiyang-Küche.",
        "Город Великого канала, родина Чжоу Эньлая и изысканной кухни Хуайян.",
        "مدينة على القناة الكبرى، مسقط رأس تشو إنلاي ومطبخ هوايانغ الرقيق."
      ),
      kind: "water", palette: "earth",
      attractions: [
        { id: "zhou-enlai-memorial", zh: "周恩来纪念馆", name: N("Zhou Enlai Memorial", "周恩来纪念馆", "周恩来記念館", "저우언라이 기념관"), kind: "palace", palette: "earth", hours: 2, ticket: "Free", blurb: B.culture },
        { id: "hexia-ancient-town", zh: "河下古镇", name: N("Hexia Ancient Town", "河下古镇", "河下古鎮", "허샤 고진"), kind: "lanes", palette: "earth", hours: 2, ticket: "Free", blurb: B.oldtown },
        { id: "canal-museum", zh: "中国漕运博物馆", name: N("China Canal Museum", "中国漕运博物馆", "中国漕運博物館", "중국 조운 박물관"), kind: "water", palette: "mist", hours: 2, ticket: "¥50", blurb: B.culture }
      ],
      route: [
        { stops: [{ id: "zhou-enlai-memorial", hours: 2, transport: "taxi" }, { id: "hexia-ancient-town", hours: 2, transport: "taxi" }] },
        { stops: [{ id: "canal-museum", hours: 2, transport: "walk" }] }
      ],
      hotels: [
        { name: "Huai'an Marriott Hotel", zh: "淮安万豪酒店", area: "Qingjiangpu", areaZh: "清江浦", stars: 5, price: "¥650", tags: ["foreign"] },
        { name: "Jinling Grand Hotel Huai'an", zh: "淮安金陵大酒店", area: "Qingjiangpu", areaZh: "清江浦", stars: 5, price: "¥550", tags: ["foreign"] }
      ]
    },
    {
      id: "yancheng", zh: "盐城",
      name: L("Yancheng", "Yancheng", "塩城", "옌청", "Yancheng", "Yancheng", "Яньчэн", "يانتشنغ"),
      tag: L("Wetlands and cranes", "Humedales y grullas", "湿地と鶴", "습지와 두루미", "Zones humides et grues", "Feuchtgebiete und Kraniche", "Водно-болотные угодья и журавли", "أراضٍ رطبة وكراكي"),
      intro: L(
        "A coastal wetland city famous for red-crowned cranes, elk reserves and wide open skies.",
        "Una ciudad costera de humedales famosa por las grullas de corona roja, las reservas de ciervos y sus cielos abiertos.",
        "タンチョウ、シカ保護区、広い空で知られる沿岸湿地の街です。",
        "두루미와 엘크 보호구역, 넓은 하늘로 유명한 해안 습지 도시입니다.",
        "Une ville côtière de zones humides, célèbre pour ses grues à couronne rouge, ses réserves de cerfs et ses ciels immenses.",
        "Eine Küstenstadt in Feuchtgebieten, bekannt für Rotkronenkraniche, Hirschreservate und weite Himmel.",
        "Прибрежный город среди водно-болотных угодий, известный краснокоронными журавлями, заповедниками оленей и широким небом.",
        "مدينة ساحلية في أراضٍ رطبة تشتهر بكراكي التاج الأحمر ومحميات الأيائل وسماء واسعة."
      ),
      kind: "water", palette: "mist",
      attractions: [
        { id: "yancheng-reserve", zh: "盐城自然保护区", name: N("Yancheng Nature Reserve", "盐城自然保护区", "塩城自然保護区", "옌청 자연보호구"), kind: "water", palette: "mist", hours: 4, ticket: "¥50", blurb: B.nature },
        { id: "dazong-lake", zh: "大纵湖", name: N("Dazong Lake", "大纵湖", "大縦湖", "다쭝호"), kind: "lake", palette: "jade", hours: 3, ticket: "¥80", blurb: B.water },
        { id: "xixi-ancient-town", zh: "西溪古镇", name: N("Xixi Ancient Town", "西溪古镇", "西渓古鎮", "시시 고진"), kind: "lanes", palette: "earth", hours: 2, ticket: "Free", blurb: B.oldtown }
      ],
      route: [
        { stops: [{ id: "yancheng-reserve", hours: 4, transport: "taxi" }] },
        { stops: [{ id: "dazong-lake", hours: 3, transport: "taxi" }, { id: "xixi-ancient-town", hours: 2, transport: "taxi" }] }
      ],
      hotels: [
        { name: "Yancheng Marriott Hotel", zh: "盐城万豪酒店", area: "Tinghu", areaZh: "亭湖", stars: 5, price: "¥650", tags: ["foreign"] },
        { name: "Jinsha Lake Hotel", zh: "金沙湖大酒店", area: "Yandu", areaZh: "盐都", stars: 4, price: "¥500", tags: ["foreign"] }
      ]
    },
    {
      id: "yangzhou", zh: "扬州",
      name: L("Yangzhou", "Yangzhou", "揚州", "양저우", "Yangzhou", "Yangzhou", "Янчжоу", "يانغتشو"),
      tag: L("Willow-lined canals", "Canales con sauces", "柳並木の運河", "버드나무 운하", "Canaux bordés de saules", "Weidengesäumte Kanäle", "Каналы в ивах", "قنوات تحفها الصفصاف"),
      intro: L(
        "A slow canal city of classical gardens, morning tea and the slender West Lake.",
        "Una ciudad tranquila de canales, jardines clásicos, té matutino y el esbelto Lago del Oeste.",
        "古典庭園、朝茶、細長い西湖がある、ゆったりした運河の街です。",
        "고전 정원과 아침 차, 가느다란 서호가 있는 여유로운 운하 도시입니다.",
        "Une ville de canaux tranquille, avec jardins classiques, thé du matin et le fin Lac de l'Ouest.",
        "Eine ruhige Kanalstadt mit klassischen Gärten, Morgentee und dem schlanken Westsee.",
        "Неспешный город каналов с классическими садами, утренним чаем и узким Западным озером.",
        "مدينة قنوات هادئة تضم حدائق كلاسيكية وشاي الصباح والبحيرة الغربية النحيلة."
      ),
      kind: "lake", palette: "jade",
      attractions: [
        { id: "slender-west-lake", zh: "瘦西湖", name: N("Slender West Lake", "瘦西湖", "痩西湖", "슬렌더 웨스트 레이크"), kind: "lake", palette: "jade", hours: 3, ticket: "¥100", blurb: B.nature },
        { id: "geyuan-garden", zh: "个园", name: N("Geyuan Garden", "个园", "個園", "거위안 정원"), kind: "garden", palette: "jade", hours: 2, ticket: "¥45", blurb: B.garden },
        { id: "dongguan-street", zh: "东关街", name: N("Dongguan Street", "东关街", "東関街", "둥관 거리"), kind: "lanes", palette: "gold", hours: 2, ticket: "Free", blurb: B.food }
      ],
      route: [
        { stops: [{ id: "slender-west-lake", hours: 3, transport: "walk" }, { id: "geyuan-garden", hours: 2, transport: "taxi" }] },
        { stops: [{ id: "dongguan-street", hours: 2, transport: "walk" }] }
      ],
      hotels: [
        { name: "Shangri-La Yangzhou", zh: "扬州香格里拉", area: "Hanjiang", areaZh: "邗江", stars: 5, price: "¥900", tags: ["foreign"] },
        { name: "Yangzhou Marriott Hotel", zh: "扬州万豪酒店", area: "Guangling", areaZh: "广陵", stars: 5, price: "¥700", tags: ["foreign"] }
      ]
    },
    {
      id: "zhenjiang", zh: "镇江",
      name: L("Zhenjiang", "Zhenjiang", "鎮江", "전장", "Zhenjiang", "Zhenjiang", "Чжэньцзян", "تشنجيانغ"),
      tag: L("Temple on the river", "Templo junto al río", "川辺の寺", "강가의 사찰", "Temple au bord du fleuve", "Tempel am Fluss", "Храм на реке", "معبد على النهر"),
      intro: L(
        "A Yangtze crossing city of hilltop temples, vinegar workshops and river views.",
        "Una ciudad del cruce del Yangtsé con templos en colinas, talleres de vinagre y vistas al río.",
        "丘の上の寺、酢の工房、川の眺めがある長江の渡し場の街です。",
        "언덕 위 사찰과 식초 공방, 강 전망이 있는 양쯔강 도시입니다.",
        "Une ville de passage du Yangtsé avec des temples sur les collines, des ateliers de vinaigre et des vues sur le fleuve.",
        "Eine Stadt am Yangtse-Übergang mit Tempeln auf Hügeln, Essigwerkstätten und Flussblicken.",
        "Город у переправы через Янцзы с храмами на холмах, уксусными мастерскими и видами на реку.",
        "مدينة عند معبر نهر اليانغتسي تضم معابد على التلال وورش خل وإطلالات على النهر."
      ),
      kind: "pagoda", palette: "dusk",
      attractions: [
        { id: "jinshan-temple", zh: "金山寺", name: N("Jinshan Temple", "金山寺", "金山寺", "진산사"), kind: "pagoda", palette: "gold", hours: 2, ticket: "¥65", blurb: B.culture },
        { id: "beigu-mountain", zh: "北固山", name: N("Beigu Mountain", "北固山", "北固山", "베이구산"), kind: "wall", palette: "earth", hours: 2, ticket: "¥40", blurb: B.nature },
        { id: "xijin-ferry", zh: "西津渡", name: N("Xijin Ferry", "西津渡", "西津渡", "시진 나루"), kind: "lanes", palette: "gold", hours: 2, ticket: "Free", blurb: B.oldtown }
      ],
      route: [
        { stops: [{ id: "jinshan-temple", hours: 2, transport: "taxi" }, { id: "beigu-mountain", hours: 2, transport: "taxi" }] },
        { stops: [{ id: "xijin-ferry", hours: 2, transport: "walk" }] }
      ],
      hotels: [
        { name: "Zhenjiang Marriott Hotel", zh: "镇江万豪酒店", area: "Runzhou", areaZh: "润州", stars: 5, price: "¥700", tags: ["foreign"] },
        { name: "Crowne Plaza Zhenjiang", zh: "镇江皇冠假日", area: "Jingkou", areaZh: "京口", stars: 5, price: "¥600", tags: ["foreign"] }
      ]
    },
    {
      id: "taizhou-js", zh: "泰州",
      name: L("Taizhou", "Taizhou", "泰州", "타이저우", "Taizhou", "Taizhou", "Тайчжоу", "تايتشو"),
      tag: L("River-town calm", "Calma de ciudad fluvial", "川辺の静けさ", "강변 도시의 고요", "Calme de ville fluviale", "Ruhe der Flussstadt", "Покой речного города", "هدوء مدينة النهر"),
      intro: L(
        "A small canal city with a famous opera heritage, old streets and a relaxed riverside pace.",
        "Una pequeña ciudad de canales con herencia operística, calles antiguas y un ritmo tranquilo junto al río.",
        "演劇の伝統、古い街並み、のんびりした川辺の時間がある小さな運河の街です。",
        "연극 전통과 옛 거리, 여유로운 강변 분위기가 있는 작은 운하 도시입니다.",
        "Une petite ville de canaux avec un héritage lyrique, des rues anciennes et un rythme paisible au bord de l'eau.",
        "Eine kleine Kanalstadt mit Operntradition, alten Straßen und entspanntem Uferleben.",
        "Небольшой город каналов с оперным наследием, старыми улицами и спокойным ритмом у реки.",
        "مدينة قنوات صغيرة ذات تراث أوبرالي وشوارع قديمة وإيقاع هادئ على ضفة النهر."
      ),
      kind: "water", palette: "jade",
      attractions: [
        { id: "fengcheng-river", zh: "凤城河", name: N("Fengcheng River", "凤城河", "鳳城河", "펑청허"), kind: "water", palette: "jade", hours: 3, ticket: "¥60", blurb: B.water },
        { id: "mei-lanfang-memorial", zh: "梅兰芳纪念馆", name: N("Mei Lanfang Memorial", "梅兰芳纪念馆", "梅蘭芳記念館", "메이란팡 기념관"), kind: "lanes", palette: "earth", hours: 2, ticket: "Free", blurb: B.culture },
        { id: "qiaoyuan-garden", zh: "乔园", name: N("Qiaoyuan Garden", "乔园", "喬園", "차오위안 정원"), kind: "garden", palette: "jade", hours: 2, ticket: "¥40", blurb: B.garden }
      ],
      route: [
        { stops: [{ id: "fengcheng-river", hours: 3, transport: "walk" }, { id: "mei-lanfang-memorial", hours: 2, transport: "walk" }] },
        { stops: [{ id: "qiaoyuan-garden", hours: 2, transport: "taxi" }] }
      ],
      hotels: [
        { name: "Taizhou Marriott Hotel", zh: "泰州万豪酒店", area: "Hailing", areaZh: "海陵", stars: 5, price: "¥650", tags: ["foreign"] },
        { name: "Wanda Realm Taizhou", zh: "泰州万达嘉华", area: "Hailing", areaZh: "海陵", stars: 5, price: "¥550", tags: ["foreign"] }
      ]
    },
    {
      id: "suqian", zh: "宿迁",
      name: L("Suqian", "Suqian", "宿遷", "쑤첸", "Suqian", "Suqian", "Суцянь", "سوتشيان"),
      tag: L("Lakes and wine", "Lagos y vino", "湖とワイン", "호수와 와인", "Lacs et vin", "Seen und Wein", "Озёра и вино", "بحيرات ونبيذ"),
      intro: L(
        "A young Jiangsu city on the Hongze Lake wetlands, with a wine region and Han-era heritage.",
        "Una joven ciudad de Jiangsu en los humedales del lago Hongze, con una región vinícola y herencia de la era Han.",
        "洪沢湖湿地、ワイン産地、漢代の遺産がある江蘇省の若い街です。",
        "훙쩌호 습지와 와인 산지, 한나라 유산이 있는 장쑤성의 젊은 도시입니다.",
        "Une jeune ville du Jiangsu sur les zones humides du lac Hongze, avec une région viticole et un héritage Han.",
        "Eine junge Stadt in Jiangsu an den Hongze-See-Feuchtgebieten, mit Weinregion und Han-Erbe.",
        "Молодой город Цзянсу на водно-болотных угодьях озера Хунцзэ, с винодельческим районом и наследием Хань.",
        "مدينة شابة في جيانغسو على أراضي بحيرة هونغتسي الرطبة، مع منطقة نبيذ وتراث من عهد هان."
      ),
      kind: "lake", palette: "dawn",
      attractions: [
        { id: "hongze-lake-wetland", zh: "洪泽湖湿地", name: N("Hongze Lake Wetland", "洪泽湖湿地", "洪沢湖湿地", "훙쩌호 습지"), kind: "lake", palette: "dawn", hours: 4, ticket: "¥80", blurb: B.nature },
        { id: "santai-mountain", zh: "三台山", name: N("Santai Mountain", "三台山", "三台山", "싼타이산"), kind: "terraces", palette: "jade", hours: 3, ticket: "¥60", blurb: B.nature },
        { id: "xiangwang-hometown", zh: "项王故里", name: N("Xiangwang Hometown", "项王故里", "項王故里", "샹왕 고향"), kind: "palace", palette: "earth", hours: 2, ticket: "¥80", blurb: B.culture }
      ],
      route: [
        { stops: [{ id: "hongze-lake-wetland", hours: 4, transport: "taxi" }] },
        { stops: [{ id: "santai-mountain", hours: 3, transport: "taxi" }, { id: "xiangwang-hometown", hours: 2, transport: "taxi" }] }
      ],
      hotels: [
        { name: "Suqian Marriott Hotel", zh: "宿迁万豪酒店", area: "Sucheng", areaZh: "宿城", stars: 5, price: "¥600", tags: ["foreign"] },
        { name: "Hengli International Hotel", zh: "恒力国际大酒店", area: "Sucheng", areaZh: "宿城", stars: 5, price: "¥500", tags: ["foreign"] }
      ]
    }
  ];

  window.HELLO_CHINA_CITY_BLURBS = B;
  window.HELLO_CHINA_CITIES.cities.push.apply(window.HELLO_CHINA_CITIES.cities, cities);
})();
