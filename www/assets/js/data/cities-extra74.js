/* Beijing expansion: five text-first attractions with pending photos. */
(function () {
  "use strict";
  var city = (window.HELLO_CHINA_CITIES && window.HELLO_CHINA_CITIES.cities || []).filter(function (c) {
    return c.id === "beijing";
  })[0];
  if (!city) return;

  city.attractions.push(
    {
      id: "yuanmingyuan", zh: "圆明园", kind: "garden", palette: "stone", hours: 3, ticket: "¥25", photos: [], photosPending: true,
      name: { en: "Yuanmingyuan", es: "Yuanmingyuan", ja: "円明園", ko: "위안밍위안", fr: "Yuanmingyuan", de: "Yuanmingyuan", ru: "Юаньминъюань", ar: "يوانمينغيوان" },
      blurb: {
        en: "The ruins of the Qing imperial garden, with lakes, walking paths and the famous Western-style stone remains.",
        es: "Las ruinas del jardín imperial Qing, con lagos, senderos y los famosos restos de piedra de estilo occidental.",
        ja: "清の皇帝庭園の遺跡。湖、遊歩道、有名な西洋風石造遺構があります。",
        ko: "청나라 황실 정원 유적. 호수, 산책로, 유명한 서양식 석조 유적이 있습니다.",
        fr: "Les ruines du jardin impérial Qing, avec lacs, sentiers et les célèbres vestiges de pierre de style occidental.",
        de: "Die Ruinen des kaiserlichen Qing-Gartens mit Seen, Wegen und den berühmten westlichen Steinresten.",
        ru: "Руины императорского сада Цин с озёрами, дорожками и знаменитыми каменными остатками в западном стиле.",
        ar: "أطلال حديقة تشينغ الإمبراطورية ببحيرات وممرات وآثار حجرية غربية شهيرة."
      }
    },
    {
      id: "yonghe-temple", zh: "雍和宫", kind: "temple", palette: "clay", hours: 2, ticket: "¥25", photos: [], photosPending: true,
      name: { en: "Yonghe Temple", es: "Templo Yonghe", ja: "雍和宮", ko: "융허궁", fr: "Temple Yonghe", de: "Yonghe-Tempel", ru: "Храм Юнхэгун", ar: "معبد يونغهي" },
      blurb: {
        en: "Beijing's largest Tibetan Buddhist temple, with incense courtyards, a giant Maitreya and Qing imperial halls.",
        es: "El mayor templo budista tibetano de Pekín, con patios de incienso, un Maitreya gigante y salas imperiales Qing.",
        ja: "北京最大のチベット仏教寺院。香の庭、巨大弥勒、清の宮殿建築があります。",
        ko: "베이징 최대 티베트 불교 사원. 향의 안뜰, 거대 미륵, 청나라 궁전 건축이 있습니다.",
        fr: "Le plus grand temple bouddhiste tibétain de Pékin, avec cours d'encens, un Maitreya géant et des halls impériaux Qing.",
        de: "Pekings größter tibetisch-buddhistischer Tempel mit Weihrauchhöfen, riesigem Maitreya und kaiserlichen Qing-Hallen.",
        ru: "Крупнейший тибетский буддийский храм Пекина с дворами благовоний, гигантским Майтрейей и императорскими залами Цин.",
        ar: "أكبر معبد بوذي تبّتي في بكين بأفنية بخور ومايتريا ضخم وقاعات إمبراطورية تشينغ."
      }
    },
    {
      id: "shichahai", zh: "什刹海", kind: "water", palette: "dusk", hours: 2, ticket: "free", photos: [], photosPending: true,
      name: { en: "Shichahai", es: "Shichahai", ja: "什刹海", ko: "스차하이", fr: "Shichahai", de: "Shichahai", ru: "Шичахай", ar: "شيتشاهاي" },
      blurb: {
        en: "Three connected lakes in the old city, ringed by hutongs, bars, temples and winter ice skating.",
        es: "Tres lagos conectados en el casco antiguo, rodeados de hutongs, bares, templos y patinaje sobre hielo en invierno.",
        ja: "旧市街の三つの湖。胡同、バー、寺、冬のアイススケートがあります。",
        ko: "옛 도시의 세 호수. 후퉁, 바, 사원, 겨울 아이스 스케이트가 있습니다.",
        fr: "Trois lacs reliés dans la vieille ville, entourés de hutongs, bars, temples et patinage sur glace en hiver.",
        de: "Drei verbundene Seen in der Altstadt, umgeben von Hutongs, Bars, Tempeln und Wintereislauf.",
        ru: "Три соединённых озера в старом городе в окружении хутунов, баров, храмов и зимнего катка.",
        ar: "ثلاث بحيرات متصلة في المدينة القديمة تحيط بها الأزقة والحانات والمعابد والتزلج على الجليد شتاءً."
      }
    },
    {
      id: "798-art-zone", zh: "798艺术区", kind: "lane", palette: "clay", hours: 2, ticket: "free", photos: [], photosPending: true,
      name: { en: "798 Art Zone", es: "Zona de Arte 798", ja: "798芸術区", ko: "798 예술구", fr: "Zone artistique 798", de: "798-Kunstviertel", ru: "Арт-квартал 798", ar: "منطقة 798 الفنية" },
      blurb: {
        en: "A former electronics factory complex turned gallery district, with studios, design shops and large-scale art.",
        es: "Un antiguo complejo de fábricas de electrónica convertido en distrito de galerías, con estudios, tiendas de diseño y arte de gran formato.",
        ja: "旧電子工場を芸術地区に再生。スタジオ、デザイン店、大型アートがあります。",
        ko: "옛 전자 공장 단지를 예술 지구로 재생. 스튜디오, 디자인 상점, 대형 예술이 있습니다.",
        fr: "Un ancien complexe d'usines électroniques transformé en quartier de galeries, avec ateliers, boutiques de design et art monumental.",
        de: "Ein ehemaliges Elektronikwerk, heute Galerieviertel mit Ateliers, Designläden und großer Kunst.",
        ru: "Бывший электронный завод, ставший кварталом галерей с мастерскими, дизайн-магазинами и масштабным искусством.",
        ar: "مجمع مصانع إلكترونيات سابق تحول إلى حي معارض بورش ومتاجر تصميم وفنون ضخمة."
      }
    },
    {
      id: "national-museum-china", zh: "中国国家博物馆", kind: "palace", palette: "mist", hours: 3, ticket: "free", photos: [], photosPending: true,
      name: { en: "National Museum of China", es: "Museo Nacional de China", ja: "中国国家博物館", ko: "중국국가박물관", fr: "Musée national de Chine", de: "Nationalmuseum Chinas", ru: "Национальный музей Китая", ar: "المتحف الوطني الصيني" },
      blurb: {
        en: "China's largest museum on Tiananmen Square, covering ancient bronzes, dynastic history and modern China.",
        es: "El mayor museo de China en la plaza de Tiananmen, con bronces antiguos, historia dinástica y China moderna.",
        ja: "天安門広場の中国最大の博物館。古代青銅器、王朝史、近現代中国を扱います。",
        ko: "톈안먼 광장의 중국 최대 박물관. 고대 청동기, 왕조사, 근현대 중국을 다룹니다.",
        fr: "Le plus grand musée de Chine sur la place Tiananmen, consacré aux bronzes anciens, à l'histoire dynastique et à la Chine moderne.",
        de: "Chinas größtes Museum am Tiananmen-Platz zu antiken Bronzen, Dynastiegeschichte und modernem China.",
        ru: "Крупнейший музей Китая на площади Тяньаньмэнь: древние бронзы, история династий и современный Китай.",
        ar: "أكبر متحف في الصين بساحة تيانانمن، يغطي البرونز القديم وتاريخ السلالات والصين الحديثة."
      }
    }
  );

  city.route = [
    { stops: [
      { id: "forbidden-city", hours: 3, transport: "walk" },
      { id: "temple-of-heaven", hours: 2, transport: "metro" }
    ] },
    { stops: [
      { id: "national-museum-china", hours: 3, transport: "walk" },
      { id: "shichahai", hours: 2, transport: "taxi" }
    ] },
    { stops: [
      { id: "summer-palace", hours: 3, transport: "taxi" },
      { id: "yuanmingyuan", hours: 3, transport: "taxi" }
    ] },
    { stops: [
      { id: "yonghe-temple", hours: 2, transport: "metro" },
      { id: "798-art-zone", hours: 2, transport: "taxi" }
    ] },
    { stops: [
      { id: "mutianyu", hours: 4, transport: "taxi" },
      { id: "beihai-park", hours: 2, transport: "taxi" }
    ] }
  ];
})();
