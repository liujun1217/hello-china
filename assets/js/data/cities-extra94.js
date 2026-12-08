/* Final four cities: text-first additions with pending photos. */
(function () {
  "use strict";
  var city = (window.HELLO_CHINA_CITIES && window.HELLO_CHINA_CITIES.cities || []).filter(function (c) { return c.id === "gaoyou"; })[0];
  if (!city) return;
  city.attractions.push(
    {
      id: "wang-zengqi-memorial", zh: "汪曾祺纪念馆", kind: "palace", palette: "clay", hours: 1.5, ticket: "free", photos: [], photosPending: true,
      name: { en: "Wang Zengqi Memorial", es: "Memorial Wang Zengqi", ja: "汪曽祺記念館", ko: "왕쩡치 기념관", fr: "Mémorial Wang Zengqi", de: "Wang-Zengqi-Gedenkhalle", ru: "Мемориал Ван Цзэнци", ar: "نصب وانغ تسنغتشي" },
      blurb: {
        en: "A museum on the Gaoyou-born writer Wang Zengqi, with manuscripts, old photographs and courtyard rooms.",
        es: "Un museo sobre el escritor nacido en Gaoyou Wang Zengqi, con manuscritos, fotografías antiguas y salas.",
        ja: "高郵出身の作家・汪曽祺の記念館。原稿、古写真、中庭の部屋があります。",
        ko: "가오유 출신 작가 왕쩡치 기념관. 원고, 옛 사진, 안뜰 방이 있습니다.",
        fr: "Un musée consacré à l'écrivain natif de Gaoyou Wang Zengqi, avec manuscrits, photos anciennes et salles.",
        de: "Ein Museum über den in Gaoyou geborenen Schriftsteller Wang Zengqi mit Manuskripten, Fotos und Hofräumen.",
        ru: "Музей писателя Ван Цзэнци, уроженца Гаою, с рукописями, старыми фото и дворами.",
        ar: "متحف للكاتب المولود في غاويو وانغ تسنغتشي بمخطوطات وصور قديمة وغرف فناء."
      }
    },
    {
      id: "gaoyou-pawnshop", zh: "高邮当铺", kind: "palace", palette: "stone", hours: 1, ticket: "¥30", photos: [], photosPending: true,
      name: { en: "Gaoyou Pawnshop", es: "Casa de Empeños de Gaoyou", ja: "高郵質屋", ko: "가오유 전당포", fr: "Mont-de-piété de Gaoyou", de: "Gaoyou-Pfandhaus", ru: "Ломбард Гаою", ar: "مرتهن غاويو" },
      blurb: {
        en: "A Qing-era pawnshop with thick walls, high counters and storerooms, showing old canal-town finance.",
        es: "Una casa de empeños Qing con muros gruesos, mostradores altos y almacenes, que muestra las finanzas del viejo pueblo del canal.",
        ja: "清代の質屋。厚い壁、高いカウンター、倉庫があり、運河町の金融史を伝えます。",
        ko: "청나라 전당포. 두꺼운 벽, 높은 카운터, 창고가 있어 옛 운하 마을 금융을 보여줍니다.",
        fr: "Un mont-de-piété Qing aux murs épais, comptoirs hauts et réserves, témoin de la finance du vieux bourg canalier.",
        de: "Ein Pfandhaus der Qing-Zeit mit dicken Mauern, hohen Theken und Lagerräumen, Zeugnis der Kanalstadt-Finanzen.",
        ru: "Ломбард эпохи Цин с толстыми стенами, высокими прилавками и складами, свидетель финансов старого канального городка.",
        ar: "مرتهن من عهد تشينغ بجدران سميكة ومناضد عالية ومخازن، يعرض مالية بلدة القناة القديمة."
      }
    },
    {
      id: "jieshou-old-town", zh: "界首古镇", kind: "water", palette: "dusk", hours: 2, ticket: "free", photos: [], photosPending: true,
      name: { en: "Jieshou Ancient Town", es: "Ciudad Antigua de Jieshou", ja: "界首古鎮", ko: "제서우 고진", fr: "Vieille ville de Jieshou", de: "Altstadt Jieshou", ru: "Древний город Цзешоу", ar: "بلدة جيشو القديمة" },
      blurb: {
        en: "A canal-side old town with stone streets, old shops, riverside wharves and relaxed lake cuisine.",
        es: "Una villa antigua junto al canal con calles de piedra, tiendas antiguas, muelles y cocina lacustre.",
        ja: "運河沿いの古い町。石畳、古い店、川辺の船着き場、湖の料理があります。",
        ko: "운하변 옛 마을. 돌길, 옛 상점, 강변 부두, 호수 요리가 있습니다.",
        fr: "Une vieille ville au bord du canal avec rues de pierre, vieilles boutiques, quais et cuisine lacustre.",
        de: "Eine Altstadt am Kanal mit Steinstraßen, alten Läden, Uferkais und Seenküche.",
        ru: "Старый городок у канала с каменными улицами, старыми лавками, пристанями и озёрной кухней.",
        ar: "بلدة قديمة على القناة بشوارع حجرية ومتاجر قديمة وأرصفة نهرية ومطبخ بحيري."
      }
    }
  );
  city.route = [
    { stops: [{ id: "gaoyou-lake", hours: 2.5, transport: "taxi" }, { id: "yucheng-post", hours: 1.5, transport: "walk" }, { id: "nanmen-street", hours: 1.5, transport: "walk" }] },
    { stops: [{ id: "wenyoutai", hours: 1.5, transport: "taxi" }, { id: "zhenguo-temple-gaoyou", hours: 1.5, transport: "taxi" }, { id: "wang-zengqi-memorial", hours: 1.5, transport: "taxi" }] },
    { stops: [{ id: "gaoyou-pawnshop", hours: 1, transport: "walk" }, { id: "jieshou-old-town", hours: 2, transport: "taxi" }] }
  ];
})();

