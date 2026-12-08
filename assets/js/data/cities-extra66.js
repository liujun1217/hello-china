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
/* Suzhou expansion: five more attractions and a four-day route. */
(function () {
  "use strict";
  var city = (window.HELLO_CHINA_CITIES && window.HELLO_CHINA_CITIES.cities || []).filter(function (c) {
    return c.id === "suzhou";
  })[0];
  if (!city) return;

  city.attractions.push(
    {
      id: "zhouzhuang", zh: "周庄古镇", kind: "water", palette: "jade", hours: 3, ticket: "¥100",
      photos: ["/uploads/real/zhouzhuang-1.jpg", "/uploads/real/zhouzhuang-2.jpg", "/uploads/real/zhouzhuang-3.jpg", "/uploads/real/zhouzhuang-4.jpg", "/uploads/real/zhouzhuang-5.jpg", "/uploads/real/zhouzhuang-6.jpg", "/uploads/real/zhouzhuang-7.jpg", "/uploads/real/zhouzhuang-8.jpg", "/uploads/real/zhouzhuang-9.jpg", "/uploads/real/zhouzhuang-10.jpg"], photoCredit: "360 Images",
      name: { en: "Zhouzhuang", es: "Zhouzhuang", ja: "周庄", ko: "저우좡", fr: "Zhouzhuang", de: "Zhouzhuang", ru: "Чжоучжуан", ar: "تشوتشوانغ" },
      blurb: {
        en: "China's best-known canal town, with the Double Bridge, Shen Hall, boat rides and lantern-lit evening lanes.",
        es: "El pueblo de canales más famoso de China, con el Puente Doble, la Sala Shen, paseos en barco y callejones iluminados por la noche.",
        ja: "中国で最も知られる水郷。双橋、沈庁、ボート遊び、灯籠の夜の路地があります。",
        ko: "중국에서 가장 유명한 수향. 쌍교, 선청, 보트, 등불 밤 골목이 있습니다.",
        fr: "La ville d'eau la plus célèbre de Chine, avec le Double Pont, la salle Shen, des promenades en bateau et des ruelles illuminées le soir.",
        de: "Chinas bekannteste Kanaltstadt mit der Doppelbrücke, der Shen-Halle, Bootsfahrten und abends beleuchteten Gassen.",
        ru: "Самый известный канальный городок Китая: Двойной мост, зал Шэнь, прогулки на лодках и освещённые вечером переулки.",
        ar: "أشهر بلدة قنوات في الصين، بالجسر المزدوج وقاعة شين ورحلات القوارب وأزقة مضاءة بالفوانيس ليلاً."
      }
    },
    {
      id: "lion-grove-garden", zh: "狮子林", kind: "garden", palette: "stone", hours: 1.5, ticket: "¥40",
      photos: ["/uploads/real/lion-grove-garden-1.jpg", "/uploads/real/lion-grove-garden-2.jpg", "/uploads/real/lion-grove-garden-3.jpg", "/uploads/real/lion-grove-garden-4.jpg", "/uploads/real/lion-grove-garden-5.jpg", "/uploads/real/lion-grove-garden-6.jpg", "/uploads/real/lion-grove-garden-7.jpg", "/uploads/real/lion-grove-garden-8.jpg", "/uploads/real/lion-grove-garden-9.jpg", "/uploads/real/lion-grove-garden-10.jpg"], photoCredit: "Bing Images",
      name: { en: "Lion Grove Garden", es: "Jardín del Bosque de Leones", ja: "獅子林", ko: "사자림", fr: "Jardin de la Forêt des Lions", de: "Löwenwald-Garten", ru: "Сад Львиной рощи", ar: "حديقة غابة الأسود" },
      blurb: {
        en: "A Yuan-dynasty garden famous for its labyrinth of Taihu rockeries, caves, bridges and pavilions.",
        es: "Un jardín de la dinastía Yuan famoso por su laberinto de rocallas de Taihu, cuevas, puentes y pabellones.",
        ja: "太湖石の迷路のような築山、洞窟、橋、東屋で知られる元代の庭園。",
        ko: "타이후석 미로와 동굴, 다리, 정자로 유명한 원나라 정원.",
        fr: "Un jardin de la dynastie Yuan célèbre pour son labyrinthe de rocailles de Taihu, ses grottes, ponts et pavillons.",
        de: "Ein Garten aus der Yuan-Dynastie, berühmt für sein Labyrinth aus Taihu-Felsen, Höhlen, Brücken und Pavillons.",
        ru: "Сад эпохи Юань, знаменитый лабиринтом скал Тайху, гротами, мостами и павильонами.",
        ar: "حديقة من عهد يوان تشتهر بمتاهة صخور تايهو وكهوفها وجسورها وأجنحتها."
      }
    },
    {
      id: "hanshan-temple", zh: "寒山寺", kind: "temple", palette: "clay", hours: 1.5, ticket: "¥20",
      photos: ["/uploads/real/hanshan-temple-1.jpg", "/uploads/real/hanshan-temple-2.jpg", "/uploads/real/hanshan-temple-3.jpg", "/uploads/real/hanshan-temple-4.jpg", "/uploads/real/hanshan-temple-5.jpg", "/uploads/real/hanshan-temple-6.jpg", "/uploads/real/hanshan-temple-7.jpg", "/uploads/real/hanshan-temple-8.jpg", "/uploads/real/hanshan-temple-9.jpg", "/uploads/real/hanshan-temple-10.jpg"], photoCredit: "Bing Images",
      name: { en: "Hanshan Temple", es: "Templo Hanshan", ja: "寒山寺", ko: "한산사", fr: "Temple Hanshan", de: "Hanshan-Tempel", ru: "Храм Ханьшань", ar: "معبد هانشان" },
      blurb: {
        en: "A riverside Buddhist temple linked to the poem 'A Night Mooring by Maple Bridge', with a bell tower and old canal setting.",
        es: "Un templo budista junto al río vinculado al poema 'Amarre nocturno junto al Puente del Arce', con campanario y entorno de canal.",
        ja: "「楓橋夜泊」の詩で知られる川辺の仏教寺院。鐘楼と運河の風景があります。",
        ko: "시 '풍교야박'으로 알려진 강변 불교 사원. 종루와 운하 풍경이 있습니다.",
        fr: "Un temple bouddhiste au bord de la rivière, associé au poème « Amarrage nocturne près du pont des Érables », avec clocher et canal.",
        de: "Ein buddhistischer Tempel am Fluss, verbunden mit dem Gedicht „Nächtliches Anlegen an der Ahornbrücke“, mit Glockenturm und Kanal.",
        ru: "Буддийский храм у реки, связанный со стихотворением «Ночная стоянка у Кленового моста», с колокольней и каналом.",
        ar: "معبد بوذي على ضفة النهر يرتبط بقصيدة «الرسو الليلي عند جسر القيقب»، ببرج جرس وقناة قديمة."
      }
    },
    {
      id: "jinji-lake", zh: "金鸡湖", kind: "water", palette: "dusk", hours: 2, ticket: "free",
      photos: ["/uploads/real/jinji-lake-1.jpg", "/uploads/real/jinji-lake-2.jpg", "/uploads/real/jinji-lake-3.jpg", "/uploads/real/jinji-lake-4.jpg", "/uploads/real/jinji-lake-5.jpg", "/uploads/real/jinji-lake-6.jpg", "/uploads/real/jinji-lake-7.jpg", "/uploads/real/jinji-lake-8.jpg", "/uploads/real/jinji-lake-9.jpg", "/uploads/real/jinji-lake-10.jpg"], photoCredit: "Bing Images",
      name: { en: "Jinji Lake", es: "Lago Jinji", ja: "金鶏湖", ko: "진지호", fr: "Lac Jinji", de: "Jinji-See", ru: "Озеро Цзиньцзи", ar: "بحيرة جينجي" },
      blurb: {
        en: "Suzhou's modern lakefront with skyline views, lakeside promenades, boat rides and evening light shows.",
        es: "El paseo lacustre moderno de Suzhou, con vistas al horizonte, paseos, barcos y espectáculos de luz nocturnos.",
        ja: "蘇州の現代的な湖畔。高層ビルの眺め、遊歩道、ボート、夜のライトショーがあります。",
        ko: "쑤저우의 현대적 호숫가. 스카이라인 전망, 산책로, 보트, 야간 라이트쇼가 있습니다.",
        fr: "Le front de lac moderne de Suzhou, avec vues sur les gratte-ciel, promenades, bateaux et spectacles de lumière.",
        de: "Suzhous moderne Seepromenade mit Skyline-Blick, Spazierwegen, Booten und abendlichen Lichtshows.",
        ru: "Современная набережная Сучжоу с видом на небоскрёбы, прогулками, лодками и вечерними световыми шоу.",
        ar: "واجهة بحيرة حديثة في سوتشو بإطلالات على الأفق وممرات وقوارب وعروض ضوئية مسائية."
      }
    },
    {
      id: "master-of-nets-garden", zh: "网师园", kind: "garden", palette: "jade", hours: 1.5, ticket: "¥40",
      photos: ["/uploads/real/master-of-nets-garden-1.jpg", "/uploads/real/master-of-nets-garden-2.jpg", "/uploads/real/master-of-nets-garden-3.jpg", "/uploads/real/master-of-nets-garden-4.jpg", "/uploads/real/master-of-nets-garden-5.jpg", "/uploads/real/master-of-nets-garden-6.jpg", "/uploads/real/master-of-nets-garden-7.jpg", "/uploads/real/master-of-nets-garden-8.jpg", "/uploads/real/master-of-nets-garden-9.jpg", "/uploads/real/master-of-nets-garden-10.jpg"], photoCredit: "360 Images",
      name: { en: "Master of the Nets Garden", es: "Jardín del Maestro de las Redes", ja: "網師園", ko: "왕스위안", fr: "Jardin du Maître des Filets", de: "Garten des Netzmeisters", ru: "Сад Мастера Сетей", ar: "حديقة سيد الشباك" },
      blurb: {
        en: "A compact classical garden with a central pond, elegant halls and famous evening performances.",
        es: "Un jardín clásico compacto con estanque central, salones elegantes y famosas actuaciones nocturnas.",
        ja: "中央の池、優雅な殿舎、有名な夜の公演がある小さな古典園林。",
        ko: "중앙 연못, 우아한 전각, 유명한 야간 공연이 있는 작은 고전 정원.",
        fr: "Un jardin classique compact avec un étang central, des salles élégantes et de célèbres spectacles du soir.",
        de: "Ein kompakter klassischer Garten mit zentralem Teich, eleganten Hallen und berühmten Abendvorführungen.",
        ru: "Компактный классический сад с центральным прудом, изящными залами и знаменитыми вечерними представлениями.",
        ar: "حديقة كلاسيكية صغيرة ببركة مركزية وقاعات أنيقة وعروض مسائية شهيرة."
      }
    }
  );

  city.route = [
    { stops: [
      { id: "humble-administrators-garden", hours: 2.5, transport: "walk" },
      { id: "lion-grove-garden", hours: 1.5, transport: "walk" },
      { id: "suzhou-museum", hours: 2, transport: "walk" },
      { id: "pingjiang-road", hours: 2, transport: "walk" }
    ] },
    { stops: [
      { id: "lingering-garden", hours: 1.5, transport: "taxi" },
      { id: "tiger-hill", hours: 2.5, transport: "taxi" },
      { id: "shantang-street", hours: 2, transport: "taxi" },
      { id: "hanshan-temple", hours: 1.5, transport: "taxi" }
    ] },
    { stops: [
      { id: "tongli-ancient-town", hours: 3, transport: "taxi" },
      { id: "zhouzhuang", hours: 3, transport: "taxi" }
    ] },
    { stops: [
      { id: "master-of-nets-garden", hours: 1.5, transport: "taxi" },
      { id: "jinji-lake", hours: 2, transport: "taxi" }
    ] }
  ];
})();
/* Nantong expansion: five more attractions and a six-day route. */
(function () {
  "use strict";
  var city = (window.HELLO_CHINA_CITIES && window.HELLO_CHINA_CITIES.cities || []).filter(function (c) {
    return c.id === "nantong";
  })[0];
  if (!city) return;

  city.attractions.push(
    {
      id: "seyuan", zh: "啬园", kind: "garden", palette: "jade", hours: 1.5, ticket: "free",
      photos: ["/uploads/real/seyuan-1.jpg", "/uploads/real/seyuan-2.jpg", "/uploads/real/seyuan-3.jpg"], photoCredit: "Bing Images / 360 Images",
      name: { en: "Seyuan Garden", es: "Jardín Seyuan", ja: "嗇園", ko: "서위안", fr: "Jardin Seyuan", de: "Seyuan-Garten", ru: "Сад Сэюань", ar: "حديقة سيه يوان" },
      blurb: {
        en: "The tomb garden of industrialist Zhang Jian, with tall trees, lakes, memorial halls and seasonal flowers.",
        es: "El jardín-tumba del industrial Zhang Jian, con árboles altos, lagos, salas conmemorativas y flores de temporada.",
        ja: "実業家・張謇の墓園。高木、湖、記念館、季節の花があります。",
        ko: "실업가 장젠의 묘원. 큰 나무, 호수, 기념관, 계절꽃이 있습니다.",
        fr: "Le jardin-tombeau de l'industriel Zhang Jian, avec de grands arbres, des lacs, des salles commémoratives et des fleurs saisonnières.",
        de: "Der Grabggarten des Industriellen Zhang Jian mit hohen Bäumen, Seen, Gedenkhallen und saisonalen Blumen.",
        ru: "Мемориальный сад промышленника Чжан Цзяня с высокими деревьями, озёрами, залами памяти и сезонными цветами.",
        ar: "حديقة ضريح الصناعي تشانغ جيان بأشجار عالية وبحيرات وقاعات تذكارية وزهور موسمية."
      }
    },
    {
      id: "nantong-textile-museum", zh: "南通纺织博物馆", kind: "palace", palette: "mist", hours: 1.5, ticket: "free",
      photos: ["/uploads/real/nantong-textile-museum-1.jpg", "/uploads/real/nantong-textile-museum-2.jpg", "/uploads/real/nantong-textile-museum-3.jpg"], photoCredit: "Bing Images / 360 Images",
      name: { en: "Nantong Textile Museum", es: "Museo Textil de Nantong", ja: "南通紡織博物館", ko: "난퉁 방직 박물관", fr: "Musée du textile de Nantong", de: "Nantong-Textilmuseum", ru: "Музей текстиля Наньтуна", ar: "متحف النسيج في نانتونغ" },
      blurb: {
        en: "A museum in the former Dasheng cotton mill complex, tracing Nantong's textile industry and Zhang Jian's reforms.",
        es: "Un museo en el antiguo complejo textil Dasheng, que recorre la industria textil de Nantong y las reformas de Zhang Jian.",
        ja: "大生紗廠の旧施設にある博物館。南通の紡織業と張謇の改革をたどります。",
        ko: "다성 방직 공장 옛 부지의 박물관. 난퉁 방직 산업과 장젠의 개혁을 보여줍니다.",
        fr: "Un musée dans l'ancien complexe textile Dasheng, retraçant l'industrie textile de Nantong et les réformes de Zhang Jian.",
        de: "Ein Museum im ehemaligen Dasheng-Baumwollwerk, das Nantongs Textilindustrie und Zhang Jians Reformen zeigt.",
        ru: "Музей в бывшем хлопчатобумажном комплексе «Дашэн», посвящённый текстильной промышленности Наньтуна и реформам Чжан Цзяня.",
        ar: "متحف في مجمع مصنع داشنغ القديم، يوثق صناعة النسيج في نانتونغ وإصلاحات تشانغ جيان."
      }
    },
    {
      id: "green-expo-garden", zh: "南通洲际绿博园", kind: "garden", palette: "jade", hours: 3, ticket: "¥60",
      photos: ["/uploads/real/green-expo-garden-1.jpg", "/uploads/real/green-expo-garden-2.jpg", "/uploads/real/green-expo-garden-3.jpg"], photoCredit: "Bing Images / 360 Images",
      name: { en: "Nantong International Green Expo Garden", es: "Jardín Internacional Verde de Nantong", ja: "南通国際緑博園", ko: "난퉁 국제 그린 엑스포 가든", fr: "Jardin international vert de Nantong", de: "Internationaler Grüner Expo-Garten Nantong", ru: "Международный зелёный парк Наньтуна", ar: "حديقة نانتونغ الدولية الخضراء" },
      blurb: {
        en: "A large botanical garden with themed pavilions, flower fields, lakes and family attractions.",
        es: "Un gran jardín botánico con pabellones temáticos, campos de flores, lagos y atracciones familiares.",
        ja: "テーマ館、花畑、湖、家族向け施設がある大型植物園。",
        ko: "테마관, 꽃밭, 호수, 가족 시설이 있는 대형 식물원.",
        fr: "Un grand jardin botanique avec pavillons thématiques, champs de fleurs, lacs et attractions familiales.",
        de: "Ein großer botanischer Garten mit Themenpavillons, Blumenfeldern, Seen und Familienattraktionen.",
        ru: "Большой ботанический сад с тематическими павильонами, цветочными полями, озёрами и семейными аттракционами.",
        ar: "حديقة نباتية كبيرة بأجنحة موضوعية وحقول زهور وبحيرات وألعاب عائلية."
      }
    },
    {
      id: "zilang-lake", zh: "紫琅湖", kind: "water", palette: "dusk", hours: 1.5, ticket: "free",
      photos: ["/uploads/real/zilang-lake-1.jpg", "/uploads/real/zilang-lake-2.jpg", "/uploads/real/zilang-lake-3.jpg"], photoCredit: "Bing Images / 360 Images",
      name: { en: "Zilang Lake", es: "Lago Zilang", ja: "紫琅湖", ko: "쯔랑호", fr: "Lac Zilang", de: "Zilang-See", ru: "Озеро Цзылан", ar: "بحيرة تسيلانغ" },
      blurb: {
        en: "A new city lake with a circular greenway, beaches, fountains and skyline views.",
        es: "Un nuevo lago urbano con un sendero circular, playas, fuentes y vistas al horizonte.",
        ja: "新しい都市の湖。環状の遊歩道、ビーチ、噴水、高層ビルの眺めがあります。",
        ko: "새로운 도시 호수. 순환 산책로, 해변, 분수, 스카이라인 전망이 있습니다.",
        fr: "Un nouveau lac urbain avec une promenade circulaire, des plages, des fontaines et des vues sur la skyline.",
        de: "Ein neuer Stadtsee mit Rundweg, Stränden, Springbrunnen und Skyline-Blick.",
        ru: "Новое городское озеро с кольцевой набережной, пляжами, фонтанами и видом на небоскрёбы.",
        ar: "بحيرة مدينة حديثة بممر دائري وشواطئ ونوافير وإطلالات على الأفق."
      }
    },
    {
      id: "qidong-golden-beach", zh: "启东黄金海滩", kind: "water", palette: "dusk", hours: 2, ticket: "¥30",
      photos: ["/uploads/real/qidong-golden-beach-1.jpg", "/uploads/real/qidong-golden-beach-2.jpg", "/uploads/real/qidong-golden-beach-3.jpg"], photoCredit: "Bing Images / 360 Images",
      name: { en: "Qidong Golden Beach", es: "Playa Dorada de Qidong", ja: "啓東黄金海浜", ko: "치둥 골든 비치", fr: "Plage dorée de Qidong", de: "Qidong-Goldstrand", ru: "Золотой пляж Цидуна", ar: "شاطئ تشيدونغ الذهبي" },
      blurb: {
        en: "A Yellow Sea beach in Qidong with tidal flats, wind turbines and sunrise views.",
        es: "Una playa del mar Amarillo en Qidong con marismas, aerogeneradores y vistas al amanecer.",
        ja: "啓東の黄海のビーチ。干潟、風車、日の出の眺めがあります。",
        ko: "치둥의 황해 해변. 갯벌, 풍력 발전기, 일출 전망이 있습니다.",
        fr: "Une plage de la mer Jaune à Qidong avec vasières, éoliennes et vues au lever du soleil.",
        de: "Ein Strand am Gelben Meer in Qidong mit Wattflächen, Windrädern und Sonnenaufgangsblick.",
        ru: "Пляж Жёлтого моря в Цидуне с отмелями, ветряками и видом на рассвет.",
        ar: "شاطئ على البحر الأصفر في تشيدونغ بمسطحات مدية وتوربينات هوائية وإطلالات الشروق."
      }
    }
  );

  city.route = [
    { stops: [
      { id: "langshan", hours: 2.5, transport: "taxi" },
      { id: "haohe-river", hours: 2, transport: "taxi" }
    ] },
    { stops: [
      { id: "nantong-museum", hours: 2, transport: "taxi" },
      { id: "seyuan", hours: 1.5, transport: "taxi" },
      { id: "nantong-textile-museum", hours: 1.5, transport: "taxi" }
    ] },
    { stops: [
      { id: "tangzha-ancient-town", hours: 1.5, transport: "taxi" },
      { id: "nantong-wildlife-park", hours: 4, transport: "taxi" }
    ] },
    { stops: [
      { id: "shuihui-garden", hours: 2, transport: "taxi" },
      { id: "green-expo-garden", hours: 3, transport: "taxi" }
    ] },
    { stops: [
      { id: "qidong-yuantuojiao", hours: 2, transport: "taxi" },
      { id: "qidong-golden-beach", hours: 2, transport: "taxi" }
    ] },
    { stops: [{ id: "zilang-lake", hours: 1.5, transport: "taxi" }] }
  ];
})();
/* Lianyungang expansion: five more attractions and a six-day route. */
(function () {
  "use strict";
  var city = (window.HELLO_CHINA_CITIES && window.HELLO_CHINA_CITIES.cities || []).filter(function (c) {
    return c.id === "lianyungang";
  })[0];
  if (!city) return;

  city.attractions.push(
    {
      id: "lianyungang-old-street", zh: "连云港老街", kind: "lane", palette: "dusk", hours: 1.5, ticket: "free",
      photos: ["/uploads/real/lianyungang-old-street-1.jpg", "/uploads/real/lianyungang-old-street-2.jpg", "/uploads/real/lianyungang-old-street-3.jpg", "/uploads/real/lianyungang-old-street-4.jpg", "/uploads/real/lianyungang-old-street-5.jpg", "/uploads/real/lianyungang-old-street-6.jpg", "/uploads/real/lianyungang-old-street-7.jpg", "/uploads/real/lianyungang-old-street-8.jpg", "/uploads/real/lianyungang-old-street-9.jpg", "/uploads/real/lianyungang-old-street-10.jpg"], photoCredit: "Bing Images",
      name: { en: "Lianyungang Old Street", es: "Calle Antigua de Lianyungang", ja: "連雲港老街", ko: "롄윈강 옛거리", fr: "Vieille rue de Lianyungang", de: "Altstraße Lianyungang", ru: "Старая улица Ляньюньгана", ar: "شارع ليانيونغانغ القديم" },
      blurb: {
        en: "A hillside historic street of Republican-era buildings, stone steps, cafés and harbour views.",
        es: "Una calle histórica en una colina con edificios de la época republicana, escaleras de piedra, cafés y vistas al puerto.",
        ja: "丘の上の歴史ある通り。民国期の建物、石段、カフェ、港の眺めがあります。",
        ko: "언덕의 역사 거리. 중화민국 시기 건물, 돌계단, 카페, 항구 전망이 있습니다.",
        fr: "Une rue historique sur une colline avec des bâtiments de l'époque républicaine, des escaliers de pierre, des cafés et des vues sur le port.",
        de: "Eine historische Straße am Hang mit Gebäuden aus der Republikzeit, Steintreppen, Cafés und Hafenblick.",
        ru: "Историческая улица на холме с домами республиканской эпохи, каменными лестницами, кафе и видом на порт.",
        ar: "شارع تاريخي على تل بمبانٍ من العهد الجمهوري ودرجات حجرية ومقاهٍ وإطلالات على الميناء."
      }
    },
    {
      id: "yuwan-scenic-area", zh: "渔湾", kind: "canyon", palette: "jade", hours: 3, ticket: "¥40",
      photos: ["/uploads/real/yuwan-scenic-area-1.jpg", "/uploads/real/yuwan-scenic-area-2.jpg", "/uploads/real/yuwan-scenic-area-3.jpg", "/uploads/real/yuwan-scenic-area-4.jpg", "/uploads/real/yuwan-scenic-area-5.jpg", "/uploads/real/yuwan-scenic-area-6.jpg", "/uploads/real/yuwan-scenic-area-7.jpg", "/uploads/real/yuwan-scenic-area-8.jpg", "/uploads/real/yuwan-scenic-area-9.jpg", "/uploads/real/yuwan-scenic-area-10.jpg"], photoCredit: "Bing Images",
      name: { en: "Yuwan Scenic Area", es: "Área Escénica de Yuwan", ja: "漁湾風景区", ko: "위완 풍경구", fr: "Site panoramique de Yuwan", de: "Yuwan-Landschaftsgebiet", ru: "Живописный район Юйвань", ar: "منطقة يوان السياحية" },
      blurb: {
        en: "A mountain stream valley with waterfalls, pools and forest trails, popular for summer walks.",
        es: "Un valle de montaña con cascadas, pozas y senderos forestales, popular para caminar en verano.",
        ja: "滝、淵、森の道がある渓谷。夏の散策に人気です。",
        ko: "폭포, 못, 숲길이 있는 계곡. 여름 산책으로 인기 있습니다.",
        fr: "Une vallée de montagne avec cascades, bassins et sentiers forestiers, prisée en été.",
        de: "Ein Bergtal mit Wasserfällen, Becken und Waldwegen, beliebt für Sommerspaziergänge.",
        ru: "Горная долина с водопадами, водоёмами и лесными тропами, популярная летом.",
        ar: "وادٍ جبلي بشلالات وبرك وممرات غابات، شهير للتنزه صيفاً."
      }
    },
    {
      id: "taohuajian", zh: "桃花涧", kind: "canyon", palette: "jade", hours: 2, ticket: "¥30", photosPending: true,
      photos: ["/uploads/real/taohuajian-1.jpg", "/uploads/real/taohuajian-2.jpg"], photoCredit: "360 Images",
      name: { en: "Taohuajian", es: "Taohuajian", ja: "桃花澗", ko: "타오화젠", fr: "Taohuajian", de: "Taohuajian", ru: "Таохуацзянь", ar: "تاوهواجيان" },
      blurb: {
        en: "A wooded valley known for spring peach blossom, clear streams and granite boulders.",
        es: "Un valle boscoso conocido por sus melocotoneros en flor, arroyos claros y bloques de granito.",
        ja: "春の桃の花、清流、花崗岩の岩で知られる森の谷。",
        ko: "봄 복사꽃, 맑은 계곡, 화강암 바위로 유명한 숲 계곡.",
        fr: "Une vallée boisée connue pour ses pêchers en fleurs, ses ruisseaux clairs et ses blocs de granit.",
        de: "Ein bewaldetes Tal, bekannt für Frühlingspfirsichblüten, klare Bäche und Granitfelsen.",
        ru: "Лесистая долина, известная весенним цветением персиков, чистыми ручьями и гранитными валунами.",
        ar: "وادٍ حرجي يشتهر بزهور الخوخ الربيعية والجداول الصافية وصخور الغرانيت."
      }
    },
    {
      id: "minzhu-road", zh: "民主路老街", kind: "lane", palette: "clay", hours: 1.5, ticket: "free", photosPending: true,
      photos: ["/uploads/real/minzhu-road-1.jpg", "/uploads/real/minzhu-road-2.jpg"], photoCredit: "360 Images",
      name: { en: "Minzhu Road Old Street", es: "Calle Antigua Minzhu", ja: "民主路老街", ko: "민주루 옛거리", fr: "Vieille rue Minzhu", de: "Altstraße Minzhu", ru: "Старая улица Миньчжу", ar: "شارع مينجو القديم" },
      blurb: {
        en: "A restored old commercial street with shophouses, local snacks and evening lights.",
        es: "Una antigua calle comercial restaurada con casas de tiendas, aperitivos locales y luces nocturnas.",
        ja: "商店、地元の軽食、夜の灯りが並ぶ、再整備された古い商業通り。",
        ko: "상점, 향토 간식, 야경이 있는 복원된 옛 상업 거리.",
        fr: "Une ancienne rue commerçante restaurée avec boutiques, snacks locaux et lumières du soir.",
        de: "Eine restaurierte alte Geschäftsstraße mit Ladenhäusern, lokalen Snacks und Abendbeleuchtung.",
        ru: "Восстановленная старая торговая улица с лавками, местными закусками и вечерней подсветкой.",
        ar: "شارع تجاري قديم مرمم بمتاجر ووجبات خفيفة محلية وإضاءة مسائية."
      }
    },
    {
      id: "donghai-crystal-city", zh: "东海水晶城", kind: "palace", palette: "mist", hours: 1.5, ticket: "free",
      photos: ["/uploads/real/donghai-crystal-city-1.jpg", "/uploads/real/donghai-crystal-city-2.jpg", "/uploads/real/donghai-crystal-city-3.jpg", "/uploads/real/donghai-crystal-city-4.jpg", "/uploads/real/donghai-crystal-city-5.jpg", "/uploads/real/donghai-crystal-city-6.jpg"], photoCredit: "360 Images",
      name: { en: "Donghai Crystal City", es: "Ciudad del Cristal de Donghai", ja: "東海水晶城", ko: "둥하이 수정성", fr: "Cité du cristal de Donghai", de: "Donghai-Kristallstadt", ru: "Город хрусталя Дунхай", ar: "مدينة الكريستال في دونغهاي" },
      blurb: {
        en: "A large crystal market and museum in Donghai, with exhibitions and shops selling local quartz.",
        es: "Un gran mercado y museo del cristal en Donghai, con exposiciones y tiendas de cuarzo local.",
        ja: "東海の大型水晶市場と博物館。展示と地元の石英販売店があります。",
        ko: "둥하이의 대형 수정 시장과 박물관. 전시와 현지 석영 상점이 있습니다.",
        fr: "Un grand marché et musée du cristal à Donghai, avec expositions et boutiques de quartz local.",
        de: "Ein großer Kristallmarkt und Museum in Donghai mit Ausstellungen und Läden für lokalen Quarz.",
        ru: "Большой хрустальный рынок и музей в Дунхае с выставками и магазинами местного кварца.",
        ar: "سوق ومتحف كبير للكريستال في دونغهاي بمعارض ومتاجر للكوارتز المحلي."
      }
    }
  );

  city.route = [
    { stops: [
      { id: "huaguo-mountain", hours: 3, transport: "taxi" },
      { id: "kongwang-mountain", hours: 2, transport: "taxi" },
      { id: "haizhou-ancient-town", hours: 1.5, transport: "taxi" }
    ] },
    { stops: [
      { id: "liandao-beach", hours: 3, transport: "taxi" },
      { id: "yuntai-mountain", hours: 3, transport: "taxi" }
    ] },
    { stops: [{ id: "dayi-mountain", hours: 2.5, transport: "taxi" }] },
    { stops: [
      { id: "lianyungang-old-street", hours: 1.5, transport: "taxi" },
      { id: "minzhu-road", hours: 1.5, transport: "taxi" }
    ] },
    { stops: [
      { id: "yuwan-scenic-area", hours: 3, transport: "taxi" },
      { id: "taohuajian", hours: 2, transport: "taxi" }
    ] },
    { stops: [{ id: "donghai-crystal-city", hours: 1.5, transport: "taxi" }] }
  ];
})();
/* Huai'an expansion: five more attractions and a five-day route. */
(function () {
  "use strict";
  var city = (window.HELLO_CHINA_CITIES && window.HELLO_CHINA_CITIES.cities || []).filter(function (c) {
    return c.id === "huaian";
  })[0];
  if (!city) return;

  city.attractions.push(
    {
      id: "wuchengen-residence", zh: "吴承恩故居", kind: "garden", palette: "clay", hours: 1.5, ticket: "¥40",
      photos: ["/uploads/real/wuchengen-residence-1.jpg", "/uploads/real/wuchengen-residence-2.jpg", "/uploads/real/wuchengen-residence-3.jpg", "/uploads/real/wuchengen-residence-4.jpg", "/uploads/real/wuchengen-residence-5.jpg", "/uploads/real/wuchengen-residence-6.jpg"], photoCredit: "360 Images",
      name: { en: "Wu Cheng'en Former Residence", es: "Casa Natal de Wu Cheng'en", ja: "呉承恩故居", ko: "우청언 고거", fr: "Maison natale de Wu Cheng'en", de: "Wu-Cheng'en-Wohnhaus", ru: "Дом У Чэнъэня", ar: "منزل وو تشنغن" },
      blurb: {
        en: "The traditional courtyard home of Wu Cheng'en, author of Journey to the West, with exhibition rooms and a small garden.",
        es: "La casa tradicional con patio de Wu Cheng'en, autor de Viaje al Oeste, con salas de exposición y un pequeño jardín.",
        ja: "西遊記の作者・呉承恩の伝統的な四合院。展示室と小さな庭があります。",
        ko: "서유기의 작가 오승은의 전통 안뜰 집. 전시실과 작은 정원이 있습니다.",
        fr: "La maison traditionnelle à cour de Wu Cheng'en, auteur de La Pérégrination vers l'Ouest, avec salles d'exposition et petit jardin.",
        de: "Das traditionelle Hofhaus von Wu Cheng'en, dem Autor der Reise nach Westen, mit Ausstellungsräumen und kleinem Garten.",
        ru: "Традиционный дворовый дом У Чэнъэня, автора «Путешествия на Запад», с выставочными залами и небольшим садом.",
        ar: "بيت فناء تقليدي لو وو تشنغن، مؤلف رحلة إلى الغرب، بغرف عرض وحديقة صغيرة."
      }
    },
    {
      id: "xiyou-park", zh: "淮安西游乐园", kind: "palace", palette: "dusk", hours: 5, ticket: "¥230",
      photos: ["/uploads/real/xiyou-park-1.jpg", "/uploads/real/xiyou-park-2.jpg", "/uploads/real/xiyou-park-3.jpg", "/uploads/real/xiyou-park-4.jpg", "/uploads/real/xiyou-park-5.jpg", "/uploads/real/xiyou-park-6.jpg", "/uploads/real/xiyou-park-7.jpg", "/uploads/real/xiyou-park-8.jpg", "/uploads/real/xiyou-park-9.jpg", "/uploads/real/xiyou-park-10.jpg"], photoCredit: "360 Images",
      name: { en: "Huai'an Journey to the West Park", es: "Parque Viaje al Oeste de Huai'an", ja: "淮安西遊記楽園", ko: "화이안 서유기 파크", fr: "Parc Journey to the West de Huai'an", de: "Huai'an-Reise-nach-Westen-Park", ru: "Парк «Путешествие на Запад» Хуайаня", ar: "حديقة رحلة إلى الغرب في هوايان" },
      blurb: {
        en: "A large Journey to the West theme park with Chinese mythological sets, rides, shows and evening lights.",
        es: "Un gran parque temático de Viaje al Oeste con decorados mitológicos chinos, atracciones, espectáculos y luces nocturnas.",
        ja: "西遊記をテーマにした大型テーマパーク。中国神話のセット、アトラクション、ショー、夜の灯りがあります。",
        ko: "서유기를 주제로 한 대형 테마파크. 중국 신화 세트, 놀이기구, 공연, 야간 조명이 있습니다.",
        fr: "Un grand parc à thème Journey to the West avec décors mythologiques chinois, attractions, spectacles et lumières du soir.",
        de: "Ein großer Freizeitpark zum Thema Reise nach Westen mit chinesischen Mythenkulissen, Fahrgeschäften, Shows und Abendbeleuchtung.",
        ru: "Большой тематический парк «Путешествие на Запад» с китайскими мифологическими декорациями, аттракционами, шоу и вечерней подсветкой.",
        ar: "حديقة موضوعية كبيرة حول رحلة إلى الغرب بديكورات أسطورية صينية وألعاب وعروض وإضاءة مسائية."
      }
    },
    {
      id: "zhenhuai-tower", zh: "镇淮楼", kind: "palace", palette: "clay", hours: 1, ticket: "free", photosPending: true,
      photos: ["/uploads/real/zhenhuai-tower-1.jpg", "/uploads/real/zhenhuai-tower-2.jpg", "/uploads/real/zhenhuai-tower-3.jpg", "/uploads/real/zhenhuai-tower-4.jpg", "/uploads/real/zhenhuai-tower-5.jpg"], photoCredit: "360 Images",
      name: { en: "Zhenhuai Tower", es: "Torre Zhenhuai", ja: "鎮淮楼", ko: "전화이루", fr: "Tour Zhenhuai", de: "Zhenhuai-Turm", ru: "Башня Чжэньхуай", ar: "برج تشن هواي" },
      blurb: {
        en: "A historic city tower on Huai'an's old axis, with a stone base, wooden pavilion and views over the old streets.",
        es: "Una torre histórica en el eje antiguo de Huai'an, con base de piedra, pabellón de madera y vistas a las calles antiguas.",
        ja: "淮安の旧市街軸にある歴史的な楼閣。石の基壇、木造の東屋、旧市街の眺めがあります。",
        ko: "화이안 옛 도시 축의 역사적 누각. 돌 기단, 목조 정자, 옛 거리 전망이 있습니다.",
        fr: "Une tour historique sur l'axe ancien de Huai'an, avec base en pierre, pavillon en bois et vues sur les vieilles rues.",
        de: "Ein historischer Stadtturm auf der alten Achse Huai'ans mit Steinsockel, Holzpavillon und Blick auf die Altstadtgassen.",
        ru: "Историческая городская башня на старой оси Хуайаня с каменным основанием, деревянным павильоном и видом на старые улицы.",
        ar: "برج مدينة تاريخي على محور هوايان القديم بقاعدة حجرية وجناح خشبي وإطلالات على الشوارع القديمة."
      }
    },
    {
      id: "qingyan-garden", zh: "清晏园", kind: "garden", palette: "jade", hours: 1, ticket: "free",
      photos: ["/uploads/real/qingyan-garden-1.jpg", "/uploads/real/qingyan-garden-2.jpg", "/uploads/real/qingyan-garden-3.jpg", "/uploads/real/qingyan-garden-4.jpg", "/uploads/real/qingyan-garden-5.jpg", "/uploads/real/qingyan-garden-6.jpg", "/uploads/real/qingyan-garden-7.jpg", "/uploads/real/qingyan-garden-8.jpg", "/uploads/real/qingyan-garden-9.jpg", "/uploads/real/qingyan-garden-10.jpg"], photoCredit: "Bing Images",
      name: { en: "Qingyan Garden", es: "Jardín Qingyan", ja: "清晏園", ko: "칭옌 정원", fr: "Jardin Qingyan", de: "Qingyan-Garten", ru: "Сад Цинъянь", ar: "حديقة تشينغيان" },
      blurb: {
        en: "A classical canal-side garden in the old city, with ponds, pavilions, rockeries and mature trees.",
        es: "Un jardín clásico junto al canal en la ciudad vieja, con estanques, pabellones, rocallas y árboles maduros.",
        ja: "旧市街の運河沿いの古典園林。池、東屋、築山、老木があります。",
        ko: "옛 도시 운하변의 고전 정원. 연못, 정자, 기암, 오래된 나무가 있습니다.",
        fr: "Un jardin classique au bord du canal dans la vieille ville, avec étangs, pavillons, rocailles et arbres anciens.",
        de: "Ein klassischer Garten am Kanal in der Altstadt mit Teichen, Pavillons, Felsgrotten und alten Bäumen.",
        ru: "Классический сад у канала в старом городе с прудами, павильонами, скалами и старыми деревьями.",
        ar: "حديقة كلاسيكية على القناة في المدينة القديمة ببرك وأجنحة وصخور وأشجار قديمة."
      }
    },
    {
      id: "jinhu-forest", zh: "金湖水上森林", kind: "water", palette: "jade", hours: 2.5, ticket: "¥60", photosPending: true,
      photos: ["/uploads/real/jinhu-forest-1.jpg", "/uploads/real/jinhu-forest-2.jpg"], photoCredit: "360 Images",
      name: { en: "Jinhu Water Forest", es: "Bosque Acuático de Jinhu", ja: "金湖水上森林", ko: "진후 수상 숲", fr: "Forêt aquatique de Jinhu", de: "Jinhu-Wasserwald", ru: "Водный лес Цзиньху", ar: "غابة جينهو المائية" },
      blurb: {
        en: "A wetland forest of metasequoia and bamboo beside the lake, with boardwalks and boat rides.",
        es: "Un bosque húmedo de metasecuoyas y bambú junto al lago, con pasarelas y paseos en barco.",
        ja: "湖のほとりのメタセコイアと竹の湿地林。木道とボートがあります。",
        ko: "호숫가 메타세쿼이아와 대나무 습지 숲. 나무 산책로와 보트가 있습니다.",
        fr: "Une forêt humide de métaséquoias et de bambous au bord du lac, avec passerelles et promenades en bateau.",
        de: "Ein Feucht Wald aus Urweltmammutbäumen und Bambus am See mit Stegen und Bootsfahrten.",
        ru: "Заболоченный лес из метасеквой и бамбука у озера с настилами и прогулками на лодках.",
        ar: "غابة رطبة من الميتاسكويا والخيزران بجانب البحيرة بممرات خشبية ورحلات قوارب."
      }
    }
  );

  city.route = [
    { stops: [
      { id: "zhou-enlai-memorial", hours: 2, transport: "taxi" },
      { id: "hexia-ancient-town", hours: 2, transport: "taxi" },
      { id: "canal-museum", hours: 1.5, transport: "taxi" }
    ] },
    { stops: [
      { id: "huaian-government-office", hours: 1.5, transport: "walk" },
      { id: "zhenhuai-tower", hours: 1, transport: "walk" },
      { id: "qingyan-garden", hours: 1, transport: "walk" },
      { id: "qingjiangpu-canal", hours: 2, transport: "taxi" }
    ] },
    { stops: [{ id: "hongze-lake", hours: 3, transport: "taxi" }] },
    { stops: [
      { id: "wuchengen-residence", hours: 1.5, transport: "taxi" },
      { id: "xiyou-park", hours: 5, transport: "taxi" }
    ] },
    { stops: [{ id: "jinhu-forest", hours: 2.5, transport: "taxi" }] }
  ];
})();
/* Yancheng expansion: five more attractions and a five-day route. */
(function () {
  "use strict";
  var city = (window.HELLO_CHINA_CITIES && window.HELLO_CHINA_CITIES.cities || []).filter(function (c) {
    return c.id === "yancheng";
  })[0];
  if (!city) return;

  city.attractions.push(
    {
      id: "milu-park", zh: "中华麋鹿园", kind: "park", palette: "jade", hours: 3, ticket: "¥55",
      photos: ["/uploads/real/milu-park-1.jpg", "/uploads/real/milu-park-2.jpg", "/uploads/real/milu-park-3.jpg", "/uploads/real/milu-park-4.jpg", "/uploads/real/milu-park-5.jpg", "/uploads/real/milu-park-6.jpg", "/uploads/real/milu-park-7.jpg", "/uploads/real/milu-park-8.jpg", "/uploads/real/milu-park-9.jpg"], photoCredit: "360 Images",
      name: { en: "Dafeng Milu National Nature Reserve", es: "Reserva Nacional de Mi Lu de Dafeng", ja: "大豊麋鹿国家自然保護区", ko: "다펑 미루 국가자연보호구", fr: "Réserve nationale des milu de Dafeng", de: "Dafeng-Milu-Nationalnaturreservat", ru: "Национальный заповедник милу Дафэн", ar: "محمية دافنغ الوطنية لملو" },
      blurb: {
        en: "A coastal wetland reserve where Père David's deer roam freely, with viewing platforms and a small museum.",
        es: "Una reserva de humedales costeros donde los ciervos del padre David viven en libertad, con miradores y un pequeño museo.",
        ja: "ダビッドシカが自由に暮らす海岸湿地の保護区。展望台と小さな博物館があります。",
        ko: "다비드사슴이 자유롭게 사는 해안 습지 보호구. 전망대와 작은 박물관이 있습니다.",
        fr: "Une réserve de zones humides côtières où vivent librement des cerfs du père David, avec observatoires et petit musée.",
        de: "Ein Küstenfeuchtgebietsreservat, in dem Davidhirsche frei leben, mit Aussichtsplattformen und kleinem Museum.",
        ru: "Прибрежный заболоченный заповедник, где свободно живут олени Давида, со смотровыми площадками и музеем.",
        ar: "محمية أراضٍ رطبة ساحلية يعيش فيها غزال الأب ديفيد بحرية، بمنصات مشاهدة ومتحف صغير."
      }
    },
    {
      id: "salt-museum", zh: "中国海盐博物馆", kind: "palace", palette: "mist", hours: 1.5, ticket: "free",
      photos: ["/uploads/real/salt-museum-1.jpg", "/uploads/real/salt-museum-2.jpg", "/uploads/real/salt-museum-3.jpg", "/uploads/real/salt-museum-4.jpg", "/uploads/real/salt-museum-5.jpg", "/uploads/real/salt-museum-6.jpg", "/uploads/real/salt-museum-7.jpg", "/uploads/real/salt-museum-8.jpg", "/uploads/real/salt-museum-9.jpg", "/uploads/real/salt-museum-10.jpg"], photoCredit: "360 Images",
      name: { en: "China Sea Salt Museum", es: "Museo de la Sal Marina de China", ja: "中国海塩博物館", ko: "중국 해염 박물관", fr: "Musée du sel marin de Chine", de: "China-Meersalz-Museum", ru: "Музей морской соли Китая", ar: "متحف ملح البحر الصيني" },
      blurb: {
        en: "A museum of China's sea-salt industry, with salt-making tools, models, historic documents and a distinctive crystalline building.",
        es: "Un museo de la industria de la sal marina china, con herramientas, maquetas, documentos históricos y un edificio cristalino.",
        ja: "中国の海塩産業の博物館。製塩道具、模型、歴史資料、特徴的な結晶のような建物があります。",
        ko: "중국 해염 산업 박물관. 제염 도구, 모형, 역사 자료, 독특한 결정형 건물이 있습니다.",
        fr: "Un musée de l'industrie du sel marin chinois, avec outils, maquettes, documents historiques et un bâtiment cristallin.",
        de: "Ein Museum der chinesischen Meersalzindustrie mit Werkzeugen, Modellen, historischen Dokumenten und einem kristallinen Gebäude.",
        ru: "Музей китайской морской соли с инструментами, макетами, историческими документами и необычным кристаллическим зданием.",
        ar: "متحف صناعة ملح البحر الصينية بأدوات ونماذج ووثائق تاريخية ومبنى بلوري مميز."
      }
    },
    {
      id: "dayangwan", zh: "大洋湾", kind: "garden", palette: "jade", hours: 2.5, ticket: "¥60",
      photos: ["/uploads/real/dayangwan-1.jpg", "/uploads/real/dayangwan-2.jpg", "/uploads/real/dayangwan-3.jpg"], photoCredit: "360 Images",
      name: { en: "Dayang Bay", es: "Bahía Dayang", ja: "大洋湾", ko: "다양완", fr: "Baie de Dayang", de: "Dayang-Bucht", ru: "Залив Даян", ar: "خليج دايانغ" },
      blurb: {
        en: "A landscaped wetland park with cherry trees, canals, gardens and boat rides on the edge of the city.",
        es: "Un parque de humedales ajardinado con cerezos, canales, jardines y paseos en barco en el borde de la ciudad.",
        ja: "市街の外れにある、桜、運河、庭園、ボートがある湿地公園。",
        ko: "도시 외곽의 벚나무, 운하, 정원, 보트가 있는 습지 공원.",
        fr: "Un parc de zones humides paysager avec cerisiers, canaux, jardins et promenades en bateau en bord de ville.",
        de: "Ein landschaftlich gestalteter Feuchtpark mit Kirschbäumen, Kanälen, Gärten und Bootsfahrten am Stadtrand.",
        ru: "Ландшафтный парк водно-болотных угодий с сакурами, каналами, садами и лодками на окраине города.",
        ar: "حديقة أراضٍ رطبة منسقة بأشجار كرز وقنوات وحدائق ورحلات قوارب على أطراف المدينة."
      }
    },
    {
      id: "jiulongkou", zh: "九龙口", kind: "water", palette: "jade", hours: 2.5, ticket: "¥50",
      photos: ["/uploads/real/jiulongkou-1.jpg", "/uploads/real/jiulongkou-2.jpg", "/uploads/real/jiulongkou-3.jpg"], photoCredit: "360 Images",
      name: { en: "Jiulongkou Scenic Area", es: "Área Escénica de Jiulongkou", ja: "九竜口風景区", ko: "주룽커우 풍경구", fr: "Site de Jiulongkou", de: "Jiulongkou-Landschaftsgebiet", ru: "Живописный район Цзюлункоу", ar: "منطقة جيولونغكو السياحية" },
      blurb: {
        en: "A lake-and-reed wetland where nine rivers meet, with boat trips, birdlife and sunset views.",
        es: "Un humedal de lagos y juncos donde se unen nueve ríos, con paseos en barco, aves y vistas al atardecer.",
        ja: "九つの川が集まる湖と葦の湿地。ボート、野鳥、夕日の眺めがあります。",
        ko: "아홉 강이 만나는 호수와 갈대 습지. 보트, 물새, 일몰 전망이 있습니다.",
        fr: "Une zone humide de lacs et de roseaux où neuf rivières se rejoignent, avec bateaux, oiseaux et couchers de soleil.",
        de: "Ein See- und Schilf-Feuchtgebiet, wo neun Flüsse zusammentreffen, mit Bootstouren, Vögeln und Sonnenuntergängen.",
        ru: "Озёрно-тростниковые водно-болотные угодья, где сходятся девять рек, с лодками, птицами и закатами.",
        ar: "أراضٍ رطبة من بحيرات وقصب تلتقي فيها تسعة أنهار، برحلات قوارب وطيور وإطلالات غروب."
      }
    },
    {
      id: "tiaozi-wetland", zh: "条子泥湿地", kind: "water", palette: "dusk", hours: 2, ticket: "free",
      photos: ["/uploads/real/tiaozi-wetland-1.jpg", "/uploads/real/tiaozi-wetland-2.jpg", "/uploads/real/tiaozi-wetland-3.jpg"], photoCredit: "360 Images",
      name: { en: "Tiaozi Ni Wetland", es: "Humedal de Tiaozi Ni", ja: "条子泥湿地", ko: "티아오쯔니 습지", fr: "Zone humide de Tiaozi Ni", de: "Tiaozi-Ni-Feuchtgebiet", ru: "Водно-болотные угодья Тяоцзыни", ar: "مستنقعات تياوزي ني" },
      blurb: {
        en: "A vast intertidal mudflat on the Yellow Sea, a UNESCO-listed stopover for migratory birds and a sunrise destination.",
        es: "Una enorme marisma intermareal en el mar Amarillo, escala de aves migratorias declarada por la UNESCO y destino para ver el amanecer.",
        ja: "黄海の広大な干潟。渡り鳥の中継地としてユネスコに登録され、日の出の名所でもあります。",
        ko: "황해의 광대한 갯벌. 철새 중간 기착지로 유네스코에 등재되었고 일출 명소입니다.",
        fr: "Une vaste vasière intertidale de la mer Jaune, escale migratoire classée à l'UNESCO et destination pour le lever du soleil.",
        de: "Ein riesiges Watt am Gelben Meer, UNESCO-Rastplatz für Zugvögel und Ziel für Sonnenaufgänge.",
        ru: "Огромная приливная отмель Жёлтого моря, внесённая в список ЮНЕСКО стоянка перелётных птиц и место встречи рассвета.",
        ar: "مسطح مدّي شاسع على البحر الأصفر، محطة طيور مهاجرة مسجلة لدى اليونسكو ومقصد للشروق."
      }
    }
  );

  city.route = [
    { stops: [
      { id: "yancheng-reserve", hours: 3, transport: "taxi" },
      { id: "milu-park", hours: 3, transport: "taxi" }
    ] },
    { stops: [
      { id: "holland-flower-sea", hours: 2.5, transport: "taxi" },
      { id: "huanghai-forest-park", hours: 3, transport: "taxi" }
    ] },
    { stops: [
      { id: "xixi-ancient-town", hours: 2, transport: "taxi" },
      { id: "jiulongkou", hours: 2.5, transport: "taxi" }
    ] },
    { stops: [
      { id: "dazong-lake", hours: 2.5, transport: "taxi" },
      { id: "dayangwan", hours: 2.5, transport: "taxi" }
    ] },
    { stops: [
      { id: "salt-museum", hours: 1.5, transport: "taxi" },
      { id: "new-fourth-army-memorial", hours: 1.5, transport: "taxi" }
    ] },
    { stops: [{ id: "tiaozi-wetland", hours: 2, transport: "taxi" }] }
  ];
})();
/* Taizhou expansion: Qinhu wetland and Qintong old town. */
(function () {
  "use strict";
  var city = (window.HELLO_CHINA_CITIES && window.HELLO_CHINA_CITIES.cities || []).filter(function (c) {
    return c.id === "taizhou-js";
  })[0];
  if (!city) return;

  city.attractions.push(
    {
      id: "qinhu-wetland", zh: "溱湖国家湿地公园", kind: "water", palette: "jade", hours: 3, ticket: "¥80",
      photos: ["/uploads/real/qinhu-1.jpg", "/uploads/real/qinhu-2.jpg", "/uploads/real/qinhu-3.jpg"], photoCredit: "China News Service",
      name: { en: "Qinhu National Wetland Park", es: "Parque Nacional de Humedales de Qinhu", ja: "溱湖国家湿地公園", ko: "친후 국가습지공원", fr: "Parc national de zones humides de Qinhu", de: "Qinhu-Nationalfeuchtpark", ru: "Национальный парк водно-болотных угодий Циньху", ar: "حديقة تشينهو الوطنية للأراضي الرطبة" },
      blurb: {
        en: "A large wetland of reed beds, lakes and islands near Jiangyan, with boat rides and a milu deer reserve.",
        es: "Un gran humedal de cañaverales, lagos e islas cerca de Jiangyan, con paseos en barco y una reserva de ciervos milu.",
        ja: "姜堰近郊の葦原、湖、島からなる大湿地。ボート遊びと麋鹿保護区があります。",
        ko: "장옌 근교의 갈대밭, 호수, 섬으로 이루어진 대습지. 보트와 미루사슴 보호구가 있습니다.",
        fr: "Une vaste zone humide de roseaux, lacs et îles près de Jiangyan, avec bateaux et réserve de cerfs milu.",
        de: "Ein großes Feuchtgebiet aus Schilf, Seen und Inseln bei Jiangyan mit Bootstouren und einem Milu-Reservat.",
        ru: "Обширные водно-болотные угодья из тростника, озёр и островов близ Цзянъяня с лодками и заповедником милу.",
        ar: "أراضٍ رطبة واسعة من القصب والبحيرات والجزر قرب جيانغيان، برحلات قوارب ومحمية لغزال ملو."
      }
    },
    {
      id: "qintong-ancient-town", zh: "溱潼古镇", kind: "water", palette: "clay", hours: 2, ticket: "¥40",
      photos: ["/uploads/real/qintong-1.jpg", "/uploads/real/qintong-2.jpg", "/uploads/real/qintong-3.jpg"], photoCredit: "China News Service",
      name: { en: "Qintong Ancient Town", es: "Ciudad Antigua de Qintong", ja: "溱潼古鎮", ko: "친퉁 고진", fr: "Vieille ville de Qintong", de: "Altstadt Qintong", ru: "Древний город Циньтун", ar: "بلدة تشينتونغ القديمة" },
      blurb: {
        en: "A water-ringed old town of Ming and Qing houses, stone lanes, bridges and old wells beside Qinhu Lake.",
        es: "Una antigua villa rodeada de agua con casas Ming y Qing, callejones de piedra, puentes y pozos junto al lago Qinhu.",
        ja: "水に囲まれた古い町。明・清の家屋、石畳の路地、橋、古井戸が溱湖のほとりにあります。",
        ko: "물에 둘러싸인 옛 마을. 명·청 가옥, 돌길, 다리, 오래된 우물이 친후호 옆에 있습니다.",
        fr: "Une vieille ville entourée d'eau avec maisons Ming et Qing, ruelles de pierre, ponts et vieux puits au bord du lac Qinhu.",
        de: "Eine von Wasser umschlossene Altstadt mit Häusern aus Ming und Qing, Steingassen, Brücken und alten Brunnen am Qinhu-See.",
        ru: "Окружённый водой старый городок с домами эпох Мин и Цин, каменными переулками, мостами и колодцами у озера Циньху.",
        ar: "بلدة قديمة تحيط بها المياه بمنازل مينغ وتشينغ وأزقة حجرية وجسور وآبار قديمة بجانب بحيرة تشينهو."
      }
    }
  );

  city.route = [
    { stops: [
      { id: "fengcheng-river", hours: 1.5, transport: "walk" },
      { id: "mei-lanfang-memorial", hours: 1.5, transport: "walk" },
      { id: "qiaoyuan-garden", hours: 1.5, transport: "walk" }
    ] },
    { stops: [{ id: "taizhou-old-street", hours: 1.5, transport: "taxi" }] },
    { stops: [{ id: "xinghua-qianduo", hours: 3, transport: "taxi" }] },
    { stops: [
      { id: "qinhu-wetland", hours: 3, transport: "taxi" },
      { id: "qintong-ancient-town", hours: 2, transport: "taxi" }
    ] }
  ];
})();

