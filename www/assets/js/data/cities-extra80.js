/* Jingdezhen expansion: five text-first attractions with pending photos. */
(function () {
  "use strict";
  var city = (window.HELLO_CHINA_CITIES && window.HELLO_CHINA_CITIES.cities || []).filter(function (c) {
    return c.id === "jingdezhen";
  })[0];
  if (!city) return;

  city.attractions.push(
    {
      id: "china-ceramic-museum", zh: "中国陶瓷博物馆", kind: "palace", palette: "mist", hours: 2, ticket: "free", photos: [], photosPending: true,
      name: { en: "China Ceramic Museum", es: "Museo de la Cerámica de China", ja: "中国陶磁博物館", ko: "중국 도자기 박물관", fr: "Musée chinois de la céramique", de: "China-Keramikmuseum", ru: "Музей керамики Китая", ar: "متحف السيراميك الصيني" },
      blurb: {
        en: "A national museum of Chinese ceramics, traceable from Neolithic pottery to Jingdezhen imperial porcelain.",
        es: "Un museo nacional de cerámica china, desde la alfarería neolítica hasta la porcelana imperial de Jingdezhen.",
        ja: "中国陶磁の国立博物館。新石器土器から景徳鎮の官窯磁器までたどれます。",
        ko: "중국 도자기 국립 박물관. 신석기 토기부터 징더전 관요 자기까지 살펴볼 수 있습니다.",
        fr: "Un musée national de la céramique chinoise, de la poterie néolithique à la porcelaine impériale de Jingdezhen.",
        de: "Ein nationales Museum chinesischer Keramik von neolithischer Töpferei bis zu Jingdezhens Kaiserporzellan.",
        ru: "Национальный музей китайской керамики от неолитической глиняной посуды до императорского фарфора Цзиндэчжэня.",
        ar: "متحف وطني للسيراميك الصيني من فخار العصر الحجري الحديث إلى خزف جينغدتشن الإمبراطوري."
      }
    },
    {
      id: "sanbao-valley", zh: "三宝国际瓷谷", kind: "lane", palette: "jade", hours: 2, ticket: "free", photos: [], photosPending: true,
      name: { en: "Sanbao International Ceramic Valley", es: "Valle Internacional de Cerámica de Sanbao", ja: "三宝国際瓷谷", ko: "싼바오 국제 도자 계곡", fr: "Vallée internationale de la céramique de Sanbao", de: "Sanbao Internationales Keramik-Tal", ru: "Международная керамическая долина Саньбао", ar: "وادي سانباو الدولي للسيراميك" },
      blurb: {
        en: "A valley of ceramic studios, galleries, cafés and guesthouses where artists work and sell contemporary porcelain.",
        es: "Un valle de estudios cerámicos, galerías, cafés y casas de huéspedes donde artistas trabajan y venden porcelana contemporánea.",
        ja: "陶芸スタジオ、ギャラリー、カフェ、ゲストハウスが並ぶ谷。現代磁器を制作・販売しています。",
        ko: "도자기 스튜디오, 갤러리, 카페, 게스트하우스가 있는 계곡. 예술가들이 현대 도자기를 만들고 판매합니다.",
        fr: "Une vallée d'ateliers de céramique, galeries, cafés et maisons d'hôtes où les artistes travaillent et vendent de la porcelaine contemporaine.",
        de: "Ein Tal mit Keramikwerkstätten, Galerien, Cafés und Pensionen, in denen Künstler zeitgenössisches Porzellan schaffen und verkaufen.",
        ru: "Долина керамических мастерских, галерей, кафе и гостевых домов, где художники создают и продают современный фарфор.",
        ar: "وادٍ من ورش السيراميك والمعارض والمقاهي وبيوت الضيافة حيث يعمل الفنانون ويبيعون الخزف المعاصر."
      }
    },
    {
      id: "taoyangli", zh: "陶阳里", kind: "lane", palette: "clay", hours: 1.5, ticket: "free", photos: [], photosPending: true,
      name: { en: "Taoyangli", es: "Taoyangli", ja: "陶陽里", ko: "타오양리", fr: "Taoyangli", de: "Taoyangli", ru: "Таоянли", ar: "تاويانغلي" },
      blurb: {
        en: "A heritage district of old kilns, ceramic workshops, lane houses and museums around the imperial kiln site.",
        es: "Un distrito patrimonial de hornos antiguos, talleres cerámicos, casas y museos alrededor del sitio del horno imperial.",
        ja: "御窯跡周辺の遺産地区。古窯、陶芸工房、路地家屋、博物館があります。",
        ko: "관요 유적 주변의 유산 지구. 옛 가마, 도자기 공방, 골목집, 박물관이 있습니다.",
        fr: "Un quartier patrimonial de vieux fours, ateliers, maisons de ruelles et musées autour du site du four impérial.",
        de: "Ein Denkmalviertel mit alten Brennöfen, Keramikwerkstätten, Gassenhäusern und Museen rund um den kaiserlichen Ofen.",
        ru: "Исторический квартал старых печей, керамических мастерских, домов и музеев вокруг императорской печи.",
        ar: "حي تراثي بأفران قديمة وورش سيراميك وبيوت أزقة ومتاحف حول موقع الفرن الإمبراطوري."
      }
    },
    {
      id: "longzhu-pavilion", zh: "龙珠阁", kind: "palace", palette: "clay", hours: 1, ticket: "free", photos: [], photosPending: true,
      name: { en: "Longzhu Pavilion", es: "Pabellón Longzhu", ja: "龍珠閣", ko: "룽주각", fr: "Pavillon Longzhu", de: "Longzhu-Pavillon", ru: "Павильон Лунчжу", ar: "جناح لونغجو" },
      blurb: {
        en: "A landmark pavilion on the imperial kiln hill, with porcelain exhibits and views over the old ceramic quarter.",
        es: "Un pabellón emblemático en la colina del horno imperial, con exposiciones de porcelana y vistas al antiguo barrio cerámico.",
        ja: "御窯の丘の象徴的な楼閣。磁器展示と旧陶芸地区の眺めがあります。",
        ko: "관요 언덕의 상징적 누각. 도자기 전시와 옛 도자 지구 전망이 있습니다.",
        fr: "Un pavillon emblématique sur la colline du four impérial, avec expositions de porcelaine et vues sur le vieux quartier céramique.",
        de: "Ein Wahrzeichen auf dem Hügel des kaiserlichen Ofens mit Porzellanausstellungen und Blick auf das alte Keramikviertel.",
        ru: "Знаковый павильон на холме императорской печи с выставкой фарфора и видом на старый керамический квартал.",
        ar: "جناح بارز على تل الفرن الإمبراطوري بمعروضات خزف وإطلالات على حي السيراميك القديم."
      }
    },
    {
      id: "gaoling-village", zh: "高岭·中国村", kind: "lane", palette: "jade", hours: 2.5, ticket: "¥60", photos: [], photosPending: true,
      name: { en: "Gaoling China Village", es: "Aldea China de Gaoling", ja: "高嶺・中国村", ko: "가오링 차이나 빌리지", fr: "Village chinois de Gaoling", de: "Gaoling China-Dorf", ru: "Китайская деревня Гаолин", ar: "قرية غاولينغ الصينية" },
      blurb: {
        en: "A pastoral village near the historic kaolin mines, with tea fields, rice paddies and ceramic heritage displays.",
        es: "Una aldea pastoral cerca de las históricas minas de caolín, con campos de té, arrozales y exposiciones cerámicas.",
        ja: "古いカオリン鉱山近くの田園の村。茶畑、田んぼ、陶磁遺産展示があります。",
        ko: "옛 고령토 광산 근처의 전원 마을. 찻밭, 논, 도자 유산 전시가 있습니다.",
        fr: "Un village pastoral près des mines historiques de kaolin, avec champs de thé, rizières et expositions céramiques.",
        de: "Ein ländliches Dorf bei den historischen Kaolinminen mit Teefeldern, Reisfeldern und Keramikerbe-Ausstellungen.",
        ru: "Деревенское поселение у исторических каолиновых рудников с чайными полями, рисовыми чеками и керамическими экспозициями.",
        ar: "قرية ريفية قرب مناجم الكاولين التاريخية بحقول شاي وحقول أرز ومعروضات تراث سيراميك."
      }
    }
  );

  city.route = [
    { stops: [
      { id: "imperial-kiln-museum", hours: 2, transport: "walk" },
      { id: "longzhu-pavilion", hours: 1, transport: "walk" },
      { id: "taoyangli", hours: 1.5, transport: "walk" }
    ] },
    { stops: [
      { id: "ancient-kiln-museum", hours: 2, transport: "taxi" },
      { id: "china-ceramic-museum", hours: 2, transport: "taxi" },
      { id: "taoxichuan", hours: 1.5, transport: "taxi" }
    ] },
    { stops: [
      { id: "sanbao-valley", hours: 2, transport: "taxi" },
      { id: "gaoling-village", hours: 2.5, transport: "taxi" }
    ] },
    { stops: [
      { id: "yaoli-ancient-town", hours: 3, transport: "taxi" },
      { id: "fuliang-county-office", hours: 1.5, transport: "taxi" }
    ] }
  ];
})();