(function () {
  "use strict";
  var city = (window.HELLO_CHINA_CITIES && window.HELLO_CHINA_CITIES.cities || []).filter(function (c) { return c.id === "jiuzhaigou"; })[0];
  if (!city) return;
  city.attractions.push(
    {
      id: "nuorilang-waterfall", zh: "诺日朗瀑布", kind: "water", palette: "jade", hours: 1, ticket: "¥190", photos: [], photosPending: true,
      name: { en: "Nuorilang Waterfall", es: "Cascada Nuorilang", ja: "ノリラン瀑布", ko: "누오리랑 폭포", fr: "Cascade Nuorilang", de: "Nuorilang-Wasserfall", ru: "Водопад Норилан", ar: "شلال نوريلانغ" },
      blurb: {
        en: "A wide travertine waterfall at the heart of Jiuzhaigou, best seen in summer and autumn.",
        es: "Una ancha cascada de travertino en el corazón de Jiuzhaigou, mejor en verano y otoño.",
        ja: "九寨溝中心の幅広い石灰華の滝。夏と秋が最適です。",
        ko: "주자이거우 중심의 넓은 석회화 폭포. 여름과 가을이 가장 좋습니다.",
        fr: "Une large cascade de travertin au cœur de Jiuzhaigou, idéale en été et en automne.",
        de: "Ein breiter Travertinwasserfall im Herzen von Jiuzhaigou, am schönsten im Sommer und Herbst.",
        ru: "Широкий травертиновый водопад в центре Цзючжайгоу, лучше всего летом и осенью.",
        ar: "شلال ترافرتيني عريض في قلب جيوتشايقو، أفضل في الصيف والخريف."
      }
    },
    {
      id: "five-flower-lake", zh: "五花海", kind: "water", palette: "jade", hours: 1.5, ticket: "¥190", photos: [], photosPending: true,
      name: { en: "Five Flower Lake", es: "Lago de las Cinco Flores", ja: "五花海", ko: "우화하이", fr: "Lac des Cinq Fleurs", de: "Fünf-Blumen-See", ru: "Озеро Пяти цветов", ar: "بحيرة الزهور الخمس" },
      blurb: {
        en: "Jiuzhaigou's most colourful lake, with sunken logs, turquoise shallows and autumn forest reflections.",
        es: "El lago más colorido de Jiuzhaigou, con troncos sumergidos, aguas turquesas y reflejos otoñales.",
        ja: "九寨溝で最も色彩豊かな湖。水没した木、ターコイズの浅瀬、秋の森の反射があります。",
        ko: "주자이거우에서 가장 다채로운 호수. 물에 잠긴 나무, 청록 얕은 물, 가을 숲 반영이 있습니다.",
        fr: "Le lac le plus coloré de Jiuzhaigou, avec troncs immergés, eaux turquoise et reflets d'automne.",
        de: "Jiuzhaigous farbenprächtigster See mit versunkenen Baumstämmen, türkisfarbenen Untiefen und Herbstreflexionen.",
        ru: "Самое красочное озеро Цзючжайгоу с затонувшими стволами, бирюзовыми отмелями и осенними отражениями.",
        ar: "أكثر بحيرات جيوتشايقو ألواناً بجذوع غارقة ومياه فيروزية ضحلة وانعكاسات خريفية."
      }
    },
    {
      id: "long-lake", zh: "长海", kind: "water", palette: "jade", hours: 1.5, ticket: "¥190", photos: [], photosPending: true,
      name: { en: "Long Lake", es: "Lago Largo", ja: "長海", ko: "창하이", fr: "Long Lac", de: "Langer See", ru: "Длинное озеро", ar: "البحيرة الطويلة" },
      blurb: {
        en: "The largest and highest lake in Jiuzhaigou, a deep blue sheet beneath snow peaks and forest.",
        es: "El lago más grande y alto de Jiuzhaigou, una lámina azul profunda bajo picos nevados y bosque.",
        ja: "九寨溝で最大・最高所の湖。雪山と森の下に広がる深い青です。",
        ko: "주자이거우에서 가장 크고 높은 호수. 설봉과 숲 아래 깊은 푸른 물이 펼쳐집니다.",
        fr: "Le plus grand et le plus haut lac de Jiuzhaigou, nappe bleu profond sous les sommets enneigés.",
        de: "Der größte und höchste See Jiuzhaigous, eine tiefblaue Fläche unter Schneegipfeln und Wald.",
        ru: "Самое большое и высокое озеро Цзючжайгоу, глубокая синяя гладь под снежными пиками и лесом.",
        ar: "أكبر وأعلى بحيرة في جيوتشايقو، مسطح أزرق عميق تحت قمم ثلجية وغابة."
      }
    }
  );
  city.route = [
    { stops: [{ id: "jiuzhaigou-valley", hours: 6, transport: "taxi" }, { id: "nuorilang-waterfall", hours: 1, transport: "walk" }] },
    { stops: [{ id: "five-flower-lake", hours: 1.5, transport: "walk" }, { id: "long-lake", hours: 1.5, transport: "taxi" }, { id: "zharu-valley", hours: 2, transport: "taxi" }] },
    { stops: [{ id: "huanglong", hours: 4, transport: "taxi" }, { id: "shenxianchi", hours: 3, transport: "taxi" }] },
    { stops: [{ id: "jiuzhaigou-tibetan-village", hours: 2, transport: "taxi" }] }
  ];
})();