/* Suqian expansion: five text-first attractions with pending photos. */
(function () {
  "use strict";
  var city = (window.HELLO_CHINA_CITIES && window.HELLO_CHINA_CITIES.cities || []).filter(function (c) {
    return c.id === "suqian";
  })[0];
  if (!city) return;

  city.attractions.push(
    {
      id: "yanghe-distillery", zh: "洋河酒厂文化旅游区", kind: "palace", palette: "clay", hours: 2, ticket: "¥60", photos: [], photosPending: true,
      name: { en: "Yanghe Distillery Cultural Tourism Area", es: "Área Turística de la Destilería Yanghe", ja: "洋河酒廠文化観光区", ko: "양허 주공장 문화관광구", fr: "Zone touristique de la distillerie Yanghe", de: "Yanghe-Brennerei-Kulturtourismusgebiet", ru: "Культурно-туристическая зона винокурни Янхэ", ar: "منطقة يانغه الثقافية للسياحة" },
      blurb: {
        en: "A working baijiu distillery and museum in Yanghe New Area, with old cellars, workshops and tasting rooms.",
        es: "Una destilería de baijiu en funcionamiento y museo en Yanghe, con bodegas antiguas, talleres y salas de degustación.",
        ja: "洋河新区の稼働する白酒醸造所と博物館。古い貯蔵庫、工房、試飲室があります。",
        ko: "양허신구의 운영 중인 백주 양조장과 박물관. 오래된 저장고, 작업장, 시음실이 있습니다.",
        fr: "Une distillerie de baijiu en activité et un musée à Yanghe, avec caves anciennes, ateliers et salles de dégustation.",
        de: "Eine aktive Baijiu-Brennerei und ein Museum in Yanghe mit alten Kellern, Werkstätten und Verkostungsräumen.",
        ru: "Действующая винокурня байцзю и музей в Янхэ со старыми погребами, цехами и дегустационными залами.",
        ar: "مصنع بايجيو عامل ومتحف في منطقة يانغه الجديدة بأقبية قديمة وورش وغرف تذوق."
      }
    },
    {
      id: "shuanggou-distillery", zh: "双沟酒文化旅游区", kind: "palace", palette: "earth", hours: 2, ticket: "¥50", photos: [], photosPending: true,
      name: { en: "Shuanggou Liquor Culture Tourism Area", es: "Área Turística de la Cultura del Licor de Shuanggou", ja: "双溝酒文化観光区", ko: "솽거우 주류문화 관광구", fr: "Zone touristique de la culture du spiritueux de Shuanggou", de: "Shuanggou-Schnapskultur-Tourismusgebiet", ru: "Туристическая зона культуры Шуангоу", ar: "منطقة شوانغقو الثقافية للسياحة" },
      blurb: {
        en: "A historic distillery site in Sihong with old fermentation pits, a liquor museum and the Huai River floodplain setting.",
        es: "Un histórico sitio de destilería en Sihong con antiguos pozos de fermentación, un museo del licor y el paisaje del río Huai.",
        ja: "泗洪の歴史ある醸造所跡。古い発酵槽、酒博物館、淮河の氾濫原の風景があります。",
        ko: "쓰훙의 역사적인 양조장 부지. 오래된 발효조, 주류 박물관, 화이허 범람원 풍경이 있습니다.",
        fr: "Un site historique de distillerie à Sihong avec d'anciennes fosses de fermentation, un musée du spiritueux et la plaine du Huai.",
        de: "Eine historische Brennereistätte in Sihong mit alten Gärgruben, einem Schnapsmuseum und der Huai-Flussebene.",
        ru: "Историческая винокурня в Сыхуне со старыми бродильными ямами, музеем алкоголя и пейзажем поймы Хуайхэ.",
        ar: "موقع تقطير تاريخي في سيهونغ بحفر تخمير قديمة ومتحف للخمور ومشهد سهل نهر هواي."
      }
    },
    {
      id: "suqian-museum", zh: "宿迁博物馆", kind: "palace", palette: "mist", hours: 1.5, ticket: "free", photos: [], photosPending: true,
      name: { en: "Suqian Museum", es: "Museo de Suqian", ja: "宿遷博物館", ko: "쑤첸 박물관", fr: "Musée de Suqian", de: "Suqian-Museum", ru: "Музей Суцяня", ar: "متحف سوتشيان" },
      blurb: {
        en: "A city museum covering Suqian's archaeology, canal history and local culture, with a strong Han and Ming collection.",
        es: "Un museo municipal sobre la arqueología, la historia del canal y la cultura local de Suqian, con una destacada colección Han y Ming.",
        ja: "宿遷の考古学、運河史、地域文化を扱う市立博物館。漢・明のコレクションが充実しています。",
        ko: "쑤첸의 고고학, 운하 역사, 지역 문화를 다루는 시립 박물관. 한·명 컬렉션이 풍부합니다.",
        fr: "Un musée municipal consacré à l'archéologie, à l'histoire du canal et à la culture locale de Suqian, avec une riche collection Han et Ming.",
        de: "Ein Stadtmuseum zu Archäologie, Kanalgeschichte und lokaler Kultur von Suqian mit bedeutender Han- und Ming-Sammlung.",
        ru: "Городской музей археологии, истории канала и местной культуры Суцяня с богатой коллекцией Хань и Мин.",
        ar: "متحف مدينة يغطي آثار سوتشيان وتاريخ القناة والثقافة المحلية، بمجموعة قوية من هان ومينغ."
      }
    },
    {
      id: "zaohe-ancient-town", zh: "皂河古镇", kind: "water", palette: "dusk", hours: 2, ticket: "free", photos: [], photosPending: true,
      name: { en: "Zaohe Ancient Town", es: "Ciudad Antigua de Zaohe", ja: "皂河古鎮", ko: "짜오허 고진", fr: "Vieille ville de Zaohe", de: "Altstadt Zaohe", ru: "Древний город Цзаохэ", ar: "بلدة تساوهي القديمة" },
      blurb: {
        en: "A Grand Canal market town with the Qing-era Longwangmiao Palace, old streets, temples and riverside lanes.",
        es: "Una villa comercial del Gran Canal con el Palacio Longwangmiao de la era Qing, calles antiguas, templos y callejones junto al río.",
        ja: "大運河の商業町。清時代の龍王廟行宮、古い通り、寺、川沿いの路地があります。",
        ko: "대운하 상업 마을. 청나라 용왕묘 행궁, 옛 거리, 사원, 강변 골목이 있습니다.",
        fr: "Une ville marchande du Grand Canal avec le palais Longwangmiao de l'époque Qing, de vieilles rues, des temples et des ruelles au bord de l'eau.",
        de: "Eine Handelsstadt am Großen Kanal mit dem Longwangmiao-Palast aus der Qing-Zeit, alten Straßen, Tempeln und Ufergassen.",
        ru: "Торговый городок Великого канала с дворцом Лунванмяо эпохи Цин, старыми улицами, храмами и прибрежными переулками.",
        ar: "بلدة تجارية على القناة الكبرى بقصر لونغوانغمياو من عهد تشينغ وشوارع قديمة ومعابد وأزقة على النهر."
      }
    },
    {
      id: "chengzi-lake", zh: "成子湖旅游度假区", kind: "water", palette: "jade", hours: 2.5, ticket: "free", photos: [], photosPending: true,
      name: { en: "Chengzi Lake Resort", es: "Complejo del Lago Chengzi", ja: "成子湖リゾート", ko: "청쯔호 리조트", fr: "Complexe du lac Chengzi", de: "Chengzi-See-Resort", ru: "Курорт озера Чэнцзы", ar: "منتجع بحيرة تشنغتسي" },
      blurb: {
        en: "A lake resort on the Hongze Lake rim with wetlands, fishing villages, boat trips and sunset views.",
        es: "Un complejo lacustre en el borde del lago Hongze con humedales, pueblos de pescadores, paseos en barco y atardeceres.",
        ja: "洪沢湖のほとりのリゾート。湿地、漁村、ボート、夕日の眺めがあります。",
        ko: "훙쩌호 주변의 호수 리조트. 습지, 어촌, 보트, 일몰 전망이 있습니다.",
        fr: "Un complexe lacustre au bord du lac Hongze avec zones humides, villages de pêcheurs, bateaux et couchers de soleil.",
        de: "Ein Seeressort am Hongze-See mit Feuchtgebieten, Fischerdörfern, Bootstouren und Sonnenuntergängen.",
        ru: "Озёрный курорт на берегу Хунцзэху с водно-болотными угодьями, рыбацкими деревнями, лодками и закатами.",
        ar: "منتجع بحري على حافة بحيرة هونغزه بأراضٍ رطبة وقرى صيادين ورحلات قوارب وإطلالات غروب."
      }
    }
  );

  city.route = [
    { stops: [
      { id: "xiangwang-hometown", hours: 2, transport: "taxi" },
      { id: "suqian-museum", hours: 1.5, transport: "taxi" }
    ] },
    { stops: [
      { id: "santai-mountain", hours: 3, transport: "taxi" },
      { id: "luoma-lake", hours: 2, transport: "taxi" }
    ] },
    { stops: [
      { id: "hongze-lake-wetland", hours: 3, transport: "taxi" },
      { id: "chengzi-lake", hours: 2.5, transport: "taxi" }
    ] },
    { stops: [
      { id: "yanghe-distillery", hours: 2, transport: "taxi" },
      { id: "shuanggou-distillery", hours: 2, transport: "taxi" }
    ] },
    { stops: [{ id: "zaohe-ancient-town", hours: 2, transport: "taxi" }] }
  ];
})();

