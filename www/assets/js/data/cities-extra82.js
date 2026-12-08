/* Sanya expansion: five text-first attractions with pending photos. */
(function () {
  "use strict";
  var city = (window.HELLO_CHINA_CITIES && window.HELLO_CHINA_CITIES.cities || []).filter(function (c) {
    return c.id === "sanya";
  })[0];
  if (!city) return;

  city.attractions.push(
    {
      id: "tianya-haijiao", zh: "天涯海角", kind: "water", palette: "dusk", hours: 2.5, ticket: "¥81", photos: [], photosPending: true,
      name: { en: "Tianya Haijiao", es: "Tianya Haijiao", ja: "天涯海角", ko: "톈야하이자오", fr: "Tianya Haijiao", de: "Tianya Haijiao", ru: "Тянья Хайцзяо", ar: "تيانيا هايجياو" },
      blurb: {
        en: "Sanya's symbolic 'edge of the sky and corner of the sea', with giant boulders, palms and sunset beaches.",
        es: "El simbólico 'confín del cielo y rincón del mar' de Sanya, con rocas gigantes, palmeras y playas al atardecer.",
        ja: "三亚の象徴「天涯海角」。巨岩、ヤシ、夕日の浜があります。",
        ko: "싼야의 상징 '하늘 끝 바다 모퉁이'. 거대 바위, 야자수, 일몰 해변이 있습니다.",
        fr: "Le symbolique « bout du ciel et coin de mer » de Sanya, avec rochers géants, palmiers et plages au coucher du soleil.",
        de: "Sanyas symbolisches „Ende des Himmels und Winkel des Meeres“ mit riesigen Felsen, Palmen und Sonnenuntergangsstränden.",
        ru: "Символический «край неба и уголок моря» Саньи с гигантскими валунами, пальмами и закатными пляжами.",
        ar: "«حافة السماء وزاوية البحر» الرمزية في سانيا بصخور عملاقة ونخيل وشواطئ غروب."
      }
    },
    {
      id: "dadonghai", zh: "大东海", kind: "water", palette: "jade", hours: 2, ticket: "free", photos: [], photosPending: true,
      name: { en: "Dadonghai Beach", es: "Playa de Dadonghai", ja: "大東海", ko: "다둥하이", fr: "Plage de Dadonghai", de: "Dadonghai-Strand", ru: "Пляж Дадунхай", ar: "شاطئ دادونغهاي" },
      blurb: {
        en: "A crescent city beach with calm water, water sports, beachfront hotels and easy access from downtown.",
        es: "Una playa urbana en forma de media luna con aguas tranquilas, deportes acuáticos, hoteles frente al mar y fácil acceso.",
        ja: "穏やかな海、マリンスポーツ、海辺ホテルがある三日月形の市街地ビーチ。",
        ko: "잔잔한 바다, 해양 스포츠, 해변 호텔이 있는 초승달 도시 해변.",
        fr: "Une plage urbaine en croissant avec eau calme, sports nautiques, hôtels en front de mer et accès facile.",
        de: "Ein halbmondförmiger Stadtstrand mit ruhigem Wasser, Wassersport, Strandhotels und guter Anbindung.",
        ru: "Городской пляж-полумесяц с спокойной водой, водными видами спорта, отелями на берегу и удобным доступом.",
        ar: "شاطئ حضري هلالي بمياه هادئة ورياضات مائية وفنادق على الواجهة وسهولة وصول."
      }
    },
    {
      id: "luhuitou", zh: "鹿回头", kind: "mountain", palette: "jade", hours: 1.5, ticket: "¥42", photos: [], photosPending: true,
      name: { en: "Luhuitou Park", es: "Parque Luhuitou", ja: "鹿回頭公園", ko: "루후이토우 공원", fr: "Parc Luhuitou", de: "Luhuitou-Park", ru: "Парк Лухуэйтоу", ar: "حديقة لوهويتو" },
      blurb: {
        en: "A hilltop park above Sanya Bay with a deer statue, tropical gardens and panoramic sunset views.",
        es: "Un parque en la colina sobre la bahía de Sanya con una estatua de ciervo, jardines tropicales y vistas panorámicas al atardecer.",
        ja: "三亜湾を見下ろす丘の公園。鹿の像、熱帯庭園、夕日のパノラマがあります。",
        ko: "싼야만을 내려다보는 언덕 공원. 사슴 동상, 열대 정원, 일몰 파노라마가 있습니다.",
        fr: "Un parc sur une colline au-dessus de la baie de Sanya avec statue de cerf, jardins tropicaux et vues panoramiques au coucher du soleil.",
        de: "Ein Hügelpark über der Sanya-Bucht mit Hirschstatue, tropischen Gärten und Panoramablick bei Sonnenuntergang.",
        ru: "Парк на холме над бухтой Санья со статуей оленя, тропическими садами и панорамой заката.",
        ar: "حديقة على تل فوق خليج سانيا بتمثال غزال وحدائق استوائية وإطلالات بانورامية للغروب."
      }
    },
    {
      id: "binglang-valley", zh: "槟榔谷", kind: "canyon", palette: "jade", hours: 3, ticket: "¥96", photos: [], photosPending: true,
      name: { en: "Binglang Valley", es: "Valle Binglang", ja: "槟榔谷", ko: "빙랑 계곡", fr: "Vallée de Binglang", de: "Binglang-Tal", ru: "Долина Бинлан", ar: "وادي بينغ لانغ" },
      blurb: {
        en: "A Li and Miao cultural village in a rainforest valley, with thatched houses, tattoos, weaving and dance shows.",
        es: "Una aldea cultural Li y Miao en un valle de selva, con casas de paja, tatuajes, tejidos y espectáculos de danza.",
        ja: "熱帯雨林の谷にあるリー族・ミャオ族文化村。茅葺き家屋、入れ墨、織物、舞踊ショーがあります。",
        ko: "열대우림 계곡의 리족·먀오족 문화 마을. 초가집, 문신, 직조, 춤 공연이 있습니다.",
        fr: "Un village culturel Li et Miao dans une vallée tropicale, avec maisons de chaume, tatouages, tissage et danses.",
        de: "Ein Li- und Miao-Kulturdorf in einem Regenwaldtal mit Strohhäusern, Tätowierungen, Weberei und Tanzshows.",
        ru: "Культурная деревня ли и мяо в тропической долине с соломенными домами, татуировками, ткачеством и танцами.",
        ar: "قرية ثقافية لقوميتي لي ومياو في وادٍ مطيري ببيوت قش ووشوم ونسيج وعروض رقص."
      }
    },
    {
      id: "atlantis-aquaventure", zh: "亚特兰蒂斯水世界", kind: "water", palette: "dusk", hours: 4, ticket: "¥358", photos: [], photosPending: true,
      name: { en: "Atlantis Aquaventure", es: "Atlantis Aquaventure", ja: "アトランティス・アクアベンチャー", ko: "아틀란티스 아쿠아벤처", fr: "Atlantis Aquaventure", de: "Atlantis Aquaventure", ru: "Аквапарк Atlantis Aquaventure", ar: "أتلانتس أكوافنتشر" },
      blurb: {
        en: "A large resort water park with high-speed slides, a shark tunnel, lazy river and family pools.",
        es: "Un gran parque acuático de resort con toboganes de alta velocidad, túnel de tiburones, río lento y piscinas familiares.",
        ja: "高速スライダー、サメのトンネル、流れるプール、家族向けプールがある大型リゾート水族公園。",
        ko: "고속 슬라이드, 상어 터널, 유수풀, 가족 수영장이 있는 대형 리조트 워터파크.",
        fr: "Un grand parc aquatique de resort avec toboggans rapides, tunnel aux requins, rivière lente et piscines familiales.",
        de: "Ein großer Resort-Wasserpark mit schnellen Rutschen, Haifischtunnel, Lazy River und Familienbecken.",
        ru: "Большой аквапарк курорта с быстрыми горками, туннелем с акулами, ленивой рекой и семейными бассейнами.",
        ar: "حديقة مائية كبيرة في منتجع بزحاليق سريعة ونفق أسماك قرش ونهر كسول ومسابح عائلية."
      }
    }
  );

  city.route = [
    { stops: [
      { id: "yalong-bay", hours: 4, transport: "taxi" },
      { id: "luhuitou", hours: 1.5, transport: "taxi" }
    ] },
    { stops: [
      { id: "wuzhizhou-island", hours: 5, transport: "taxi" },
      { id: "dadonghai", hours: 2, transport: "taxi" }
    ] },
    { stops: [
      { id: "nanshan", hours: 3, transport: "taxi" },
      { id: "tianya-haijiao", hours: 2.5, transport: "taxi" }
    ] },
    { stops: [
      { id: "binglang-valley", hours: 3, transport: "taxi" },
      { id: "atlantis-aquaventure", hours: 4, transport: "taxi" }
    ] }
  ];
})();
