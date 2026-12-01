/* 你好中国 · Hello China — city guides: highlights, one/two-day routes, hotels.
   All visitor-facing prose is provided in the 8 interface languages. */
(function () {
  "use strict";

  var CITIES = [
    {
      id: "beijing",
      zh: "北京",
      name: { en: "Beijing", es: "Pekín", ja: "北京", ko: "베이징", fr: "Pékin", de: "Peking", ru: "Пекин", ar: "بكين" },
      tag: {
        en: "Imperial capital", es: "Capital imperial", ja: "皇帝の都", ko: "황제의 도시",
        fr: "Capitale impériale", de: "Kaiserliche Hauptstadt", ru: "Императорская столица", ar: "العاصمة الإمبراطورية"
      },
      intro: {
        en: "Emperors, hutongs and the Great Wall — three thousand years of history in one city.",
        es: "Emperadores, hutongs y la Gran Muralla: tres mil años de historia en una sola ciudad.",
        ja: "皇帝、胡同、万里の長城。三千年の歴史が一つの街に。",
        ko: "황제, 후퉁, 만리장성 — 삼천 년의 역사가 한 도시에.",
        fr: "Empereurs, hutongs et Grande Muraille : trois mille ans d'histoire dans une seule ville.",
        de: "Kaiser, Hutongs und die Große Mauer – 3.000 Jahre Geschichte in einer Stadt.",
        ru: "Императоры, хутуны и Великая стена — три тысячи лет истории в одном городе.",
        ar: "أباطرة وأزقة هوتونغ وسور عظيم: ثلاثة آلاف عام من التاريخ في مدينة واحدة."
      },
      kind: "palace",
      palette: "dawn",
      attractions: [
        {
          id: "forbidden-city",
          zh: "故宫",
          name: { en: "Forbidden City", es: "Ciudad Prohibida", ja: "故宮", ko: "자금성", fr: "Cité interdite", de: "Verbotene Stadt", ru: "Запретный город", ar: "المدينة المحرمة" },
          kind: "palace",
          palette: "gold",
          hours: 3,
          ticket: "¥60",
          blurb: {
            en: "The world's largest palace complex: 980 buildings behind vermilion walls.",
            es: "El mayor complejo palaciego del mundo: 980 edificios tras muros bermellón.",
            ja: "世界最大の宮殿群。朱色の壁の向こうに980棟の建物が並ぶ。",
            ko: "세계에서 가장 큰 궁궐 단지. 주홍색 담장 안에 980채의 건물이 있습니다.",
            fr: "Le plus grand complexe palatin du monde : 980 bâtiments derrière des murs vermillon.",
            de: "Der größte Palastkomplex der Welt: 980 Gebäude hinter zinnoberroten Mauern.",
            ru: "Крупнейший дворцовый комплекс мира: 980 построек за киноварными стенами.",
            ar: "أكبر مجمع قصور في العالم: 980 مبنى خلف جدران قرمزية."
          }
        },
        {
          id: "mutianyu",
          zh: "慕田峪长城",
          name: { en: "Mutianyu Great Wall", es: "Gran Muralla de Mutianyu", ja: "慕田峪長城", ko: "무톈위 만리장성", fr: "Grande Muraille de Mutianyu", de: "Mutianyu-Mauer", ru: "Великая стена Мутянью", ar: "سور الصين العظيم في موتيانيو" },
          kind: "wall",
          palette: "jade",
          hours: 4,
          ticket: "¥40",
          blurb: {
            en: "The best-restored, least-crowded section — ride a toboggan back down.",
            es: "El tramo mejor restaurado y menos concurrido; baja en trineo.",
            ja: "最も整備され、比較的空いている区間。帰りはトボガンで下れる。",
            ko: "가장 잘 복원되고 덜 붐비는 구간. 내려올 때 슬라이드로 탈 수 있어요.",
            fr: "Le tronçon le mieux restauré et le moins bondé — redescendez en luge.",
            de: "Der am besten restaurierte, am wenigsten überlaufene Abschnitt – zurück mit der Rodelbahn.",
            ru: "Самый отреставрированный и малолюдный участок — спуск на тобоггане.",
            ar: "الجزء الأكثر ترميمًا والأقل ازدحامًا، ويمكن النزول بالزلاجة."
          }
        },
        {
          id: "temple-of-heaven",
          zh: "天坛",
          name: { en: "Temple of Heaven", es: "Templo del Cielo", ja: "天壇", ko: "천단", fr: "Temple du Ciel", de: "Himmelstempel", ru: "Храм Неба", ar: "معبد السماء" },
          kind: "pagoda",
          palette: "mist",
          hours: 2,
          ticket: "¥34",
          blurb: {
            en: "A blue-roofed Ming altar where emperors prayed for good harvests.",
            es: "Un altar Ming de tejado azul donde los emperadores rezaban por las cosechas.",
            ja: "皇帝が五穀豊穣を祈った、青い屋根の明の祭壇。",
            ko: "황제가 풍년을 기원하던 푸른 지붕의 명나라 제단.",
            fr: "Un autel Ming au toit bleu où les empereurs priaient pour de bonnes récoltes.",
            de: "Ein Ming-Altar mit blauem Dach, an dem Kaiser für gute Ernten beteten.",
            ru: "Минский алтарь с синей крышей, где императоры молились об урожае.",
            ar: "مذبح من عهد مينغ بسقف أزرق كان الأباطرة يصلّون فيه من أجل المحاصيل."
          }
        }
      ],
      route: [
        { stops: [{ id: "forbidden-city", hours: 3, transport: "walk" }, { id: "temple-of-heaven", hours: 2, transport: "metro" }] },
        { stops: [{ id: "mutianyu", hours: 4, transport: "taxi" }] }
      ],
      hotels: [
        { name: "The Peninsula Beijing", zh: "王府半岛酒店", area: "Wangfujing", areaZh: "王府井", stars: 5, price: "¥1,600", tags: ["foreign", "metro"] },
        { name: "Beijing Hotel NUO", zh: "北京饭店诺金", area: "East Chang'an Ave", areaZh: "东长安街", stars: 5, price: "¥1,100", tags: ["foreign", "metro"] }
      ]
    },

    {
      id: "shanghai",
      zh: "上海",
      name: { en: "Shanghai", es: "Shanghái", ja: "上海", ko: "상하이", fr: "Shanghai", de: "Shanghai", ru: "Шанхай", ar: "شنغهاي" },
      tag: {
        en: "Skyline & lanes", es: "Rascacielos y callejones", ja: "摩天楼と路地", ko: "스카이라인과 골목",
        fr: "Gratte-ciel et ruelles", de: "Skyline & Gassen", ru: "Небоскрёбы и переулки", ar: "أبراج وأزقة"
      },
      intro: {
        en: "Art-deco waterfront, a futuristic skyline and leafy lanes of the old French Concession.",
        es: "Un paseo marítimo art déco, rascacielos futuristas y calles arboladas de la antigua concesión francesa.",
        ja: "アールデコの外灘、未来的な摩天楼、旧フランス租界の緑豊かな街路。",
        ko: "아르데코 해안가, 미래적인 스카이라인, 옛 프랑스 조계의 가로수 골목.",
        fr: "Front de mer Art déco, gratte-ciel futuristes et ruelles arborées de l'ancienne concession française.",
        de: "Art-déco-Ufer, futuristische Skyline und grüne Gassen der ehemaligen französischen Konzession.",
        ru: "Ар-деко набережная, футуристические небоскрёбы и зелёные переулки бывшей Французской концессии.",
        ar: "واجهة بحرية بطراز آرت ديكو وأبراج مستقبلية وأزقة خضراء في الامتياز الفرنسي السابق."
      },
      kind: "skyline",
      palette: "night",
      attractions: [
        {
          id: "the-bund",
          zh: "外滩",
          name: { en: "The Bund", es: "El Bund", ja: "外灘", ko: "와이탄", fr: "Le Bund", de: "Der Bund", ru: "Бунд", ar: "البوند" },
          kind: "skyline",
          palette: "dusk",
          hours: 2,
          ticket: "free",
          blurb: {
            en: "A mile of colonial banks facing the neon towers of Lujiazui.",
            es: "Un kilómetro de bancos coloniales frente a las torres de neón de Lujiazui.",
            ja: "ルージュアズイのネオンを望む、1マイルの歴史的銀行街。",
            ko: "루자쭈이의 네온 타워를 마주한 1마일의 식민지 시대 은행 거리.",
            fr: "Un mile de banques coloniales face aux tours de néon de Lujiazui.",
            de: "Eine Meile kolonialer Banken gegenüber den Neon-Türmen von Lujiazui.",
            ru: "Миля колониальных банков напротив неоновых башен Луцзяцзуй.",
            ar: "ميل من المصارف الاستعمارية في مواجهة أبراج لوجيازوي المضيئة."
          }
        },
        {
          id: "yu-garden",
          zh: "豫园",
          name: { en: "Yu Garden", es: "Jardín Yu", ja: "豫園", ko: "위위안", fr: "Jardin Yu", de: "Yu-Garten", ru: "Сад Юй", ar: "حديقة يو" },
          kind: "garden",
          palette: "jade",
          hours: 1.5,
          ticket: "¥40",
          blurb: {
            en: "A Ming-dynasty garden of rockeries, koi ponds and zigzag bridges.",
            es: "Un jardín Ming con rocallas, estanques de carpas y puentes en zigzag.",
            ja: "築山、鯉の池、九曲橋がある明時代の庭園。",
            ko: "기암과 잉어 연못, 지그재그 다리가 있는 명나라 정원.",
            fr: "Un jardin Ming avec rocailles, bassins à carpes et ponts en zigzag.",
            de: "Ein Ming-Garten mit Felsgrotten, Koi-Teichen und Zickzack-Brücken.",
            ru: "Минский сад со скалами, прудами с карпами и зигзагообразными мостами.",
            ar: "حديقة من عهد مينغ بصخور وبِرَك أسماك وجسور متعرجة."
          }
        },
        {
          id: "shanghai-museum",
          zh: "上海博物馆",
          name: { en: "Shanghai Museum", es: "Museo de Shanghái", ja: "上海博物館", ko: "상하이 박물관", fr: "Musée de Shanghai", de: "Shanghai-Museum", ru: "Шанхайский музей", ar: "متحف شنغهاي" },
          kind: "palace",
          palette: "mist",
          hours: 2,
          ticket: "free",
          blurb: {
            en: "Bronzes, ceramics and calligraphy in a building shaped like an ancient cauldron.",
            es: "Bronces, cerámicas y caligrafía en un edificio con forma de caldero antiguo.",
            ja: "古代の鼎の形をした建物で、青銅器・陶磁器・書を展示。",
            ko: "고대 솥 모양의 건물에서 청동기, 도자기, 서예를 감상하세요.",
            fr: "Bronzes, céramiques et calligraphie dans un bâtiment en forme de chaudron antique.",
            de: "Bronzen, Keramik und Kalligrafie in einem Gebäude in Form eines antiken Kessels.",
            ru: "Бронза, керамика и каллиграфия в здании в форме древнего котла.",
            ar: "برونزيات وخزف وخط صيني في مبنى على شكل قدر قديم."
          }
        }
      ],
      route: [
        { stops: [{ id: "the-bund", hours: 2, transport: "walk" }, { id: "yu-garden", hours: 1.5, transport: "walk" }, { id: "shanghai-museum", hours: 2, transport: "metro" }] }
      ],
      hotels: [
        { name: "Fairmont Peace Hotel", zh: "和平饭店", area: "The Bund", areaZh: "外滩", stars: 5, price: "¥1,500", tags: ["foreign", "metro"] },
        { name: "Campanile Shanghai Bund", zh: "康铂上海外滩酒店", area: "The Bund", areaZh: "外滩", stars: 3, price: "¥450", tags: ["foreign", "metro"] }
      ]
    },

    {
      id: "xian",
      zh: "西安",
      name: { en: "Xi'an", es: "Xi'an", ja: "西安", ko: "시안", fr: "Xi'an", de: "Xi'an", ru: "Сиань", ar: "شيان" },
      tag: {
        en: "Silk Road gateway", es: "Puerta de la Ruta de la Seda", ja: "シルクロードの玄関口", ko: "실크로드의 관문",
        fr: "Porte de la Route de la Soie", de: "Tor zur Seidenstraße", ru: "Ворота Шёлкового пути", ar: "بوابة طريق الحرير"
      },
      intro: {
        en: "The Silk Road's eastern gate, home to the Terracotta Army and a Ming city wall.",
        es: "La puerta oriental de la Ruta de la Seda, con el Ejército de Terracota y una muralla Ming.",
        ja: "シルクロードの東の玄関。兵馬俑と明の城壁の街。",
        ko: "실크로드의 동쪽 관문. 병마용과 명나라 성벽이 있는 도시.",
        fr: "La porte orientale de la Route de la Soie, avec l'Armée de terre cuite et ses remparts Ming.",
        de: "Das östliche Tor der Seidenstraße – mit Terrakotta-Armee und Ming-Stadtmauer.",
        ru: "Восточные ворота Шёлкового пути: Терракотовая армия и минская городская стена.",
        ar: "البوابة الشرقية لطريق الحرير، وفيها جيش التيراكوتا وسور مدينة من عهد مينغ."
      },
      kind: "warriors",
      palette: "dusk",
      attractions: [
        {
          id: "terracotta-army",
          zh: "兵马俑",
          name: { en: "Terracotta Army", es: "Ejército de Terracota", ja: "兵馬俑", ko: "병마용", fr: "Armée de terre cuite", de: "Terrakotta-Armee", ru: "Терракотовая армия", ar: "جيش التيراكوتا" },
          kind: "warriors",
          palette: "earth",
          hours: 3,
          ticket: "¥120",
          blurb: {
            en: "8,000 life-size soldiers guarding the First Emperor's tomb since 210 BC.",
            es: "8.000 soldados de tamaño natural que custodian la tumba del Primer Emperador desde el 210 a. C.",
            ja: "紀元前210年から始皇帝の陵墓を守る、等身大の兵士8,000体。",
            ko: "기원전 210년부터 진시황릉을 지키는 실물 크기 병사 8,000명.",
            fr: "8 000 soldats grandeur nature gardant le tombeau du Premier Empereur depuis 210 av. J.-C.",
            de: "8.000 lebensgroße Soldaten, die seit 210 v. Chr. das Grab des Ersten Kaisers bewachen.",
            ru: "8000 солдат в натуральную величину охраняют гробницу Первого императора с 210 г. до н. э.",
            ar: "8,000 جندي بحجم طبيعي يحرسون مقبرة الإمبراطور الأول منذ 210 ق.م."
          }
        },
        {
          id: "xian-city-wall",
          zh: "西安城墙",
          name: { en: "Xi'an City Wall", es: "Muralla de Xi'an", ja: "西安城壁", ko: "시안 성벽", fr: "Remparts de Xi'an", de: "Stadtmauer von Xi'an", ru: "Городская стена Сианя", ar: "سور مدينة شيان" },
          kind: "wall",
          palette: "dawn",
          hours: 1.5,
          ticket: "¥54",
          blurb: {
            en: "China's most complete Ming city wall — rent a bike for the 14 km loop.",
            es: "La muralla Ming mejor conservada de China: alquila una bici y recorre 14 km.",
            ja: "中国で最も完全な明の城壁。自転車で14kmを一周。",
            ko: "중국에서 가장 온전한 명나라 성벽. 자전거로 14km를 달려 보세요.",
            fr: "Les remparts Ming les mieux conservés de Chine : louez un vélo pour les 14 km.",
            de: "Chinas besterhaltene Ming-Stadtmauer – leihe ein Fahrrad für die 14 km.",
            ru: "Самая сохранившаяся минская стена Китая — возьмите велосипед на 14 км.",
            ar: "أكمل سور مدينة من عهد مينغ في الصين — استأجر دراجة لـ14 كم."
          }
        },
        {
          id: "giant-wild-goose-pagoda",
          zh: "大雁塔",
          name: { en: "Giant Wild Goose Pagoda", es: "Gran Pagoda del Ganso Salvaje", ja: "大雁塔", ko: "대안탑", fr: "Grande Pagode de l'Oie sauvage", de: "Große Wildganspagode", ru: "Пагода Большого гуся", ar: "معبد الإوزة البرية" },
          kind: "pagoda",
          palette: "gold",
          hours: 1.5,
          ticket: "¥50",
          blurb: {
            en: "A 7th-century Buddhist pagoda built to house scriptures from India.",
            es: "Una pagoda budista del siglo VII construida para guardar escrituras de la India.",
            ja: "インドから持ち帰った経典を収めるために建てられた7世紀の仏塔。",
            ko: "인도에서 가져온 경전을 보관하려고 세운 7세기 불탑.",
            fr: "Une pagode bouddhiste du VIIe siècle bâtie pour abriter des textes rapportés d'Inde.",
            de: "Eine buddhistische Pagode aus dem 7. Jahrhundert für Schriften aus Indien.",
            ru: "Буддийская пагода VII века, построенная для священных текстов из Индии.",
            ar: "معبد بوذي من القرن السابع بُني لحفظ نصوص من الهند."
          }
        }
      ],
      route: [
        { stops: [{ id: "xian-city-wall", hours: 1.5, transport: "metro" }, { id: "terracotta-army", hours: 3, transport: "taxi" }, { id: "giant-wild-goose-pagoda", hours: 1.5, transport: "taxi" }] }
      ],
      hotels: [
        { name: "Sofitel Legend People's Grand Hotel", zh: "西安索菲特传奇酒店", area: "Inside the city wall", areaZh: "城墙内", stars: 5, price: "¥1,200", tags: ["foreign", "metro"] },
        { name: "Eastern House Boutique Hotel", zh: "西安东舍精品酒店", area: "Bell Tower", areaZh: "钟楼", stars: 4, price: "¥550", tags: ["foreign", "metro"] }
      ]
    },

    {
      id: "chengdu",
      zh: "成都",
      name: { en: "Chengdu", es: "Chengdú", ja: "成都", ko: "청두", fr: "Chengdu", de: "Chengdu", ru: "Чэнду", ar: "تشنغدو" },
      tag: {
        en: "Pandas & teahouses", es: "Pandas y casas de té", ja: "パンダと茶館", ko: "판다와 찻집",
        fr: "Pandas et maisons de thé", de: "Pandas & Teehäuser", ru: "Панды и чайные", ar: "الباندا ودور الشاي"
      },
      intro: {
        en: "Pandas, teahouses and the slowest, spiciest pace of life in China.",
        es: "Pandas, casas de té y el ritmo de vida más lento y picante de China.",
        ja: "パンダ、茶館、そして中国でいちばんゆったり辛い暮らし。",
        ko: "판다, 찻집, 그리고 중국에서 가장 느긋하고 매운 삶의 속도.",
        fr: "Pandas, maisons de thé et le rythme de vie le plus lent et épicé de Chine.",
        de: "Pandas, Teehäuser und der langsamste, schärfste Lebensrhythmus Chinas.",
        ru: "Панды, чайные и самый неспешный и острый ритм жизни в Китае.",
        ar: "باندا ودور شاي وأبطأ إيقاع حياة وأكثره حرارة في الصين."
      },
      kind: "panda",
      palette: "jade",
      attractions: [
        {
          id: "panda-base",
          zh: "大熊猫基地",
          name: { en: "Panda Base", es: "Base de los Pandas", ja: "パンダ基地", ko: "판다 기지", fr: "Base des pandas", de: "Panda-Basis", ru: "База панд", ar: "قاعدة الباندا" },
          kind: "panda",
          palette: "jade",
          hours: 2.5,
          ticket: "¥55",
          blurb: {
            en: "See dozens of giant pandas at breakfast, when they're most active.",
            es: "Ve decenas de pandas gigantes en el desayuno, cuando están más activos.",
            ja: "朝食時のパンダたち。いちばん活発な時間に会える。",
            ko: "아침 식사 시간, 가장 활발한 판다들을 만나 보세요.",
            fr: "Voyez des dizaines de pandas géants au petit-déjeuner, quand ils sont les plus actifs.",
            de: "Erlebe Dutzende Große Pandas beim Frühstück, wenn sie am aktivsten sind.",
            ru: "Понаблюдайте за десятками больших панд за завтраком, когда они активнее всего.",
            ar: "شاهد عشرات الباندا العملاقة وقت الإفطار حين تكون أنشط."
          }
        },
        {
          id: "kuanzhai-alley",
          zh: "宽窄巷子",
          name: { en: "Kuanzhai Alley", es: "Callejón Kuanzhai", ja: "寛窄巷子", ko: "콴자이 골목", fr: "Ruelles Kuanzhai", de: "Kuanzhai-Gassen", ru: "Переулки Куаньчжай", ar: "أزقة كوانتشاي" },
          kind: "lanes",
          palette: "dawn",
          hours: 1.5,
          ticket: "free",
          blurb: {
            en: "Three restored Qing alleys of teahouses, snacks and ear-cleaning stalls.",
            es: "Tres callejones Qing restaurados con casas de té, aperitivos y puestos de limpieza de oídos.",
            ja: "清代の路地3本。茶館、小吃、耳かき屋台が並ぶ。",
            ko: "찻집과 간식, 귀 청소 노점이 있는 복원된 청나라 골목 3곳.",
            fr: "Trois ruelles Qing restaurées : maisons de thé, snacks et nettoyage d'oreilles.",
            de: "Drei restaurierte Qing-Gassen mit Teehäusern, Snacks und Ohrreinigungs-Ständen.",
            ru: "Три отреставрированных переулка эпохи Цин: чайные, закуски и чистка ушей.",
            ar: "ثلاثة أزقة من عهد تشينغ للشاي والوجبات الخفيفة وتنظيف الأذن."
          }
        },
        {
          id: "wuhou-shrine",
          zh: "武侯祠",
          name: { en: "Wuhou Shrine", es: "Templo de Wuhou", ja: "武侯祠", ko: "우허우 사", fr: "Temple Wuhou", de: "Wuhou-Tempel", ru: "Храм Ухоу", ar: "ضريح وو هو" },
          kind: "palace",
          palette: "jade",
          hours: 1,
          ticket: "¥50",
          blurb: {
            en: "A red-walled shrine to the Three Kingdoms hero Zhuge Liang, wrapped in bamboo.",
            es: "Un santuario de muros rojos dedicado a Zhuge Liang, héroe de los Tres Reinos, entre bambúes.",
            ja: "竹林に囲まれた、三国志の英雄・諸葛亮を祀る赤い壁の祠。",
            ko: "대나무에 둘러싸인 붉은 담장의 삼국지 영웅 제갈량 사당.",
            fr: "Un sanctuaire aux murs rouges dédié à Zhuge Liang, héros des Trois Royaumes, entouré de bambous.",
            de: "Ein rot ummauerter Schrein für den Drei-Reiche-Helden Zhuge Liang, umgeben von Bambus.",
            ru: "Святилище с красными стенами в честь героя Троецарствия Чжугэ Ляна, в бамбуке.",
            ar: "ضريح بجدران حمراء للبطل تشوغه ليانغ من عصر الممالك الثلاث، بين الخيزران."
          }
        }
      ],
      route: [
        { stops: [{ id: "panda-base", hours: 2.5, transport: "taxi" }, { id: "kuanzhai-alley", hours: 1.5, transport: "taxi" }, { id: "wuhou-shrine", hours: 1, transport: "walk" }] }
      ],
      hotels: [
        { name: "The Temple House", zh: "博舍", area: "Taikoo Li", areaZh: "太古里", stars: 5, price: "¥1,800", tags: ["foreign", "metro"] },
        { name: "Chengdu Flipflop Hostel", zh: "成都拖板鞋青年旅舍", area: "Chunxi Road", areaZh: "春熙路", stars: 2, price: "¥260", tags: ["foreign", "metro"] }
      ]
    },

    {
      id: "guilin",
      zh: "桂林",
      name: { en: "Guilin", es: "Guilin", ja: "桂林", ko: "구이린", fr: "Guilin", de: "Guilin", ru: "Гуйлинь", ar: "قويلين" },
      tag: {
        en: "Karst river country", es: "País de ríos kársticos", ja: "カルストの水辺", ko: "카르스트 강의 고장",
        fr: "Pays des rivières karstiques", de: "Karstfluss-Land", ru: "Край карстовых рек", ar: "بلد الأنهار الكارستية"
      },
      intro: {
        en: "Karst peaks, rice terraces and the Li River — China's most painted landscape.",
        es: "Picos kársticos, terrazas de arroz y el río Li: el paisaje más pintado de China.",
        ja: "カルストの峰、棚田、漓江。中国で最も絵になる風景。",
        ko: "카르스트 봉우리, 계단식 논, 리강 — 중국에서 가장 그림 같은 풍경.",
        fr: "Pics karstiques, rizières et rivière Li : le paysage le plus peint de Chine.",
        de: "Karstgipfel, Reisterrassen und der Li-Fluss – Chinas meistgemalte Landschaft.",
        ru: "Карстовые пики, рисовые террасы и река Ли — самый живописный пейзаж Китая.",
        ar: "قمم كارستية ومدرجات أرز ونهر لي — أكثر مناظر الصين رسمًا."
      },
      kind: "water",
      palette: "dawn",
      attractions: [
        {
          id: "li-river",
          zh: "漓江",
          name: { en: "Li River", es: "Río Li", ja: "漓江", ko: "리강", fr: "Rivière Li", de: "Li-Fluss", ru: "Река Ли", ar: "نهر لي" },
          kind: "water",
          palette: "mist",
          hours: 4,
          ticket: "¥210",
          blurb: {
            en: "A four-hour cruise past karst peaks and water buffalo — the scene on the ¥20 note.",
            es: "Un crucero de cuatro horas entre picos kársticos y búfalos: el paisaje del billete de 20 yuanes.",
            ja: "カルストの峰と水牛を眺める4時間の川下り。20元札の風景。",
            ko: "카르스트 봉우리와 물소를 지나는 4시간 유람선. 20위안 지폐의 풍경.",
            fr: "Une croisière de quatre heures entre pics karstiques et buffles — le paysage du billet de 20 yuans.",
            de: "Eine vierstündige Kreuzfahrt an Karstgipfeln und Wasserbüffeln vorbei – die Szene auf dem 20-Yuan-Schein.",
            ru: "Четырёхчасовой круиз среди карстовых пиков и буйволов — пейзаж с банкноты в 20 юаней.",
            ar: "رحلة نهرية أربع ساعات بين قمم كارستية وجواميس ماء — المشهد على ورقة 20 يوان."
          }
        },
        {
          id: "longji-terraces",
          zh: "龙脊梯田",
          name: { en: "Longji Rice Terraces", es: "Terrazas de arroz de Longji", ja: "龍脊棚田", ko: "룽지 계단식 논", fr: "Rizières de Longji", de: "Longji-Reisterrassen", ru: "Рисовые террасы Лунцзи", ar: "مدرجات لونغجي" },
          kind: "terraces",
          palette: "jade",
          hours: 4,
          ticket: "¥80",
          blurb: {
            en: "Dragon's-back rice terraces carved into the mountains 700 years ago.",
            es: "Terrazas de arroz con forma de lomo de dragón, excavadas hace 700 años.",
            ja: "700年前に山に刻まれた龍の背のような棚田。",
            ko: "700년 전 산을 깎아 만든 용의 등 같은 계단식 논.",
            fr: "Des rizières en dos de dragon sculptées dans la montagne il y a 700 ans.",
            de: "Drachenrücken-Reisterrassen, vor 700 Jahren in die Berge geschnitten.",
            ru: "Рисовые террасы «спина дракона», вырубленные в горах 700 лет назад.",
            ar: "مدرجات أرز على شكل ظهر التنين نُحتت في الجبال قبل 700 عام."
          }
        },
        {
          id: "west-street",
          zh: "阳朔西街",
          name: { en: "West Street", es: "Calle Oeste", ja: "西街", ko: "시제", fr: "Rue de l'Ouest", de: "Weststraße", ru: "Западная улица", ar: "شارع الغرب" },
          kind: "lanes",
          palette: "dusk",
          hours: 1.5,
          ticket: "free",
          blurb: {
            en: "Yangshuo's backpacker strip — bars, cafés and souvenir stalls after a day on the river.",
            es: "La calle mochilera de Yangshuo: bares, cafés y recuerdos tras un día en el río.",
            ja: "陽朔のバックパッカー街。川下りのあとはバー、カフェ、土産物。",
            ko: "양숴의 배낭여행자 거리. 강에서 하루를 보낸 뒤 바와 카페, 기념품.",
            fr: "La rue des backpackers de Yangshuo : bars, cafés et souvenirs après une journée sur la rivière.",
            de: "Yangshuos Backpacker-Meile – Bars, Cafés und Souvenirs nach einem Tag auf dem Fluss.",
            ru: "Тусовочная улица Яншо: бары, кафе и сувениры после дня на реке.",
            ar: "شارع المسافرين في يانغشو: حانات ومقاهٍ وبازارات تذكارات بعد يوم على النهر."
          }
        }
      ],
      route: [
        { stops: [{ id: "li-river", hours: 4, transport: "taxi" }, { id: "west-street", hours: 1.5, transport: "walk" }] },
        { stops: [{ id: "longji-terraces", hours: 4, transport: "taxi" }] }
      ],
      hotels: [
        { name: "Shangri-La Guilin", zh: "桂林香格里拉", area: "Li River bank", areaZh: "漓江边", stars: 5, price: "¥800", tags: ["foreign", "metro"] },
        { name: "Guilin Bravo Hotel", zh: "桂林宾馆", area: "Rong Lake", areaZh: "榕湖", stars: 4, price: "¥380", tags: ["foreign", "metro"] }
      ]
    },

    {
      id: "hangzhou",
      zh: "杭州",
      name: { en: "Hangzhou", es: "Hangzhou", ja: "杭州", ko: "항저우", fr: "Hangzhou", de: "Hangzhou", ru: "Ханчжоу", ar: "هانغتشو" },
      tag: {
        en: "Lake & tea hills", es: "Lago y colinas de té", ja: "湖と茶畑", ko: "호수와 차밭",
        fr: "Lac et collines de thé", de: "See & Teehügel", ru: "Озеро и чайные холмы", ar: "بحيرة وتلال شاي"
      },
      intro: {
        en: "A poet's lake, Buddhist temples and tea hills an hour from Shanghai.",
        es: "El lago de los poetas, templos budistas y colinas de té a una hora de Shanghái.",
        ja: "詩人の湖、仏教寺院、茶畑。上海から1時間。",
        ko: "시인의 호수, 불교 사원, 차밭. 상하이에서 한 시간.",
        fr: "Le lac des poètes, des temples bouddhistes et des collines de thé à une heure de Shanghai.",
        de: "Der See der Dichter, buddhistische Tempel und Teehügel, eine Stunde von Shanghai.",
        ru: "Озеро поэтов, буддийские храмы и чайные холмы в часе от Шанхая.",
        ar: "بحيرة الشعراء ومعابد بوذية وتلال شاي على بعد ساعة من شنغهاي."
      },
      kind: "lake",
      palette: "jade",
      attractions: [
        {
          id: "west-lake",
          zh: "西湖",
          name: { en: "West Lake", es: "Lago del Oeste", ja: "西湖", ko: "서호", fr: "Lac de l'Ouest", de: "Westsee", ru: "Западное озеро", ar: "بحيرة الغرب" },
          kind: "lake",
          palette: "dawn",
          hours: 2.5,
          ticket: "free",
          blurb: {
            en: "A UNESCO lake of causeways, pagodas and misty hills, best at sunrise.",
            es: "Un lago UNESCO con calzadas, pagodas y colinas brumosas; mejor al amanecer.",
            ja: "遊歩道、塔、霧の山々が続く世界遺産の湖。日の出がいちばん。",
            ko: "제방과 탑, 안개 낀 산이 어우러진 유네스코 호수. 일출이 가장 아름다워요.",
            fr: "Un lac UNESCO de chaussées, pagodes et collines brumeuses, idéal au lever du jour.",
            de: "Ein UNESCO-See mit Dämmen, Pagoden und nebligen Hügeln – am schönsten bei Sonnenaufgang.",
            ru: "Озеро ЮНЕСКО с дамбами, пагодами и туманными холмами — лучше на рассвете.",
            ar: "بحيرة في قائمة اليونسكو بجسور ومعابد وتلال ضبابية، وأجملها عند الشروق."
          }
        },
        {
          id: "lingyin-temple",
          zh: "灵隐寺",
          name: { en: "Lingyin Temple", es: "Templo Lingyin", ja: "霊隠寺", ko: "링인사", fr: "Temple Lingyin", de: "Lingyin-Tempel", ru: "Храм Линъинь", ar: "معبد لينغين" },
          kind: "pagoda",
          palette: "jade",
          hours: 2,
          ticket: "¥75",
          blurb: {
            en: "One of China's oldest Buddhist temples, with 300+ stone carvings in the cliffs.",
            es: "Uno de los templos budistas más antiguos de China, con más de 300 tallas rupestres.",
            ja: "中国最古の仏教寺院のひとつ。岩壁に300以上の石像。",
            ko: "중국에서 가장 오래된 불교 사원 중 하나. 절벽에 300개가 넘는 석각.",
            fr: "L'un des plus anciens temples bouddhistes de Chine, avec plus de 300 sculptures rupestres.",
            de: "Einer der ältesten buddhistischen Tempel Chinas, mit über 300 Felsreliefs.",
            ru: "Один из старейших буддийских храмов Китая с более чем 300 наскальными изображениями.",
            ar: "من أقدم المعابد البوذية في الصين، وفيه أكثر من 300 نقش صخري."
          }
        },
        {
          id: "longjing-tea",
          zh: "龙井茶园",
          name: { en: "Longjing Tea Village", es: "Aldea de té Longjing", ja: "龍井茶園", ko: "룽징 차밭", fr: "Village du thé Longjing", de: "Longjing-Teedorf", ru: "Чайная деревня Лунцзин", ar: "قرية شاي لونغجينغ" },
          kind: "terraces",
          palette: "gold",
          hours: 1.5,
          ticket: "free",
          blurb: {
            en: "Hillside tea terraces where Dragon Well tea has been picked for 1,200 years.",
            es: "Terrazas de té donde se recoge el té Longjing desde hace 1.200 años.",
            ja: "1200年前から龍井茶を摘む、丘の茶畑。",
            ko: "1,200년 동안 룽징차를 따 온 언덕의 차밭.",
            fr: "Des terrasses de thé où l'on cueille le Longjing depuis 1 200 ans.",
            de: "Tee-Terrassen, auf denen seit 1.200 Jahren Longjing-Tee gepflückt wird.",
            ru: "Чайные террасы, где собирают Лунцзин уже 1200 лет.",
            ar: "مدرجات شاي على التلال يُجمع منها شاي لونغجينغ منذ 1200 عام."
          }
        }
      ],
      route: [
        { stops: [{ id: "west-lake", hours: 2.5, transport: "walk" }, { id: "lingyin-temple", hours: 2, transport: "taxi" }, { id: "longjing-tea", hours: 1.5, transport: "taxi" }] }
      ],
      hotels: [
        { name: "Four Seasons Hotel Hangzhou at West Lake", zh: "杭州西子湖四季酒店", area: "West Lake", areaZh: "西湖", stars: 5, price: "¥2,500", tags: ["foreign"] },
        { name: "Zhejiang Xizi Hotel", zh: "浙江西子宾馆", area: "West Lake", areaZh: "西湖", stars: 4, price: "¥800", tags: ["foreign"] }
      ]
    }
  ];

  window.HELLO_CHINA_CITIES = { cities: CITIES };
})();