(function () {
  "use strict";
  var city = (window.HELLO_CHINA_CITIES && window.HELLO_CHINA_CITIES.cities || []).filter(function (c) { return c.id === "emeishan"; })[0];
  if (!city) return;
  city.attractions.push(
    {
      id: "qingyin-pavilion", zh: "清音阁", kind: "temple", palette: "jade", hours: 2, ticket: "¥160", photos: [], photosPending: true,
      name: { en: "Qingyin Pavilion", es: "Pabellón Qingyin", ja: "清音閣", ko: "칭인각", fr: "Pavillon Qingyin", de: "Qingyin-Pavillon", ru: "Павильон Цинъинь", ar: "جناح تشينغيين" },
      blurb: {
        en: "A temple pavilion between two streams on Mount Emei, with stone bridges, pools and forest trails.",
        es: "Un pabellón-templo entre dos arroyos del monte Emei, con puentes de piedra, pozas y senderos.",
        ja: "峨眉山の二つの渓流に挟まれた寺の楼閣。石橋、淵、森の道があります。",
        ko: "어메이산 두 계류 사이의 사원 누각. 돌다리, 못, 숲길이 있습니다.",
        fr: "Un pavillon-temple entre deux torrents du mont Emei, avec ponts de pierre, bassins et sentiers.",
        de: "Ein Tempelpavillon zwischen zwei Bächen am Emei-Berg mit Steinbrücken, Becken und Waldwegen.",
        ru: "Храм-павильон между двумя ручьями на горе Эмэй с каменными мостами, заводями и лесными тропами.",
        ar: "جناح معبد بين جدولين على جبل إميي بجسور حجرية وبرك وممرات غابات."
      }
    },
    {
      id: "tiger-cave-temple", zh: "伏虎寺", kind: "temple", palette: "clay", hours: 1.5, ticket: "¥160", photos: [], photosPending: true,
      name: { en: "Fuhu Temple", es: "Templo Fuhu", ja: "伏虎寺", ko: "푸후사", fr: "Temple Fuhu", de: "Fuhu-Tempel", ru: "Храм Фуху", ar: "معبد فوهو" },
      blurb: {
        en: "A quiet temple at the foot of Emei, surrounded by old trees and known for its nunneries and stone lanterns.",
        es: "Un templo tranquilo al pie del Emei, rodeado de árboles antiguos y conocido por sus conventos y faroles de piedra.",
        ja: "峨眉山麓の静かな寺。古木に囲まれ、尼寺と石灯籠で知られます。",
        ko: "어메이산 기슭의 조용한 사원. 오래된 나무에 둘러싸여 비구니 암자와 석등으로 유명합니다.",
        fr: "Un temple calme au pied de l'Emei, entouré de vieux arbres et connu pour ses couvents et lanternes de pierre.",
        de: "Ein ruhiger Tempel am Fuß des Emei, umgeben von alten Bäumen, bekannt für Nonnenklöster und Steinlaternen.",
        ru: "Тихий храм у подножия Эмэй в окружении старых деревьев, известный женскими монастырями и каменными фонарями.",
        ar: "معبد هادئ عند سفح إميي تحيط به أشجار قديمة ويشتهر بأديرة الراهبات والفوانيس الحجرية."
      }
    },
    {
      id: "dafo-chanlin", zh: "大佛禅院", kind: "temple", palette: "clay", hours: 2, ticket: "free", photos: [], photosPending: true,
      name: { en: "Dafo Chan Monastery", es: "Monasterio Chan Dafo", ja: "大仏禅院", ko: "대불선원", fr: "Monastère Chan Dafo", de: "Dafo-Chan-Kloster", ru: "Чань-монастырь Дафо", ar: "دير دافو تشان" },
      blurb: {
        en: "A vast modern Buddhist monastery complex at the foot of Emei, with towering halls and a peaceful park.",
        es: "Un vasto complejo monástico budista moderno al pie del Emei, con salas elevadas y un parque tranquilo.",
        ja: "峨眉山麓の大規模な現代仏教寺院群。高い堂宇と静かな公園があります。",
        ko: "어메이산 기슭의 거대한 현대 불교 사원군. 높은 전각과 평화로운 공원이 있습니다.",
        fr: "Un vaste complexe monastique bouddhiste moderne au pied de l'Emei, avec halls imposants et parc paisible.",
        de: "Ein großer moderner buddhistischer Klosterkomplex am Fuß des Emei mit hohen Hallen und friedlichem Park.",
        ru: "Огромный современный буддийский монастырский комплекс у подножия Эмэй с высокими залами и тихим парком.",
        ar: "مجمع دير بوذي حديث واسع عند سفح إميي بقاعات شاهقة وحديقة هادئة."
      }
    }
  );
  city.route = [
    { stops: [{ id: "baoguo-temple", hours: 1.5, transport: "walk" }, { id: "tiger-cave-temple", hours: 1.5, transport: "walk" }] },
    { stops: [{ id: "wannian-temple", hours: 2, transport: "taxi" }, { id: "qingyin-pavilion", hours: 2, transport: "walk" }] },
    { stops: [{ id: "emei-golden-summit", hours: 4, transport: "taxi" }, { id: "emei-lake", hours: 1.5, transport: "taxi" }] },
    { stops: [{ id: "dafo-chanlin", hours: 2, transport: "taxi" }] }
  ];
})();