/* Zhenjiang expansion: five text-first attractions with pending photos. */
(function () {
  "use strict";
  var city = (window.HELLO_CHINA_CITIES && window.HELLO_CHINA_CITIES.cities || []).filter(function (c) {
    return c.id === "zhenjiang";
  })[0];
  if (!city) return;

  city.attractions.push(
    {
      id: "jiaoshan", zh: "焦山", kind: "mountain", palette: "jade", hours: 2.5, ticket: "¥65", photos: [], photosPending: true,
      name: { en: "Jiaoshan", es: "Monte Jiao", ja: "焦山", ko: "자오산", fr: "Mont Jiao", de: "Jiao-Berg", ru: "Гора Цзяошань", ar: "جبل جياوشان" },
      blurb: {
        en: "A forested island in the Yangtze with Dinghui Temple, cliff inscriptions and a famous steles forest.",
        es: "Una isla boscosa en el Yangtsé con el Templo Dinghui, inscripciones rupestres y un famoso bosque de estelas.",
        ja: "長江の森の島。定慧寺、摩崖石刻、有名な碑林があります。",
        ko: "양쯔강의 숲섬. 딩후이사, 마애석각, 유명한 비림이 있습니다.",
        fr: "Une île boisée du Yangtsé avec le temple Dinghui, des inscriptions rupestres et une célèbre forêt de stèles.",
        de: "Eine bewaldete Insel im Jangtse mit Dinghui-Tempel, Felsinschriften und berühmtem Stelenwald.",
        ru: "Лесистый остров на Янцзы с храмом Динхуэй, наскальными надписями и знаменитым лесом стел.",
        ar: "جزيرة حرجية في نهر اليانغتسي بمعبد دينغهوي ونقوش صخرية وغابة شواهد شهيرة."
      }
    },
    {
      id: "baohua-mountain", zh: "宝华山", kind: "mountain", palette: "jade", hours: 3, ticket: "¥50", photos: [], photosPending: true,
      name: { en: "Baohua Mountain", es: "Monte Baohua", ja: "宝華山", ko: "바오화산", fr: "Mont Baohua", de: "Baohua-Berg", ru: "Гора Баохуа", ar: "جبل باوهوا" },
      blurb: {
        en: "A Buddhist mountain in Jurong with Longchang Temple, forest trails and views over the Yangtze plain.",
        es: "Una montaña budista en Jurong con el Templo Longchang, senderos forestales y vistas a la llanura del Yangtsé.",
        ja: "句容の仏教の山。隆昌寺、森の道、長江平野の眺めがあります。",
        ko: "쥐룽의 불교 산. 룽창사, 숲길, 양쯔강 평원 전망이 있습니다.",
        fr: "Une montagne bouddhiste à Jurong avec le temple Longchang, des sentiers forestiers et des vues sur la plaine du Yangtsé.",
        de: "Ein buddhistischer Berg in Jurong mit Longchang-Tempel, Waldwegen und Blick auf die Jangtse-Ebene.",
        ru: "Буддийская гора в Цзюжуне с храмом Лунчан, лесными тропами и видом на равнину Янцзы.",
        ar: "جبل بوذي في جورونغ بمعبد لونغتشانغ وممرات غابات وإطلالات على سهل اليانغتسي."
      }
    },
    {
      id: "nanshan-zhenjiang", zh: "南山风景区", kind: "mountain", palette: "jade", hours: 2.5, ticket: "¥40", photos: [], photosPending: true,
      name: { en: "Nanshan Scenic Area", es: "Área Escénica de Nanshan", ja: "南山風景区", ko: "난산 풍경구", fr: "Site de Nanshan", de: "Nanshan-Landschaftsgebiet", ru: "Живописный район Наньшань", ar: "منطقة نانشان السياحية" },
      blurb: {
        en: "Rolling green hills south of the city with temples, bamboo groves, tea fields and walking trails.",
        es: "Colinas verdes al sur de la ciudad con templos, bambúes, campos de té y senderos.",
        ja: "市南部の緑の丘。寺、竹林、茶畑、遊歩道があります。",
        ko: "도시 남쪽의 푸른 언덕. 사원, 대나무숲, 찻밭, 산책로가 있습니다.",
        fr: "Des collines verdoyantes au sud de la ville avec temples, bambous, théiers et sentiers.",
        de: "Grüne Hügel südlich der Stadt mit Tempeln, Bambushainen, Teefeldern und Wanderwegen.",
        ru: "Зелёные холмы к югу от города с храмами, бамбуковыми рощами, чайными полями и тропами.",
        ar: "تلال خضراء جنوب المدينة بمعابد وغابات خيزران وحقول شاي وممرات مشي."
      }
    },
    {
      id: "vinegar-museum", zh: "中国醋文化博物馆", kind: "palace", palette: "earth", hours: 1.5, ticket: "free", photos: [], photosPending: true,
      name: { en: "China Vinegar Culture Museum", es: "Museo de la Cultura del Vinagre de China", ja: "中国酢文化博物館", ko: "중국 식초문화 박물관", fr: "Musée chinois de la culture du vinaigre", de: "China-Essigkultur-Museum", ru: "Музей культуры уксуса Китая", ar: "متحف ثقافة الخل الصيني" },
      blurb: {
        en: "A museum of Zhenjiang aromatic vinegar, with traditional workshops, fermentation jars and tasting displays.",
        es: "Un museo del vinagre aromático de Zhenjiang, con talleres tradicionales, tinajas de fermentación y degustaciones.",
        ja: "鎮江香醋の博物館。伝統的な工房、発酵甕、試食展示があります。",
        ko: "전장 향초 박물관. 전통 작업장, 발효 항아리, 시식 전시가 있습니다.",
        fr: "Un musée du vinaigre aromatique de Zhenjiang, avec ateliers traditionnels, jarres de fermentation et dégustations.",
        de: "Ein Museum des Zhenjiang-Würzessigs mit traditionellen Werkstätten, Gärfässern und Verkostung.",
        ru: "Музей ароматического уксуса Чжэньцзяна с традиционными мастерскими, чанами брожения и дегустацией.",
        ar: "متحف خل تشنغجيانغ العطري بورش تقليدية وأوعية تخمير ومعروضات تذوق."
      }
    },
    {
      id: "mifu-park", zh: "米芾书法公园", kind: "garden", palette: "stone", hours: 1.5, ticket: "free", photos: [], photosPending: true,
      name: { en: "Mi Fu Calligraphy Park", es: "Parque de Caligrafía Mi Fu", ja: "米芾書法公園", ko: "미불 서예공원", fr: "Parc de calligraphie Mi Fu", de: "Mi-Fu-Kalligrafiepark", ru: "Парк каллиграфии Ми Фу", ar: "حديقة مي فو للخط" },
      blurb: {
        en: "A landscaped park celebrating the Song calligrapher Mi Fu, with stone inscriptions, pavilions and wooded paths.",
        es: "Un parque ajardinado dedicado al calígrafo Song Mi Fu, con inscripciones en piedra, pabellones y senderos.",
        ja: "宋の書家・米芾を記念する公園。石碑、東屋、森の小道があります。",
        ko: "송나라 서예가 미불을 기리는 공원. 석비, 정자, 숲길이 있습니다.",
        fr: "Un parc paysager consacré au calligraphe Song Mi Fu, avec inscriptions sur pierre, pavillons et sentiers boisés.",
        de: "Ein Landschaftspark zu Ehren des Song-Kalligrafen Mi Fu mit Steininschriften, Pavillons und Waldwegen.",
        ru: "Ландшафтный парк в честь сунского каллиграфа Ми Фу с каменными надписями, павильонами и лесными тропами.",
        ar: "حديقة منسقة تحتفي بخطاط سونغ مي فو بنقوش حجرية وأجنحة وممرات مشجرة."
      }
    }
  );

  city.route = [
    { stops: [
      { id: "jinshan-temple", hours: 2, transport: "taxi" },
      { id: "xijin-ferry", hours: 2, transport: "taxi" }
    ] },
    { stops: [
      { id: "beigu-mountain", hours: 2, transport: "taxi" },
      { id: "jiaoshan", hours: 2.5, transport: "taxi" }
    ] },
    { stops: [
      { id: "nanshan-zhenjiang", hours: 2.5, transport: "taxi" },
      { id: "mifu-park", hours: 1.5, transport: "taxi" }
    ] },
    { stops: [
      { id: "baohua-mountain", hours: 3, transport: "taxi" },
      { id: "vinegar-museum", hours: 1.5, transport: "taxi" }
    ] }
  ];
})();

