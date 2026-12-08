/* Ningbo expansion: two attractions and a two-day route. */
(function () {
  "use strict";
  var city = (window.HELLO_CHINA_CITIES && window.HELLO_CHINA_CITIES.cities || []).filter(function (c) {
    return c.id === "ningbo";
  })[0];
  if (!city) return;

  city.attractions.push(
    {
      id: "dongqian-lake", zh: "东钱湖", kind: "water", palette: "jade", hours: 3, ticket: "free", photosPending: true,
      photos: ["/uploads/real/bing-nb-dongqian-2.jpg"], photoCredit: "Bing Images",
      name: { en: "Dongqian Lake", es: "Lago Dongqian", ja: "東銭湖", ko: "둥첸호", fr: "Lac Dongqian", de: "Dongqian-See", ru: "Озеро Дунцянь", ar: "بحيرة دونغتشيان" },
      blurb: {
        en: "Zhejiang's largest natural lake, with causeways, temples, tea hills and quiet cycling paths.",
        es: "El mayor lago natural de Zhejiang, con calzadas, templos, colinas de té y rutas tranquilas para bicicleta.",
        ja: "浙江省最大の天然湖。堤道、寺、茶山、静かなサイクリングコースがあります。",
        ko: "저장성 최대 자연호수. 제방, 사원, 차 언덕, 조용한 자전거길이 있습니다.",
        fr: "Le plus grand lac naturel du Zhejiang, avec chaussées, temples, collines de thé et pistes cyclables.",
        de: "Zhejiangs größter Natursee mit Dämmen, Tempeln, Teehügeln und ruhigen Radwegen.",
        ru: "Крупнейшее естественное озеро Чжэцзяна с дамбами, храмами, чайными холмами и тихими велодорожками.",
        ar: "أكبر بحيرة طبيعية في تشجيانغ، بجسور ومعابد وتلال شاي ومسارات دراجات هادئة."
      }
    },
    {
      id: "ayuwang-temple", zh: "阿育王寺", kind: "temple", palette: "gold", hours: 1.5, ticket: "free", photosPending: true,
      photos: ["/uploads/real/bing-nb-ayu-3.jpg"], photoCredit: "Bing Images",
      name: { en: "Ayuwang Temple", es: "Templo Ayuwang", ja: "阿育王寺", ko: "아육왕사", fr: "Temple Ayuwang", de: "Ayuwang-Tempel", ru: "Храм Аюйвана", ar: "معبد أيووانغ" },
      blurb: {
        en: "One of China's oldest Buddhist monasteries, said to hold a relic of the Buddha.",
        es: "Uno de los monasterios budistas más antiguos de China, que según la tradición guarda una reliquia de Buda.",
        ja: "中国最古の仏教寺院の一つ。仏舎利を祀ると伝えられます。",
        ko: "중국에서 가장 오래된 불교 사원 중 하나. 부처 사리를 모신다고 전해집니다.",
        fr: "L'un des plus anciens monastères bouddhistes de Chine, qui abriterait une relique du Bouddha.",
        de: "Eines der ältesten buddhistischen Klöster Chinas, das eine Reliquie des Buddha bewahren soll.",
        ru: "Один из древнейших буддийских монастырей Китая, где, по преданию, хранится реликвия Будды.",
        ar: "أحد أقدم الأديرة البوذية في الصين، ويُقال إنه يحفظ أثراً للبوذا."
      }
    }
  );

  city.route = [
    { stops: [
      { id: "tianyi-pavilion", hours: 1.5, transport: "walk" },
      { id: "laowaitan", hours: 1.5, transport: "walk" },
      { id: "dongqian-lake", hours: 3, transport: "taxi" }
    ] },
    { stops: [
      { id: "xikou", hours: 3, transport: "taxi" },
      { id: "ayuwang-temple", hours: 1.5, transport: "taxi" }
    ] }
  ];
})();
