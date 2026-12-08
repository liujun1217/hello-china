/* Dali expansion: five text-first attractions with pending photos. */
(function () {
  "use strict";
  var city = (window.HELLO_CHINA_CITIES && window.HELLO_CHINA_CITIES.cities || []).filter(function (c) {
    return c.id === "dali";
  })[0];
  if (!city) return;

  city.attractions.push(
    {
      id: "shuanglang", zh: "双廊古镇", kind: "water", palette: "dusk", hours: 2.5, ticket: "free", photos: [], photosPending: true,
      name: { en: "Shuanglang Ancient Town", es: "Ciudad Antigua de Shuanglang", ja: "双廊古鎮", ko: "솽랑 고진", fr: "Vieille ville de Shuanglang", de: "Altstadt Shuanglang", ru: "Древний город Шуанлан", ar: "بلدة شوانغلانغ القديمة" },
      blurb: {
        en: "A lakeside village on Erhai's east shore with Bai courtyards, cafés, piers and sunrise views over Cangshan.",
        es: "Una aldea junto al lago en la orilla este de Erhai con patios bai, cafés, muelles y amaneceres sobre Cangshan.",
        ja: "洱海東岸の湖畔村。ベイ族の中庭、カフェ、桟橋、蒼山の日の出があります。",
        ko: "얼하이 동쪽 기슭의 호숫가 마을. 바이족 안뜰, 카페, 부두, 창산 일출이 있습니다.",
        fr: "Un village au bord du lac sur la rive est d'Erhai avec cours bai, cafés, jetées et levers de soleil sur Cangshan.",
        de: "Ein Seedorf am Ostufer des Erhai mit Bai-Höfen, Cafés, Stegen und Sonnenaufgängen über Cangshan.",
        ru: "Прибрежная деревня на восточном берегу Эрхая с дворами бай, кафе, причалами и рассветами над Цаншанем.",
        ar: "قرية على بحيرة إرهاي الشرقية بأفنية باي ومقاهي وأرصفة وشروق شمس على تسانغشان."
      }
    },
    {
      id: "shaxi", zh: "沙溪古镇", kind: "lane", palette: "clay", hours: 2.5, ticket: "free", photos: [], photosPending: true,
      name: { en: "Shaxi Ancient Town", es: "Ciudad Antigua de Shaxi", ja: "沙渓古鎮", ko: "사시 고진", fr: "Vieille ville de Shaxi", de: "Altstadt Shaxi", ru: "Древний город Шаси", ar: "بلدة شاشي القديمة" },
      blurb: {
        en: "A Tea Horse Road market town with a Ming theatre stage, stone bridge, old temples and quiet cobbled lanes.",
        es: "Una villa comercial de la Ruta del Té y los Caballos con escenario Ming, puente de piedra, templos y calles empedradas.",
        ja: "茶馬古道の交易町。明の戯台、石橋、古寺、静かな石畳があります。",
        ko: "차마고도 교역 마을. 명나라 극장, 돌다리, 옛 사원, 조용한 돌길이 있습니다.",
        fr: "Une ville marchande de la route du thé et des chevaux avec scène Ming, pont de pierre, temples et ruelles pavées.",
        de: "Eine Handelsstadt der Tee-Pferde-Straße mit Ming-Bühne, Steinbrücke, alten Tempeln und ruhigen Kopfsteinpflastergassen.",
        ru: "Торговый городок Чайно-лошадиного пути с минской сценой, каменным мостом, храмами и тихими булыжными улочками.",
        ar: "بلدة تجارية على طريق الشاي والخيول بمسرح مينغ وجسر حجري ومعابد وأزقة حجرية هادئة."
      }
    },
    {
      id: "butterfly-spring", zh: "蝴蝶泉", kind: "garden", palette: "jade", hours: 1.5, ticket: "¥40", photos: [], photosPending: true,
      name: { en: "Butterfly Spring", es: "Manantial de las Mariposas", ja: "蝴蝶泉", ko: "나비샘", fr: "Source des papillons", de: "Schmetterlingsquelle", ru: "Источник бабочек", ar: "نبع الفراشات" },
      blurb: {
        en: "A spring and park at the foot of Cangshan, famous for butterfly season and Bai romantic legends.",
        es: "Un manantial y parque al pie de Cangshan, famoso por la temporada de mariposas y las leyendas románticas bai.",
        ja: "蒼山麓の泉と公園。蝶の季節とベイ族の恋愛伝説で知られます。",
        ko: "창산 기슭의 샘과 공원. 나비 시즌과 바이족 사랑 전설로 유명합니다.",
        fr: "Une source et un parc au pied du Cangshan, célèbres pour la saison des papillons et les légendes romantiques bai.",
        de: "Eine Quelle und ein Park am Fuß des Cangshan, berühmt für die Schmetterlingssaison und bai-Liebeslegenden.",
        ru: "Источник и парк у подножия Цаншаня, известные сезоном бабочек и романтическими легендами бай.",
        ar: "نبع وحديقة عند سفح تسانغشان، تشتهر بموسم الفراشات وأساطير الحب الباي."
      }
    },
    {
      id: "tianlong-studios", zh: "天龙八部影视城", kind: "palace", palette: "clay", hours: 2, ticket: "¥52", photos: [], photosPending: true,
      name: { en: "Tianlong Babu Film Studio", es: "Estudio de Cine Tianlong Babu", ja: "天龍八部撮影所", ko: "톈룽바부 영화세트장", fr: "Studio de cinéma Tianlong Babu", de: "Tianlong-Babu-Filmstudio", ru: "Киностудия «Тяньлун бабу»", ar: "استوديو تيانلونغ بابو السينمائي" },
      blurb: {
        en: "A Song-era film set built for the Jin Yong adaptation, with city gates, palace halls and costumed shows.",
        es: "Un decorado de la era Song construido para la adaptación de Jin Yong, con puertas, salas de palacio y espectáculos de época.",
        ja: "金庸原作ドラマのために建てられた宋代の撮影セット。城門、宮殿、時代衣装ショーがあります。",
        ko: "김용 원작 드라마를 위해 지은 송나라 세트. 성문, 궁전, 의상 공연이 있습니다.",
        fr: "Un décor de l'époque Song construit pour l'adaptation de Jin Yong, avec portes, palais et spectacles costumés.",
        de: "Ein Filmset der Song-Zeit für die Jin-Yong-Adaption mit Stadttoren, Palasthallen und Kostümshows.",
        ru: "Декорации эпохи Сун для экранизации Цзинь Юна с воротами, дворцовыми залами и костюмированными шоу.",
        ar: "ديكور من عهد سونغ بُني لاقتباس جين يونغ ببوابات وقاعات قصر وعروض بالأزياء."
      }
    },
    {
      id: "jizushan", zh: "鸡足山", kind: "mountain", palette: "jade", hours: 4, ticket: "¥80", photos: [], photosPending: true,
      name: { en: "Mount Jizu", es: "Monte Jizu", ja: "鶏足山", ko: "지쭈산", fr: "Mont Jizu", de: "Jizu-Berg", ru: "Гора Цзицзу", ar: "جبل جيزو" },
      blurb: {
        en: "A sacred Buddhist mountain east of Erhai with cliff temples, golden summit halls and sunrise cloud seas.",
        es: "Una montaña budista sagrada al este de Erhai con templos en acantilados, salas doradas en la cima y mares de nubes al amanecer.",
        ja: "洱海東の仏教聖山。崖寺、金の山頂堂、日の出の雲海があります。",
        ko: "얼하이 동쪽의 불교 성산. 절벽 사원, 금빛 정상 전각, 일출 운해가 있습니다.",
        fr: "Une montagne bouddhiste sacrée à l'est d'Erhai avec temples de falaise, halls dorés au sommet et mers de nuages au lever du soleil.",
        de: "Ein heiliger buddhistischer Berg östlich des Erhai mit Klippentempeln, goldenen Gipfelhallen und Sonnenaufgangs-Wolkenmeer.",
        ru: "Священная буддийская гора к востоку от Эрхая с храмами в скалах, золотыми залами на вершине и облачным морем на рассвете.",
        ar: "جبل بوذي مقدس شرق إرهاي بمعابد جرفية وقاعات ذهبية على القمة وبحار سحب عند الشروق."
      }
    }
  );

  city.route = [
    { stops: [
      { id: "dali-ancient-city", hours: 2, transport: "walk" },
      { id: "three-pagodas", hours: 1.5, transport: "taxi" },
      { id: "cangshan", hours: 4, transport: "taxi" }
    ] },
    { stops: [
      { id: "erhai-lake", hours: 3, transport: "taxi" },
      { id: "xizhou-ancient-town", hours: 2, transport: "taxi" },
      { id: "shuanglang", hours: 2.5, transport: "taxi" }
    ] },
    { stops: [
      { id: "butterfly-spring", hours: 1.5, transport: "taxi" },
      { id: "tianlong-studios", hours: 2, transport: "taxi" }
    ] },
    { stops: [
      { id: "shaxi", hours: 2.5, transport: "taxi" },
      { id: "jizushan", hours: 4, transport: "taxi" }
    ] }
  ];
})();