/* Yangzhou expansion: five text-first attractions with pending photos. */
(function () {
  "use strict";
  var city = (window.HELLO_CHINA_CITIES && window.HELLO_CHINA_CITIES.cities || []).filter(function (c) {
    return c.id === "yangzhou";
  })[0];
  if (!city) return;

  city.attractions.push(
    {
      id: "hanling-museum", zh: "汉陵苑", kind: "palace", palette: "earth", hours: 2, ticket: "¥45", photos: [], photosPending: true,
      name: { en: "Hanling Museum", es: "Museo Hanling", ja: "漢陵苑", ko: "한링 박물관", fr: "Musée Hanling", de: "Hanling-Museum", ru: "Музей Ханьлин", ar: "متحف هانلينغ" },
      blurb: {
        en: "A museum and tomb park of the Western Han Guangling kings, with a reconstructed 'yellow gut' wooden tomb.",
        es: "Un museo y parque funerario de los reyes Guangling de Han Occidental, con una tumba de madera reconstruida.",
        ja: "前漢・広陵王の墓園と博物館。復元された木槨墓があります。",
        ko: "전한 광릉왕의 묘원과 박물관. 복원된 목곽묘가 있습니다.",
        fr: "Un musée et parc funéraire des rois Guangling des Han occidentaux, avec une tombe en bois reconstituée.",
        de: "Ein Museum und Grabbpark der westlichen Han-Könige von Guangling mit rekonstruiertem Holz grab.",
        ru: "Музей и погребальный парк западноханьских ванов Гуанлин с реконструированной деревянной гробницей.",
        ar: "متحف وحديقة أضرحة لملوك غوانغلينغ من هان الغربية بضريح خشبي معاد بناؤه."
      }
    },
    {
      id: "yangzhou-museum", zh: "扬州双博馆", kind: "palace", palette: "mist", hours: 2, ticket: "free", photos: [], photosPending: true,
      name: { en: "Yangzhou Museum & Block-Printing Museum", es: "Museo de Yangzhou y Museo de Impresión", ja: "揚州双博館", ko: "양저우 쌍박물관", fr: "Musée de Yangzhou et musée de l'imprimerie", de: "Yangzhou-Museum und Blockdruck-Museum", ru: "Музей Янчжоу и музей ксилографии", ar: "متحف يانغتشو ومتحف الطباعة" },
      blurb: {
        en: "Two museums in one: Yangzhou's history and the Chinese block-printing museum, with fine crafts and woodblocks.",
        es: "Dos museos en uno: la historia de Yangzhou y el museo chino de impresión, con artesanía y bloques de madera.",
        ja: "揚州の歴史と中国木版印刷博物館の二館。工芸品と木版があります。",
        ko: "양저우 역사와 중국 목판인쇄 박물관이 함께 있는 복합 박물관. 공예품과 목판이 있습니다.",
        fr: "Deux musées en un : l'histoire de Yangzhou et le musée chinois de l'imprimerie, avec artisanat et bois gravés.",
        de: "Zwei Museen in einem: Yangzhous Geschichte und das chinesische Blockdruckmuseum mit Kunsthandwerk und Holzstöcken.",
        ru: "Два музея в одном: история Янчжоу и музей китайской ксилографии с ремёслами и досками.",
        ar: "متحفان في واحد: تاريخ يانغتشو ومتحف الطباعة الصيني بالحرف اليدوية والقوالب الخشبية."
      }
    },
    {
      id: "zhuyu-bay", zh: "茱萸湾风景区", kind: "garden", palette: "jade", hours: 2.5, ticket: "¥45", photos: [], photosPending: true,
      name: { en: "Zhuyu Bay Scenic Area", es: "Área Escénica de la Bahía Zhuyu", ja: "茱萸湾風景区", ko: "주위완 풍경구", fr: "Site de la baie Zhuyu", de: "Zhuyu-Bucht-Landschaftsgebiet", ru: "Живописный район залива Чжуюй", ar: "منطقة خليج تشويو السياحية" },
      blurb: {
        en: "A riverside park and animal zone at the meeting of the Grand Canal and ancient Shaobo lake, popular with families.",
        es: "Un parque junto al río y zona de animales en la confluencia del Gran Canal y el antiguo lago Shaobo, popular entre familias.",
        ja: "大運河と古い邵伯湖が交わる川辺の公園と動物園。家族連れに人気です。",
        ko: "대운하와 옛 사오보호가 만나는 강변 공원과 동물원. 가족에게 인기 있습니다.",
        fr: "Un parc fluvial et une zone animalière à la rencontre du Grand Canal et de l'ancien lac Shaobo, apprécié des familles.",
        de: "Ein Flusspark und Tierbereich am Zusammenfluss von Großem Kanal und altem Shaobo-See, beliebt bei Familien.",
        ru: "Прибрежный парк и зона животных у слияния Великого канала и старого озера Шаобо, популярен у семей.",
        ar: "حديقة نهرية ومنطقة حيوانات عند التقاء القناة الكبرى وبحيرة شاوبو القديمة، شهيرة لدى العائلات."
      }
    },
    {
      id: "shaobo-ancient-town", zh: "邵伯古镇", kind: "water", palette: "clay", hours: 2, ticket: "free", photos: [], photosPending: true,
      name: { en: "Shaobo Ancient Town", es: "Ciudad Antigua de Shaobo", ja: "邵伯古鎮", ko: "사오보 고진", fr: "Vieille ville de Shaobo", de: "Altstadt Shaobo", ru: "Древний город Шаобо", ar: "بلدة شاوبو القديمة" },
      blurb: {
        en: "A Grand Canal town of stone lanes, old wharves, temples and braised-goose restaurants beside Shaobo Lake.",
        es: "Una villa del Gran Canal con callejones de piedra, antiguos muelles, templos y restaurantes de ganso estofado junto al lago Shaobo.",
        ja: "大運河の町。石畳の路地、古い船着き場、寺、邵伯湖の煮ガチョウ料理店があります。",
        ko: "대운하 마을. 돌길, 옛 부두, 사원, 사오보호의 조린 거위 식당이 있습니다.",
        fr: "Une ville du Grand Canal avec ruelles de pierre, vieux quais, temples et restaurants d'oie braisée au bord du lac Shaobo.",
        de: "Eine Stadt am Großen Kanal mit Steingassen, alten Kais, Tempeln und Gänsebraten-Restaurants am Shaobo-See.",
        ru: "Городок Великого канала с каменными переулками, старыми пристанями, храмами и ресторанами тушёного гуся у озера Шаобо.",
        ar: "بلدة على القناة الكبرى بأزقة حجرية وأرصفة قديمة ومعابد ومطاعم أوز مطهو بجانب بحيرة شاوبو."
      }
    },
    {
      id: "sui-yangdi-tomb", zh: "隋炀帝陵遗址公园", kind: "palace", palette: "stone", hours: 1.5, ticket: "¥30", photos: [], photosPending: true,
      name: { en: "Sui Emperor Yangdi Tomb Site Park", es: "Parque del Sitio de la Tumba del Emperador Yangdi", ja: "隋煬帝陵遺跡公園", ko: "수 양제릉 유적공원", fr: "Parc du site de la tombe de l'empereur Sui Yangdi", de: "Sui-Kaiser-Yangdi-Grabstättenpark", ru: "Парк гробницы суйского императора Ян-ди", ar: "حديقة موقع ضريح الإمبراطور يانغدي" },
      blurb: {
        en: "The excavated tomb complex of Emperor Yang of Sui, with a museum on the canal emperor and early Tang history.",
        es: "El complejo funerario excavado del emperador Yang de Sui, con un museo sobre el emperador del canal y la historia Tang temprana.",
        ja: "隋の煬帝の墓域。運河の皇帝と初唐史の博物館があります。",
        ko: "수 양제의 발굴된 묘역. 운하 황제와 초당 역사 박물관이 있습니다.",
        fr: "Le complexe funéraire fouillé de l'empereur Yang de Sui, avec un musée sur l'empereur du canal et les débuts des Tang.",
        de: "Die ausgegrabene Grabanlage Kaiser Yangs von Sui mit Museum zum Kanal kaiser und zur frühen Tang-Zeit.",
        ru: "Раскопанный погребальный комплекс суйского императора Ян-ди с музеем о «канальном» императоре и раннем Тан.",
        ar: "مجمع ضريح الإمبراطور يانغ من سوي المكتشف، بمتحف عن إمبراطور القناة وتاريخ تانغ المبكر."
      }
    }
  );

  city.route = [
    { stops: [
      { id: "slender-west-lake", hours: 3, transport: "walk" },
      { id: "geyuan-garden", hours: 1.5, transport: "walk" }
    ] },
    { stops: [
      { id: "dongguan-street", hours: 2, transport: "walk" },
      { id: "he-garden", hours: 1.5, transport: "walk" },
      { id: "yangzhou-museum", hours: 2, transport: "taxi" }
    ] },
    { stops: [
      { id: "daming-temple", hours: 2, transport: "taxi" },
      { id: "hanling-museum", hours: 2, transport: "taxi" },
      { id: "sui-yangdi-tomb", hours: 1.5, transport: "taxi" }
    ] },
    { stops: [
      { id: "zhuyu-bay", hours: 2.5, transport: "taxi" },
      { id: "shaobo-ancient-town", hours: 2, transport: "taxi" }
    ] }
  ];
})();

