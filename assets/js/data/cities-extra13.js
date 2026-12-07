/* Shenzhen expansion: six popular attractions and a four-day route. */
(function () {
  "use strict";
  var city = (window.HELLO_CHINA_CITIES && window.HELLO_CHINA_CITIES.cities || []).filter(function (c) {
    return c.id === "shenzhen";
  })[0];
  if (!city) return;

  city.attractions.push(
    {
      id: "oct-loft", zh: "华侨城创意文化园", kind: "lane", palette: "clay", hours: 1.5, ticket: "free", photosPending: true,
      photos: ["/uploads/real/bing-sz-octloft-2.jpg"], photoCredit: "Bing Images",
      name: { en: "OCT Loft", es: "OCT Loft", ja: "華僑城創意文化園", ko: "OCT 로프트", fr: "OCT Loft", de: "OCT Loft", ru: "OCT Loft", ar: "أو سي تي لوفت" },
      blurb: {
        en: "A former factory district turned creative park of galleries, design shops, cafés and street art.",
        es: "Un antiguo distrito fabril convertido en parque creativo con galerías, tiendas de diseño, cafés y arte urbano.",
        ja: "旧工場街を再開発したクリエイティブパーク。ギャラリー、デザインショップ、カフェ、ストリートアートがあります。",
        ko: "옛 공장 지대를 재개발한 창작 공원. 갤러리, 디자인 숍, 카페, 거리 예술이 있습니다.",
        fr: "Un ancien quartier d'usines devenu parc créatif avec galeries, boutiques de design, cafés et art urbain.",
        de: "Ein ehemaliges Fabrikviertel, heute Kreativpark mit Galerien, Designläden, Cafés und Street Art.",
        ru: "Бывший фабричный квартал, ставший творческим парком с галереями, дизайн-магазинами, кафе и стрит-артом.",
        ar: "حي مصانع سابق تحول إلى حديقة إبداعية تضم صالات عرض ومتاجر تصميم ومقاهي وفن شارع."
      }
    },
    {
      id: "dapeng-fortress", zh: "大鹏所城", kind: "palace", palette: "stone", hours: 2.5, ticket: "free", photosPending: true,
      photos: ["/uploads/real/bing-sz-dapeng-2.jpg"], photoCredit: "Bing Images",
      name: { en: "Dapeng Fortress", es: "Fortaleza de Dapeng", ja: "大鵬所城", ko: "다펑 고성", fr: "Forteresse de Dapeng", de: "Festung Dapeng", ru: "Крепость Дапэн", ar: "قلعة دابينغ" },
      blurb: {
        en: "A Ming-era walled garrison town of stone lanes, temples and old houses near the coast east of the city.",
        es: "Una ciudad militar amurallada de la era Ming con callejones de piedra, templos y casas antiguas cerca de la costa.",
        ja: "明代の城壁に囲まれた海防都市。石畳の路地、寺、古い家並みが海岸近くに残ります。",
        ko: "명나라 성벽으로 둘러싸인 해안 수비 도시. 돌길, 사원, 옛 가옥이 남아 있습니다.",
        fr: "Une ville-garnison fortifiée de l'époque Ming avec ruelles de pierre, temples et vieilles maisons près de la côte.",
        de: "Eine ummauerte Garnisonsstadt aus der Ming-Zeit mit Steingassen, Tempeln und alten Häusern nahe der Küste.",
        ru: "Город-крепость эпохи Мин с каменными переулками, храмами и старыми домами у побережья.",
        ar: "بلدة حامية مسورة من عهد مينغ بأزقة حجرية ومعابد ومنازل قديمة قرب الساحل."
      }
    },
    {
      id: "oct-east", zh: "东部华侨城", kind: "park", palette: "jade", hours: 6, ticket: "from ¥200", photosPending: true,
      photos: ["/uploads/real/bing-sz-octeast-1.jpg"], photoCredit: "Bing Images",
      name: { en: "OCT East", es: "OCT East", ja: "東部華僑城", ko: "OCT 이스트", fr: "OCT East", de: "OCT East", ru: "OCT East", ar: "أو سي تي إيست" },
      blurb: {
        en: "A large resort park in the hills east of the city, with theme zones, cable cars, gardens and shows.",
        es: "Un gran parque turístico en las colinas al este de la ciudad, con zonas temáticas, teleférico, jardines y espectáculos.",
        ja: "市東部の山間にある大型リゾートパーク。テーマゾーン、ロープウェイ、庭園、ショーがあります。",
        ko: "도시 동쪽 산지의 대형 리조트 공원. 테마 구역, 케이블카, 정원, 공연이 있습니다.",
        fr: "Un grand parc de loisirs dans les collines à l'est de la ville, avec zones thématiques, téléphérique, jardins et spectacles.",
        de: "Ein großer Freizeitpark in den Hügeln östlich der Stadt mit Themenbereichen, Seilbahn, Gärten und Shows.",
        ru: "Большой курортный парк в холмах к востоку от города: тематические зоны, канатная дорога, сады и шоу.",
        ar: "منتجع حديقة كبير في تلال شرق المدينة، بمناطق موضوعية وتلفريك وحدائق وعروض."
      }
    },
    {
      id: "lianhuashan-park", zh: "莲花山公园", kind: "garden", palette: "jade", hours: 1.5, ticket: "free", photosPending: true,
      photos: ["/uploads/real/bing-sz-lianhua-3.jpg"], photoCredit: "Bing Images",
      name: { en: "Lianhuashan Park", es: "Parque Lianhuashan", ja: "蓮花山公園", ko: "롄화산 공원", fr: "Parc Lianhuashan", de: "Lianhuashan-Park", ru: "Парк Ляньхуашань", ar: "حديقة ليانهواشان" },
      blurb: {
        en: "A hilltop park with lawns, a landmark statue and one of the best free views of Shenzhen's skyline.",
        es: "Un parque en lo alto de una colina con céspedes, una estatua emblemática y una de las mejores vistas gratuitas de la ciudad.",
        ja: "芝生と象徴的な銅像がある丘の公園。深圳のスカイラインを無料で一望できます。",
        ko: "잔디와 상징적인 동상이 있는 언덕 공원. 선전 스카이라인의 무료 전망이 좋습니다.",
        fr: "Un parc sur une colline avec pelouses, statue emblématique et l'une des meilleures vues gratuites sur Shenzhen.",
        de: "Ein Hügelpark mit Rasenflächen, einer markanten Statue und einem der besten kostenlosen Blicke auf Shenzhen.",
        ru: "Парк на холме с газонами, статуей и одним из лучших бесплатных видов на Шэньчжэнь.",
        ar: "حديقة على تل بمساحات خضراء وتمثال بارز وأحد أفضل الإطلالات المجانية على شنزين."
      }
    },
    {
      id: "shenzhen-museum", zh: "深圳博物馆", kind: "palace", palette: "mist", hours: 2, ticket: "free", photosPending: true,
      photos: ["/uploads/real/bing-sz-szmuseum-3.jpg"], photoCredit: "Bing Images",
      name: { en: "Shenzhen Museum", es: "Museo de Shenzhen", ja: "深圳博物館", ko: "선전 박물관", fr: "Musée de Shenzhen", de: "Shenzhen-Museum", ru: "Музей Шэньчжэня", ar: "متحف شنزين" },
      blurb: {
        en: "A modern museum covering Shenzhen's rapid growth, local history and Chinese bronzes and ceramics.",
        es: "Un museo moderno sobre el rápido crecimiento de Shenzhen, su historia local y bronces y cerámicas chinas.",
        ja: "深圳の急速な発展、地域史、中国の青銅器と陶磁器を紹介する近代博物館。",
        ko: "선전의 급속한 성장, 지역사, 중국 청동기와 도자기를 다루는 현대 박물관.",
        fr: "Un musée moderne sur la croissance rapide de Shenzhen, son histoire locale et les bronzes et céramiques chinoises.",
        de: "Ein modernes Museum über Shenzhens schnelles Wachstum, lokale Geschichte sowie chinesische Bronze und Keramik.",
        ru: "Современный музей о быстром росте Шэньчжэня, местной истории, китайской бронзе и керамике.",
        ar: "متحف حديث يغطي النمو السريع لشنزين وتاريخها المحلي والبرونز والخزف الصيني."
      }
    },
    {
      id: "nantou-ancient-town", zh: "南头古城", kind: "lane", palette: "clay", hours: 1.5, ticket: "free", photosPending: true,
      photos: ["/uploads/real/bing-sz-nantou-1.jpg"], photoCredit: "Bing Images",
      name: { en: "Nantou Ancient Town", es: "Ciudad Antigua de Nantou", ja: "南頭古城", ko: "난터우 고성", fr: "Vieille ville de Nantou", de: "Altstadt Nantou", ru: "Старый город Наньтоу", ar: "بلدة نانتاو القديمة" },
      blurb: {
        en: "A restored old town of narrow lanes, temples and design shops on the site of Shenzhen's historic centre.",
        es: "Una ciudad antigua restaurada con callejones, templos y tiendas de diseño en el centro histórico de Shenzhen.",
        ja: "深圳の歴史的中心地にある、路地、寺、デザインショップが並ぶ再開発された旧市街。",
        ko: "선전 역사 중심지의 좁은 골목, 사원, 디자인 숍이 있는 복원된 옛 마을.",
        fr: "Une vieille ville restaurée avec ruelles, temples et boutiques de design sur le site du centre historique de Shenzhen.",
        de: "Eine restaurierte Altstadt mit engen Gassen, Tempeln und Designläden am historischen Zentrum Shenzhens.",
        ru: "Восстановленный старый город с узкими переулками, храмами и дизайн-магазинами на месте исторического центра Шэньчжэня.",
        ar: "بلدة قديمة مرممة بأزقة ضيقة ومعابد ومتاجر تصميم في موقع مركز شنزين التاريخي."
      }
    }
  );

  city.route = [
    { stops: [
      { id: "window-of-the-world", hours: 3, transport: "metro" },
      { id: "oct-loft", hours: 1.5, transport: "taxi" },
      { id: "shenzhen-bay-park", hours: 1.5, transport: "taxi" }
    ] },
    { stops: [
      { id: "ping-an-finance-centre", hours: 1.5, transport: "metro" },
      { id: "shenzhen-museum", hours: 2, transport: "walk" },
      { id: "lianhuashan-park", hours: 1.5, transport: "taxi" }
    ] },
    { stops: [{ id: "dapeng-fortress", hours: 2.5, transport: "taxi" }] },
    { stops: [{ id: "oct-east", hours: 6, transport: "taxi" }] }
  ];
})();
