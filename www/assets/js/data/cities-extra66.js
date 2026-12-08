/* Wudangshan expansion: two attractions and a three-day route. */
(function () {
  "use strict";
  var city = (window.HELLO_CHINA_CITIES && window.HELLO_CHINA_CITIES.cities || []).filter(function (c) {
    return c.id === "wudangshan";
  })[0];
  if (!city) return;

  city.attractions.push(
    {
      id: "taizipo", zh: "太子坡", kind: "temple", palette: "jade", hours: 1.5, ticket: "included", photosPending: true,
      photos: ["/uploads/real/new-wudangshan-2.jpg"], photoCredit: "Bing Images",
      name: { en: "Taizipo", es: "Taizipo", ja: "太子坡", ko: "태자파", fr: "Taizipo", de: "Taizipo", ru: "Тайцзыпо", ar: "تايزيبو" },
      blurb: {
        en: "A hillside temple famous for its nine-turn red wall and the Dragon-Head Incense Burner viewpoint.",
        es: "Un templo en la ladera famoso por su muro rojo de nueve curvas y el mirador del Incensario Cabeza de Dragón.",
        ja: "九折の赤い壁と龍頭香の展望台で知られる山腹の寺。",
        ko: "아홉 굽이 붉은 벽과 용두향 전망대로 유명한 산허리 사원.",
        fr: "Un temple à flanc de colline célèbre pour son mur rouge à neuf détours et le belvédère du Brûle-parfum Tête de Dragon.",
        de: "Ein Hangtempel, berühmt für seine neunfach gewundene rote Mauer und den Aussichtspunkt des Drachenkopf-Räuchergefäßes.",
        ru: "Храм на склоне, известный девятикратно изогнутой красной стеной и смотровой площадкой «Голова дракона».",
        ar: "معبد على منحدر يشتهر بجداره الأحمر المتعرج تسع مرات ومطل مبخرة رأس التنين."
      }
    },
    {
      id: "xiaoyaogu", zh: "逍遥谷", kind: "canyon", palette: "jade", hours: 2, ticket: "included", photosPending: true,
      photos: ["/uploads/real/new-wudangshan-3.jpg"], photoCredit: "Bing Images",
      name: { en: "Xiaoyaogu", es: "Xiaoyaogu", ja: "逍遥谷", ko: "샤오야오구", fr: "Xiaoyaogu", de: "Xiaoyaogu", ru: "Сяояогу", ar: "شياوياوغو" },
      blurb: {
        en: "A green valley of streams, bridges and monkey colonies below the main Wudang temples.",
        es: "Un valle verde de arroyos, puentes y colonias de monos bajo los principales templos de Wudang.",
        ja: "武当山の主な寺の下にある、小川、橋、猿の群れの緑の谷。",
        ko: "우당산 주요 사원 아래의 시내, 다리, 원숭이 무리가 있는 푸른 계곡.",
        fr: "Une vallée verte de ruisseaux, ponts et colonies de singes sous les principaux temples de Wudang.",
        de: "Ein grünes Tal mit Bächen, Brücken und Affenkolonien unterhalb der Haupttempel von Wudang.",
        ru: "Зелёная долина с ручьями, мостами и обезьянами под главными храмами Удана.",
        ar: "وادٍ أخضر بجداول وجسور ومستعمرات قرود أسفل معابد وودانغ الرئيسية."
      }
    }
  );

  city.route = [
    { stops: [
      { id: "wudang-golden-summit", hours: 4, transport: "taxi" },
      { id: "purple-cloud-palace", hours: 1.5, transport: "taxi" }
    ] },
    { stops: [
      { id: "nanyan-palace", hours: 2, transport: "taxi" },
      { id: "taizipo", hours: 1.5, transport: "taxi" }
    ] },
    { stops: [{ id: "xiaoyaogu", hours: 2, transport: "taxi" }] }
  ];
})();
/* Changzhou expansion: five more attractions and a seven-day route. */
(function () {
  "use strict";
  var city = (window.HELLO_CHINA_CITIES && window.HELLO_CHINA_CITIES.cities || []).filter(function (c) {
    return c.id === "changzhou";
  })[0];
  if (!city) return;

  city.attractions.push(
    {
      id: "nanshan-bamboo-sea", zh: "南山竹海", kind: "mountain", palette: "jade", hours: 4, ticket: "¥90",
      photos: ["/uploads/real/nanshan-bamboo-sea-1.jpg", "/uploads/real/nanshan-bamboo-sea-2.jpg", "/uploads/real/nanshan-bamboo-sea-3.jpg", "/uploads/real/nanshan-bamboo-sea-4.jpg", "/uploads/real/nanshan-bamboo-sea-5.jpg", "/uploads/real/nanshan-bamboo-sea-6.jpg"], photoCredit: "360 Images",
      name: { en: "Nanshan Bamboo Sea", es: "Mar de Bambú de Nanshan", ja: "南山竹海", ko: "난산 죽해", fr: "Mer de bambous de Nanshan", de: "Nanshan-Bambusmeer", ru: "Бамбуковое море Наньшань", ar: "بحر الخيزران في نانشان" },
      blurb: {
        en: "A mountain bamboo forest in Liyang with trails, a cable car, mirror lakes and a giant panda house.",
        es: "Un bosque de bambú de montaña en Liyang con senderos, teleférico, lagos y una casa de pandas gigantes.",
        ja: "溧陽の山間の竹林。遊歩道、ロープウェイ、鏡のような湖、ジャイアントパンダ館があります。",
        ko: "리양의 산간 대나무 숲. 산책로, 케이블카, 거울 호수, 자이언트판다관이 있습니다.",
        fr: "Une forêt de bambous de montagne à Liyang avec sentiers, téléphérique, lacs miroirs et maison des pandas géants.",
        de: "Ein Bergbambuswald in Liyang mit Wegen, Seilbahn, Spiegel seen und Großer-Panda-Haus.",
        ru: "Горный бамбуковый лес в Лияне с тропами, канатной дорогой, зеркальными озёрами и домом больших панд.",
        ar: "غابة خيزران جبلية في ليانغ بممرات وتلفريك وبحيرات مرآوية وبيت للباندا العملاقة."
      }
    },
    {
      id: "oriental-salt-lake", zh: "东方盐湖城", kind: "palace", palette: "dusk", hours: 3, ticket: "¥150",
      photos: ["/uploads/real/oriental-salt-lake-1.jpg", "/uploads/real/oriental-salt-lake-2.jpg", "/uploads/real/oriental-salt-lake-3.jpg", "/uploads/real/oriental-salt-lake-4.jpg", "/uploads/real/oriental-salt-lake-5.jpg", "/uploads/real/oriental-salt-lake-6.jpg"], photoCredit: "Bing Images",
      name: { en: "Oriental Salt Lake City", es: "Ciudad Oriental del Lago Salado", ja: "東方塩湖城", ko: "동방 염호성", fr: "Cité orientale du lac salé", de: "Orientalische Salzwassersee-Stadt", ru: "Восточный город Соляного озера", ar: "مدينة الملح الشرقية" },
      blurb: {
        en: "A Taoist-themed resort town at the foot of Maoshan with old streets, performances, night lanterns and salt-themed museums.",
        es: "Una ciudad turística de tema taoísta al pie de Maoshan con calles antiguas, espectáculos, faroles nocturnos y museos de la sal.",
        ja: "茅山の麓にある道教テーマのリゾート町。古い通り、公演、夜の灯籠、塩の博物館があります。",
        ko: "마오산 기슭의 도교 테마 리조트 마을. 옛 거리, 공연, 야간 등불, 소금 박물관이 있습니다.",
        fr: "Une ville de villégiature à thème taoïste au pied de Maoshan avec vieilles rues, spectacles, lanternes et musées du sel.",
        de: "Eine taoistisch geprägte Ferienstadt am Fuß des Maoshan mit alten Straßen, Shows, Laternen und Salz-Museen.",
        ru: "Курортный городок в даосском стиле у подножия Маошань со старыми улицами, представлениями, фонарями и музеями соли.",
        ar: "بلدة منتجع بطابع طاوي عند سفح ماوشان بشوارع قديمة وعروض وفوانيس ليلية ومتاحف للملح."
      }
    },
    {
      id: "yushui-hotspring", zh: "御水温泉", kind: "water", palette: "dusk", hours: 2.5, ticket: "¥218",
      photos: ["/uploads/real/yushui-hotspring-1.jpg", "/uploads/real/yushui-hotspring-2.jpg", "/uploads/real/yushui-hotspring-3.jpg", "/uploads/real/yushui-hotspring-4.jpg", "/uploads/real/yushui-hotspring-5.jpg", "/uploads/real/yushui-hotspring-6.jpg"], photoCredit: "360 Images",
      name: { en: "Yushui Hot Spring", es: "Termas Yushui", ja: "御水温泉", ko: "위수이 온천", fr: "Sources chaudes Yushui", de: "Yushui-Heißquelle", ru: "Термальные источники Юйшуй", ar: "ينابيع يوشوي الحارة" },
      blurb: {
        en: "A forest hot-spring resort near Tianmu Lake with outdoor pools, hillside baths and spa hotels.",
        es: "Un complejo de aguas termales forestal cerca del lago Tianmu con piscinas exteriores, baños en la colina y hoteles spa.",
        ja: "天目湖近くの森林温泉リゾート。屋外プール、丘の温泉、スパホテルがあります。",
        ko: "톈무호 근처의 숲속 온천 리조트. 야외 수영장, 언덕 온천, 스파 호텔이 있습니다.",
        fr: "Un complexe thermal forestier près du lac Tianmu avec piscines extérieures, bains sur la colline et hôtels spa.",
        de: "Ein Wald-Thermalresort nahe dem Tianmu-See mit Außenbecken, Hangbädern und Spa-Hotels.",
        ru: "Лесной термальный курорт у озера Тяньму с открытыми бассейнами, ваннами на склоне и спа-отелями.",
        ar: "منتجع ينابيع حارة حرجي قرب بحيرة تيانمو بأحواض خارجية وحمامات على التل وفنادق سبا."
      }
    },
    {
      id: "maoshan", zh: "茅山", kind: "mountain", palette: "jade", hours: 3, ticket: "¥100",
      photos: ["/uploads/real/maoshan-1.jpg", "/uploads/real/maoshan-2.jpg", "/uploads/real/maoshan-3.jpg", "/uploads/real/maoshan-4.jpg", "/uploads/real/maoshan-5.jpg", "/uploads/real/maoshan-6.jpg"], photoCredit: "Bing Images",
      name: { en: "Maoshan", es: "Monte Mao", ja: "茅山", ko: "마오산", fr: "Mont Mao", de: "Mao-Berg", ru: "Гора Маошань", ar: "جبل ماوشان" },
      blurb: {
        en: "A Taoist mountain on the Changzhou–Zhenjiang border with temples, cave shrines, forest trails and panoramic views.",
        es: "Una montaña taoísta en la frontera Changzhou–Zhenjiang con templos, santuarios en cuevas, senderos y vistas panorámicas.",
        ja: "常州と鎮江の境にある道教の山。寺、洞窟の祠、森の道、展望があります。",
        ko: "창저우와 전장 경계의 도교 산. 사원, 동굴 사당, 숲길, 전망이 있습니다.",
        fr: "Une montagne taoïste à la frontière Changzhou–Zhenjiang avec temples, sanctuaires rupestres, sentiers et panoramas.",
        de: "Ein taoistischer Berg an der Grenze Changzhou–Zhenjiang mit Tempeln, Höhlenschreinen, Waldwegen und Panoramablick.",
        ru: "Даосская гора на границе Чанчжоу и Чжэньцзяна с храмами, пещерными святилищами, тропами и панорамами.",
        ar: "جبل طاوي على حدود تشانغتشو وتشنغجيانغ بمعابد ومقامات كهفية وممرات غابات وإطلالات بانورامية."
      }
    },
    {
      id: "hongmei-park", zh: "红梅公园", kind: "garden", palette: "jade", hours: 1.5, ticket: "free",
      photos: ["/uploads/real/hongmei-park-1.jpg", "/uploads/real/hongmei-park-2.jpg", "/uploads/real/hongmei-park-3.jpg", "/uploads/real/hongmei-park-4.jpg", "/uploads/real/hongmei-park-5.jpg"], photoCredit: "Bing Images / 360 Images",
      name: { en: "Hongmei Park", es: "Parque Hongmei", ja: "紅梅公園", ko: "훙메이 공원", fr: "Parc Hongmei", de: "Hongmei-Park", ru: "Парк Хунмэй", ar: "حديقة هونغمي" },
      blurb: {
        en: "A central city park beside Tianning Temple, known for plum blossom, Hongmei Pavilion and lake views.",
        es: "Un parque céntrico junto al Templo Tianning, conocido por sus ciruelos en flor, el Pabellón Hongmei y las vistas al lago.",
        ja: "天寧寺の隣にある市中心公園。梅の花、紅梅閣、湖の眺めで知られます。",
        ko: "톈닝사 옆 도심 공원. 매화, 훙메이각, 호수 전망으로 유명합니다.",
        fr: "Un parc central près du temple Tianning, connu pour ses pruniers en fleurs, le pavillon Hongmei et les vues sur le lac.",
        de: "Ein zentraler Stadtpark neben dem Tianning-Tempel, bekannt für Pflaumenblüte, Hongmei-Pavillon und Seeblick.",
        ru: "Центральный городской парк рядом с храмом Тяньнин, известный цветением сливы, павильоном Хунмэй и видом на озеро.",
        ar: "حديقة مركزية بجانب معبد تيانينغ تشتهر بزهور البرقوق وجناح هونغمي وإطلالات البحيرة."
      }
    }
  );

  city.route = [
    { stops: [{ id: "china-dinosaur-park", hours: 5, transport: "taxi" }] },
    { stops: [
      { id: "tianning-temple", hours: 2, transport: "metro" },
      { id: "hongmei-park", hours: 1.5, transport: "walk" },
      { id: "qingguo-lane", hours: 2, transport: "walk" },
      { id: "changzhou-museum", hours: 2, transport: "taxi" }
    ] },
    { stops: [{ id: "yancheng-spring-autumn", hours: 4, transport: "taxi" }] },
    { stops: [{ id: "fantawild-changzhou", hours: 5, transport: "taxi" }] },
    { stops: [
      { id: "tianmu-lake", hours: 3, transport: "taxi" },
      { id: "yushui-hotspring", hours: 2.5, transport: "taxi" }
    ] },
    { stops: [{ id: "nanshan-bamboo-sea", hours: 4, transport: "taxi" }] },
    { stops: [
      { id: "oriental-salt-lake", hours: 3, transport: "taxi" },
      { id: "maoshan", hours: 3, transport: "taxi" }
    ] }
  ];
})();