(function () {
  "use strict";
  var city = (window.HELLO_CHINA_CITIES && window.HELLO_CHINA_CITIES.cities || []).filter(function (c) { return c.id === "wudangshan"; })[0];
  if (!city) return;
  city.attractions.push(
    {
      id: "yuzhen-palace", zh: "遇真宫", kind: "temple", palette: "clay", hours: 1, ticket: "¥140", photos: [], photosPending: true,
      name: { en: "Yuzhen Palace", es: "Palacio Yuzhen", ja: "遇真宮", ko: "위전궁", fr: "Palais Yuzhen", de: "Yuzhen-Palast", ru: "Дворец Юйчжэнь", ar: "قصر يوتشن" },
      blurb: {
        en: "A Ming Taoist palace at the Wudang entrance, associated with Zhang Sanfeng and tai chi legends.",
        es: "Un palacio taoísta Ming en la entrada de Wudang, asociado con Zhang Sanfeng y las leyendas del tai chi.",
        ja: "武当山入口の明代道教宮殿。張三丰と太極拳の伝説で知られます。",
        ko: "우당산 입구의 명나라 도교 궁전. 장삼봉과 태극권 전설과 관련됩니다.",
        fr: "Un palais taoïste Ming à l'entrée de Wudang, associé à Zhang Sanfeng et aux légendes du tai-chi.",
        de: "Ein taoistischer Ming-Palast am Wudang-Eingang, verbunden mit Zhang Sanfeng und Tai-Chi-Legenden.",
        ru: "Даосский дворец эпохи Мин у входа в Удан, связанный с Чжан Саньфэном и легендами тайцзи.",
        ar: "قصر طاوي من عهد مينغ عند مدخل وودانغ، مرتبط بتشانغ سانفنغ وأساطير التاي تشي."
      }
    },
    {
      id: "yuxu-palace", zh: "玉虚宫", kind: "temple", palette: "clay", hours: 1.5, ticket: "¥140", photos: [], photosPending: true,
      name: { en: "Yuxu Palace", es: "Palacio Yuxu", ja: "玉虚宮", ko: "위허궁", fr: "Palais Yuxu", de: "Yuxu-Palast", ru: "Дворец Юйсюй", ar: "قصر يوشو" },
      blurb: {
        en: "The largest surviving Taoist palace complex at Wudang, with vast courtyards, stone platforms and Ming halls.",
        es: "El mayor conjunto palaciego taoísta de Wudang, con amplios patios, plataformas de piedra y salas Ming.",
        ja: "武当山最大の現存道教宮殿群。広い中庭、石壇、明の殿堂があります。",
        ko: "우당산 최대 현존 도교 궁전군. 넓은 안뜰, 석조 단, 명나라 전각이 있습니다.",
        fr: "Le plus grand complexe palatial taoïste conservé de Wudang, avec vastes cours, terrasses de pierre et halls Ming.",
        de: "Der größte erhaltene taoistische Palastkomplex in Wudang mit weiten Höfen, Steinterrassen und Ming-Hallen.",
        ru: "Крупнейший сохранившийся даосский дворцовый комплекс Удана с обширными дворами, каменными террасами и залами Мин.",
        ar: "أكبر مجمع قصر طاوي باقٍ في وودانغ بأفنية واسعة ومنصات حجرية وقاعات مينغ."
      }
    },
    {
      id: "xuanyue-gate", zh: "玄岳门", kind: "palace", palette: "stone", hours: 1, ticket: "free", photos: [], photosPending: true,
      name: { en: "Xuanyue Gate", es: "Puerta Xuanyue", ja: "玄岳門", ko: "쉬안웨문", fr: "Porte Xuanyue", de: "Xuanyue-Tor", ru: "Ворота Сюаньюэ", ar: "بوابة شوانيويه" },
      blurb: {
        en: "A grand stone memorial archway marking the old imperial route into the Wudang mountains.",
        es: "Un gran arco conmemorativo de piedra que marca la antigua ruta imperial a las montañas Wudang.",
        ja: "武当山への旧皇帝道を示す壮大な石の牌坊。",
        ko: "우당산으로 이어지는 옛 황실 길을 표시하는 웅장한 석조 패방.",
        fr: "Un grand arc commémoratif en pierre marquant l'ancienne route impériale vers les monts Wudang.",
        de: "Ein großer steinerner Ehrenbogen, der die alte kaiserliche Route in die Wudang-Berge markiert.",
        ru: "Большая каменная мемориальная арка, отмечающая старый императорский путь в горы Удан.",
        ar: "قوس تذكاري حجري كبير يحدد الطريق الإمبراطوري القديم إلى جبال وودانغ."
      }
    }
  );
  city.route = [
    { stops: [{ id: "xuanyue-gate", hours: 1, transport: "taxi" }, { id: "yuzhen-palace", hours: 1, transport: "walk" }] },
    { stops: [{ id: "yuxu-palace", hours: 1.5, transport: "taxi" }, { id: "taizipo", hours: 1.5, transport: "taxi" }] },
    { stops: [{ id: "purple-cloud-palace", hours: 1.5, transport: "taxi" }, { id: "nanyan-palace", hours: 2, transport: "taxi" }] },
    { stops: [{ id: "wudang-golden-summit", hours: 4, transport: "taxi" }, { id: "xiaoyaogu", hours: 2, transport: "taxi" }] }
  ];
})();
