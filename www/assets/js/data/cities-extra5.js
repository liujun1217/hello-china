/* Additional hotspot cities: Fuzhou, Ningbo, Taiyuan, Hefei, Nanchang, Gaoyou, Jiuzhaigou, Emeishan, Wudangshan. */
(function () {
  "use strict";
  if (!window.HELLO_CHINA_CITIES) return;
  var B = window.HELLO_CHINA_CITY_BLURBS;
  function L(en, es, ja, ko, fr, de, ru, ar) {
    return { en: en, es: es, ja: ja, ko: ko, fr: fr, de: de, ru: ru, ar: ar };
  }
  function N(en, zh, ja, ko) {
    return { en: en, es: en, ja: ja, ko: ko, fr: en, de: en, ru: en, ar: en };
  }

  window.HELLO_CHINA_CITIES.cities.push.apply(window.HELLO_CHINA_CITIES.cities, [
    {
      id: "fuzhou", zh: "福州",
      name: L("Fuzhou", "Fuzhou", "福州", "푸저우", "Fuzhou", "Fuzhou", "Фучжоу", "فوتشو"),
      tag: L("Tea, temples and banyan lanes", "Té, templos y callejones de banianos", "お茶と寺、ガジュマルの路地", "차와 사찰, 반얀나무 골목", "Thé, temples et ruelles de banians", "Tee, Tempel und Banyan-Gassen", "Чай, храмы и переулки баньянов", "شاي ومعابد وأزقة التين"),
      intro: L(
        "A relaxed Fujian capital of banyan-shaded lanes, hot springs and the old Three Lanes quarter.",
        "Una capital relajada de Fujian con callejones de banianos, aguas termales y el barrio antiguo de Tres Callejones.",
        "ガジュマルの木陰の路地、温泉、三坊七巷。のんびりした福建省の省都です。",
        "반얀나무 그늘 골목과 온천, 싼팡치샹이 있는 여유로운 푸젠성 성도입니다.",
        "Une capitale détendue du Fujian, avec ruelles de banians, sources chaudes et le vieux quartier des Trois Ruelles.",
        "Eine entspannte Hauptstadt Fujians mit Banyan-Gassen, heißen Quellen und dem alten Drei-Gassen-Viertel.",
        "Спокойная столица Фуцзяни с переулками баньянов, горячими источниками и старым кварталом Саньфанцисян.",
        "عاصمة فوجيان الهادئة بأزقة التين والينابيع الساخنة وحي الأزقة الثلاثة القديم."
      ),
      kind: "lanes", palette: "earth",
      attractions: [
        { id: "three-lanes-seven-alleys", zh: "三坊七巷", name: N("Three Lanes and Seven Alleys", "三坊七巷", "三坊七巷", "싼팡치샹"), kind: "lanes", palette: "earth", hours: 3, ticket: "Free", blurb: B.oldtown },
        { id: "gushan", zh: "鼓山", name: N("Gushan Mountain", "鼓山", "鼓山", "구산"), kind: "terraces", palette: "jade", hours: 3, ticket: "Free", blurb: B.nature },
        { id: "jinshan-temple", zh: "金山寺", name: N("Jinshan Temple", "金山寺", "金山寺", "진산사"), kind: "pagoda", palette: "gold", hours: 1.5, ticket: "Free", blurb: B.culture }
      ],
      route: [
        { stops: [{ id: "three-lanes-seven-alleys", hours: 3, transport: "walk" }, { id: "jinshan-temple", hours: 1.5, transport: "taxi" }] },
        { stops: [{ id: "gushan", hours: 3, transport: "taxi" }] }
      ],
      hotels: [
        { name: "InterContinental Fuzhou", zh: "福州洲际酒店", area: "Taijiang", areaZh: "台江", stars: 5, price: "¥900", tags: ["foreign", "metro"] },
        { name: "Shangri-La Fuzhou", zh: "福州香格里拉酒店", area: "Gulou", areaZh: "鼓楼", stars: 5, price: "¥800", tags: ["foreign"] }
      ]
    },
    {
      id: "ningbo", zh: "宁波",
      name: L("Ningbo", "Ningbo", "寧波", "닝보", "Ningbo", "Ningbo", "Нинбо", "نينغبو"),
      tag: L("Harbour city of books and seafood", "Ciudad portuaria de libros y marisco", "本と海の幸の港町", "책과 해산물의 항구 도시", "Cité portuaire de livres et fruits de mer", "Hafenstadt der Bücher und Meeresfrüchte", "Портовый город книг и морепродуктов", "مدينة الميناء للكتب والمأكولات البحرية"),
      intro: L(
        "A wealthy old port with China's oldest private library, riverside nightlife and superb seafood.",
        "Un puerto antiguo y próspero con la biblioteca privada más antigua de China, vida nocturna junto al río y excelente marisco.",
        "中国最古の私立図書館、川辺の夜、絶品の海の幸がある歴史ある港町です。",
        "중국에서 가장 오래된 사립 도서관과 강변 야경, 훌륭한 해산물이 있는 오래된 항구 도시입니다.",
        "Un vieux port prospère avec la plus ancienne bibliothèque privée de Chine, une vie nocturne au bord de la rivière et d'excellents fruits de mer.",
        "Ein wohlhabender alter Hafen mit Chinas ältester Privatbibliothek, Uferleben und hervorragenden Meeresfrüchten.",
        "Богатый старый порт с древнейшей частной библиотекой Китая, ночной жизнью у реки и отличными морепродуктами.",
        "ميناء قديم ثري يضم أقدم مكتبة خاصة في الصين وحياة ليلية على النهر ومأكولات بحرية رائعة."
      ),
      kind: "garden", palette: "jade",
      attractions: [
        { id: "tianyi-pavilion", zh: "天一阁", name: N("Tianyi Pavilion", "天一阁", "天一閣", "톈이각"), kind: "garden", palette: "jade", hours: 2, ticket: "¥30", blurb: B.culture },
        { id: "laowaitan", zh: "老外滩", name: N("Old Bund", "老外滩", "老外灘", "라오와이탄"), kind: "water", palette: "dusk", hours: 2, ticket: "Free", blurb: B.view },
        { id: "xikou", zh: "溪口", name: N("Xikou and Xuedou Mountain", "溪口·雪窦山", "渓口・雪竇山", "시커우·쉐더우산"), kind: "terraces", palette: "mist", hours: 4, ticket: "¥120", blurb: B.nature }
      ],
      route: [
        { stops: [{ id: "tianyi-pavilion", hours: 2, transport: "walk" }, { id: "laowaitan", hours: 2, transport: "walk" }] },
        { stops: [{ id: "xikou", hours: 4, transport: "taxi" }] }
      ],
      hotels: [
        { name: "The Langham Ningbo", zh: "宁波朗豪酒店", area: "Haishu", areaZh: "海曙", stars: 5, price: "¥1,000", tags: ["foreign", "metro"] },
        { name: "Shangri-La Ningbo", zh: "宁波香格里拉酒店", area: "Jiangdong", areaZh: "江东", stars: 5, price: "¥900", tags: ["foreign"] }
      ]
    },
    {
      id: "taiyuan", zh: "太原",
      name: L("Taiyuan", "Taiyuan", "太原", "타이위안", "Taiyuan", "Taiyuan", "Тайюань", "تاييوان"),
      tag: L("Ancient temples in the coal capital", "Templos antiguos en la capital del carbón", "石炭の都に残る古寺", "석탄 도시의 오래된 사찰", "Temples anciens dans la capitale du charbon", "Alte Tempel in der Kohlehauptstadt", "Древние храмы в угольной столице", "معابد قديمة في عاصمة الفحم"),
      intro: L(
        "Shanxi's capital pairs thousand-year temples with a fast modern city and excellent noodle shops.",
        "La capital de Shanxi combina templos milenarios con una ciudad moderna y excelentes restaurantes de fideos.",
        "山西省都。千年の寺と現代的な街、絶品の麺料理が同居します。",
        "산시성 성도로 천년 사찰과 현대 도시, 훌륭한 면 요리가 공존합니다.",
        "La capitale du Shanxi associe temples millénaires, ville moderne et excellentes nouilles.",
        "Shanxis Hauptstadt verbindet tausendjährige Tempel mit einer modernen Stadt und großartigen Nudelrestaurants.",
        "Столица Шаньси сочетает тысячелетние храмы, современный город и отличную лапшу.",
        "عاصمة شانشي تجمع بين معابد عمرها ألف عام ومدينة حديثة ومطاعم نودلز ممتازة."
      ),
      kind: "pagoda", palette: "earth",
      attractions: [
        { id: "jinci-temple", zh: "晋祠", name: N("Jinci Temple", "晋祠", "晋祠", "진사"), kind: "garden", palette: "jade", hours: 2.5, ticket: "¥80", blurb: B.culture },
        { id: "shanxi-museum", zh: "山西博物院", name: N("Shanxi Museum", "山西博物院", "山西博物院", "산시 박물관"), kind: "palace", palette: "gold", hours: 2, ticket: "Free", blurb: B.culture },
        { id: "yongzuo-temple", zh: "永祚寺双塔", name: N("Yongzuo Temple Twin Pagodas", "永祚寺双塔", "永祚寺双塔", "융쭤사 쌍탑"), kind: "pagoda", palette: "mist", hours: 1.5, ticket: "¥30", blurb: B.landmark }
      ],
      route: [
        { stops: [{ id: "jinci-temple", hours: 2.5, transport: "taxi" }, { id: "shanxi-museum", hours: 2, transport: "taxi" }] },
        { stops: [{ id: "yongzuo-temple", hours: 1.5, transport: "taxi" }] }
      ],
      hotels: [
        { name: "Hyatt Regency Taiyuan", zh: "太原凯悦酒店", area: "Xiaodian", areaZh: "小店", stars: 5, price: "¥800", tags: ["foreign"] },
        { name: "InterContinental Taiyuan", zh: "太原洲际酒店", area: "Jinyuan", areaZh: "晋源", stars: 5, price: "¥700", tags: ["foreign"] }
      ]
    },
    {
      id: "hefei", zh: "合肥",
      name: L("Hefei", "Hefei", "合肥", "허페이", "Hefei", "Hefei", "Хэфэй", "خفي"),
      tag: L("Science city on the Huai River", "Ciudad científica junto al río Huai", "淮河沿いの科学都市", "화이허 강변의 과학 도시", "Ville scientifique au bord du Huai", "Wissenschaftsstadt am Huai", "Научный город на реке Хуай", "مدينة علمية على نهر هواي"),
      intro: L(
        "A green, spacious capital with a famous science campus, Bao Zheng heritage and easy day trips to old water towns.",
        "Una capital verde y amplia con un famoso campus científico, el legado de Bao Zheng y excursiones a antiguos pueblos de agua.",
        "緑豊かで広い省都。科学都市、包拯の史跡、水郷への日帰り旅が魅力です。",
        "녹지가 많은 넓은 성도로 과학 캠퍼스, 바오정 유적, 수향 당일 여행이 매력입니다.",
        "Une capitale verte et spacieuse avec un célèbre campus scientifique, l'héritage de Bao Zheng et des escapades dans les villes d'eau.",
        "Eine grüne, weitläufige Hauptstadt mit berühmtem Wissenschaftscampus, Bao-Zheng-Erbe und Ausflügen in Wasserstädte.",
        "Зелёная просторная столица с известным научным кампусом, наследием Бао Чжэна и поездками в старые водные городки.",
        "عاصمة خضراء واسعة تضم حرمًا علميًا شهيرًا وتراث باو تشنغ ورحلات إلى بلدات المياه القديمة."
      ),
      kind: "garden", palette: "dawn",
      attractions: [
        { id: "baogong-temple", zh: "包公祠", name: N("Bao Gong Temple", "包公祠", "包公祠", "바오공사"), kind: "palace", palette: "gold", hours: 1.5, ticket: "¥30", blurb: B.culture },
        { id: "anhui-museum", zh: "安徽博物院", name: N("Anhui Museum", "安徽博物院", "安徽博物院", "안후이 박물관"), kind: "palace", palette: "earth", hours: 2, ticket: "Free", blurb: B.culture },
        { id: "sanhe-ancient-town", zh: "三河古镇", name: N("Sanhe Ancient Town", "三河古镇", "三河古鎮", "싼허 고진"), kind: "lanes", palette: "dusk", hours: 3, ticket: "Free", blurb: B.oldtown }
      ],
      route: [
        { stops: [{ id: "baogong-temple", hours: 1.5, transport: "taxi" }, { id: "anhui-museum", hours: 2, transport: "taxi" }] },
        { stops: [{ id: "sanhe-ancient-town", hours: 3, transport: "taxi" }] }
      ],
      hotels: [
        { name: "Shangri-La Hefei", zh: "合肥香格里拉酒店", area: "Luyang", areaZh: "庐阳", stars: 5, price: "¥700", tags: ["foreign", "metro"] },
        { name: "Grand Hyatt Hefei", zh: "合肥君悦酒店", area: "Shushan", areaZh: "蜀山", stars: 5, price: "¥900", tags: ["foreign"] }
      ]
    },
    {
      id: "nanchang", zh: "南昌",
      name: L("Nanchang", "Nanchang", "南昌", "난창", "Nanchang", "Nanchang", "Наньчан", "نانتشانغ"),
      tag: L("Hero city on the Gan River", "Ciudad heroica junto al río Gan", "贛江沿いの英雄都市", "간장 강변의 영웅 도시", "Ville héroïque au bord du Gan", "Heldenstadt am Gan", "Город-герой на реке Гань", "مدينة الأبطال على نهر غان"),
      intro: L(
        "A river city of grand pavilions, revolutionary history and a lively night market scene.",
        "Una ciudad fluvial de grandes pabellones, historia revolucionaria y animados mercados nocturnos.",
        "大河と楼閣、革命の歴史、活気ある夜市がある街です。",
        "웅장한 누각과 혁명 역사, 활기찬 야시장이 있는 강변 도시입니다.",
        "Une ville fluviale de grands pavillons, d'histoire révolutionnaire et de marchés de nuit animés.",
        "Eine Flussstadt mit großen Pavillons, revolutionärer Geschichte und lebhaften Nachtmärkten.",
        "Речной город с величественными павильонами, революционной историей и оживлёнными ночными рынками.",
        "مدينة نهرية ذات أجنحة كبيرة وتاريخ ثوري وأسواق ليلية نابضة."
      ),
      kind: "pagoda", palette: "dawn",
      attractions: [
        { id: "tengwang-pavilion", zh: "滕王阁", name: N("Tengwang Pavilion", "滕王阁", "滕王閣", "텅왕각"), kind: "pagoda", palette: "gold", hours: 2, ticket: "¥50", blurb: B.landmark },
        { id: "bayi-square", zh: "八一广场", name: N("Bayi Square", "八一广场", "八一広場", "바이 광장"), kind: "lanes", palette: "earth", hours: 1, ticket: "Free", blurb: B.culture },
        { id: "jiangxi-museum", zh: "江西省博物馆", name: N("Jiangxi Provincial Museum", "江西省博物馆", "江西省博物館", "장시성 박물관"), kind: "palace", palette: "earth", hours: 2, ticket: "Free", blurb: B.culture }
      ],
      route: [
        { stops: [{ id: "tengwang-pavilion", hours: 2, transport: "walk" }, { id: "bayi-square", hours: 1, transport: "metro" }] },
        { stops: [{ id: "jiangxi-museum", hours: 2, transport: "metro" }] }
      ],
      hotels: [
        { name: "Shangri-La Nanchang", zh: "南昌香格里拉酒店", area: "Honggutan", areaZh: "红谷滩", stars: 5, price: "¥700", tags: ["foreign", "metro"] },
        { name: "InterContinental Nanchang", zh: "南昌洲际酒店", area: "Donghu", areaZh: "东湖", stars: 5, price: "¥600", tags: ["foreign"] }
      ]
    },
    {
      id: "gaoyou", zh: "高邮",
      name: L("Gaoyou", "Gaoyou", "高郵", "가오유", "Gaoyou", "Gaoyou", "Гаою", "غايو"),
      tag: L("Canal town near Yangzhou", "Pueblo de canales cerca de Yangzhou", "揚州近郊の運河の町", "양저우 근교의 운하 마을", "Ville de canaux près de Yangzhou", "Kanalstadt bei Yangzhou", "Канальный городок рядом с Янчжоу", "بلدة قنوات قرب يانغتشو"),
      intro: L(
        "A quiet canal town beside Gaoyou Lake, with a Ming post station, old streets and famous salted duck.",
        "Un tranquilo pueblo de canales junto al lago Gaoyou, con una estación postal Ming, calles antiguas y pato salado famoso.",
        "高郵湖のほとりの静かな運河の町。明代の駅伝所、古い街並み、名物の塩漬け鴨があります。",
        "가오유 호수 옆의 조용한 운하 마을로 명대 우체국, 옛 거리, 유명한 소금오리가 있습니다.",
        "Une paisible ville de canaux au bord du lac Gaoyou, avec une poste Ming, des rues anciennes et un canard salé célèbre.",
        "Eine stille Kanalstadt am Gaoyou-See mit einer Ming-Poststation, alten Gassen und berühmter Salzente.",
        "Тихий канальный городок у озера Гаою с почтовой станцией эпохи Мин, старыми улицами и знаменитой солёной уткой.",
        "بلدة قنوات هادئة بجانب بحيرة غايو، بها محطة بريد من عهد مينغ وأزقة قديمة وبط مملح شهير."
      ),
      kind: "water", palette: "jade",
      attractions: [
        { id: "gaoyou-lake", zh: "高邮湖", name: N("Gaoyou Lake", "高邮湖", "高郵湖", "가오유호"), kind: "water", palette: "jade", hours: 3, ticket: "Free", blurb: B.water },
        { id: "yucheng-post", zh: "盂城驿", name: N("Yucheng Post Station", "盂城驿", "盂城駅", "위청역"), kind: "lanes", palette: "earth", hours: 1.5, ticket: "Free", blurb: B.culture },
        { id: "nanmen-street", zh: "南门大街", name: N("Nanmen Street", "南门大街", "南門大街", "난먼 거리"), kind: "lanes", palette: "dusk", hours: 1.5, ticket: "Free", blurb: B.oldtown }
      ],
      route: [
        { stops: [{ id: "yucheng-post", hours: 1.5, transport: "walk" }, { id: "nanmen-street", hours: 1.5, transport: "walk" }] },
        { stops: [{ id: "gaoyou-lake", hours: 3, transport: "taxi" }] }
      ],
      hotels: [
        { name: "Gaoyou International Hotel", zh: "高邮国际大酒店", area: "City centre", areaZh: "市中心", stars: 4, price: "¥400", tags: ["foreign"] },
        { name: "Huaxi Hotel Gaoyou", zh: "高邮华西酒店", area: "City centre", areaZh: "市中心", stars: 4, price: "¥300", tags: ["foreign"] }
      ]
    },
    {
      id: "jiuzhaigou", zh: "九寨沟",
      name: L("Jiuzhaigou", "Jiuzhaigou", "九寨溝", "지우자이거우", "Jiuzhaigou", "Jiuzhaigou", "Цзючжайгоу", "جيوتشايقو"),
      tag: L("Turquoise lakes and waterfalls", "Lagos turquesa y cascadas", "ターコイズの湖と滝", "청록색 호수와 폭포", "Lacs turquoise et cascades", "Türkise Seen und Wasserfälle", "Бирюзовые озёра и водопады", "بحيرات فيروزية وشلالات"),
      intro: L(
        "A UNESCO valley of impossibly blue lakes, layered waterfalls and Tibetan villages in northern Sichuan.",
        "Un valle de la UNESCO con lagos de un azul increíble, cascadas escalonadas y aldeas tibetanas en el norte de Sichuan.",
        "信じられないほど青い湖、段状の滝、チベットの村。四川省北部の世界遺産の谷です。",
        "믿기 힘든 푸른 호수와 계단식 폭포, 티베트 마을이 있는 쓰촨 북부의 유네스코 계곡입니다.",
        "Une vallée UNESCO aux lacs d'un bleu irréel, cascades étagées et villages tibétains dans le nord du Sichuan.",
        "Ein UNESCO-Tal mit unfassbar blauen Seen, gestaffelten Wasserfällen und tibetischen Dörfern im Norden Sichuans.",
        "Долина ЮНЕСКО с невероятно синими озёрами, каскадами водопадов и тибетскими деревнями на севере Сычуани.",
        "وادٍ في يونسكو ببحيرات زرقاء ساحرة وشلالات متدرجة وقرى تبتية في شمال سيتشوان."
      ),
      kind: "lake", palette: "jade",
      attractions: [
        { id: "jiuzhaigou-valley", zh: "九寨沟景区", name: N("Jiuzhaigou Valley", "九寨沟景区", "九寨溝景区", "지우자이거우 계곡"), kind: "lake", palette: "jade", hours: 6, ticket: "¥190", blurb: B.nature },
        { id: "huanglong", zh: "黄龙", name: N("Huanglong Scenic Area", "黄龙景区", "黄龍景区", "황룽"), kind: "terraces", palette: "gold", hours: 4, ticket: "¥170", blurb: B.nature },
        { id: "zharu-valley", zh: "扎如沟", name: N("Zharu Valley", "扎如沟", "扎如溝", "자루 계곡"), kind: "terraces", palette: "mist", hours: 3, ticket: "Included", blurb: B.nature }
      ],
      route: [
        { stops: [{ id: "jiuzhaigou-valley", hours: 6, transport: "taxi" }] },
        { stops: [{ id: "huanglong", hours: 4, transport: "taxi" }, { id: "zharu-valley", hours: 3, transport: "taxi" }] }
      ],
      hotels: [
        { name: "InterContinental Resort Jiuzhai Paradise", zh: "九寨天堂洲际大饭店", area: "Zhangzha", areaZh: "漳扎", stars: 5, price: "¥1,200", tags: ["foreign"] },
        { name: "Sheraton Jiuzhaigou Resort", zh: "九寨沟喜来登国际大酒店", area: "Zhangzha", areaZh: "漳扎", stars: 5, price: "¥900", tags: ["foreign"] }
      ]
    },
    {
      id: "emeishan", zh: "峨眉山",
      name: L("Emeishan", "Emeishan", "峨眉山", "어메이산", "Emeishan", "Emeishan", "Эмэйшань", "جبال إمي"),
      tag: L("Sacred mountain of Sichuan", "Montaña sagrada de Sichuan", "四川の聖なる山", "쓰촨의 성산", "Montagne sacrée du Sichuan", "Heiliger Berg Sichuans", "Священная гора Сычуани", "الجبل المقدس في سيتشوان"),
      intro: L(
        "One of China's four Buddhist mountains, with a golden summit, monkeys and cloud-sea sunrises.",
        "Una de las cuatro montañas budistas de China, con cima dorada, monos y amaneceres sobre un mar de nubes.",
        "中国四代仏教名山の一つ。金の山頂、猿、雲海の日の出で知られます。",
        "중국 4대 불교 명산 중 하나로 황금 정상, 원숭이, 운해 일출이 유명합니다.",
        "L'une des quatre montagnes bouddhistes de Chine, avec un sommet doré, des singes et des levers de soleil sur une mer de nuages.",
        "Einer der vier buddhistischen Berge Chinas, mit goldenem Gipfel, Affen und Sonnenaufgängen über einem Wolkenmeer.",
        "Одна из четырёх буддийских гор Китая с золотой вершиной, обезьянами и рассветами над морем облаков.",
        "أحد الجبال البوذية الأربعة في الصين، بقمة ذهبية وقرود وشروق شمس فوق بحر من السحب."
      ),
      kind: "terraces", palette: "mist",
      attractions: [
        { id: "emei-golden-summit", zh: "金顶", name: N("Golden Summit", "金顶", "金頂", "금정"), kind: "terraces", palette: "gold", hours: 4, ticket: "¥160", blurb: B.view },
        { id: "baoguo-temple", zh: "报国寺", name: N("Baoguo Temple", "报国寺", "報国寺", "바오궈사"), kind: "pagoda", palette: "earth", hours: 1.5, ticket: "¥8", blurb: B.culture },
        { id: "emei-lake", zh: "峨秀湖", name: N("Emei Lake", "峨秀湖", "峨秀湖", "어메이호"), kind: "water", palette: "jade", hours: 2, ticket: "Free", blurb: B.water }
      ],
      route: [
        { stops: [{ id: "baoguo-temple", hours: 1.5, transport: "walk" }, { id: "emei-lake", hours: 2, transport: "taxi" }] },
        { stops: [{ id: "emei-golden-summit", hours: 4, transport: "taxi" }] }
      ],
      hotels: [
        { name: "Le Méridien Emei Mountain Resort", zh: "峨眉山艾美度假酒店", area: "Emeishan", areaZh: "峨眉山", stars: 5, price: "¥900", tags: ["foreign"] },
        { name: "Hongzhushan Hotel", zh: "红珠山宾馆", area: "Baoguo", areaZh: "报国", stars: 5, price: "¥700", tags: ["foreign"] }
      ]
    },
    {
      id: "wudangshan", zh: "武当山",
      name: L("Wudangshan", "Wudangshan", "武当山", "우당산", "Wudangshan", "Wudangshan", "Уданшань", "وودانغشان"),
      tag: L("Taoist mountain of martial arts", "Montaña taoísta de artes marciales", "武術の道教の山", "무술의 도교 명산", "Montagne taoïste des arts martiaux", "Taoistischer Berg der Kampfkunst", "Даосская гора боевых искусств", "جبل الطاوية للفنون القتالية"),
      intro: L(
        "Ancient Taoist temples cling to cloud-wrapped peaks, the legendary birthplace of tai chi.",
        "Antiguos templos taoístas se aferran a picos entre nubes, la legendaria cuna del tai chi.",
        "雲に浮かぶ峰々に古い道教寺院が点在する、太極拳発祥の伝説の地です。",
        "구름에 둘러싸인 봉우리에 고대 도교 사찰이 자리한 태극권의 전설적 발상지입니다.",
        "D'anciens temples taoïstes s'accrochent à des pics dans les nuages, berceau légendaire du tai-chi.",
        "Alte taoistische Tempel klammern sich an wolkenverhangene Gipfel, sagenhafte Wiege des Tai Chi.",
        "Древние даосские храмы на облачных вершинах, легендарная родина тайцзи.",
        "معابد طاوية قديمة تتشبث بقمم تحيط بها السحب، المهد الأسطوري للتاي تشي."
      ),
      kind: "terraces", palette: "mist",
      attractions: [
        { id: "wudang-golden-summit", zh: "金顶", name: N("Wudang Golden Summit", "武当山金顶", "武当山金頂", "우당산 금정"), kind: "terraces", palette: "gold", hours: 4, ticket: "¥240", blurb: B.view },
        { id: "purple-cloud-palace", zh: "紫霄宫", name: N("Purple Cloud Palace", "紫霄宫", "紫霄宮", "자소궁"), kind: "palace", palette: "gold", hours: 2, ticket: "Included", blurb: B.culture },
        { id: "nanyan-palace", zh: "南岩宫", name: N("Nanyan Palace", "南岩宫", "南岩宮", "난옌궁"), kind: "terraces", palette: "earth", hours: 1.5, ticket: "Included", blurb: B.landmark }
      ],
      route: [
        { stops: [{ id: "purple-cloud-palace", hours: 2, transport: "taxi" }, { id: "nanyan-palace", hours: 1.5, transport: "taxi" }] },
        { stops: [{ id: "wudang-golden-summit", hours: 4, transport: "taxi" }] }
      ],
      hotels: [
        { name: "Wudang Mountain Jianguo Hotel", zh: "武当山建国饭店", area: "Wudangshan", areaZh: "武当山", stars: 5, price: "¥700", tags: ["foreign"] },
        { name: "Wudang International Hotel", zh: "武当国际酒店", area: "Shiyan", areaZh: "十堰", stars: 4, price: "¥400", tags: ["foreign"] }
      ]
    }
  ]);
})();
