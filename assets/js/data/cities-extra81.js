/* Zhangjiajie expansion: five text-first attractions with pending photos. */
(function () {
  "use strict";
  var city = (window.HELLO_CHINA_CITIES && window.HELLO_CHINA_CITIES.cities || []).filter(function (c) {
    return c.id === "zhangjiajie";
  })[0];
  if (!city) return;

  city.attractions.push(
    {
      id: "yuanjiajie", zh: "袁家界", kind: "mountain", palette: "jade", hours: 3, ticket: "¥225", photos: [], photosPending: true,
      name: { en: "Yuanjiajie", es: "Yuanjiajie", ja: "袁家界", ko: "위안자제", fr: "Yuanjiajie", de: "Yuanjiajie", ru: "Юаньцзяцзе", ar: "يوانجياجيي" },
      blurb: {
        en: "The sandstone pillar forest famous from Avatar, with the First Bridge Under Heaven and cliff-edge viewpoints.",
        es: "El bosque de pilares de arenisca famoso por Avatar, con el Primer Puente bajo el Cielo y miradores al borde del acantilado.",
        ja: "アバターで有名な砂岩の石柱林。天下第一橋と崖の展望台があります。",
        ko: "아바타로 유명한 사암 기둥 숲. 천하제일교와 절벽 전망대가 있습니다.",
        fr: "La forêt de piliers de grès rendue célèbre par Avatar, avec le Premier Pont sous le Ciel et des belvédères.",
        de: "Der durch Avatar berühmte Sandsteinpfeilerwald mit der Ersten Brücke unter dem Himmel und Klippenaussichten.",
        ru: "Лес песчаниковых столбов, прославленный «Аватаром», с Первым мостом под небом и смотровыми площадками.",
        ar: "غابة أعمدة الحجر الرملي الشهيرة من فيلم أفاتار، بجسر السماء الأول وإطلالات من حافة الجرف."
      }
    },
    {
      id: "tianzi-mountain", zh: "天子山", kind: "mountain", palette: "jade", hours: 3, ticket: "¥225", photos: [], photosPending: true,
      name: { en: "Tianzi Mountain", es: "Monte Tianzi", ja: "天子山", ko: "톈쯔산", fr: "Mont Tianzi", de: "Tianzi-Berg", ru: "Гора Тяньцзы", ar: "جبل تيانزي" },
      blurb: {
        en: "A high plateau of pine-covered peaks and sea-of-clouds views, with the Imperial Writing Brush and Helong Park.",
        es: "Una meseta alta de picos cubiertos de pinos y mares de nubes, con el Pincel Imperial y el Parque Helong.",
        ja: "松に覆われた峰と雲海の高原。御筆峰と賀竜公園があります。",
        ko: "소나무 덮인 봉우리와 운해의 고원. 어필봉과 허룽 공원이 있습니다.",
        fr: "Un haut plateau de pics couverts de pins et de mers de nuages, avec le Pinceau impérial et le parc Helong.",
        de: "Eine Hochebene mit kiefernbedeckten Gipfeln und Wolkenmeer, mit dem Kaiserlichen Pinsel und Helong-Park.",
        ru: "Высокое плато сосновых пиков и морей облаков с Императорской кистью и парком Хэлун.",
        ar: "هضبة عالية من قمم مغطاة بالصنوبر وبحار سحب، بفرشاة الإمبراطور وحديقة هيلونغ."
      }
    },
    {
      id: "jinbian-stream", zh: "金鞭溪", kind: "canyon", palette: "jade", hours: 2.5, ticket: "¥225", photos: [], photosPending: true,
      name: { en: "Jinbian Stream", es: "Arroyo Jinbian", ja: "金鞭渓", ko: "진볜시", fr: "Ruisseau Jinbian", de: "Jinbian-Bach", ru: "Ручей Цзиньбянь", ar: "جدول جينبيان" },
      blurb: {
        en: "A flat streamside trail through the forest park, with monkeys, clear pools and towering sandstone walls.",
        es: "Un sendero llano junto al arroyo por el parque forestal, con monos, pozas claras y paredes de arenisca.",
        ja: "森林公園を流れる渓谷の平坦な遊歩道。猿、清流、そびえる砂岩壁があります。",
        ko: "삼림공원을 지나는 평탄한 계곡 산책로. 원숭이, 맑은 못, 우뚝 솟은 사암벽이 있습니다.",
        fr: "Un sentier plat le long du ruisseau dans le parc forestier, avec singes, bassins clairs et parois de grès.",
        de: "Ein flacher Bachweg durch den Waldpark mit Affen, klaren Becken und hohen Sandsteinwänden.",
        ru: "Ровная тропа вдоль ручья через лесной парк с обезьянами, чистыми заводями и высокими песчаниковыми стенами.",
        ar: "ممر مستوٍ على الجدول عبر الحديقة الحرجية بقرود وبرك صافية وجدران حجر رملي شاهقة."
      }
    },
    {
      id: "huanglong-cave", zh: "黄龙洞", kind: "canyon", palette: "stone", hours: 2, ticket: "¥100", photos: [], photosPending: true,
      name: { en: "Huanglong Cave", es: "Cueva Huanglong", ja: "黄龍洞", ko: "황룡동", fr: "Grotte Huanglong", de: "Huanglong-Höhle", ru: "Пещера Хуанлун", ar: "كهف هوانغلونغ" },
      blurb: {
        en: "A large karst cave with underground rivers, boat rides, huge stalagmites and coloured lighting.",
        es: "Una gran cueva kárstica con ríos subterráneos, paseos en barca, enormes estalagmitas e iluminación de colores.",
        ja: "地下河、ボート、巨大石筍、色とりどりの照明がある大鍾乳洞。",
        ko: "지하강, 보트, 거대 석순, 화려한 조명이 있는 대형 석회암 동굴.",
        fr: "Une grande grotte karstique avec rivières souterraines, bateaux, immenses stalagmites et éclairage coloré.",
        de: "Eine große Karsthöhle mit unterirdischen Flüssen, Bootsfahrten, riesigen Stalagmiten und farbiger Beleuchtung.",
        ru: "Большая карстовая пещера с подземными реками, лодками, огромными сталагмитами и цветной подсветкой.",
        ar: "كهف كارستي كبير بأنهار جوفية وقوارب وصواعد ضخمة وإضاءة ملونة."
      }
    },
    {
      id: "furong-town", zh: "芙蓉镇", kind: "water", palette: "dusk", hours: 2.5, ticket: "¥80", photos: [], photosPending: true,
      name: { en: "Furong Town", es: "Ciudad de Furong", ja: "芙蓉鎮", ko: "푸룽진", fr: "Ville de Furong", de: "Stadt Furong", ru: "Город Фужун", ar: "بلدة فورونغ" },
      blurb: {
        en: "A Tujia riverside town built around a waterfall, with stilt houses, stone lanes and night views.",
        es: "Una villa tujia junto al río construida alrededor de una cascada, con casas sobre pilotes, callejones y vistas nocturnas.",
        ja: "滝の周りに建つトゥチャ族の川辺の町。高床式家屋、石畳、夜景があります。",
        ko: "폭포를 둘러싼 투자족 강변 마을. 고상 가옥, 돌길, 야경이 있습니다.",
        fr: "Une ville tujia au bord de la rivière construite autour d'une cascade, avec maisons sur pilotis, ruelles et vues nocturnes.",
        de: "Eine Tujia-Flussstadt um einen Wasserfall herum, mit Pfahlhäusern, Steingassen und Nachtblick.",
        ru: "Городок туцзя у реки, построенный вокруг водопада, с домами на сваях, каменными переулками и ночными видами.",
        ar: "بلدة توجيا نهرية بُنيت حول شلال ببيوت على ركائز وأزقة حجرية وإطلالات ليلية."
      }
    }
  );

  city.route = [
    { stops: [
      { id: "zhangjiajie-forest-park", hours: 6, transport: "taxi" },
      { id: "jinbian-stream", hours: 2.5, transport: "walk" }
    ] },
    { stops: [
      { id: "yuanjiajie", hours: 3, transport: "taxi" },
      { id: "tianzi-mountain", hours: 3, transport: "taxi" }
    ] },
    { stops: [
      { id: "tianmen-mountain", hours: 5, transport: "taxi" }
    ] },
    { stops: [
      { id: "glass-bridge", hours: 2, transport: "taxi" },
      { id: "baofeng-lake", hours: 2, transport: "taxi" },
      { id: "huanglong-cave", hours: 2, transport: "taxi" }
    ] },
    { stops: [
      { id: "furong-town", hours: 2.5, transport: "taxi" },
      { id: "fenghuang-ancient-town", hours: 5, transport: "taxi" }
    ] }
  ];
})();
