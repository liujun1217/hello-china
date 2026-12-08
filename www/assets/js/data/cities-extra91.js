/* Zhangye expansion: five text-first attractions with pending photos. */
(function () {
  "use strict";
  var city = (window.HELLO_CHINA_CITIES && window.HELLO_CHINA_CITIES.cities || []).filter(function (c) {
    return c.id === "zhangye";
  })[0];
  if (!city) return;

  city.attractions.push(
    {
      id: "pingshanhu-canyon", zh: "平山湖大峡谷", kind: "canyon", palette: "earth", hours: 3, ticket: "¥100", photos: [], photosPending: true,
      name: { en: "Pingshanhu Grand Canyon", es: "Gran Cañón de Pingshanhu", ja: "平山湖大峡谷", ko: "핑산후 대협곡", fr: "Grand Canyon de Pingshanhu", de: "Pingshanhu-Grand-Canyon", ru: "Большой каньон Пиншаньху", ar: "وادي بينغشانهو الكبير" },
      blurb: {
        en: "A red sandstone canyon north of Zhangye with towering cliffs, slot gorges and jeep tracks.",
        es: "Un cañón de arenisca roja al norte de Zhangye con acantilados, gargantas estrechas y pistas de jeep.",
        ja: "張掖北の赤い砂岩峡谷。切り立った崖、細い峡谷、ジープ道があります。",
        ko: "장예 북쪽의 붉은 사암 협곡. 우뚝 솟은 절벽, 좁은 협곡, 지프 길이 있습니다.",
        fr: "Un canyon de grès rouge au nord de Zhangye avec falaises, gorges étroites et pistes de jeep.",
        de: "Eine Rothsandstein-Schlucht nördlich von Zhangye mit hohen Klippen, engen Schluchten und Jeep-Pisten.",
        ru: "Каньон красного песчаника к северу от Чжанъе с высокими скалами, узкими ущельями и джип-трассами.",
        ar: "وادٍ من الحجر الرملي الأحمر شمال تشانغيه بجروف شاهقة وممرات ضيقة ومسارات جيب."
      }
    },
    {
      id: "binggou-danxia", zh: "冰沟丹霞", kind: "canyon", palette: "stone", hours: 2.5, ticket: "¥60", photos: [], photosPending: true,
      name: { en: "Binggou Danxia", es: "Binggou Danxia", ja: "氷溝丹霞", ko: "빙거우 단샤", fr: "Binggou Danxia", de: "Binggou-Danxia", ru: "Бингоу Данься", ar: "بينغغو دانكسيا" },
      blurb: {
        en: "A quieter Danxia landform area of red castles and pinnacles, often visited at sunrise or sunset.",
        es: "Una zona de relieves Danxia más tranquila, con castillos rojos y pináculos, ideal al amanecer o atardecer.",
        ja: "赤い城砦と尖塔が並ぶ静かな丹霞地形。日の出・日の入りがおすすめです。",
        ko: "붉은 성채와 첨탑이 있는 조용한 단샤 지형. 일출·일몰에 좋습니다.",
        fr: "Une zone de reliefs Danxia plus calme, avec châteaux rouges et pinacles, idéale au lever ou coucher du soleil.",
        de: "Ein ruhigeres Danxia-Gebiet mit roten Burgen und Felsspitzen, ideal bei Sonnenauf- oder -untergang.",
        ru: "Более тихий район рельефа данься с красными «замками» и пиками, хорош на рассвете и закате.",
        ar: "منطقة تضاريس دانكسيا أهدأ بقلاع حمراء وأبراج صخرية، مناسبة عند الشروق أو الغروب."
      }
    },
    {
      id: "yanzhi-mountain", zh: "焉支山", kind: "mountain", palette: "jade", hours: 3, ticket: "¥50", photos: [], photosPending: true,
      name: { en: "Yanzhi Mountain", es: "Monte Yanzhi", ja: "焉支山", ko: "옌즈산", fr: "Mont Yanzhi", de: "Yanzhi-Berg", ru: "Гора Яньчжи", ar: "جبل يانتشي" },
      blurb: {
        en: "A forested mountain in Shandan with grasslands, old temples and views over the Hexi Corridor.",
        es: "Una montaña boscosa en Shandan con praderas, templos antiguos y vistas al Corredor de Hexi.",
        ja: "山丹の森の山。草原、古寺、河西回廊の眺めがあります。",
        ko: "산단의 숲산. 초원, 옛 사원, 허시 회랑 전망이 있습니다.",
        fr: "Une montagne boisée à Shandan avec prairies, vieux temples et vues sur le corridor du Hexi.",
        de: "Ein bewaldeter Berg in Shandan mit Grasland, alten Tempeln und Blick auf den Hexi-Korridor.",
        ru: "Лесистая гора в Шаньдане с лугами, старыми храмами и видом на Хэсийский коридор.",
        ar: "جبل حرجي في شاندان بمراعٍ ومعابد قديمة وإطلالات على ممر هشي."
      }
    },
    {
      id: "biandukou", zh: "民乐扁都口", kind: "canyon", palette: "jade", hours: 2.5, ticket: "free", photos: [], photosPending: true,
      name: { en: "Biandukou Pass", es: "Paso de Biandukou", ja: "扁都口", ko: "볜두커우", fr: "Col de Biandukou", de: "Biandukou-Pass", ru: "Перевал Бяньдукоу", ar: "ممر بياندوكو" },
      blurb: {
        en: "A high pass between Qinghai and Gansu with summer rapeseed fields, meadows and Qilian mountain views.",
        es: "Un paso alto entre Qinghai y Gansu con campos de colza en verano, praderas y vistas a las montañas Qilian.",
        ja: "青海と甘粛の間の高い峠。夏の菜の花畑、草原、祁連山の眺めがあります。",
        ko: "칭하이와 간쑤 사이의 높은 고개. 여름 유채꽃밭, 초원, 치롄산 전망이 있습니다.",
        fr: "Un col élevé entre le Qinghai et le Gansu avec champs de colza en été, prairies et vues sur les Qilian.",
        de: "Ein hoher Pass zwischen Qinghai und Gansu mit Sommerrapsfeldern, Wiesen und Blick auf die Qilian-Berge.",
        ru: "Высокий перевал между Цинхаем и Ганьсу с летними рапсовыми полями, лугами и видом на горы Цилянь.",
        ar: "ممر مرتفع بين تشينغهاي وقانسو بحقول لفت صيفية ومراعٍ وإطلالات على جبال تشيليان."
      }
    },
    {
      id: "zhangye-drum-tower", zh: "张掖鼓楼", kind: "palace", palette: "clay", hours: 1, ticket: "free", photos: [], photosPending: true,
      name: { en: "Zhangye Drum Tower", es: "Torre del Tambor de Zhangye", ja: "張掖鼓楼", ko: "장예 고루", fr: "Tour du tambour de Zhangye", de: "Zhangye-Trommelturm", ru: "Барабанная башня Чжанъе", ar: "برج الطبل في تشانغيه" },
      blurb: {
        en: "A Ming-era drum tower at the crossroads of the old city, with four inscribed gates and evening lights.",
        es: "Una torre del tambor Ming en el cruce del casco antiguo, con cuatro puertas inscritas y luces nocturnas.",
        ja: "旧市街の交差点にある明代鼓楼。四つの額のある門と夜のライトがあります。",
        ko: "옛 도시 교차로의 명나라 고루. 네 개의 현판 문과 야간 조명이 있습니다.",
        fr: "Une tour du tambour Ming au carrefour de la vieille ville, avec quatre portes inscrites et lumières du soir.",
        de: "Ein Trommelturm der Ming-Zeit an der Kreuzung der Altstadt mit vier beschrifteten Toren und Abendbeleuchtung.",
        ru: "Барабанная башня эпохи Мин на перекрёстке старого города с четырьмя воротами и вечерней подсветкой.",
        ar: "برج طبل من عهد مينغ عند تقاطع البلدة القديمة بأربع بوابات منقوشة وإضاءة مسائية."
      }
    }
  );

  city.route = [
    { stops: [
      { id: "zhangye-danxia", hours: 3, transport: "taxi" },
      { id: "binggou-danxia", hours: 2.5, transport: "taxi" },
      { id: "zhangye-drum-tower", hours: 1, transport: "walk" }
    ] },
    { stops: [
      { id: "giant-buddha-temple", hours: 1.5, transport: "taxi" },
      { id: "zhangye-wetland", hours: 2, transport: "taxi" },
      { id: "pingshanhu-canyon", hours: 3, transport: "taxi" }
    ] },
    { stops: [
      { id: "mati-temple", hours: 3, transport: "taxi" },
      { id: "shandan-horse-ranch", hours: 3, transport: "taxi" }
    ] },
    { stops: [
      { id: "yanzhi-mountain", hours: 3, transport: "taxi" },
      { id: "biandukou", hours: 2.5, transport: "taxi" }
    ] }
  ];
})();