/* Taizhou expansion: three text-first attractions with pending photos. */
(function () {
  "use strict";
  var city = (window.HELLO_CHINA_CITIES && window.HELLO_CHINA_CITIES.cities || []).filter(function (c) {
    return c.id === "taizhou-js";
  })[0];
  if (!city) return;

  city.attractions.push(
    {
      id: "lizhong-water-forest", zh: "李中水上森林", kind: "water", palette: "jade", hours: 2.5, ticket: "¥60", photos: [], photosPending: true,
      name: { en: "Lizhong Water Forest", es: "Bosque Acuático de Lizhong", ja: "李中水上森林", ko: "리중 수상 숲", fr: "Forêt aquatique de Lizhong", de: "Lizhong-Wasserwald", ru: "Водный лес Личжун", ar: "غابة ليتشونغ المائية" },
      blurb: {
        en: "A flooded forest of metasequoia and bamboo near Xinghua, explored by wooden boardwalks and small boats.",
        es: "Un bosque inundado de metasecuoyas y bambú cerca de Xinghua, recorrido por pasarelas y pequeñas embarcaciones.",
        ja: "興化近郊のメタセコイアと竹の水没林。木道と小船で巡ります。",
        ko: "싱화 근교의 물에 잠긴 메타세쿼이아와 대나무 숲. 나무 산책로와 작은 배로 둘러봅니다.",
        fr: "Une forêt inondée de métaséquoias et de bambous près de Xinghua, à parcourir par passerelles et petits bateaux.",
        de: "Ein überfluteter Wald aus Urweltmammutbäumen und Bambus bei Xinghua, erschlossen durch Stege und kleine Boote.",
        ru: "Затопленный лес метасеквой и бамбука близ Синхуа с деревянными настилами и лодками.",
        ar: "غابة مغمورة من الميتاسكويا والخيزران قرب شينغهوا، تُستكشف بممرات خشبية وقوارب صغيرة."
      }
    },
    {
      id: "guangxiao-temple", zh: "光孝寺", kind: "temple", palette: "clay", hours: 1.5, ticket: "free", photos: [], photosPending: true,
      name: { en: "Guangxiao Temple", es: "Templo Guangxiao", ja: "光孝寺", ko: "광샤오사", fr: "Temple Guangxiao", de: "Guangxiao-Tempel", ru: "Храм Гуансяо", ar: "معبد غوانغشياو" },
      blurb: {
        en: "An ancient Buddhist temple in central Taizhou with a Song-style hall, stone pagoda and quiet courtyards.",
        es: "Un antiguo templo budista en el centro de Taizhou con una sala de estilo Song, pagoda de piedra y patios tranquilos.",
        ja: "泰州中心部の古刹。宋風の堂宇、石塔、静かな中庭があります。",
        ko: "타이저우 중심의 고찰. 송나라 양식 전각, 석탑, 조용한 안뜰이 있습니다.",
        fr: "Un ancien temple bouddhiste au centre de Taizhou avec une salle de style Song, une pagode de pierre et des cours calmes.",
        de: "Ein alter buddhistischer Tempel im Zentrum von Taizhou mit Song-Halle, Steinpagode und stillen Höfen.",
        ru: "Древний буддийский храм в центре Тайчжоу с залом в стиле Сун, каменной пагодой и тихими дворами.",
        ar: "معبد بوذي قديم وسط تايتشو بقاعة على طراز سونغ وباغودا حجرية وأفنية هادئة."
      }
    },
    {
      id: "taizhou-museum", zh: "泰州博物馆", kind: "palace", palette: "mist", hours: 1.5, ticket: "free", photos: [], photosPending: true,
      name: { en: "Taizhou Museum", es: "Museo de Taizhou", ja: "泰州博物館", ko: "타이저우 박물관", fr: "Musée de Taizhou", de: "Taizhou-Museum", ru: "Музей Тайчжоу", ar: "متحف تايتشو" },
      blurb: {
        en: "A modern city museum presenting Taizhou's salt, canal and opera heritage, with a noted Han tomb collection.",
        es: "Un museo municipal moderno sobre la herencia de sal, canal y ópera de Taizhou, con una destacada colección de tumbas Han.",
        ja: "泰州の塩、運河、戯曲の遺産を紹介する近代博物館。漢墓コレクションで知られます。",
        ko: "타이저우의 소금, 운하, 연극 유산을 소개하는 현대 박물관. 한나라 묘 컬렉션으로 유명합니다.",
        fr: "Un musée municipal moderne sur le patrimoine du sel, du canal et de l'opéra de Taizhou, avec une collection de tombes Han.",
        de: "Ein modernes Stadtmuseum zum Salz-, Kanal- und Opernerbe von Taizhou mit bedeutender Han-Gräber-Sammlung.",
        ru: "Современный городской музей соли, каналов и оперы Тайчжоу с известной коллекцией ханьских гробниц.",
        ar: "متحف مدينة حديث يقدم تراث الملح والقناة والأوبرا في تايتشو، بمجموعة بارزة من مقابر هان."
      }
    }
  );

  city.route = [
    { stops: [
      { id: "fengcheng-river", hours: 1.5, transport: "walk" },
      { id: "mei-lanfang-memorial", hours: 1.5, transport: "walk" },
      { id: "qiaoyuan-garden", hours: 1.5, transport: "walk" }
    ] },
    { stops: [{ id: "taizhou-old-street", hours: 1.5, transport: "taxi" }] },
    { stops: [{ id: "xinghua-qianduo", hours: 3, transport: "taxi" }] },
    { stops: [
      { id: "qinhu-wetland", hours: 3, transport: "taxi" },
      { id: "qintong-ancient-town", hours: 2, transport: "taxi" }
    ] },
    { stops: [
      { id: "lizhong-water-forest", hours: 2.5, transport: "taxi" },
      { id: "guangxiao-temple", hours: 1.5, transport: "taxi" },
      { id: "taizhou-museum", hours: 1.5, transport: "taxi" }
    ] }
  ];
})();

/* Tianjin expansion: five text-first attractions with pending photos. */
(function () {
  "use strict";
  var city = (window.HELLO_CHINA_CITIES && window.HELLO_CHINA_CITIES.cities || []).filter(function (c) {
    return c.id === "tianjin";
  })[0];
  if (!city) return;

  city.attractions.push(
    {
      id: "panshan", zh: "盘山", kind: "mountain", palette: "jade", hours: 4, ticket: "¥78", photos: [], photosPending: true,
      name: { en: "Panshan", es: "Monte Pan", ja: "盤山", ko: "판산", fr: "Mont Pan", de: "Pan-Berg", ru: "Гора Паньшань", ar: "جبل بانشان" },
      blurb: {
        en: "A mountain of granite peaks, pine forest, temples and stone inscriptions east of Tianjin, popular for day hikes.",
        es: "Una montaña de picos de granito, pinos, templos e inscripciones al este de Tianjin, popular para excursiones.",
        ja: "天津東部の花崗岩の峰、松林、寺、石刻の山。日帰りハイキングに人気です。",
        ko: "톈진 동쪽의 화강암 봉우리, 소나무숲, 사원, 석각의 산. 당일 등산으로 인기 있습니다.",
        fr: "Une montagne de pics de granit, pins, temples et inscriptions à l'est de Tianjin, prisée pour les randonnées.",
        de: "Ein Berg aus Granitgipfeln, Kiefernwald, Tempeln und Steininschriften östlich von Tianjin, beliebt für Tageswanderungen.",
        ru: "Гора гранитных пиков, сосен, храмов и наскальных надписей к востоку от Тяньцзиня, популярна для однодневных походов.",
        ar: "جبل من قمم الغرانيت وغابات الصنوبر والمعابد والنقوش شرق تيانجين، شهير لرحلات المشي اليومية."
      }
    },
    {
      id: "huangyaguan", zh: "黄崖关长城", kind: "mountain", palette: "stone", hours: 3, ticket: "¥70", photos: [], photosPending: true,
      name: { en: "Huangyaguan Great Wall", es: "Gran Muralla de Huangyaguan", ja: "黄崖関長城", ko: "황야관 만리장성", fr: "Grande Muraille de Huangyaguan", de: "Huangyaguan-Große Mauer", ru: "Великая стена Хуанъягуань", ar: "سور الصين العظيم في هوانغيا" },
      blurb: {
        en: "A dramatic restored section of the Great Wall in Jizhou, with steep watchtowers, a water pass and mountain views.",
        es: "Un tramo restaurado y espectacular de la Gran Muralla en Jizhou, con torres empinadas, un paso de agua y vistas de montaña.",
        ja: "薊州の復元された長城。急な望楼、水関、山の眺めがあります。",
        ko: "지저우의 복원된 만리장성. 가파른 망루, 수문, 산 전망이 있습니다.",
        fr: "Une section restaurée spectaculaire de la Grande Muraille à Jizhou, avec tours escarpées, passe d'eau et vues montagneuses.",
        de: "Ein eindrucksvoller restaurierter Abschnitt der Großen Mauer in Jizhou mit steilen Wachtürmen, Wasserpass und Bergblick.",
        ru: "Впечатляющий восстановленный участок Великой стены в Цзичжоу с крутыми башнями, водным проходом и горными видами.",
        ar: "جزء مرمم ومهيب من سور الصين العظيم في جيتشو بأبراج شديدة الانحدار وممر مائي وإطلالات جبلية."
      }
    },
    {
      id: "national-maritime-museum", zh: "国家海洋博物馆", kind: "palace", palette: "mist", hours: 2.5, ticket: "free", photos: [], photosPending: true,
      name: { en: "National Maritime Museum of China", es: "Museo Marítimo Nacional de China", ja: "中国国家海洋博物館", ko: "중국 국가해양박물관", fr: "Musée maritime national de Chine", de: "Nationales Meeresmuseum Chinas", ru: "Национальный морской музей Китая", ar: "المتحف البحري الوطني الصيني" },
      blurb: {
        en: "A large museum on the Binhai coast covering ocean science, maritime history, ships and marine life.",
        es: "Un gran museo en la costa de Binhai sobre ciencia oceánica, historia marítima, barcos y vida marina.",
        ja: "浜海新区の海岸にある大型博物館。海洋科学、海事史、船、海洋生物を扱います。",
        ko: "빈하이 해안의 대형 박물관. 해양 과학, 해사 역사, 선박, 해양 생물을 다룹니다.",
        fr: "Un grand musée sur la côte de Binhai consacré aux sciences de la mer, à l'histoire maritime, aux navires et à la vie marine.",
        de: "Ein großes Museum an der Binhai-Küste zu Meereswissenschaft, Seefahrtsgeschichte, Schiffen und Meeresleben.",
        ru: "Большой музей на побережье Биньхай о науке о море, морской истории, кораблях и морской жизни.",
        ar: "متحف كبير على ساحل بينهاي يغطي علوم المحيطات والتاريخ البحري والسفن والحياة البحرية."
      }
    },
    {
      id: "yangliuqing", zh: "杨柳青古镇", kind: "water", palette: "clay", hours: 2, ticket: "free", photos: [], photosPending: true,
      name: { en: "Yangliuqing Ancient Town", es: "Ciudad Antigua de Yangliuqing", ja: "楊柳青古鎮", ko: "양류칭 고진", fr: "Vieille ville de Yangliuqing", de: "Altstadt Yangliuqing", ru: "Древний город Янлюцин", ar: "بلدة يانغليوتشينغ القديمة" },
      blurb: {
        en: "A canal town west of Tianjin known for New Year woodblock prints, Shi family mansion and old streets.",
        es: "Una villa del canal al oeste de Tianjin conocida por sus estampas de Año Nuevo, la mansión Shi y sus calles antiguas.",
        ja: "天津西郊の運河町。年画、石家大院、古い通りで知られます。",
        ko: "톈진 서쪽의 운하 마을. 새해 목판화, 스자 대원, 옛 거리로 유명합니다.",
        fr: "Une ville du canal à l'ouest de Tianjin, connue pour ses estampes du Nouvel An, le manoir Shi et ses vieilles rues.",
        de: "Eine Kanalstadt westlich von Tianjin, bekannt für Neujahrs-Holzdrucke, das Shi-Anwesen und alte Straßen.",
        ru: "Канальный городок к западу от Тяньцзиня, известный новогодними ксилографиями, усадьбой Ши и старыми улицами.",
        ar: "بلدة قنوات غرب تيانجين تشتهر بمطبوعات العام الجديد وقصر شي والشوارع القديمة."
      }
    },
    {
      id: "binhai-library", zh: "滨海图书馆", kind: "palace", palette: "mist", hours: 1, ticket: "free", photos: [], photosPending: true,
      name: { en: "Binhai Library", es: "Biblioteca de Binhai", ja: "浜海図書館", ko: "빈하이 도서관", fr: "Bibliothèque de Binhai", de: "Binhai-Bibliothek", ru: "Библиотека Биньхай", ar: "مكتبة بينهاي" },
      blurb: {
        en: "A striking modern library with a giant white spherical auditorium and terraced book walls, a Tianjin photo spot.",
        es: "Una llamativa biblioteca moderna con una gran esfera blanca y muros de libros escalonados, un lugar fotogénico de Tianjin.",
        ja: "巨大な白い球体と階段状の書棚が印象的な現代図書館。天津の撮影スポットです。",
        ko: "거대한 흰 구체와 계단식 서가가 인상적인 현대 도서관. 톈진의 사진 명소입니다.",
        fr: "Une bibliothèque moderne spectaculaire avec une immense sphère blanche et des murs de livres en gradins, un lieu photo de Tianjin.",
        de: "Eine markante moderne Bibliothek mit riesiger weißer Kugel und terrassierten Bücherwänden, ein Fotomotiv in Tianjin.",
        ru: "Эффектная современная библиотека с огромной белой сферой и террасными книжными стенами, фотоместо Тяньцзиня.",
        ar: "مكتبة حديثة لافتة بقاعة كروية بيضاء ضخمة وجدران كتب مدرجة، من مواقع التصوير في تيانجين."
      }
    }
  );

  city.route = [
    { stops: [
      { id: "tianjin-eye", hours: 2, transport: "walk" },
      { id: "italian-style-town", hours: 2, transport: "walk" }
    ] },
    { stops: [
      { id: "five-great-avenues", hours: 2, transport: "walk" },
      { id: "porcelain-house", hours: 1.5, transport: "walk" },
      { id: "ancient-culture-street", hours: 2, transport: "taxi" }
    ] },
    { stops: [
      { id: "tianjin-museum", hours: 2, transport: "taxi" },
      { id: "binhai-library", hours: 1, transport: "taxi" },
      { id: "national-maritime-museum", hours: 2.5, transport: "taxi" }
    ] },
    { stops: [
      { id: "huangyaguan", hours: 3, transport: "taxi" },
      { id: "panshan", hours: 4, transport: "taxi" }
    ] },
    { stops: [{ id: "yangliuqing", hours: 2, transport: "taxi" }] }
  ];
})();

