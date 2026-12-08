/* Urumqi expansion: five text-first attractions with pending photos. */
(function () {
  "use strict";
  var city = (window.HELLO_CHINA_CITIES && window.HELLO_CHINA_CITIES.cities || []).filter(function (c) {
    return c.id === "urumqi";
  })[0];
  if (!city) return;

  city.attractions.push(
    {
      id: "tianshan-grand-canyon", zh: "天山大峡谷", kind: "canyon", palette: "stone", hours: 3.5, ticket: "¥75", photos: [], photosPending: true,
      name: { en: "Tianshan Grand Canyon", es: "Gran Cañón de Tianshan", ja: "天山大峡谷", ko: "톈산 대협곡", fr: "Grand Canyon du Tianshan", de: "Tianshan-Grand-Canyon", ru: "Большой каньон Тяньшаня", ar: "وادي تيانشان الكبير" },
      blurb: {
        en: "A dramatic canyon of red rock, spruce forest and river bends south of Urumqi, with hiking and horseback trails.",
        es: "Un espectacular cañón de roca roja, abetos y meandros al sur de Urumqi, con senderos a pie y a caballo.",
        ja: "ウルムチ南の赤い岩、トウヒの森、川の曲がりが美しい峡谷。ハイキングと乗馬の道があります。",
        ko: "우루무치 남쪽의 붉은 바위, 가문비숲, 강 굽이가 장관인 협곡. 도보와 승마 코스가 있습니다.",
        fr: "Un canyon spectaculaire de roche rouge, sapins et méandres au sud d'Urumqi, avec sentiers de randonnée et d'équitation.",
        de: "Eine dramatische Schlucht aus rotem Fels, Fichtenwald und Flussschleifen südlich von Urumqi mit Wander- und Reitwegen.",
        ru: "Живописный каньон красных скал, ельников и излучин к югу от Урумчи с пешими и конными тропами.",
        ar: "وادٍ مذهل من الصخور الحمراء وغابات التنوب وانحناءات النهر جنوب أورومتشي بممرات مشي وركوب خيل."
      }
    },
    {
      id: "jiaohe-ruins", zh: "交河故城", kind: "palace", palette: "earth", hours: 2, ticket: "¥70", photos: [], photosPending: true,
      name: { en: "Jiaohe Ancient City Ruins", es: "Ruinas de la Antigua Ciudad de Jiaohe", ja: "交河故城", ko: "자오허 고성 유적", fr: "Ruines de l'ancienne ville de Jiaohe", de: "Ruinen der Altstadt Jiaohe", ru: "Руины древнего города Цзяохэ", ar: "أطلال مدينة جياوهي القديمة" },
      blurb: {
        en: "The eroded mud-brick ruins of a Silk Road city on a plateau above two rivers, best at sunset.",
        es: "Las ruinas erosionadas de adobe de una ciudad de la Ruta de la Seda en una meseta entre dos ríos, mejores al atardecer.",
        ja: "二つの川に挟まれた台地にあるシルクロード都市の土壁遺跡。夕日が美しいです。",
        ko: "두 강 사이 고원의 실크로드 도시 흙벽 유적. 일몰이 아름답습니다.",
        fr: "Les ruines érodées en brique crue d'une ville de la Route de la Soie sur un plateau entre deux rivières, superbes au coucher du soleil.",
        de: "Die erosionierten Lehmziegelruinen einer Seidenstraßenstadt auf einem Plateau zwischen zwei Flüssen, am schönsten bei Sonnenuntergang.",
        ru: "Эродированные руины сырцового города Шёлкового пути на плато между двумя реками, особенно красивы на закате.",
        ar: "أطلال طينية متآكلة لمدينة على طريق الحرير فوق هضبة بين نهرين، أجمل عند الغروب."
      }
    },
    {
      id: "grape-valley", zh: "葡萄沟", kind: "garden", palette: "jade", hours: 2, ticket: "¥60", photos: [], photosPending: true,
      name: { en: "Grape Valley", es: "Valle de las Uvas", ja: "葡萄溝", ko: "포도 계곡", fr: "Vallée des raisins", de: "Traubental", ru: "Виноградная долина", ar: "وادي العنب" },
      blurb: {
        en: "A green oasis valley of grape trellises, Uyghur courtyards, dried-fruit stalls and folk music.",
        es: "Un valle oasis verde de parras, patios uigures, puestos de fruta seca y música folclórica.",
        ja: "ブドウ棚、ウイグル式中庭、干し果物店、民族音楽のある緑のオアシス。",
        ko: "포도 덩굴, 위구르 안뜰, 건과일 가판대, 민속 음악이 있는 초록 오아시스 계곡.",
        fr: "Une vallée oasis verdoyante de treilles, cours ouïghoures, étals de fruits secs et musique folklorique.",
        de: "Ein grünes Oasental mit Weinranken, uigurischen Höfen, Trockenobstständen und Volksmusik.",
        ru: "Зелёный оазис-долина с виноградными шпалерами, уйгурскими дворами, сухофруктами и народной музыкой.",
        ar: "وادي واحة أخضر بعرائش عنب وأفنية أويغورية وأكشاك فواكه مجففة وموسيقى شعبية."
      }
    },
    {
      id: "karez-wells", zh: "坎儿井", kind: "palace", palette: "earth", hours: 1.5, ticket: "¥40", photos: [], photosPending: true,
      name: { en: "Karez Wells", es: "Pozos Karez", ja: "カレーズ", ko: "카레즈 관개", fr: "Puits karez", de: "Karez-Brunnen", ru: "Кяризы", ar: "آبار كاريز" },
      blurb: {
        en: "An ancient underground irrigation system that made Turpan's oasis possible, with tunnel visits and exhibits.",
        es: "Un antiguo sistema de riego subterráneo que hizo posible el oasis de Turpan, con túneles y exposiciones.",
        ja: "トルファンのオアシスを支えた古代地下灌漑システム。坑道見学と展示があります。",
        ko: "투르판 오아시스를 가능하게 한 고대 지하 관개 시스템. 터널 관람과 전시가 있습니다.",
        fr: "Un ancien système d'irrigation souterrain qui a rendu possible l'oasis de Turpan, avec tunnels et expositions.",
        de: "Ein altes unterirdisches Bewässerungssystem, das Turpans Oase ermöglichte, mit Tunnelbesichtigung und Ausstellungen.",
        ru: "Древняя подземная ирригационная система, создавшая оазис Турфана, с туннелями и экспозицией.",
        ar: "نظام ري جوفي قديم جعل واحة توربان ممكنة، بزيارة أنفاق ومعروضات."
      }
    },
    {
      id: "flaming-mountains", zh: "火焰山", kind: "canyon", palette: "earth", hours: 2, ticket: "¥40", photos: [], photosPending: true,
      name: { en: "Flaming Mountains", es: "Montañas Flamígeras", ja: "火焔山", ko: "화염산", fr: "Montagnes enflammées", de: "Flammenberge", ru: "Огненные горы", ar: "جبال اللهب" },
      blurb: {
        en: "Bare red sandstone ridges that shimmer in summer heat, famous from Journey to the West, with camel rides.",
        es: "Crestas de arenisca roja desnudas que brillan con el calor, famosas por Viaje al Oeste, con paseos en camello.",
        ja: "夏の暑さでゆらめく赤い砂岩の尾根。西遊記で有名で、ラクダ乗りがあります。",
        ko: "여름 더위에 아른거리는 붉은 사암 능선. 서유기로 유명하며 낙타 체험이 있습니다.",
        fr: "Des crêtes de grès rouge nu qui miroitent dans la chaleur, célèbres par Le Voyage en Occident, avec balades à dos de chameau.",
        de: "Kahle rote Sandsteingrate, die in der Sommerhitze flimmern, bekannt aus Die Reise nach Westen, mit Kamelritten.",
        ru: "Голые красные песчаниковые гребни, дрожащие от летней жары, известные по «Путешествию на Запад», с верблюдами.",
        ar: "حروف من الحجر الرملي الأحمر العاري تلمع من حرارة الصيف، شهيرة من رحلة إلى الغرب، بركوب الجمال."
      }
    }
  );

  city.route = [
    { stops: [
      { id: "tianchi-lake", hours: 4, transport: "taxi" },
      { id: "xinjiang-museum", hours: 2, transport: "taxi" },
      { id: "grand-bazaar", hours: 2, transport: "taxi" }
    ] },
    { stops: [
      { id: "hongshan-park", hours: 1.5, transport: "walk" },
      { id: "tianshan-grand-canyon", hours: 3.5, transport: "taxi" }
    ] },
    { stops: [
      { id: "nanshan-pasture", hours: 4, transport: "taxi" },
      { id: "jiaohe-ruins", hours: 2, transport: "taxi" }
    ] },
    { stops: [
      { id: "grape-valley", hours: 2, transport: "taxi" },
      { id: "karez-wells", hours: 1.5, transport: "taxi" },
      { id: "flaming-mountains", hours: 2, transport: "taxi" }
    ] }
  ];
})();
