/* Yinchuan expansion: five text-first attractions with pending photos. */
(function () {
  "use strict";
  var city = (window.HELLO_CHINA_CITIES && window.HELLO_CHINA_CITIES.cities || []).filter(function (c) {
    return c.id === "yinchuan";
  })[0];
  if (!city) return;

  city.attractions.push(
    {
      id: "ningxia-museum", zh: "宁夏博物馆", kind: "palace", palette: "mist", hours: 2, ticket: "free", photos: [], photosPending: true,
      name: { en: "Ningxia Museum", es: "Museo de Ningxia", ja: "寧夏博物館", ko: "닝샤 박물관", fr: "Musée du Ningxia", de: "Ningxia-Museum", ru: "Музей Нинся", ar: "متحف نينغشيا" },
      blurb: {
        en: "A museum of Ningxia's Silk Road, Western Xia and Hui culture, with Tang tomb murals and Islamic calligraphy.",
        es: "Un museo de la Ruta de la Seda, Xia Occidental y cultura hui de Ningxia, con murales Tang y caligrafía islámica.",
        ja: "寧夏のシルクロード、西夏、回族文化の博物館。唐墓壁画とイスラム書道があります。",
        ko: "닝샤의 실크로드, 서하, 후이 문화 박물관. 당나라 묘 벽화와 이슬람 서예가 있습니다.",
        fr: "Un musée de la Route de la Soie, des Xia occidentaux et de la culture hui du Ningxia, avec peintures Tang et calligraphie islamique.",
        de: "Ein Museum zu Ningxias Seidenstraße, Westlicher Xia und Hui-Kultur mit Tang-Grabmalereien und islamischer Kalligrafie.",
        ru: "Музей Шёлкового пути, Западной Ся и культуры хуэй Нинся с танскими росписями и исламской каллиграфией.",
        ar: "متحف لطريق الحرير وشيا الغربية وثقافة هوي في نينغشيا بلوحات تانغ وخط إسلامي."
      }
    },
    {
      id: "yinchuan-drum-tower", zh: "银川鼓楼", kind: "palace", palette: "clay", hours: 1, ticket: "free", photos: [], photosPending: true,
      name: { en: "Yinchuan Drum Tower", es: "Torre del Tambor de Yinchuan", ja: "銀川鼓楼", ko: "인촨 고루", fr: "Tour du tambour de Yinchuan", de: "Yinchuan-Trommelturm", ru: "Барабанная башня Иньчуаня", ar: "برج الطبل في ينشوان" },
      blurb: {
        en: "A Qing-era drum tower at the centre of the old city, surrounded by a pedestrian shopping street.",
        es: "Una torre del tambor de la era Qing en el centro del casco antiguo, rodeada de una calle comercial peatonal.",
        ja: "旧市街中心の清代鼓楼。歩行者天国の商店街に囲まれています。",
        ko: "옛 도시 중심의 청나라 고루. 보행자 상점가에 둘러싸여 있습니다.",
        fr: "Une tour du tambour de l'époque Qing au centre de la vieille ville, entourée d'une rue commerçante piétonne.",
        de: "Ein Trommelturm der Qing-Zeit im Zentrum der Altstadt, umgeben von einer Fußgänger-Einkaufsstraße.",
        ru: "Барабанная башня эпохи Цин в центре старого города в окружении пешеходной торговой улицы.",
        ar: "برج طبل من عهد تشينغ وسط المدينة القديمة تحيط به شارع تجاري للمشاة."
      }
    },
    {
      id: "lanshan-park", zh: "览山公园", kind: "garden", palette: "dusk", hours: 1.5, ticket: "free", photos: [], photosPending: true,
      name: { en: "Lanshan Park", es: "Parque Lanshan", ja: "覧山公園", ko: "란산 공원", fr: "Parc Lanshan", de: "Lanshan-Park", ru: "Парк Ланьшань", ar: "حديقة لانشان" },
      blurb: {
        en: "A hilltop park with a Roman-style amphitheatre, city views and sunset over the Helan Mountains.",
        es: "Un parque en la colina con anfiteatro de estilo romano, vistas de la ciudad y atardecer sobre las montañas Helan.",
        ja: "ローマ風円形劇場がある丘の公園。市街と賀蘭山の夕日を望めます。",
        ko: "로마식 원형극장이 있는 언덕 공원. 도시와 허란산 일몰을 볼 수 있습니다.",
        fr: "Un parc sur une colline avec amphithéâtre de style romain, vues sur la ville et coucher de soleil sur les Helan.",
        de: "Ein Hügelpark mit römisch anmutendem Amphitheater, Stadtblick und Sonnenuntergang über den Helan-Bergen.",
        ru: "Парк на холме с амфитеатром в римском стиле, видом на город и закатом над горами Хэланьшань.",
        ar: "حديقة على تل بمدرج على الطراز الروماني وإطلالات على المدينة وغروب فوق جبال هيلان."
      }
    },
    {
      id: "huanghe-hengcheng", zh: "黄河横城", kind: "water", palette: "dusk", hours: 2, ticket: "¥60", photos: [], photosPending: true,
      name: { en: "Yellow River Hengcheng", es: "Hengcheng del Río Amarillo", ja: "黄河横城", ko: "황허 헝청", fr: "Hengcheng du fleuve Jaune", de: "Gelber-Fluss-Hengcheng", ru: "Хуанхэ Хэнчэн", ar: "هوانغهي هينغتشنغ" },
      blurb: {
        en: "A reconstructed Yellow River fort and old town with city walls, folk shows and river-view towers.",
        es: "Un fuerte y ciudad antigua reconstruidos junto al río Amarillo, con murallas, espectáculos folclóricos y torres.",
        ja: "黄河沿いの復元城塞と古鎮。城壁、民俗ショー、川を望む楼閣があります。",
        ko: "황허 강변의 복원 요새와 고진. 성벽, 민속 공연, 강 전망 누각이 있습니다.",
        fr: "Un fort et une vieille ville reconstruits au bord du fleuve Jaune, avec remparts, spectacles folkloriques et tours.",
        de: "Eine rekonstruierte Gelber-Fluss-Festung und Altstadt mit Mauern, Volksshows und Flusstürmen.",
        ru: "Восстановленная крепость и старый город на Хуанхэ со стенами, народными шоу и башнями.",
        ar: "قلعة وبلدة قديمة معاد بناؤها على النهر الأصفر بأسوار وعروض شعبية وأبراج تطل على النهر."
      }
    },
    {
      id: "shapotou", zh: "沙坡头", kind: "canyon", palette: "earth", hours: 4, ticket: "¥100", photos: [], photosPending: true,
      name: { en: "Shapotou", es: "Shapotou", ja: "沙坡頭", ko: "사포터우", fr: "Shapotou", de: "Shapotou", ru: "Шапотову", ar: "شابوتو" },
      blurb: {
        en: "A desert-meets-Yellow-River scenic area with sand dunes, camel rides, rafting and the Great Bend.",
        es: "Una zona escénica donde el desierto se encuentra con el río Amarillo, con dunas, camellos, rafting y la Gran Curva.",
        ja: "砂漠と黄河が出会う景勝地。砂丘、ラクダ、ラフティング、大湾曲があります。",
        ko: "사막과 황허가 만나는 풍경구. 모래언덕, 낙타, 래프팅, 대만곡이 있습니다.",
        fr: "Un site où le désert rencontre le fleuve Jaune, avec dunes, chameaux, rafting et le Grand Coude.",
        de: "Ein Landschaftsgebiet, wo Wüste auf den Gelben Fluss trifft, mit Dünen, Kamelen, Rafting und der Großen Biegung.",
        ru: "Живописная зона, где пустыня встречается с Хуанхэ: дюны, верблюды, рафтинг и Большая излучина.",
        ar: "منطقة سياحية تلتقي فيها الصحراء بالنهر الأصفر بكثبان وركوب جمال وتجديف والانحناءة الكبرى."
      }
    }
  );

  city.route = [
    { stops: [
      { id: "western-xia-tombs", hours: 2.5, transport: "taxi" },
      { id: "zhenbeibao", hours: 2, transport: "taxi" },
      { id: "helan-rock-art", hours: 1.5, transport: "taxi" }
    ] },
    { stops: [
      { id: "ningxia-museum", hours: 2, transport: "taxi" },
      { id: "yinchuan-drum-tower", hours: 1, transport: "walk" },
      { id: "lanshan-park", hours: 1.5, transport: "taxi" }
    ] },
    { stops: [
      { id: "sand-lake", hours: 3, transport: "taxi" },
      { id: "huanghe-hengcheng", hours: 2, transport: "taxi" }
    ] },
    { stops: [
      { id: "shuidonggou", hours: 3, transport: "taxi" },
      { id: "shapotou", hours: 4, transport: "taxi" }
    ] }
  ];
})();