/* Shijiazhuang expansion: five text-first attractions with pending photos. */
(function () {
  "use strict";
  var city = (window.HELLO_CHINA_CITIES && window.HELLO_CHINA_CITIES.cities || []).filter(function (c) {
    return c.id === "shijiazhuang";
  })[0];
  if (!city) return;

  city.attractions.push(
    {
      id: "longxing-temple", zh: "隆兴寺", kind: "temple", palette: "clay", hours: 2, ticket: "¥50", photos: [], photosPending: true,
      name: { en: "Longxing Temple", es: "Templo Longxing", ja: "隆興寺", ko: "룽싱사", fr: "Temple Longxing", de: "Longxing-Tempel", ru: "Храм Лунсин", ar: "معبد لونغشينغ" },
      blurb: {
        en: "A major Buddhist temple in Zhengding with a huge bronze Guanyin, Song halls and one of China's oldest rotating libraries.",
        es: "Un importante templo budista en Zhengding con una enorme Guan Yin de bronce, salas Song y una de las bibliotecas giratorias más antiguas de China.",
        ja: "正定の大寺院。巨大な銅の観音像、宋の堂宇、中国最古級の回転蔵があります。",
        ko: "정딩의 큰 불교 사원. 거대한 청동 관음상, 송나라 전각, 중국에서 가장 오래된 회전 장경각이 있습니다.",
        fr: "Un grand temple bouddhiste à Zhengding avec une immense Guanyin de bronze, des salles Song et l'une des plus anciennes bibliothèques rotatives de Chine.",
        de: "Ein bedeutender buddhistischer Tempel in Zhengding mit riesiger bronze Guanyin, Song-Hallen und einer der ältesten drehbaren Bibliotheken Chinas.",
        ru: "Крупный буддийский храм в Чжэндине с огромной бронзовой Гуаньинь, залами Сун и одной из старейших вращающихся библиотек Китая.",
        ar: "معبد بوذي كبير في تشنغدينغ بتمثال غوانيين برونزي ضخم وقاعات سونغ ومن أقدم المكتبات الدوارة في الصين."
      }
    },
    {
      id: "rongguo-mansion", zh: "荣国府", kind: "palace", palette: "clay", hours: 2, ticket: "¥40", photos: [], photosPending: true,
      name: { en: "Rongguo Mansion", es: "Mansión Rongguo", ja: "栄国府", ko: "룽궈푸", fr: "Manoir Rongguo", de: "Rongguo-Anwesen", ru: "Усадьба Жунго", ar: "قصر رونغقوه" },
      blurb: {
        en: "A Qing-style mansion built for the TV adaptation of Dream of the Red Chamber, with courtyards and period interiors.",
        es: "Una mansión de estilo Qing construida para la adaptación televisiva de Sueño en el pabellón rojo, con patios e interiores de época.",
        ja: "『紅楼夢』テレビドラマのために建てられた清風の邸宅。中庭と時代室内があります。",
        ko: "텔레비전 드라마 홍루몽을 위해 지은 청나라 양식 저택. 안뜰과 시대 실내가 있습니다.",
        fr: "Un manoir de style Qing construit pour l'adaptation télévisée du Rêve dans le pavillon rouge, avec cours et intérieurs d'époque.",
        de: "Ein Herrenhaus im Qing-Stil, erbaut für die Fernsehadaption von Der Traum der roten Kammer, mit Höfen und historischen Interieurs.",
        ru: "Усадьба в стиле Цин, построенная для телеадаптации «Сна в красном тереме», с дворами и историческими интерьерами.",
        ar: "قصر على طراز تشينغ بُني لمسلسل حلم الغرفة الحمراء، بأفنية وديكورات داخلية تاريخية."
      }
    },
    {
      id: "baoduzhai", zh: "抱犊寨", kind: "mountain", palette: "jade", hours: 3, ticket: "¥65", photos: [], photosPending: true,
      name: { en: "Baoduzhai", es: "Baoduzhai", ja: "抱犢寨", ko: "바오두자이", fr: "Baoduzhai", de: "Baoduzhai", ru: "Баодучжай", ar: "باودوتشاي" },
      blurb: {
        en: "A flat-topped mountain fortress west of the city with cliff walks, old walls and panoramic views over the plain.",
        es: "Una fortaleza de montaña de cima plana al oeste de la ciudad con paseos por acantilados, murallas y vistas a la llanura.",
        ja: "市西の平らな山頂の要塞。崖の遊歩道、古い城壁、平野の眺めがあります。",
        ko: "도시 서쪽의 평평한 산성. 절벽 산책로, 옛 성벽, 평원 전망이 있습니다.",
        fr: "Une forteresse de montagne à sommet plat à l'ouest de la ville, avec sentiers de falaise, remparts et vues sur la plaine.",
        de: "Eine Bergfestung mit flachem Gipfel westlich der Stadt, mit Klippenwegen, alten Mauern und Blick über die Ebene.",
        ru: "Горная крепость с плоской вершиной к западу от города: тропы по скалам, старые стены и вид на равнину.",
        ar: "قلعة جبلية مسطحة القمة غرب المدينة بممرات جرفية وأسوار قديمة وإطلالات على السهل."
      }
    },
    {
      id: "zhangshiyan", zh: "嶂石岩", kind: "canyon", palette: "stone", hours: 4, ticket: "¥70", photos: [], photosPending: true,
      name: { en: "Zhangshiyan", es: "Zhangshiyan", ja: "嶂石岩", ko: "장스옌", fr: "Zhangshiyan", de: "Zhangshiyan", ru: "Чжаншиянь", ar: "تشانغشييان" },
      blurb: {
        en: "A red sandstone canyon landscape with towering cliffs, slot gorges and forest trails in the Taihang Mountains.",
        es: "Un paisaje de cañones de arenisca roja con acantilados, gargantas y senderos en las montañas Taihang.",
        ja: "太行山脈の赤い砂岩の峡谷。切り立った崖、細い峡谷、森の道があります。",
        ko: "타이항산맥의 붉은 사암 협곡. 우뚝 솟은 절벽, 좁은 협곡, 숲길이 있습니다.",
        fr: "Un paysage de canyons de grès rouge avec falaises, gorges étroites et sentiers forestiers dans les monts Taihang.",
        de: "Eine Rothsandstein-Schluchtlandschaft mit hohen Klippen, engen Schluchten und Waldwegen im Taihang-Gebirge.",
        ru: "Ландшафт красных песчаниковых каньонов с отвесными скалами, ущельями и лесными тропами в горах Тайханшань.",
        ar: "مشهد أخاديد من الحجر الرملي الأحمر بجروف شاهقة وممرات ضيقة وممرات غابات في جبال تايهانغ."
      }
    },
    {
      id: "tuoliang", zh: "驼梁", kind: "mountain", palette: "jade", hours: 4, ticket: "¥65", photos: [], photosPending: true,
      name: { en: "Tuoliang", es: "Tuoliang", ja: "駝梁", ko: "투오량", fr: "Tuoliang", de: "Tuoliang", ru: "Толян", ar: "توليانتغ" },
      blurb: {
        en: "A high forested mountain on the Shanxi border with alpine meadows, waterfalls and cool summer trails.",
        es: "Una alta montaña boscosa en la frontera con Shanxi con praderas alpinas, cascadas y senderos frescos de verano.",
        ja: "山西省境の高い森林山。高山草原、滝、涼しい夏の道があります。",
        ko: "산시성 경계의 높은 숲산. 고산 초원, 폭포, 시원한 여름 길이 있습니다.",
        fr: "Une haute montagne boisée à la frontière du Shanxi avec prairies alpines, cascades et sentiers frais en été.",
        de: "Ein hoher bewaldeter Berg an der Shanxi-Grenze mit Almen, Wasserfällen und kühlen Sommerwegen.",
        ru: "Высокая лесистая гора на границе с Шаньси с альпийскими лугами, водопадами и прохладными летними тропами.",
        ar: "جبل حرجي مرتفع على حدود شانشي بمراعٍ ألبية وشلالات وممرات صيفية باردة."
      }
    }
  );

  city.route = [
    { stops: [
      { id: "zhaozhou-bridge", hours: 2, transport: "taxi" },
      { id: "zhengding-ancient-city", hours: 2.5, transport: "taxi" },
      { id: "longxing-temple", hours: 2, transport: "walk" }
    ] },
    { stops: [
      { id: "hebei-museum", hours: 2, transport: "taxi" },
      { id: "rongguo-mansion", hours: 2, transport: "taxi" }
    ] },
    { stops: [{ id: "xibaipo", hours: 3, transport: "taxi" }] },
    { stops: [
      { id: "cangyan-mountain", hours: 3, transport: "taxi" },
      { id: "baoduzhai", hours: 3, transport: "taxi" }
    ] },
    { stops: [
      { id: "zhangshiyan", hours: 4, transport: "taxi" },
      { id: "tuoliang", hours: 4, transport: "taxi" }
    ] }
  ];
})();

/* Dalian expansion: five text-first attractions with pending photos. */
(function () {
  "use strict";
  var city = (window.HELLO_CHINA_CITIES && window.HELLO_CHINA_CITIES.cities || []).filter(function (c) {
    return c.id === "dalian";
  })[0];
  if (!city) return;

  city.attractions.push(
    {
      id: "sunasia-ocean-world", zh: "圣亚海洋世界", kind: "water", palette: "mist", hours: 3, ticket: "¥190", photos: [], photosPending: true,
      name: { en: "Sunasia Ocean World", es: "Sunasia Ocean World", ja: "聖亜海洋世界", ko: "선아시아 오션월드", fr: "Sunasia Ocean World", de: "Sunasia Ocean World", ru: "Океанариум Sunasia", ar: "عالم المحيط سوناسيا" },
      blurb: {
        en: "An aquarium complex on the Xinghai waterfront with an underwater tunnel, penguin hall and dolphin shows.",
        es: "Un complejo de acuarios en el paseo de Xinghai con túnel submarino, sala de pingüinos y espectáculos de delfines.",
        ja: "星海広場の水族館。海中トンネル、ペンギン館、イルカショーがあります。",
        ko: "싱하이 해안의 아쿠아리움. 해저 터널, 펭귄관, 돌고래 쇼가 있습니다.",
        fr: "Un complexe d'aquariums sur le front de mer de Xinghai avec tunnel sous-marin, pavillon des pingouins et spectacles de dauphins.",
        de: "Ein Aquariumkomplex an der Xinghai-Promenade mit Unterwassertunnel, Pinguinhalle und Delfinshows.",
        ru: "Аквариумный комплекс на набережной Синхай с подводным туннелем, павильоном пингвинов и шоу дельфинов.",
        ar: "مجمع أحواض سمك على واجهة شينغهاي بنفق تحت الماء وقاعة بطاريق وعروض دلافين."
      }
    },
    {
      id: "discoveryland", zh: "发现王国", kind: "palace", palette: "dusk", hours: 5, ticket: "¥260", photos: [], photosPending: true,
      name: { en: "Discoveryland Dalian", es: "Discoveryland Dalian", ja: "ディスカバリーランド", ko: "디스커버리랜드", fr: "Discoveryland Dalian", de: "Discoveryland Dalian", ru: "Дискавериленд Далянь", ar: "ديسكفري لاند داليان" },
      blurb: {
        en: "A large theme park at Jinshitan with roller coasters, water rides, parades and evening fireworks.",
        es: "Un gran parque temático en Jinshitan con montañas rusas, atracciones acuáticas, desfiles y fuegos artificiales.",
        ja: "金石灘の大型テーマパーク。ジェットコースター、ウォーターライド、パレード、夜の花火があります。",
        ko: "진스탄의 대형 테마파크. 롤러코스터, 물놀이, 퍼레이드, 야간 불꽃놀이가 있습니다.",
        fr: "Un grand parc à thème à Jinshitan avec montagnes russes, attractions aquatiques, parades et feux d'artifice.",
        de: "Ein großer Freizeitpark in Jinshitan mit Achterbahnen, Wasserbahnen, Paraden und Abendfeuerwerk.",
        ru: "Большой тематический парк в Цзиньшитане с американскими горками, водными аттракционами, парадами и фейерверками.",
        ar: "حديقة موضوعية كبيرة في جينشيتان بأفعوانيات وألعاب مائية ومواكب وألعاب نارية مسائية."
      }
    },
    {
      id: "dalian-forest-zoo", zh: "大连森林动物园", kind: "park", palette: "jade", hours: 4, ticket: "¥120", photos: [], photosPending: true,
      name: { en: "Dalian Forest Zoo", es: "Zoológico Forestal de Dalian", ja: "大連森林動物園", ko: "다롄 삼림동물원", fr: "Zoo forestier de Dalian", de: "Dalian-Waldzoo", ru: "Лесной зоопарк Даляня", ar: "حديقة حيوان داليان الحرجية" },
      blurb: {
        en: "A hillside zoo in the Baiyun area with pandas, big cats, bear enclosures and a cable car over the forest.",
        es: "Un zoológico en la colina de Baiyun con pandas, grandes felinos, osos y un teleférico sobre el bosque.",
        ja: "白雲地区の丘の動物園。パンダ、大型ネコ科、クマ、森のロープウェイがあります。",
        ko: "바이윈 지역 언덕 동물원. 판다, 대형 고양이과, 곰, 숲 위 케이블카가 있습니다.",
        fr: "Un zoo sur les collines de Baiyun avec pandas, félins, ours et téléphérique au-dessus de la forêt.",
        de: "Ein Zoo am Hang in Baiyun mit Pandas, Großkatzen, Bären und einer Seilbahn über den Wald.",
        ru: "Зоопарк на склоне в районе Байюнь с пандами, крупными кошками, медведями и канатной дорогой над лесом.",
        ar: "حديقة حيوان على تل في منطقة بايون بالباندا والقطط الكبيرة والدببة وتلفريك فوق الغابة."
      }
    },
    {
      id: "russian-street", zh: "俄罗斯风情街", kind: "lane", palette: "clay", hours: 1.5, ticket: "free", photos: [], photosPending: true,
      name: { en: "Russian Style Street", es: "Calle de Estilo Ruso", ja: "ロシア風情街", ko: "러시아 거리", fr: "Rue de style russe", de: "Russische Straße", ru: "Улица в русском стиле", ar: "شارع الطراز الروسي" },
      blurb: {
        en: "A historic street of Russian-era buildings near the port, with domes, brick facades and souvenir shops.",
        es: "Una calle histórica de edificios de la era rusa cerca del puerto, con cúpulas, fachadas de ladrillo y tiendas de recuerdos.",
        ja: "港近くのロシア時代の建物が残る通り。ドーム、れんがの外観、土産店があります。",
        ko: "항구 근처 러시아 시대 건물이 남은 거리. 돔, 벽돌 외관, 기념품점이 있습니다.",
        fr: "Une rue historique de bâtiments de l'époque russe près du port, avec dômes, façades en brique et boutiques de souvenirs.",
        de: "Eine historische Straße mit Gebäuden aus der russischen Zeit nahe dem Hafen, mit Kuppeln, Ziegelfassaden und Souvenirläden.",
        ru: "Историческая улица с домами русской эпохи у порта: купола, кирпичные фасады и сувенирные лавки.",
        ar: "شارع تاريخي بمبانٍ من العهد الروسي قرب الميناء، بقباب وواجهات طوبية ومتاجر هدايا."
      }
    },
    {
      id: "bingyugou", zh: "冰峪沟", kind: "canyon", palette: "jade", hours: 4, ticket: "¥120", photos: [], photosPending: true,
      name: { en: "Bingyugou", es: "Bingyugou", ja: "冰峪溝", ko: "빙위거우", fr: "Bingyugou", de: "Bingyugou", ru: "Бинъюйгоу", ar: "بينغيوغو" },
      blurb: {
        en: "A limestone gorge in Zhuanghe with clear streams, forested cliffs, boat rides and summer waterfalls.",
        es: "Una garganta de piedra caliza en Zhuanghe con arroyos claros, acantilados boscosos, paseos en barco y cascadas de verano.",
        ja: "荘河の石灰岩峡谷。清流、森の崖、ボート、夏の滝があります。",
        ko: "좡허의 석회암 협곡. 맑은 계곡, 숲 절벽, 보트, 여름 폭포가 있습니다.",
        fr: "Une gorge calcaire à Zhuanghe avec ruisseaux clairs, falaises boisées, bateaux et cascades estivales.",
        de: "Eine Kalksteinschlucht in Zhuanghe mit klaren Bächen, bewaldeten Klippen, Bootstouren und Sommerwasserfällen.",
        ru: "Известняковое ущелье в Чжуанхэ с чистыми ручьями, лесистыми скалами, лодками и летними водопадами.",
        ar: "وادٍ من الحجر الجيري في تشوانغه بجداول صافية وجروف مشجرة ورحلات قوارب وشلالات صيفية."
      }
    }
  );

  city.route = [
    { stops: [
      { id: "xinghai-square", hours: 1.5, transport: "walk" },
      { id: "sunasia-ocean-world", hours: 3, transport: "walk" }
    ] },
    { stops: [
      { id: "laohutan-ocean-park", hours: 3, transport: "taxi" },
      { id: "bangchuidao", hours: 2, transport: "taxi" }
    ] },
    { stops: [
      { id: "jinshitan", hours: 4, transport: "taxi" },
      { id: "discoveryland", hours: 5, transport: "taxi" }
    ] },
    { stops: [
      { id: "dalian-forest-zoo", hours: 4, transport: "taxi" },
      { id: "russian-street", hours: 1.5, transport: "taxi" }
    ] },
    { stops: [{ id: "lushun", hours: 3, transport: "taxi" }] },
    { stops: [{ id: "bingyugou", hours: 4, transport: "taxi" }] }
  ];
})();

