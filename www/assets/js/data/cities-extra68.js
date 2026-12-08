/* Hefei expansion: five text-first attractions with pending photos. */
(function () {
  "use strict";
  var city = (window.HELLO_CHINA_CITIES && window.HELLO_CHINA_CITIES.cities || []).filter(function (c) {
    return c.id === "hefei";
  })[0];
  if (!city) return;

  city.attractions.push(
    {
      id: "li-hongzhang-residence", zh: "李鸿章故居", kind: "palace", palette: "clay", hours: 1.5, ticket: "¥20", photos: [], photosPending: true,
      name: { en: "Li Hongzhang Former Residence", es: "Casa Natal de Li Hongzhang", ja: "李鴻章故居", ko: "리훙장 고거", fr: "Maison de Li Hongzhang", de: "Li-Hongzhang-Wohnhaus", ru: "Дом Ли Хунчжана", ar: "منزل لي هونغتشانغ" },
      blurb: {
        en: "A late-Qing official's mansion in the old city, with courtyards, furniture and exhibits on the Self-Strengthening Movement.",
        es: "La mansión de un funcionario de finales de Qing en el casco antiguo, con patios, muebles y exposiciones sobre el Movimiento de Autorreforzamiento.",
        ja: "旧市街にある清末官僚の邸宅。中庭、調度品、洋務運動の展示があります。",
        ko: "옛 도시의 청 말 관료 저택. 안뜰, 가구, 양무운동 전시가 있습니다.",
        fr: "Un hôtel particulier de la fin des Qing dans la vieille ville, avec cours, mobilier et expositions sur le Mouvement d'auto-renforcement.",
        de: "Das Anwesen eines Beamten der späten Qing-Zeit in der Altstadt mit Höfen, Möbeln und Ausstellungen zur Selbststärkungsbewegung.",
        ru: "Особняк чиновника поздней Цин в старом городе с дворами, мебелью и экспозицией о движении самоусиления.",
        ar: "قصر مسؤول من أواخر تشينغ في المدينة القديمة بأفنية وأثاث ومعارض عن حركة التقوية الذاتية."
      }
    },
    {
      id: "hefei-sunac", zh: "合肥融创乐园", kind: "palace", palette: "dusk", hours: 4, ticket: "¥230", photos: [], photosPending: true,
      name: { en: "Hefei Sunac Land", es: "Sunac Land de Hefei", ja: "合肥融創楽園", ko: "허페이 선악랜드", fr: "Sunac Land de Hefei", de: "Hefei Sunac Land", ru: "Хэфэй Sunac Land", ar: "هيفي سوناك لاند" },
      blurb: {
        en: "A large theme park with roller coasters, water rides, a cultural show and family attractions.",
        es: "Un gran parque temático con montañas rusas, atracciones acuáticas, un espectáculo cultural y atracciones familiares.",
        ja: "ジェットコースター、ウォーターライド、文化ショー、家族向け施設がある大型テーマパーク。",
        ko: "롤러코스터, 물놀이, 문화 공연, 가족 시설이 있는 대형 테마파크.",
        fr: "Un grand parc à thème avec montagnes russes, attractions aquatiques, spectacle culturel et attractions familiales.",
        de: "Ein großer Freizeitpark mit Achterbahnen, Wasserbahnen, Kulturshow und Familienattraktionen.",
        ru: "Большой тематический парк с американскими горками, водными аттракционами, культурным шоу и семейными развлечениями.",
        ar: "حديقة موضوعية كبيرة بأفعوانيات وألعاب مائية وعرض ثقافي وألعاب عائلية."
      }
    },
    {
      id: "huiyuan-garden", zh: "徽园", kind: "garden", palette: "jade", hours: 2, ticket: "¥30", photos: [], photosPending: true,
      name: { en: "Huiyuan Garden", es: "Jardín Huiyuan", ja: "徽園", ko: "후이위안", fr: "Jardin Huiyuan", de: "Huiyuan-Garten", ru: "Сад Хуэйюань", ar: "حديقة هوييوان" },
      blurb: {
        en: "A park of miniature Anhui landscapes and Huizhou-style buildings, with gardens, ponds and folk exhibits.",
        es: "Un parque de paisajes en miniatura de Anhui y edificios de estilo Huizhou, con jardines, estanques y exposiciones folclóricas.",
        ja: "安徽の風景と徽州建築を縮景した公園。庭園、池、民俗展示があります。",
        ko: "안후이 풍경과 후이저우 건축을 축소한 공원. 정원, 연못, 민속 전시가 있습니다.",
        fr: "Un parc de paysages miniatures d'Anhui et de bâtiments de style Huizhou, avec jardins, étangs et expositions folkloriques.",
        de: "Ein Park mit Miniaturlandschaften Anhuis und Huizhou-Bauten, mit Gärten, Teichen und Volksausstellungen.",
        ru: "Парк миниатюрных пейзажей Аньхоя и зданий в стиле Хуэйчжоу с садами, прудами и народными экспозициями.",
        ar: "حديقة لمناظر أنهوي المصغرة ومبانٍ على طراز هويتشو بحدائق وبرك ومعارض شعبية."
      }
    },
    {
      id: "zipeng-mountain", zh: "紫蓬山", kind: "mountain", palette: "jade", hours: 3, ticket: "¥40", photos: [], photosPending: true,
      name: { en: "Zipeng Mountain", es: "Monte Zipeng", ja: "紫蓬山", ko: "쯔펑산", fr: "Mont Zipeng", de: "Zipeng-Berg", ru: "Гора Цзыпэн", ar: "جبل تسيبينغ" },
      blurb: {
        en: "A forested hill west of Hefei with temples, a lake, cycling paths and spring blossom.",
        es: "Una colina boscosa al oeste de Hefei con templos, un lago, carriles para bicicletas y flores de primavera.",
        ja: "合肥西の森の丘。寺、湖、サイクリングコース、春の花があります。",
        ko: "허페이 서쪽의 숲 언덕. 사원, 호수, 자전거길, 봄꽃이 있습니다.",
        fr: "Une colline boisée à l'ouest de Hefei avec temples, lac, pistes cyclables et fleurs printanières.",
        de: "Ein bewaldeter Hügel westlich von Hefei mit Tempeln, See, Radwegen und Frühlingsblüte.",
        ru: "Лесистый холм к западу от Хэфэя с храмами, озером, велодорожками и весенним цветением.",
        ar: "تل حرجي غرب هيفي بمعابد وبحيرة ومسارات دراجات وزهور ربيعية."
      }
    },
    {
      id: "bantang-hot-spring", zh: "半汤温泉", kind: "water", palette: "dusk", hours: 2.5, ticket: "¥198", photos: [], photosPending: true,
      name: { en: "Bantang Hot Spring", es: "Termas de Bantang", ja: "半湯温泉", ko: "반탕 온천", fr: "Sources chaudes de Bantang", de: "Bantang-Heißquelle", ru: "Термальные источники Баньтан", ar: "ينابيع بانتانغ الحارة" },
      blurb: {
        en: "A hot-spring resort in Chaohu with outdoor pools, spa hotels and views over the lake hills.",
        es: "Un complejo termal en Chaohu con piscinas exteriores, hoteles spa y vistas a las colinas del lago.",
        ja: "巣湖の温泉リゾート。屋外プール、スパホテル、湖の丘の眺めがあります。",
        ko: "차오후의 온천 리조트. 야외 수영장, 스파 호텔, 호수 언덕 전망이 있습니다.",
        fr: "Un complexe thermal à Chaohu avec piscines extérieures, hôtels spa et vues sur les collines du lac.",
        de: "Ein Thermalresort in Chaohu mit Außenbecken, Spa-Hotels und Blick auf die Seehügel.",
        ru: "Термальный курорт в Чаоху с открытыми бассейнами, спа-отелями и видом на озёрные холмы.",
        ar: "منتجع ينابيع حارة في تشاوهو بأحواض خارجية وفنادق سبا وإطلالات على تلال البحيرة."
      }
    }
  );

  city.route = [
    { stops: [
      { id: "baogong-temple", hours: 1.5, transport: "walk" },
      { id: "xiaoyaojin-park", hours: 1.5, transport: "walk" },
      { id: "li-hongzhang-residence", hours: 1.5, transport: "walk" }
    ] },
    { stops: [
      { id: "anhui-museum", hours: 2.5, transport: "taxi" },
      { id: "huiyuan-garden", hours: 2, transport: "taxi" }
    ] },
    { stops: [{ id: "sanhe-ancient-town", hours: 3, transport: "taxi" }] },
    { stops: [
      { id: "chaohu-lake", hours: 2.5, transport: "taxi" },
      { id: "bantang-hot-spring", hours: 2.5, transport: "taxi" }
    ] },
    { stops: [
      { id: "zipeng-mountain", hours: 3, transport: "taxi" },
      { id: "hefei-sunac", hours: 4, transport: "taxi" }
    ] }
  ];
})();
