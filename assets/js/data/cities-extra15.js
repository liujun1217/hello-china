/* Guilin expansion: six popular attractions and a four-day route. */
(function () {
  "use strict";
  var city = (window.HELLO_CHINA_CITIES && window.HELLO_CHINA_CITIES.cities || []).filter(function (c) {
    return c.id === "guilin";
  })[0];
  if (!city) return;

  city.attractions.push(
    {
      id: "elephant-trunk-hill", zh: "象鼻山", kind: "water", palette: "jade", hours: 1.5, ticket: "free", photosPending: true,
      photos: ["/uploads/real/bing-gl-elephant-2.jpg"], photoCredit: "Bing Images",
      name: { en: "Elephant Trunk Hill", es: "Colina de la Trompa de Elefante", ja: "象鼻山", ko: "코끼리코산", fr: "Colline de la Trompe d'Éléphant", de: "Elefantenrüssel-Hügel", ru: "Холм Хобот слона", ar: "تل خرطوم الفيل" },
      blurb: {
        en: "Guilin's signature limestone arch rising from the Li River, best seen from the riverside park.",
        es: "El arco de piedra caliza más famoso de Guilin, emergiendo del río Li; se ve mejor desde el parque ribereño.",
        ja: "漓江からそびえる桂林の象徴的な石灰岩のアーチ。川沿いの公園からの眺めが最高です。",
        ko: "리강에서 솟은 구이린의 상징적인 석회암 아치. 강변 공원에서 보는 것이 좋습니다.",
        fr: "L'arche calcaire emblématique de Guilin qui sort de la rivière Li, à admirer depuis le parc riverain.",
        de: "Guilins Wahrzeichen, ein Kalksteinbogen im Li-Fluss, am besten vom Uferpark aus zu sehen.",
        ru: "Символ Гуйлиня: известняковая арка, поднимающаяся из реки Ли; лучше смотреть из прибрежного парка.",
        ar: "قوس الحجر الجيري الشهير في قويلين يخرج من نهر لي، ويُرى أفضل من حديقة الضفة."
      }
    },
    {
      id: "two-rivers-four-lakes", zh: "两江四湖", kind: "water", palette: "night", hours: 2, ticket: "cruise from ¥210", photosPending: true,
      photos: ["/uploads/real/bing-gl-tworivers-2.jpg"], photoCredit: "Bing Images",
      name: { en: "Two Rivers & Four Lakes", es: "Dos ríos y cuatro lagos", ja: "両江四湖", ko: "두 강과 네 호수", fr: "Deux rivières et quatre lacs", de: "Zwei Flüsse & vier Seen", ru: "Две реки и четыре озера", ar: "نهران وأربع بحيرات" },
      blurb: {
        en: "A night cruise linking the Li and Taohua rivers with four city lakes, pagodas and illuminated bridges.",
        es: "Un crucero nocturno que une los ríos Li y Taohua con cuatro lagos urbanos, pagodas y puentes iluminados.",
        ja: "漓江と桃花江、四つの湖を結ぶ夜間クルーズ。塔とライトアップされた橋が楽しめます。",
        ko: "리강과 타오화강, 네 호수를 잇는 야간 크루즈. 탑과 조명 다리가 아름답습니다.",
        fr: "Une croisière nocturne reliant les rivières Li et Taohua à quatre lacs urbains, pagodes et ponts illuminés.",
        de: "Eine Nachtfahrt zwischen Li- und Taohua-Fluss und vier Stadtseen, mit Pagoden und beleuchteten Brücken.",
        ru: "Ночной круиз между реками Ли и Таохуа и четырьмя городскими озёрами, с пагодами и подсвеченными мостами.",
        ar: "رحلة ليلية تربط نهري لي وتاوهوا بأربع بحيرات مدينة، مع معابد وجسور مضاءة."
      }
    },
    {
      id: "jingjiang-prince-city", zh: "靖江王城", kind: "palace", palette: "gold", hours: 1.5, ticket: "¥100", photosPending: true,
      photos: ["/uploads/real/bing-gl-prince-2.jpg"], photoCredit: "Bing Images",
      name: { en: "Jingjiang Prince City", es: "Ciudad del Príncipe Jingjiang", ja: "靖江王城", ko: "징장 왕성", fr: "Cité du prince Jingjiang", de: "Jingjiang-Fürstenstadt", ru: "Город князя Цзинцзян", ar: "مدينة الأمير جينغجيانغ" },
      blurb: {
        en: "A Ming princely palace complex beside Solitary Beauty Peak, with halls, gardens and city-wall views.",
        es: "Un complejo palaciego Ming junto al Pico de la Belleza Solitaria, con salones, jardines y vistas a la muralla.",
        ja: "独秀峰のそばにある明代の王府。殿舎、庭園、城壁の眺めがあります。",
        ko: "두슈펑 옆 명나라 왕부. 전각, 정원, 성벽 전망이 있습니다.",
        fr: "Un palais princier Ming près du pic de la Beauté Solitaire, avec salles, jardins et vues sur la muraille.",
        de: "Eine fürstliche Ming-Palastanlage am Solitary Beauty Peak mit Hallen, Gärten und Blick auf die Stadtmauer.",
        ru: "Княжеский дворцовый комплекс эпохи Мин у пика Одинокой красоты: залы, сады и вид на городскую стену.",
        ar: "مجمع قصر أميري من عهد مينغ بجوار قمة الجمال المنفرد، بقاعات وحدائق وإطلالات على السور."
      }
    },
    {
      id: "reed-flute-cave", zh: "芦笛岩", kind: "cave", palette: "violet", hours: 1.5, ticket: "¥90", photosPending: true,
      photos: ["/uploads/real/bing-gl-reed-2.jpg"], photoCredit: "Bing Images",
      name: { en: "Reed Flute Cave", es: "Cueva de la Flauta de Caña", ja: "芦笛岩", ko: "루디 동굴", fr: "Grotte de la Flûte de Roseau", de: "Schilfflöten-Höhle", ru: "Пещера Тростниковой флейты", ar: "كهف الناي القصبي" },
      blurb: {
        en: "A large limestone cave of stalactites and stalagmites, colourfully lit and easy to visit.",
        es: "Una gran cueva de caliza con estalactitas y estalagmitas, iluminada con colores y fácil de visitar.",
        ja: "鍾乳石と石筍が広がる大きな石灰岩洞窟。カラフルな照明で見学しやすいです。",
        ko: "종유석과 석순이 있는 큰 석회암 동굴. 화려한 조명으로 관람하기 쉽습니다.",
        fr: "Une grande grotte calcaire avec stalactites et stalagmites, éclairée de couleurs et facile à visiter.",
        de: "Eine große Kalksteinhöhle mit Stalaktiten und Stalagmiten, bunt beleuchtet und leicht zu besuchen.",
        ru: "Большая известняковая пещера со сталактитами и сталагмитами, с цветной подсветкой.",
        ar: "كهف حجري جيري كبير بالهوابط والصواعد، مضاء بألوان ويسهل زيارته."
      }
    },
    {
      id: "xingping-ancient-town", zh: "兴坪古镇", kind: "lane", palette: "clay", hours: 1.5, ticket: "free", photosPending: true,
      photos: ["/uploads/real/bing-gl-xingping-1.jpg"], photoCredit: "Bing Images",
      name: { en: "Xingping Ancient Town", es: "Ciudad Antigua de Xingping", ja: "興坪古鎮", ko: "싱핑 고진", fr: "Vieille ville de Xingping", de: "Altstadt Xingping", ru: "Древний город Синпин", ar: "بلدة شينغبينغ القديمة" },
      blurb: {
        en: "A small riverside town with old streets and the classic Li River karst view on the 20-yuan banknote.",
        es: "Un pequeño pueblo ribereño con calles antiguas y la vista kárstica del río Li que aparece en el billete de 20 yuanes.",
        ja: "古い通りが残る川沿いの小さな町。20元札に描かれた漓江のカルスト景観で知られます。",
        ko: "옛 거리가 남은 작은 강변 마을. 20위안 지폐에 담긴 리강 카르스트 경관으로 유명합니다.",
        fr: "Une petite ville fluviale aux vieilles rues, avec la vue karstique du Li reproduite sur le billet de 20 yuans.",
        de: "Eine kleine Stadt am Fluss mit alten Gassen und dem Li-Karstmotiv, das auf dem 20-Yuan-Schein zu sehen ist.",
        ru: "Маленький прибрежный городок со старыми улицами и классическим карстовым видом Ли, изображённым на банкноте 20 юаней.",
        ar: "بلدة صغيرة على النهر بأزقة قديمة وإطلالة كارستية لنهر لي ظهرت على ورقة 20 يوان."
      }
    },
    {
      id: "yulong-river", zh: "遇龙河", kind: "water", palette: "jade", hours: 2, ticket: "raft from ¥200", photosPending: true,
      photos: ["/uploads/real/bing-gl-yulong-2.jpg"], photoCredit: "Bing Images",
      name: { en: "Yulong River", es: "Río Yulong", ja: "遇龍河", ko: "위룽강", fr: "Rivière Yulong", de: "Yulong-Fluss", ru: "Река Юйлун", ar: "نهر يولونغ" },
      blurb: {
        en: "A quieter tributary of the Li River, with bamboo rafts, rice paddies and karst peaks near Yangshuo.",
        es: "Un afluente más tranquilo del río Li, con balsas de bambú, arrozales y picos kársticos cerca de Yangshuo.",
        ja: "漓江の静かな支流。陽朔近くで竹筏、田んぼ、カルストの峰々が楽しめます。",
        ko: "리강의 조용한 지류. 양숴 근처에서 대나무 뗏목, 논, 카르스트 봉우리를 즐길 수 있습니다.",
        fr: "Un affluent plus calme du Li, avec radeaux de bambou, rizières et pics karstiques près de Yangshuo.",
        de: "Ein ruhigerer Nebenfluss des Li mit Bambusflößen, Reisfeldern und Karstgipfeln bei Yangshuo.",
        ru: "Более тихий приток Ли с бамбуковыми плотами, рисовыми полями и карстовыми пиками у Яншо.",
        ar: "رافد أهدأ لنهر لي، مع أطواف خيزران وحقول أرز وقمم كارستية قرب يانغشو."
      }
    }
  );

  city.route = [
    { stops: [
      { id: "li-river", hours: 4, transport: "taxi" },
      { id: "xingping-ancient-town", hours: 1.5, transport: "walk" }
    ] },
    { stops: [{ id: "longji-terraces", hours: 6, transport: "taxi" }] },
    { stops: [
      { id: "elephant-trunk-hill", hours: 1.5, transport: "walk" },
      { id: "jingjiang-prince-city", hours: 1.5, transport: "walk" },
      { id: "two-rivers-four-lakes", hours: 2, transport: "walk" }
    ] },
    { stops: [
      { id: "reed-flute-cave", hours: 1.5, transport: "taxi" },
      { id: "yulong-river", hours: 2, transport: "taxi" },
      { id: "west-street", hours: 1.5, transport: "taxi" }
    ] }
  ];
})();