/* Qingdao expansion: five text-first attractions with pending photos. */
(function () {
  "use strict";
  var city = (window.HELLO_CHINA_CITIES && window.HELLO_CHINA_CITIES.cities || []).filter(function (c) {
    return c.id === "qingdao";
  })[0];
  if (!city) return;

  city.attractions.push(
    {
      id: "qingdao-olympic-sailing", zh: "青岛奥林匹克帆船中心", kind: "water", palette: "dusk", hours: 2, ticket: "free", photos: [], photosPending: true,
      name: { en: "Qingdao Olympic Sailing Center", es: "Centro Olímpico de Vela de Qingdao", ja: "青島オリンピック帆船センター", ko: "칭다오 올림픽 요트센터", fr: "Centre olympique de voile de Qingdao", de: "Qingdao Olympisches Segelzentrum", ru: "Олимпийский парусный центр Циндао", ar: "مركز تشينغداو الأولمبي للإبحار" },
      blurb: {
        en: "The 2008 Olympic sailing marina, now a waterfront promenade with yachts, bars and views over Fushan Bay.",
        es: "El puerto deportivo olímpico de 2008, hoy un paseo marítimo con yates, bares y vistas a la bahía de Fushan.",
        ja: "2008年五輪のセーリング会場。現在はヨット、バー、浮山湾の眺めがある海辺の遊歩道です。",
        ko: "2008년 올림픽 요트 경기장. 지금은 요트, 바, 푸산만 전망이 있는 해변 산책로입니다.",
        fr: "Le port olympique de voile de 2008, aujourd'hui promenade en bord de mer avec yachts, bars et vues sur la baie de Fushan.",
        de: "Der olympische Segelhafen von 2008, heute eine Uferpromenade mit Yachten, Bars und Blick auf die Fushan-Bucht.",
        ru: "Олимпийская парусная марина 2008 года, ныне набережная с яхтами, барами и видом на бухту Фушань.",
        ar: "مرسى الإبحار الأولمبي 2008، أصبح الآن ممشى بحرياً بيخوت وحانات وإطلالات على خليج فوشان."
      }
    },
    {
      id: "qingdao-underwater-world", zh: "青岛海底世界", kind: "water", palette: "mist", hours: 2, ticket: "¥150", photos: [], photosPending: true,
      name: { en: "Qingdao Underwater World", es: "Mundo Submarino de Qingdao", ja: "青島海底世界", ko: "칭다오 해저세계", fr: "Monde sous-marin de Qingdao", de: "Qingdao-Unterwasserwelt", ru: "Подводный мир Циндао", ar: "عالم تشينغداو تحت الماء" },
      blurb: {
        en: "An aquarium at Huiquan Bay with a long underwater tunnel, jellyfish hall, seal pool and daily feeding shows.",
        es: "Un acuario en la bahía de Huiquan con un largo túnel submarino, sala de medusas, foca y espectáculos de alimentación.",
        ja: "匯泉湾の水族館。長い海中トンネル、クラゲ館、アザラシ池、毎日の給餌ショーがあります。",
        ko: "후이취안만의 아쿠아리움. 긴 해저 터널, 해파리관, 물개 풀, 매일 먹이쇼가 있습니다.",
        fr: "Un aquarium dans la baie de Huiquan avec un long tunnel sous-marin, pavillon des méduses, bassin de phoques et nourrissages.",
        de: "Ein Aquarium an der Huiquan-Bucht mit langem Unterwassertunnel, Quallenhalle, Robbenbecken und täglichen Fütterungen.",
        ru: "Аквариум в бухте Хуэйцюань с длинным подводным туннелем, залом медуз, бассейном тюленей и кормлениями.",
        ar: "أكواريوم في خليج هويتشيوان بنفق تحت الماء طويل وقاعة قناديل وبركة فقمة وعروض إطعام يومية."
      }
    },
    {
      id: "xiaoyushan", zh: "小鱼山", kind: "mountain", palette: "jade", hours: 1, ticket: "¥15", photos: [], photosPending: true,
      name: { en: "Xiaoyushan", es: "Xiaoyushan", ja: "小魚山", ko: "샤오위산", fr: "Xiaoyushan", de: "Xiaoyushan", ru: "Сяоюйшань", ar: "شياويوشان" },
      blurb: {
        en: "A small hill park with a three-storey viewing pavilion over the red roofs, church spires and bays of the old town.",
        es: "Un pequeño parque en una colina con un pabellón de tres pisos sobre los tejados rojos, campanarios y bahías del casco antiguo.",
        ja: "旧市街の赤い屋根、教会の尖塔、湾を見下ろす三層の展望閣がある小高い公園。",
        ko: "옛 시가지의 붉은 지붕, 교회 첨탑, 만을 내려다보는 3층 전망각이 있는 작은 언덕 공원.",
        fr: "Un petit parc sur une colline avec un pavillon d'observation à trois étages sur les toits rouges, clochers et baies de la vieille ville.",
        de: "Ein kleiner Hügelpark mit dreistöckigem Aussichtspavillon über rote Dächer, Kirchtürme und Buchten der Altstadt.",
        ru: "Небольшой холм-парк с трёхэтажной смотровой беседкой над красными крышами, колокольнями и бухтами старого города.",
        ar: "حديقة تل صغيرة بجناح مشاهدة من ثلاث طبقات يطل على الأسطح الحمراء وأبراج الكنائس وخليجات البلدة القديمة."
      }
    },
    {
      id: "jinshatan-qingdao", zh: "金沙滩", kind: "water", palette: "jade", hours: 2.5, ticket: "free", photos: [], photosPending: true,
      name: { en: "Jinshatan Beach", es: "Playa de Jinshatan", ja: "金砂灘", ko: "진사탄 해변", fr: "Plage de Jinshatan", de: "Jinshatan-Strand", ru: "Пляж Цзиньшатань", ar: "شاطئ جينشاتان" },
      blurb: {
        en: "A long golden-sand beach in Huangdao with gentle waves, beach sports and a broad promenade.",
        es: "Una larga playa de arena dorada en Huangdao con olas suaves, deportes de playa y un amplio paseo.",
        ja: "黄島の長い黄金色の砂浜。穏やかな波、ビーチスポーツ、広い遊歩道があります。",
        ko: "황다오의 긴 황금빛 모래 해변. 잔잔한 파도, 비치 스포츠, 넓은 산책로가 있습니다.",
        fr: "Une longue plage de sable doré à Huangdao avec vagues douces, sports de plage et large promenade.",
        de: "Ein langer Goldsandstrand in Huangdao mit sanften Wellen, Strandsport und breiter Promenade.",
        ru: "Длинный золотистый пляж в Хуандао с мягкими волнами, пляжным спортом и широкой набережной.",
        ar: "شاطئ رملي ذهبي طويل في هوانغداو بأمواج هادئة ورياضات شاطئية وممشى واسع."
      }
    },
    {
      id: "jimo-ancient-town", zh: "即墨古城", kind: "lane", palette: "clay", hours: 2, ticket: "free", photos: [], photosPending: true,
      name: { en: "Jimo Ancient Town", es: "Ciudad Antigua de Jimo", ja: "即墨古城", ko: "지모 고성", fr: "Vieille ville de Jimo", de: "Altstadt Jimo", ru: "Древний город Цзимо", ar: "بلدة جيمو القديمة" },
      blurb: {
        en: "A rebuilt old county town with city gates, Confucian temple, lanes and night food streets north of Qingdao.",
        es: "Una antigua capital de condado reconstruida con puertas, templo confuciano, callejones y calles de comida nocturnas al norte de Qingdao.",
        ja: "青島北の再建された古い県城。城門、孔子廟、路地、夜の屋台街があります。",
        ko: "칭다오 북쪽의 복원된 옛 현성. 성문, 공자묘, 골목, 야시장 거리가 있습니다.",
        fr: "Une ancienne ville de comté reconstruite avec portes, temple confucéen, ruelles et rues de nourriture nocturnes au nord de Qingdao.",
        de: "Eine wiederaufgebaute alte Kreisstadt mit Stadttoren, Konfuzius-Tempel, Gassen und nächtlichen Essensstraßen nördlich von Qingdao.",
        ru: "Восстановленный старый уездный город с воротами, храмом Конфуция, переулками и ночными гастроулицами к северу от Циндао.",
        ar: "بلدة مقاطعة قديمة أعيد بناؤها ببوابات ومعبد كونفوشيوس وأزقة وشوارع طعام ليلية شمال تشينغداو."
      }
    }
  );

  city.route = [
    { stops: [
      { id: "zhanqiao-pier", hours: 1.5, transport: "walk" },
      { id: "st-michaels-cathedral", hours: 1, transport: "walk" },
      { id: "xiaoyushan", hours: 1, transport: "walk" }
    ] },
    { stops: [
      { id: "badaguan", hours: 2, transport: "walk" },
      { id: "qingdao-underwater-world", hours: 2, transport: "taxi" },
      { id: "qingdao-olympic-sailing", hours: 2, transport: "taxi" }
    ] },
    { stops: [
      { id: "tsingtao-brewery", hours: 1.5, transport: "taxi" },
      { id: "jinshatan-qingdao", hours: 2.5, transport: "taxi" }
    ] },
    { stops: [{ id: "laoshan", hours: 5, transport: "taxi" }] },
    { stops: [{ id: "jimo-ancient-town", hours: 2, transport: "taxi" }] }
  ];
})();

/* Xiamen expansion: five text-first attractions with pending photos. */
(function () {
  "use strict";
  var city = (window.HELLO_CHINA_CITIES && window.HELLO_CHINA_CITIES.cities || []).filter(function (c) {
    return c.id === "xiamen";
  })[0];
  if (!city) return;

  city.attractions.push(
    {
      id: "zengcuoan", zh: "曾厝垵", kind: "lane", palette: "dusk", hours: 1.5, ticket: "free", photos: [], photosPending: true,
      name: { en: "Zengcuoan Village", es: "Aldea Zengcuoan", ja: "曽厝垵", ko: "정춰안", fr: "Village de Zengcuoan", de: "Dorf Zengcuoan", ru: "Деревня Цзэнцуоань", ar: "قرية تسنغتسوآن" },
      blurb: {
        en: "A seaside village of narrow lanes, old temples, guesthouses and street-food stalls behind the Ring Road.",
        es: "Un pueblo costero de callejones, templos antiguos, casas de huéspedes y puestos de comida tras la carretera circular.",
        ja: "環島路の裏手にある海辺の村。細い路地、古寺、ゲストハウス、屋台があります。",
        ko: "환도로 뒤편의 해변 마을. 좁은 골목, 오래된 사원, 게스트하우스, 길거리 음식이 있습니다.",
        fr: "Un village côtier aux ruelles étroites, vieux temples, maisons d'hôtes et stands de nourriture derrière la route circulaire.",
        de: "Ein Küstendorf mit engen Gassen, alten Tempeln, Pensionen und Straßenimbissen hinter der Ringstraße.",
        ru: "Прибрежная деревня с узкими переулками, старыми храмами, гостевыми домами и уличной едой за кольцевой дорогой.",
        ar: "قرية ساحلية بأزقة ضيقة ومعابد قديمة وبيوت ضيافة وأكشاك طعام خلف الطريق الدائري."
      }
    },
    {
      id: "hulishan-fort", zh: "胡里山炮台", kind: "palace", palette: "stone", hours: 1.5, ticket: "¥25", photos: [], photosPending: true,
      name: { en: "Hulishan Fort", es: "Fuerte de Hulishan", ja: "胡里山砲台", ko: "후리산 포대", fr: "Fort de Hulishan", de: "Fort Hulishan", ru: "Форт Хулишань", ar: "حصن هولشان" },
      blurb: {
        en: "A late-Qing coastal fort with a giant Krupp cannon, barracks, ramparts and sea views toward Kinmen.",
        es: "Un fuerte costero de finales de Qing con un enorme cañón Krupp, cuarteles, murallas y vistas al mar hacia Kinmen.",
        ja: "清末の海岸要塞。巨大なクルップ砲、兵舎、城壁、金門方面の海の眺めがあります。",
        ko: "청 말 해안 요새. 거대한 크루프 포, 병영, 성벽, 진먼 방향 바다 전망이 있습니다.",
        fr: "Un fort côtier de la fin des Qing avec un énorme canon Krupp, casernes, remparts et vues vers Kinmen.",
        de: "Ein Küstenfort der späten Qing-Zeit mit riesiger Krupp-Kanone, Kasernen, Wällen und Blick auf Kinmen.",
        ru: "Береговой форт поздней Цин с огромной пушкой Круппа, казармами, валами и видом на Цзиньмэнь.",
        ar: "حصن ساحلي من أواخر تشينغ بمدفع كروب ضخم وثكنات وأسوار وإطلالات على كينمن."
      }
    },
    {
      id: "xiamen-university", zh: "厦门大学", kind: "garden", palette: "jade", hours: 1.5, ticket: "free", photos: [], photosPending: true,
      name: { en: "Xiamen University", es: "Universidad de Xiamen", ja: "厦門大学", ko: "샤먼대학", fr: "Université de Xiamen", de: "Universität Xiamen", ru: "Университет Сямэня", ar: "جامعة شيامن" },
      blurb: {
        en: "A seaside campus known for red-roofed Minnan buildings, lake gardens and views over Baicheng Beach.",
        es: "Un campus junto al mar conocido por sus edificios Minnan de tejados rojos, jardines con lago y vistas a la playa de Baicheng.",
        ja: "海辺のキャンパス。赤い屋根の閩南建築、湖の庭園、白城浜の眺めで知られます。",
        ko: "해변 캠퍼스. 붉은 지붕의 민난 건축, 호수 정원, 바이청 해변 전망으로 유명합니다.",
        fr: "Un campus en bord de mer connu pour ses bâtiments Minnan à toits rouges, ses jardins et ses vues sur la plage de Baicheng.",
        de: "Ein Campus am Meer, bekannt für rot gedeckte Minnan-Gebäude, Seegärten und Blick auf den Baicheng-Strand.",
        ru: "Приморский кампус с краснокрышими зданиями Миньнань, садами у озера и видом на пляж Байчэн.",
        ar: "حرم جامعي ساحلي يشتهر بمبانٍ مينانية بأسطح حمراء وحدائق بحيرات وإطلالات على شاطئ بايتشنغ."
      }
    },
    {
      id: "xiamen-garden-expo", zh: "厦门园博苑", kind: "garden", palette: "jade", hours: 2.5, ticket: "¥60", photos: [], photosPending: true,
      name: { en: "Xiamen Garden Expo Park", es: "Parque de la Expo de Jardines de Xiamen", ja: "厦門園博苑", ko: "샤먼 원림박람원", fr: "Parc de l'expo des jardins de Xiamen", de: "Xiamen-Gartenexpo-Park", ru: "Парк садовой выставки Сямэня", ar: "حديقة معرض حدائق شيامن" },
      blurb: {
        en: "A large garden expo park on Xinglin Bay with themed gardens, water features and a bridge-linked island layout.",
        es: "Un gran parque de expo de jardines en la bahía de Xinglin con jardines temáticos, fuentes y una isla unida por puentes.",
        ja: "杏林湾の大規模園芸公園。テーマ庭園、水景、橋で結ばれた島の配置があります。",
        ko: "싱린만의 대형 정원박람공원. 테마 정원, 수경, 다리로 연결된 섬 배치가 있습니다.",
        fr: "Un grand parc d'expo horticole dans la baie de Xinglin avec jardins thématiques, plans d'eau et île reliée par des ponts.",
        de: "Ein großer Gartenexpo-Park an der Xinglin-Bucht mit Themengärten, Wasserspielen und einer über Brücken verbundenen Insel.",
        ru: "Большой парк садовой выставки в бухте Синлинь с тематическими садами, водоёмами и островом, соединённым мостами.",
        ar: "حديقة معرض حدائق كبيرة في خليج شينغلين بحدائق موضوعية ومسطحات مائية وجزيرة تربطها جسور."
      }
    },
    {
      id: "fangte-xiamen", zh: "厦门方特梦幻王国", kind: "palace", palette: "dusk", hours: 5, ticket: "¥300", photos: [], photosPending: true,
      name: { en: "Xiamen Fantawild Dreamland", es: "Fantawild Dreamland de Xiamen", ja: "厦門ファンタワイルド", ko: "샤먼 판타와일드", fr: "Fantawild Dreamland de Xiamen", de: "Xiamen Fantawild Dreamland", ru: "Фантавильд Сямэнь", ar: "فانتاويلد شيامن" },
      blurb: {
        en: "A large theme park with Chinese mythology dark rides, roller coasters, water rides and family shows.",
        es: "Un gran parque temático con atracciones de mitología china, montañas rusas, atracciones acuáticas y espectáculos familiares.",
        ja: "中国神話のダークライド、ジェットコースター、ウォーターライド、ファミリーショーの大型テーマパーク。",
        ko: "중국 신화 다크라이드, 롤러코스터, 물놀이, 가족 공연이 있는 대형 테마파크.",
        fr: "Un grand parc à thème avec attractions sur la mythologie chinoise, montagnes russes, attractions aquatiques et spectacles familiaux.",
        de: "Ein großer Freizeitpark mit Dark Rides zur chinesischen Mythologie, Achterbahnen, Wasserbahnen und Familienshows.",
        ru: "Большой тематический парк с аттракционами по китайской мифологии, американскими горками, водными аттракционами и семейными шоу.",
        ar: "حديقة موضوعية كبيرة بألعاب أسطورية صينية وأفعوانيات وألعاب مائية وعروض عائلية."
      }
    }
  );

  city.route = [
    { stops: [
      { id: "gulangyu", hours: 5, transport: "taxi" }
    ] },
    { stops: [
      { id: "nanputuo-temple", hours: 1.5, transport: "walk" },
      { id: "xiamen-university", hours: 1.5, transport: "walk" },
      { id: "hulishan-fort", hours: 1.5, transport: "taxi" }
    ] },
    { stops: [
      { id: "xiamen-botanical-garden", hours: 3, transport: "taxi" },
      { id: "zengcuoan", hours: 1.5, transport: "taxi" }
    ] },
    { stops: [
      { id: "island-ring-road", hours: 2, transport: "taxi" },
      { id: "jimei-school-village", hours: 2, transport: "taxi" }
    ] },
    { stops: [
      { id: "xiamen-garden-expo", hours: 2.5, transport: "taxi" },
      { id: "fangte-xiamen", hours: 5, transport: "taxi" }
    ] }
  ];
})();

