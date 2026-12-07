/* Six additional Xi'an attractions with source photos from Bing image search. */
(function () {
  "use strict";
  var city = (window.HELLO_CHINA_CITIES && window.HELLO_CHINA_CITIES.cities || []).filter(function (c) {
    return c.id === "xian";
  })[0];
  if (!city) return;

  city.attractions.push(
    {
      id: "shaanxi-history-museum", zh: "陕西历史博物馆", kind: "palace", palette: "mist", hours: 3, ticket: "free", photosPending: true,
      photos: ["/uploads/real/bing-shmuseum-1.jpg"], photoCredit: "Bing Images",
      name: {
        en: "Shaanxi History Museum", es: "Museo de Historia de Shaanxi", ja: "陝西歴史博物館", ko: "산시 역사박물관",
        fr: "Musée d'histoire du Shaanxi", de: "Shaanxi-Geschichtsmuseum", ru: "Музей истории Шэньси", ar: "متحف شنشي للتاريخ"
      },
      blurb: {
        en: "One of China's great museums, with Zhou, Qin, Han and Tang bronzes, ceramics and murals.",
        es: "Uno de los grandes museos de China, con bronces, cerámicas y murales de las dinastías Zhou, Qin, Han y Tang.",
        ja: "中国有数の博物館。周・秦・漢・唐の青銅器、陶磁器、壁画を所蔵します。",
        ko: "중국 최고의 박물관 중 하나로 주·진·한·당의 청동기, 도자기, 벽화를 소장하고 있습니다.",
        fr: "L'un des grands musées de Chine, avec bronzes, céramiques et peintures murales des Zhou, Qin, Han et Tang.",
        de: "Eines der großen Museen Chinas mit Bronzen, Keramik und Wandmalereien aus Zhou, Qin, Han und Tang.",
        ru: "Один из крупнейших музеев Китая: бронза, керамика и росписи эпох Чжоу, Цинь, Хань и Тан.",
        ar: "من أعظم متاحف الصين، يضم برونزيات وخزفاً وجداريات من عصور تشو وتشين وهان وتانغ."
      }
    },
    {
      id: "bell-drum-towers", zh: "钟鼓楼", kind: "tower", palette: "dusk", hours: 1, ticket: "¥50 combo", photosPending: true,
      photos: ["/uploads/real/bing-bell-2.jpg"], photoCredit: "Bing Images",
      name: {
        en: "Bell & Drum Towers", es: "Torres de la Campana y el Tambor", ja: "鐘楼と鼓楼", ko: "종루와 고루",
        fr: "Tours de la Cloche et du Tambour", de: "Glocken- und Trommeltürme", ru: "Колокольня и барабанная башня", ar: "برجا الجرس والطبل"
      },
      blurb: {
        en: "Ming-era timekeepers at the centre of the old city; climb both for rooftop views over the moat and bell.",
        es: "Torres Ming que marcaban el tiempo en el centro de la ciudad vieja; sube a ambas para ver el foso y la campana.",
        ja: "旧市街の中心に残る明代の時報施設。両方に上ると堀と鐘楼の眺めが楽しめます。",
        ko: "옛 도시 중심의 명나라 시계탑. 두 곳에 올라 해자와 종루 전망을 즐기세요.",
        fr: "Tours Ming qui rythmaient la vie de la vieille ville ; montez aux deux pour la vue sur les douves.",
        de: "Mingzeitliche Zeitwächter im Zentrum der Altstadt; beide besteigen für den Blick über Wall und Glocke.",
        ru: "Минские башни в центре старого города; поднимитесь на обе, чтобы увидеть ров и колокол.",
        ar: "برجان من عهد مينغ في وسط المدينة القديمة؛ اصعد إليهما لمشاهدة الخندق والجرس."
      }
    },
    {
      id: "muslim-quarter", zh: "回民街", kind: "lane", palette: "clay", hours: 1.5, ticket: "free", photosPending: true,
      photos: ["/uploads/real/bing-muslim-3.jpg"], photoCredit: "Bing Images",
      name: {
        en: "Muslim Quarter", es: "Barrio Musulmán", ja: "回民街", ko: "후이민 거리",
        fr: "Quartier musulman", de: "Muslimviertel", ru: "Мусульманский квартал", ar: "الحي المسلم"
      },
      blurb: {
        en: "A lively grid of food streets around the Great Mosque, famous for roujiamo, lamb skewers and persimmon cakes.",
        es: "Una animada red de calles gastronómicas junto a la Gran Mezquita, famosa por roujiamo, brochetas de cordero y pasteles de caqui.",
        ja: "大清真寺周辺の活気あるグルメ街。肉夾饃、羊肉串、柿餅で知られます。",
        ko: "대사원 주변의 활기찬 먹자골목. 러우자모, 양꼬치, 감떡으로 유명합니다.",
        fr: "Un réseau animé de rues gourmandes autour de la Grande Mosquée, connu pour le roujiamo et les brochettes d'agneau.",
        de: "Ein lebhaftes Gassennetz rund um die Große Moschee, bekannt für Roujiamo, Lammspieße und Kaki-Gebäck.",
        ru: "Оживлённые улочки с едой вокруг Большой мечети: жоуцзямо, шашлык из баранины и хурмовые лепёшки.",
        ar: "شبكة نابضة من شوارع الطعام حول المسجد الكبير، تشتهر بالروجيامو وأسياخ الخروف وكعك البرسيمون."
      }
    },
    {
      id: "grand-tang-mall", zh: "大唐不夜城", kind: "skyline", palette: "festival", hours: 2, ticket: "free", photosPending: true,
      photos: ["/uploads/real/bing-tang-3.jpg"], photoCredit: "Bing Images",
      name: {
        en: "Grand Tang Mall", es: "Gran Ciudad Tang", ja: "大唐不夜城", ko: "대당불야성",
        fr: "Grande allée Tang", de: "Große Tang-Meile", ru: "Великая улица Тан", ar: "شارع تانغ الكبير"
      },
      blurb: {
        en: "A pedestrian boulevard of Tang-style buildings, street performances and lights, best after dark.",
        es: "Un bulevar peatonal de edificios Tang, espectáculos callejeros y luces, mejor al anochecer.",
        ja: "唐風建築、大道芸、ライトアップが並ぶ歩行者天国。夜がおすすめです。",
        ko: "당나라풍 건물과 거리 공연, 조명이 있는 보행자 거리. 해가 진 뒤가 좋습니다.",
        fr: "Un boulevard piéton de bâtiments Tang, spectacles de rue et lumières, à voir après la tombée de la nuit.",
        de: "Eine Fußgängerallee mit Tang-Architektur, Straßenaufführungen und Lichtern, am besten nach Einbruch der Dunkelheit.",
        ru: "Пешеходный бульвар с постройками в стиле Тан, уличными представлениями и подсветкой; лучше вечером.",
        ar: "شارع للمشاة بمبانٍ على طراز تانغ وعروض شارع وأضواء، والأفضل بعد حلول الظلام."
      }
    },
    {
      id: "huaqing-palace", zh: "华清宫", kind: "palace", palette: "jade", hours: 2.5, ticket: "¥120", photosPending: true,
      photos: ["/uploads/real/bing-huaqing-2.jpg"], photoCredit: "Bing Images",
      name: {
        en: "Huaqing Palace", es: "Palacio Huaqing", ja: "華清宮", ko: "화칭궁",
        fr: "Palais Huaqing", de: "Huaqing-Palast", ru: "Дворец Хуацин", ar: "قصر هوا تشينغ"
      },
      blurb: {
        en: "A Tang imperial hot-spring palace at the foot of Mount Li, paired easily with the Terracotta Army.",
        es: "Un palacio imperial Tang de aguas termales al pie del monte Li, fácil de combinar con los Guerreros de Terracota.",
        ja: "驪山の麓にある唐時代の温泉宮殿。兵馬俑と組み合わせやすいです。",
        ko: "리산 기슭의 당나라 온천 궁궐. 병마용과 함께 둘러보기 좋습니다.",
        fr: "Un palais thermal impérial Tang au pied du mont Li, à combiner avec les guerriers en terre cuite.",
        de: "Ein kaiserlicher Tang-Thermalpalast am Fuß des Li-Bergs, gut mit der Terrakotta-Armee kombinierbar.",
        ru: "Императорский танский термальный дворец у подножия горы Ли; удобно совместить с терракотовой армией.",
        ar: "قصر حمامات ملكي من عهد تانغ عند سفح جبل لي، ويسهل جمعه مع جيش التيراكوتا."
      }
    },
    {
      id: "mount-hua", zh: "华山", kind: "mountain", palette: "stone", hours: 8, ticket: "¥160 + cable", photosPending: true,
      photos: ["/uploads/real/bing-huashan-2.jpg"], photoCredit: "Bing Images",
      name: {
        en: "Mount Hua", es: "Monte Hua", ja: "華山", ko: "화산",
        fr: "Mont Hua", de: "Hua Shan", ru: "Гора Хуа", ar: "جبل هوا"
      },
      blurb: {
        en: "One of China's five sacred Taoist mountains, with dramatic cliffs, plank walks and a full-day hike or cable-car visit.",
        es: "Una de las cinco montañas taoístas sagradas de China, con acantilados, pasarelas y una excursión de día completo.",
        ja: "中国五岳の一つ。切り立った崖と桟道で知られ、一日がかりの登山やロープウェイ観光ができます。",
        ko: "중국 오악 중 하나. 절벽과 잔도로 유명하며 하루 코스 등산이나 케이블카 관광이 가능합니다.",
        fr: "L'une des cinq montagnes taoïstes sacrées de Chine, avec falaises, passerelles et une journée de randonnée ou de téléphérique.",
        de: "Einer der fünf heiligen daoistischen Berge Chinas mit Felswänden, Stegen und einem Tagesausflug per Wanderung oder Seilbahn.",
        ru: "Одна из пяти священных даосских гор Китая: отвесные скалы, дощатые тропы и поход на целый день или подъём по канатной дороге.",
        ar: "أحد الجبال الطاوية الخمسة المقدسة في الصين، بشعاب صخرية وممرات خشبية ورحلة يوم كامل سيراً أو بالتلفريك."
      }
    }
  );

  city.route = [
    { stops: [
      { id: "xian-city-wall", hours: 1.5, transport: "walk" },
      { id: "bell-drum-towers", hours: 1, transport: "walk" },
      { id: "muslim-quarter", hours: 1.5, transport: "walk" },
      { id: "grand-tang-mall", hours: 2, transport: "taxi" }
    ] },
    { stops: [
      { id: "terracotta-army", hours: 3, transport: "taxi" },
      { id: "huaqing-palace", hours: 2.5, transport: "taxi" }
    ] },
    { stops: [
      { id: "shaanxi-history-museum", hours: 3, transport: "metro" },
      { id: "giant-wild-goose-pagoda", hours: 1.5, transport: "walk" }
    ] },
    { stops: [{ id: "mount-hua", hours: 8, transport: "metro" }] }
  ];
})();
