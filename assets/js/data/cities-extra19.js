/* Wuxi expansion: five attractions and a four-day route. */
(function () {
  "use strict";
  var city = (window.HELLO_CHINA_CITIES && window.HELLO_CHINA_CITIES.cities || []).filter(function (c) {
    return c.id === "wuxi";
  })[0];
  if (!city) return;

  city.attractions.push(
    {
      id: "nianhua-bay", zh: "拈花湾", kind: "garden", palette: "dusk", hours: 3, ticket: "¥120",
      photos: ["/uploads/real/nianhua-bay-1.jpg", "/uploads/real/nianhua-bay-2.jpg", "/uploads/real/nianhua-bay-3.jpg", "/uploads/real/nianhua-bay-4.jpg", "/uploads/real/nianhua-bay-5.jpg", "/uploads/real/nianhua-bay-6.jpg", "/uploads/real/nianhua-bay-7.jpg", "/uploads/real/nianhua-bay-8.jpg", "/uploads/real/nianhua-bay-9.jpg", "/uploads/real/nianhua-bay-10.jpg"], photoCredit: "Bing Images",
      name: { en: "Nianhua Bay", es: "Bahía Nianhua", ja: "拈花湾", ko: "녠화만", fr: "Baie de Nianhua", de: "Nianhua-Bucht", ru: "Бухта Няньхуа", ar: "خليج نيان هوا" },
      blurb: {
        en: "A Zen-themed resort of wooden buildings, gardens, teahouses and evening light shows beside Taihu Lake.",
        es: "Un complejo de estilo zen con edificios de madera, jardines, casas de té y espectáculos nocturnos junto al lago Taihu.",
        ja: "太湖のほとりにある禅テーマのリゾート。木造建築、庭園、茶館、夜のライトショーがあります。",
        ko: "타이후호 옆 선 테마 리조트. 목조 건물, 정원, 찻집, 야간 조명 쇼가 있습니다.",
        fr: "Un complexe zen en bois avec jardins, maisons de thé et spectacles lumineux au bord du lac Taihu.",
        de: "Ein Zen-Resort aus Holzbauten mit Gärten, Teehäusern und abendlichen Lichtshows am Taihu-See.",
        ru: "Дзен-курорт с деревянными зданиями, садами, чайными и вечерними световыми шоу у озера Тайху.",
        ar: "منتجع بطابع زن بمبانٍ خشبية وحدائق ومقاهي شاي وعروض ضوء مسائية بجوار بحيرة تايهو."
      }
    },
    {
      id: "nanchang-street", zh: "南长街", kind: "lane", palette: "night", hours: 1.5, ticket: "free",
      photos: ["/uploads/real/nanchang-street-1.jpg", "/uploads/real/nanchang-street-2.jpg", "/uploads/real/nanchang-street-3.jpg", "/uploads/real/nanchang-street-4.jpg", "/uploads/real/nanchang-street-5.jpg", "/uploads/real/nanchang-street-6.jpg", "/uploads/real/nanchang-street-7.jpg", "/uploads/real/nanchang-street-8.jpg", "/uploads/real/nanchang-street-9.jpg", "/uploads/real/nanchang-street-10.jpg", "/uploads/real/nanchang-street-11.jpg", "/uploads/real/nanchang-street-12.jpg", "/uploads/real/nanchang-street-13.jpg", "/uploads/real/nanchang-street-14.jpg", "/uploads/real/nanchang-street-15.jpg", "/uploads/real/nanchang-street-16.jpg", "/uploads/real/nanchang-street-17.jpg", "/uploads/real/nanchang-street-18.jpg", "/uploads/real/nanchang-street-19.jpg", "/uploads/real/nanchang-street-20.jpg"], photoCredit: "Bing Images",
      name: { en: "Nanchang Street", es: "Calle Nanchang", ja: "南長街", ko: "난창 거리", fr: "Rue Nanchang", de: "Nanchang-Straße", ru: "Улица Наньчан", ar: "شارع نانتشانغ" },
      blurb: {
        en: "A canal-side historic street of whitewashed houses, bridges, teahouses and evening food stalls.",
        es: "Una calle histórica junto al canal con casas encaladas, puentes, casas de té y puestos de comida nocturnos.",
        ja: "運河沿いの歴史ある通り。白壁の家、橋、茶館、夜の屋台が並びます。",
        ko: "운하변의 역사 거리. 흰 벽 집, 다리, 찻집, 야간 노점이 있습니다.",
        fr: "Une rue historique au bord du canal avec maisons blanches, ponts, maisons de thé et snacks du soir.",
        de: "Eine historische Straße am Kanal mit weiß getünchten Häusern, Brücken, Teehäusern und Abendimbissen.",
        ru: "Историческая улица у канала с белыми домами, мостами, чайными и вечерними закусочными.",
        ar: "شارع تاريخي على القناة ببيوت بيضاء وجسور ومقاهي شاي وأكشاك طعام مسائية."
      }
    },
    {
      id: "huishan-ancient-town", zh: "惠山古镇", kind: "lane", palette: "clay", hours: 2, ticket: "free",
      photos: ["/uploads/real/huishan-town-1.jpg", "/uploads/real/huishan-town-2.jpg", "/uploads/real/huishan-town-3.jpg", "/uploads/real/huishan-town-4.jpg", "/uploads/real/huishan-town-5.jpg", "/uploads/real/huishan-town-6.jpg", "/uploads/real/huishan-town-7.jpg", "/uploads/real/huishan-town-8.jpg", "/uploads/real/huishan-town-9.jpg", "/uploads/real/huishan-town-10.jpg", "/uploads/real/huishan-town-11.jpg", "/uploads/real/huishan-town-12.jpg", "/uploads/real/huishan-town-13.jpg", "/uploads/real/huishan-town-14.jpg", "/uploads/real/huishan-town-15.jpg", "/uploads/real/huishan-town-16.jpg", "/uploads/real/huishan-town-17.jpg", "/uploads/real/huishan-town-18.jpg", "/uploads/real/huishan-town-19.jpg", "/uploads/real/huishan-town-20.jpg"], photoCredit: "Bing Images",
      name: { en: "Huishan Ancient Town", es: "Ciudad Antigua de Huishan", ja: "恵山古鎮", ko: "후이산 고진", fr: "Vieille ville de Huishan", de: "Altstadt Huishan", ru: "Древний город Хуэйшань", ar: "بلدة هويشان القديمة" },
      blurb: {
        en: "A cluster of temples, ancestral halls and old lanes at the foot of Huishan, famous for clay figurines.",
        es: "Un conjunto de templos, salones ancestrales y callejones al pie de Huishan, famoso por sus figuras de barro.",
        ja: "恵山の麓にある寺、祠堂、古い路地の集まり。泥人形で知られます。",
        ko: "후이산 기슭의 사원, 사당, 옛 골목. 진흙 인형으로 유명합니다.",
        fr: "Un ensemble de temples, salles ancestrales et ruelles au pied de Huishan, célèbre pour ses figurines d'argile.",
        de: "Eine Ansammlung von Tempeln, Ahnengalerien und Gassen am Fuß des Huishan, berühmt für Tonfiguren.",
        ru: "Ансамбль храмов, родовых залов и старых переулков у подножия Хуэйшань, известный глиняными фигурками.",
        ar: "مجموعة من المعابد وقاعات الأجداد والأزقة عند سفح هويشان، تشتهر بتماثيل الطين."
      }
    },
    {
      id: "dangkou-ancient-town", zh: "荡口古镇", kind: "water", palette: "jade", hours: 2, ticket: "free",
      photos: ["/uploads/real/dangkou-town-1.jpg", "/uploads/real/dangkou-town-2.jpg", "/uploads/real/dangkou-town-3.jpg", "/uploads/real/dangkou-town-4.jpg", "/uploads/real/dangkou-town-5.jpg", "/uploads/real/dangkou-town-6.jpg", "/uploads/real/dangkou-town-7.jpg", "/uploads/real/dangkou-town-8.jpg", "/uploads/real/dangkou-town-9.jpg", "/uploads/real/dangkou-town-10.jpg", "/uploads/real/dangkou-town-11.jpg", "/uploads/real/dangkou-town-12.jpg", "/uploads/real/dangkou-town-13.jpg", "/uploads/real/dangkou-town-14.jpg", "/uploads/real/dangkou-town-15.jpg", "/uploads/real/dangkou-town-16.jpg", "/uploads/real/dangkou-town-17.jpg", "/uploads/real/dangkou-town-18.jpg", "/uploads/real/dangkou-town-19.jpg", "/uploads/real/dangkou-town-20.jpg"], photoCredit: "Bing Images",
      name: { en: "Dangkou Ancient Town", es: "Ciudad Antigua de Dangkou", ja: "蕩口古鎮", ko: "당커우 고진", fr: "Vieille ville de Dangkou", de: "Altstadt Dangkou", ru: "Древний город Данкоу", ar: "بلدة دانغكو القديمة" },
      blurb: {
        en: "A quiet canal town of stone bridges, old residences and small museums, less crowded than Suzhou's water towns.",
        es: "Un tranquilo pueblo de canales con puentes de piedra, casas antiguas y pequeños museos, menos concurrido que los de Suzhou.",
        ja: "石橋、古民家、小さな博物館がある静かな水郷。蘇州の水郷より空いています。",
        ko: "돌다리, 옛 가옥, 작은 박물관이 있는 조용한 수향. 쑤저우 수향보다 한적합니다.",
        fr: "Une ville d'eau tranquille avec ponts de pierre, vieilles demeures et petits musées, moins fréquentée que celles de Suzhou.",
        de: "Eine ruhige Kanaltstadt mit Steinbrücken, alten Häusern und kleinen Museen, weniger überlaufen als Suzhous Wasserstädte.",
        ru: "Тихий канальный городок с каменными мостами, старыми домами и музеями, менее людный, чем водные города Сучжоу.",
        ar: "بلدة قنوات هادئة بجسور حجرية ومنازل قديمة ومتاحف صغيرة، أقل ازدحاماً من مدن سوتشو المائية."
      }
    },
    {
      id: "yixing-bamboo-sea", zh: "宜兴竹海", kind: "mountain", palette: "jade", hours: 4, ticket: "¥90",
      photos: ["/uploads/real/bamboo-sea-1.jpg", "/uploads/real/bamboo-sea-2.jpg", "/uploads/real/bamboo-sea-3.jpg", "/uploads/real/bamboo-sea-4.jpg", "/uploads/real/bamboo-sea-5.jpg", "/uploads/real/bamboo-sea-6.jpg", "/uploads/real/bamboo-sea-7.jpg", "/uploads/real/bamboo-sea-8.jpg", "/uploads/real/bamboo-sea-9.jpg", "/uploads/real/bamboo-sea-10.jpg", "/uploads/real/bamboo-sea-11.jpg", "/uploads/real/bamboo-sea-12.jpg", "/uploads/real/bamboo-sea-13.jpg", "/uploads/real/bamboo-sea-14.jpg", "/uploads/real/bamboo-sea-15.jpg", "/uploads/real/bamboo-sea-16.jpg", "/uploads/real/bamboo-sea-17.jpg", "/uploads/real/bamboo-sea-18.jpg", "/uploads/real/bamboo-sea-19.jpg", "/uploads/real/bamboo-sea-20.jpg"], photoCredit: "Bing Images",
      name: { en: "Yixing Bamboo Sea", es: "Mar de Bambú de Yixing", ja: "宜興竹海", ko: "이싱 죽해", fr: "Mer de bambous de Yixing", de: "Yixing-Bambusmeer", ru: "Бамбуковое море Исин", ar: "بحر الخيزران في ييشينغ" },
      blurb: {
        en: "A vast bamboo forest with walking trails, cable cars and hilltop views, about an hour from Wuxi.",
        es: "Un vasto bosque de bambú con senderos, teleférico y vistas desde la colina, a una hora de Wuxi.",
        ja: "広大な竹林。遊歩道、ロープウェイ、丘の上の眺めがあり、無錫から約1時間です。",
        ko: "광대한 대나무 숲. 산책로, 케이블카, 언덕 전망이 있으며 우시에서 약 1시간.",
        fr: "Une vaste forêt de bambous avec sentiers, téléphérique et vues depuis les collines, à une heure de Wuxi.",
        de: "Ein riesiger Bambuswald mit Wanderwegen, Seilbahn und Hügelblick, etwa eine Stunde von Wuxi.",
        ru: "Огромный бамбуковый лес с тропами, канатной дорогой и видом с холмов, примерно в часе от Уси.",
        ar: "غابة خيزران واسعة بممرات مشي وتلفريك وإطلالات من التلال، على بعد نحو ساعة من ووشي."
      }
    },
    {
      id: "three-kingdoms-city", zh: "三国城·水浒城", kind: "palace", palette: "clay", hours: 4, ticket: "¥130",
      photos: ["/uploads/real/three-kingdoms-city-1.jpg", "/uploads/real/three-kingdoms-city-2.jpg", "/uploads/real/three-kingdoms-city-3.jpg", "/uploads/real/three-kingdoms-city-4.jpg", "/uploads/real/three-kingdoms-city-5.jpg", "/uploads/real/three-kingdoms-city-6.jpg", "/uploads/real/three-kingdoms-city-7.jpg"], photoCredit: "Bing Images / 360 Images",
      name: { en: "Three Kingdoms City & Water Margin City", es: "Ciudad de los Tres Reinos y del Margen del Agua", ja: "三国城・水滸城", ko: "삼국성·수호성", fr: "Cité des Trois Royaumes et du Bord de l'Eau", de: "Drei-Reiche-Stadt und Wasserrand-Stadt", ru: "Город Троецарствия и Город «Речных заводей»", ar: "مدينة الممالك الثلاث ومدينة حافة الماء" },
      blurb: {
        en: "Two adjacent CCTV studio parks recreating Three Kingdoms and Water Margin sets, with palace gates, battle shows, horse performances and Taihu views.",
        es: "Dos parques de estudios de CCTV contiguos que recrean decorados de los Tres Reinos y del Margen del Agua, con puertas palaciegas, espectáculos de batalla, caballos y vistas al lago Taihu.",
        ja: "三国志と水滸伝のセットを再現したCCTV撮影所公園。宮殿門、合戦ショー、馬術公演、太湖の眺めがあります。",
        ko: "삼국지와 수호전 세트를 재현한 CCTV 촬영소 공원. 궁궐 문, 전투 쇼, 말 공연, 타이후 전망이 있습니다.",
        fr: "Deux parcs de studios CCTV recréant les décors des Trois Royaumes et du Bord de l'Eau, avec portes palatiales, spectacles de bataille, chevaux et vues sur le lac Taihu.",
        de: "Zwei benachbarte CCTV-Studioparks mit Kulissen zu den Drei Reichen und zum Wasserrand, mit Palasttoren, Schlachtshows, Pferdevorführungen und Blick auf den Taihu-See.",
        ru: "Два соседних студийных парка CCTV с декорациями Троецарствия и «Речных заводей»: дворцовые ворота, батальные шоу, лошади и виды на озеро Тайху.",
        ar: "منتزها استوديو متجاوران يعيدان بناء ديكورات الممالك الثلاث وحافة الماء، ببوابات قصور وعروض معارك وعروض خيول وإطلالات على بحيرة تايهو."
      }
    },
    {
      id: "li-garden", zh: "蠡园", kind: "garden", palette: "jade", hours: 1.5, ticket: "¥45",
      photos: ["/uploads/real/li-garden-1.jpg", "/uploads/real/li-garden-2.jpg", "/uploads/real/li-garden-3.jpg", "/uploads/real/li-garden-4.jpg", "/uploads/real/li-garden-5.jpg", "/uploads/real/li-garden-6.jpg", "/uploads/real/li-garden-7.jpg", "/uploads/real/li-garden-8.jpg", "/uploads/real/li-garden-9.jpg", "/uploads/real/li-garden-10.jpg"], photoCredit: "Bing Images / 360 Images",
      name: { en: "Li Garden", es: "Jardín Li", ja: "蠡園", ko: "리위안", fr: "Jardin Li", de: "Li-Garten", ru: "Сад Ли", ar: "حديقة لي" },
      blurb: {
        en: "A classical Jiangnan garden on the shores of Taihu, with causeways, pavilions, rockeries and spring peach blossom.",
        es: "Un jardín clásico de Jiangnan a orillas del lago Taihu, con calzadas, pabellones, rocallas y flores de melocotón en primavera.",
        ja: "太湖畔の江南古典園林。堤道、東屋、築山、春の桃の花があります。",
        ko: "타이후 호숫가의 강남 고전 정원. 제방, 정자, 기암, 봄 복사꽃이 있습니다.",
        fr: "Un jardin classique du Jiangnan au bord du lac Taihu, avec chaussées, pavillons, rocailles et pêchers en fleurs au printemps.",
        de: "Ein klassischer Jiangnan-Garten am Ufer des Taihu-Sees mit Dämmen, Pavillons, Felsgrotten und Frühlingspfirsichblüten.",
        ru: "Классический сад Цзяннани на берегу Тайху с дамбами, павильонами, скалами и весенним цветением персиков.",
        ar: "حديقة جيانغنان كلاسيكية على ضفاف بحيرة تايهو، بجسور وأجنحة وصخور وزهور خوخ ربيعية."
      }
    },
    {
      id: "shanjuan-cave", zh: "善卷洞", kind: "canyon", palette: "stone", hours: 2.5, ticket: "¥110",
      photos: ["/uploads/real/shanjuan-cave-1.jpg", "/uploads/real/shanjuan-cave-2.jpg", "/uploads/real/shanjuan-cave-3.jpg", "/uploads/real/shanjuan-cave-4.jpg", "/uploads/real/shanjuan-cave-5.jpg", "/uploads/real/shanjuan-cave-6.jpg"], photoCredit: "Bing Images",
      name: { en: "Shanjuan Cave", es: "Cueva Shanjuan", ja: "善巻洞", ko: "산쥐안 동굴", fr: "Grotte de Shanjuan", de: "Shanjuan-Höhle", ru: "Пещера Шаньцзюань", ar: "كهف شانجوان" },
      blurb: {
        en: "A large limestone cave in Yixing with colourful lighting, underground boat rides and a hilltop temple.",
        es: "Una gran cueva de piedra caliza en Yixing con iluminación de colores, paseos en barco subterráneos y un templo en la colina.",
        ja: "宜興の大きな石灰岩洞窟。彩色照明、地下遊覧船、丘の上の寺があります。",
        ko: "이싱의 큰 석회암 동굴. 화려한 조명, 지하 보트, 언덕 위 사원이 있습니다.",
        fr: "Une grande grotte calcaire à Yixing avec éclairage coloré, promenades en bateau souterrain et temple sur la colline.",
        de: "Eine große Kalksteinhöhle in Yixing mit farbiger Beleuchtung, unterirdischen Bootsfahrten und einem Tempel auf dem Hügel.",
        ru: "Большая известняковая пещера в Исине с цветной подсветкой, подземными лодочными прогулками и храмом на холме.",
        ar: "كهف حجري كبير في ييشينغ بإضاءة ملونة ورحلات قوارب تحت الأرض ومعبد على التل."
      }
    },
    {
      id: "wuxi-museum", zh: "无锡博物院", kind: "palace", palette: "mist", hours: 2, ticket: "free",
      photos: ["/uploads/real/wuxi-museum-1.jpg", "/uploads/real/wuxi-museum-2.jpg", "/uploads/real/wuxi-museum-3.jpg", "/uploads/real/wuxi-museum-4.jpg", "/uploads/real/wuxi-museum-5.jpg", "/uploads/real/wuxi-museum-6.jpg", "/uploads/real/wuxi-museum-7.jpg", "/uploads/real/wuxi-museum-8.jpg", "/uploads/real/wuxi-museum-9.jpg"], photoCredit: "Bing Images / 360 Images",
      name: { en: "Wuxi Museum", es: "Museo de Wuxi", ja: "無錫博物院", ko: "우시 박물관", fr: "Musée de Wuxi", de: "Wuxi-Museum", ru: "Музей Уси", ar: "متحف ووشي" },
      blurb: {
        en: "A modern museum covering Wuxi's history, canal culture, ceramics and modern art, with free admission.",
        es: "Un museo moderno sobre la historia de Wuxi, la cultura del canal, la cerámica y el arte moderno, con entrada gratuita.",
        ja: "無錫の歴史、運河文化、陶磁器、近代美術を扱う近代博物館。入場無料です。",
        ko: "우시의 역사, 운하 문화, 도자기, 현대 미술을 다루는 현대 박물관. 무료 입장.",
        fr: "Un musée moderne consacré à l'histoire de Wuxi, à la culture du canal, à la céramique et à l'art moderne, entrée gratuite.",
        de: "Ein modernes Museum zu Wuxis Geschichte, Kanal Kultur, Keramik und moderner Kunst, mit freiem Eintritt.",
        ru: "Современный музей истории Уси, канальной культуры, керамики и современного искусства, вход бесплатный.",
        ar: "متحف حديث يغطي تاريخ ووشي وثقافة القناة والخزف والفن الحديث، والدخول مجاني."
      }
    },
    {
      id: "meili-town", zh: "梅里古镇", kind: "lane", palette: "clay", hours: 2, ticket: "free",
      photos: ["/uploads/real/meili-town-1.jpg", "/uploads/real/meili-town-2.jpg", "/uploads/real/meili-town-3.jpg", "/uploads/real/meili-town-4.jpg", "/uploads/real/meili-town-5.jpg"], photoCredit: "Bing Images / 360 Images",
      name: { en: "Meili Ancient Town", es: "Ciudad Antigua de Meili", ja: "梅里古鎮", ko: "메이리 고진", fr: "Vieille ville de Meili", de: "Altstadt Meili", ru: "Древний город Мэйли", ar: "بلدة ميلي القديمة" },
      blurb: {
        en: "A canal town in Wuxi's Meicun area, linked to Taibo and the origins of Wu culture, with Taibo Temple and old bridges.",
        es: "Un pueblo de canales en la zona de Meicun, vinculado a Taibo y a los orígenes de la cultura Wu, con el Templo Taibo y puentes antiguos.",
        ja: "無錫・梅村エリアの水郷。泰伯と呉文化の発祥にゆかりがあり、泰伯廟と古橋があります。",
        ko: "우시 메이춘 지역의 수향. 태백과 오 문화의 기원과 연결되며 태백묘와 옛 다리가 있습니다.",
        fr: "Une ville d'eau du secteur de Meicun, liée à Taibo et aux origines de la culture Wu, avec le temple Taibo et de vieux ponts.",
        de: "Eine Kanaltstadt im Gebiet Meicun, verbunden mit Taibo und den Ursprüngen der Wu-Kultur, mit Taibo-Tempel und alten Brücken.",
        ru: "Канальный городок в районе Мэйцунь, связанный с Тайбо и истоками культуры У, с храмом Тайбо и старыми мостами.",
        ar: "بلدة قنوات في منطقة مييتسون، ترتبط بتايبو وأصول ثقافة وو، بمعبد تايبو وجسور قديمة."
      }
    }
  );

  city.route = [
    { stops: [
      { id: "lingshan-buddha", hours: 2.5, transport: "taxi" },
      { id: "nianhua-bay", hours: 3, transport: "walk" }
    ] },
    { stops: [
      { id: "yuantouzhu", hours: 3, transport: "taxi" },
      { id: "li-garden", hours: 1.5, transport: "walk" },
      { id: "nanchang-street", hours: 1.5, transport: "taxi" }
    ] },
    { stops: [
      { id: "xihui-park", hours: 2, transport: "taxi" },
      { id: "huishan-ancient-town", hours: 2, transport: "walk" },
      { id: "dangkou-ancient-town", hours: 2, transport: "taxi" }
    ] },
    { stops: [{ id: "yixing-bamboo-sea", hours: 4, transport: "taxi" }] },
    { stops: [
      { id: "three-kingdoms-city", hours: 4, transport: "taxi" },
      { id: "meili-town", hours: 2, transport: "taxi" }
    ] },
    { stops: [
      { id: "shanjuan-cave", hours: 2.5, transport: "taxi" },
      { id: "wuxi-museum", hours: 2, transport: "taxi" }
    ] }
  ];
})();