/* Wuhan expansion: five text-first attractions with pending photos. */
(function () {
  "use strict";
  var city = (window.HELLO_CHINA_CITIES && window.HELLO_CHINA_CITIES.cities || []).filter(function (c) {
    return c.id === "wuhan";
  })[0];
  if (!city) return;

  city.attractions.push(
    {
      id: "wuhan-university", zh: "武汉大学", kind: "garden", palette: "jade", hours: 1.5, ticket: "free", photos: [], photosPending: true,
      name: { en: "Wuhan University", es: "Universidad de Wuhan", ja: "武漢大学", ko: "우한대학", fr: "Université de Wuhan", de: "Universität Wuhan", ru: "Уханьский университет", ar: "جامعة ووهان" },
      blurb: {
        en: "A hillside campus beside East Lake, famous for cherry blossom avenues and early 20th-century architecture.",
        es: "Un campus en una colina junto al lago del Este, famoso por sus avenidas de cerezos y su arquitectura de principios del siglo XX.",
        ja: "東湖のほとりの丘のキャンパス。桜並木と20世紀初頭の建築で知られます。",
        ko: "둥후 옆 언덕 캠퍼스. 벚꽃길과 20세기 초 건축으로 유명합니다.",
        fr: "Un campus sur une colline au bord du lac de l'Est, célèbre pour ses allées de cerisiers et son architecture du début du XXe siècle.",
        de: "Ein Campus am Hang am Ostsee, berühmt für Kirschblütenalleen und Architektur des frühen 20. Jahrhunderts.",
        ru: "Кампус на холме у Восточного озера, известный аллеями сакуры и архитектурой начала XX века.",
        ar: "حرم جامعي على تل بجانب البحيرة الشرقية، يشتهر بممرات الكرز وعمارة أوائل القرن العشرين."
      }
    },
    {
      id: "hubu-alley", zh: "户部巷", kind: "lane", palette: "dusk", hours: 1, ticket: "free", photos: [], photosPending: true,
      name: { en: "Hubu Alley", es: "Callejón Hubu", ja: "戸部巷", ko: "후부항", fr: "Ruelle Hubu", de: "Hubu-Gasse", ru: "Переулок Хубу", ar: "زقاق هوبو" },
      blurb: {
        en: "A narrow breakfast street near the Yangtze Bridge, packed with hot dry noodles, doupi and local snacks.",
        es: "Una estrecha calle de desayuno cerca del puente del Yangtsé, llena de fideos secos calientes, doupi y aperitivos locales.",
        ja: "長江大橋近くの朝食の路地。熱乾麺、豆皮、地元の軽食が並びます。",
        ko: "양쯔강 대교 근처 아침 식사 골목. 열건면, 더우피, 향토 간식이 가득합니다.",
        fr: "Une ruelle de petit-déjeuner près du pont du Yangtsé, remplie de nouilles sèches chaudes, de doupi et de snacks locaux.",
        de: "Eine schmale Frühstücksgasse nahe der Jangtse-Brücke mit heißen trockenen Nudeln, Doupi und lokalen Snacks.",
        ru: "Узкая завтраковая улочка у моста через Янцзы с горячей лапшой, доупи и местными закусками.",
        ar: "زقاق فطور ضيق قرب جسر اليانغتسي، يعج بالنودلز الجافة الساخنة والدوبي والوجبات المحلية."
      }
    },
    {
      id: "qingchuan-pavilion", zh: "晴川阁", kind: "palace", palette: "clay", hours: 1.5, ticket: "free", photos: [], photosPending: true,
      name: { en: "Qingchuan Pavilion", es: "Pabellón Qingchuan", ja: "晴川閣", ko: "칭촨각", fr: "Pavillon Qingchuan", de: "Qingchuan-Pavillon", ru: "Павильон Цинчуань", ar: "جناح تشينغتشوان" },
      blurb: {
        en: "A riverside pavilion on the Hanyang bank facing the Yellow Crane Tower, with views over the Yangtze and bridge.",
        es: "Un pabellón junto al río en la orilla de Hanyang frente a la Torre de la Grulla Amarilla, con vistas al Yangtsé y al puente.",
        ja: "黄鶴楼と向かい合う漢陽側の川辺の楼閣。長江と大橋の眺めがあります。",
        ko: "황학루와 마주 보는 한양 강변 누각. 양쯔강과 대교 전망이 있습니다.",
        fr: "Un pavillon au bord du fleuve sur la rive de Hanyang face à la Tour de la Grue Jaune, avec vues sur le Yangtsé et le pont.",
        de: "Ein Uferpavillon am Hanyang-Ufer gegenüber dem Gelben-Kranich-Turm mit Blick auf Jangtse und Brücke.",
        ru: "Прибрежный павильон на берегу Ханьяна напротив башни Жёлтого журавля с видом на Янцзы и мост.",
        ar: "جناح على ضفة هانيانغ مقابل برج الكركي الأصفر، بإطلالات على اليانغتسي والجسر."
      }
    },
    {
      id: "guqin-terrace", zh: "古琴台", kind: "garden", palette: "jade", hours: 1, ticket: "free", photos: [], photosPending: true,
      name: { en: "Guqin Terrace", es: "Terraza Guqin", ja: "古琴台", ko: "구친대", fr: "Terrasse du guqin", de: "Guqin-Terrasse", ru: "Терраса Гуцинь", ar: "مصطبة القو تشين" },
      blurb: {
        en: "A small classical garden commemorating the legend of Yu Boya and the qin melody for his friend Zhong Ziqi.",
        es: "Un pequeño jardín clásico que conmemora la leyenda de Yu Boya y la melodía de qin para su amigo Zhong Ziqi.",
        ja: "伯牙と鐘子期の知音伝説を記念する小さな古典庭園。",
        ko: "백아와 종자기의 지음 전설을 기리는 작은 고전 정원.",
        fr: "Un petit jardin classique commémorant la légende de Yu Boya et la mélodie de qin pour son ami Zhong Ziqi.",
        de: "Ein kleiner klassischer Garten zur Erinnerung an die Legende von Yu Boya und die Qin-Melodie für seinen Freund Zhong Ziqi.",
        ru: "Небольшой классический сад в память о легенде Юй Боя и мелодии цинь для его друга Чжун Цзыци.",
        ar: "حديقة كلاسيكية صغيرة تخليداً لأسطورة يو بويا ولحن القو تشين لصديقه تشونغ تسي تشي."
      }
    },
    {
      id: "hankou-riverside", zh: "汉口江滩", kind: "water", palette: "dusk", hours: 2, ticket: "free", photos: [], photosPending: true,
      name: { en: "Hankou Riverside Park", es: "Parque Fluvial de Hankou", ja: "漢口江灘", ko: "한커우 강변공원", fr: "Parc riverain de Hankou", de: "Hankou-Uferpark", ru: "Набережный парк Ханькоу", ar: "حديقة ضفاف هانكو" },
      blurb: {
        en: "A long Yangtze promenade with lawns, flood monuments, night views of the bridge and the old concession buildings.",
        es: "Un largo paseo del Yangtsé con céspedes, monumentos de inundaciones, vistas nocturnas del puente y edificios de la antigua concesión.",
        ja: "長江沿いの長い遊歩道。芝生、洪水記念碑、橋の夜景、旧租界の建物があります。",
        ko: "양쯔강변의 긴 산책로. 잔디, 홍수 기념비, 대교 야경, 옛 조계 건물이 있습니다.",
        fr: "Une longue promenade du Yangtsé avec pelouses, monuments des crues, vues nocturnes du pont et bâtiments des anciennes concessions.",
        de: "Eine lange Yangtse-Promenade mit Rasen, Hochwassermonumenten, Brückenblick bei Nacht und Gebäuden der alten Konzessionen.",
        ru: "Длинная набережная Янцзы с газонами, памятниками наводнениям, ночным видом на мост и зданиями бывших концессий.",
        ar: "ممشى طويل على اليانغتسي بمسطحات خضراء ونصب للفيضانات وإطلالات ليلية على الجسر ومبانٍ امتيازية قديمة."
      }
    }
  );

  city.route = [
    { stops: [
      { id: "yellow-crane-tower", hours: 2, transport: "walk" },
      { id: "wuhan-yangtze-bridge", hours: 1.5, transport: "walk" },
      { id: "hubu-alley", hours: 1, transport: "walk" }
    ] },
    { stops: [
      { id: "hubei-museum", hours: 2.5, transport: "taxi" },
      { id: "wuhan-university", hours: 1.5, transport: "taxi" },
      { id: "east-lake", hours: 2, transport: "walk" }
    ] },
    { stops: [
      { id: "qingchuan-pavilion", hours: 1.5, transport: "taxi" },
      { id: "guqin-terrace", hours: 1, transport: "walk" },
      { id: "tanhualin", hours: 1.5, transport: "taxi" }
    ] },
    { stops: [{ id: "hankou-riverside", hours: 2, transport: "taxi" }] }
  ];
})();

/* Changsha expansion: five text-first attractions with pending photos. */
(function () {
  "use strict";
  var city = (window.HELLO_CHINA_CITIES && window.HELLO_CHINA_CITIES.cities || []).filter(function (c) {
    return c.id === "changsha";
  })[0];
  if (!city) return;

  city.attractions.push(
    {
      id: "tianxin-pavilion", zh: "天心阁", kind: "palace", palette: "clay", hours: 1.5, ticket: "¥32", photos: [], photosPending: true,
      name: { en: "Tianxin Pavilion", es: "Pabellón Tianxin", ja: "天心閣", ko: "톈신각", fr: "Pavillon Tianxin", de: "Tianxin-Pavillon", ru: "Павильон Тяньсинь", ar: "جناح تيانشين" },
      blurb: {
        en: "A Ming-style city-wall pavilion in central Changsha, with old bricks, a small museum and views over the city.",
        es: "Un pabellón de muralla de estilo Ming en el centro de Changsha, con ladrillos antiguos, un pequeño museo y vistas de la ciudad.",
        ja: "長沙中心部の明風城壁の楼閣。古いれんが、小さな博物館、街の眺めがあります。",
        ko: "창사 중심의 명나라 양식 성벽 누각. 오래된 벽돌, 작은 박물관, 도시 전망이 있습니다.",
        fr: "Un pavillon de rempart de style Ming au centre de Changsha, avec briques anciennes, petit musée et vues sur la ville.",
        de: "Ein Stadtmauerpavillon im Ming-Stil im Zentrum von Changsha mit alten Ziegeln, kleinem Museum und Stadtblick.",
        ru: "Павильон на городской стене в стиле Мин в центре Чанша со старым кирпичом, музеем и видом на город.",
        ar: "جناح على سور المدينة على طراز مينغ وسط تشانغشا بطوب قديم ومتحف صغير وإطلالات على المدينة."
      }
    },
    {
      id: "tongguanyao", zh: "铜官窑古镇", kind: "water", palette: "clay", hours: 2.5, ticket: "¥80", photos: [], photosPending: true,
      name: { en: "Tongguanyao Ancient Town", es: "Ciudad Antigua de Tongguanyao", ja: "銅官窯古鎮", ko: "퉁관야오 고진", fr: "Vieille ville de Tongguanyao", de: "Altstadt Tongguanyao", ru: "Древний город Тунгуаньяо", ar: "بلدة تونغغوانياو القديمة" },
      blurb: {
        en: "A riverside ceramics town with kiln sites, reconstructed streets, pottery workshops and evening shows.",
        es: "Una villa cerámica junto al río con hornos, calles reconstruidas, talleres de alfarería y espectáculos nocturnos.",
        ja: "川辺の陶磁器の町。窯跡、再建された通り、陶芸工房、夜のショーがあります。",
        ko: "강변 도자기 마을. 가마터, 복원 거리, 도자기 공방, 야간 공연이 있습니다.",
        fr: "Une ville céramique au bord de la rivière avec fours, rues reconstruites, ateliers de poterie et spectacles du soir.",
        de: "Eine Keramikstadt am Fluss mit Brennöfen, rekonstruierten Straßen, Töpferwerkstätten und Abendshows.",
        ru: "Прибрежный керамический городок с печами, восстановленными улицами, гончарными мастерскими и вечерними шоу.",
        ar: "بلدة خزف على النهر بأفران ورشوارع معاد بناؤها وورش فخار وعروض مسائية."
      }
    },
    {
      id: "jinggang-ancient-town", zh: "靖港古镇", kind: "water", palette: "clay", hours: 2, ticket: "free", photos: [], photosPending: true,
      name: { en: "Jinggang Ancient Town", es: "Ciudad Antigua de Jinggang", ja: "靖港古鎮", ko: "징강 고진", fr: "Vieille ville de Jinggang", de: "Altstadt Jinggang", ru: "Древний город Цзинган", ar: "بلدة جينغغانغ القديمة" },
      blurb: {
        en: "An old canal port on the Wei River with stone streets, guild halls, temples and preserved waterfront houses.",
        es: "Un antiguo puerto de canal en el río Wei con calles de piedra, salones gremiales, templos y casas junto al agua.",
        ja: "潙水の古い運河港。石畳、会館、寺、水辺の古民家が残ります。",
        ko: "웨이수이의 옛 운하 항구. 돌길, 회관, 사원, 물가 고택이 남아 있습니다.",
        fr: "Un ancien port de canal sur la rivière Wei avec rues de pierre, halls de guildes, temples et maisons au bord de l'eau.",
        de: "Ein alter Kanalhafen am Wei-Fluss mit Steinstraßen, Gildenhallen, Tempeln und erhaltenen Uferhäusern.",
        ru: "Старый канальный порт на реке Вэй с каменными улицами, гильдейскими залами, храмами и домами у воды.",
        ar: "ميناء قنوات قديم على نهر وي بشوارع حجرية وقاعات نقابات ومعابد ومنازل محفوظة على الماء."
      }
    },
    {
      id: "yanghu-wetland", zh: "洋湖湿地公园", kind: "water", palette: "jade", hours: 2.5, ticket: "free", photos: [], photosPending: true,
      name: { en: "Yanghu Wetland Park", es: "Parque de Humedales de Yanghu", ja: "洋湖湿地公園", ko: "양후 습지공원", fr: "Parc de zones humides de Yanghu", de: "Yanghu-Feuchtpark", ru: "Парк водно-болотных угодий Янху", ar: "حديقة مستنقعات يانغهو" },
      blurb: {
        en: "A large urban wetland south of the river with lakes, reed beds, cycling paths and a sculpture park.",
        es: "Un gran humedal urbano al sur del río con lagos, cañaverales, carriles para bicicletas y un parque de esculturas.",
        ja: "川の南にある大都市湿地。湖、葦原、サイクリングコース、彫刻公園があります。",
        ko: "강 남쪽의 대형 도시 습지. 호수, 갈대밭, 자전거길, 조각공원이 있습니다.",
        fr: "Une grande zone humide urbaine au sud du fleuve avec lacs, roseaux, pistes cyclables et parc de sculptures.",
        de: "Ein großes städtisches Feuchtgebiet südlich des Flusses mit Seen, Schilf, Radwegen und Skulpturenpark.",
        ru: "Большое городское водно-болотное угодье к югу от реки с озёрами, тростником, велодорожками и парком скульптур.",
        ar: "أراضٍ رطبة حضرية كبيرة جنوب النهر ببحيرات وقصب ومسارات دراجات وحديقة منحوتات."
      }
    },
    {
      id: "changsha-window-world", zh: "长沙世界之窗", kind: "palace", palette: "dusk", hours: 4, ticket: "¥200", photos: [], photosPending: true,
      name: { en: "Changsha Window of the World", es: "Window of the World de Changsha", ja: "長沙世界の窓", ko: "창사 세계의 창", fr: "Window of the World de Changsha", de: "Changsha Window of the World", ru: "Окно в мир Чанша", ar: "نافذة العالم تشانغشا" },
      blurb: {
        en: "A theme park with miniature world landmarks, thrill rides, water shows and family entertainment.",
        es: "Un parque temático con monumentos mundiales en miniatura, atracciones fuertes, espectáculos acuáticos y ocio familiar.",
        ja: "世界の名所のミニチュア、絶叫マシン、ウォーターショー、家族向け娯楽があるテーマパーク。",
        ko: "세계 명소 미니어처, 놀이기구, 물 공연, 가족 오락이 있는 테마파크.",
        fr: "Un parc à thème avec monuments du monde en miniature, attractions à sensations, spectacles aquatiques et divertissement familial.",
        de: "Ein Freizeitpark mit Miniatur-Weltsehenswürdigkeiten, Thrill-Rides, Wassershows und Familienunterhaltung.",
        ru: "Тематический парк с миниатюрами мировых достопримечательностей, экстремальными аттракционами, водными шоу и семейными развлечениями.",
        ar: "حديقة موضوعية بمعالم عالمية مصغرة وألعاب مثيرة وعروض مائية وترفيه عائلي."
      }
    }
  );

  city.route = [
    { stops: [
      { id: "yuelu-academy", hours: 2, transport: "taxi" },
      { id: "yuelu-mountain", hours: 2.5, transport: "walk" },
      { id: "orange-isle", hours: 2, transport: "taxi" }
    ] },
    { stops: [
      { id: "hunan-museum", hours: 2.5, transport: "taxi" },
      { id: "taiping-old-street", hours: 1.5, transport: "taxi" },
      { id: "tianxin-pavilion", hours: 1.5, transport: "walk" }
    ] },
    { stops: [
      { id: "tongguanyao", hours: 2.5, transport: "taxi" },
      { id: "jinggang-ancient-town", hours: 2, transport: "taxi" }
    ] },
    { stops: [
      { id: "yanghu-wetland", hours: 2.5, transport: "taxi" },
      { id: "changsha-window-world", hours: 4, transport: "taxi" }
    ] }
  ];
})();
