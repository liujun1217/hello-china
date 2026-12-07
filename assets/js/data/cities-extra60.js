/* Taiyuan expansion: two attractions and a two-day route. */
(function () {
  "use strict";
  var city = (window.HELLO_CHINA_CITIES && window.HELLO_CHINA_CITIES.cities || []).filter(function (c) {
    return c.id === "taiyuan";
  })[0];
  if (!city) return;

  city.attractions.push(
    {
      id: "mengshan-buddha", zh: "蒙山大佛", kind: "temple", palette: "jade", hours: 2.5, ticket: "¥50", photosPending: true,
      photos: ["/uploads/real/bing-ty-mengshan-2.jpg"], photoCredit: "Bing Images",
      name: { en: "Mengshan Giant Buddha", es: "Gran Buda de Mengshan", ja: "蒙山大仏", ko: "멍산 대불", fr: "Grand Bouddha de Mengshan", de: "Mengshan-Riesenbuddha", ru: "Гигантский Будда Мэншаня", ar: "بوذا مينغشان العملاق" },
      blurb: {
        en: "A cliff-carved Northern Qi Buddha, once one of China's largest, set in wooded hills west of the city.",
        es: "Un Buda de la dinastía Qi del Norte tallado en un acantilado, antaño uno de los mayores de China.",
        ja: "断崖に刻まれた北斉の大仏。かつて中国最大級でした。",
        ko: "절벽에 새겨진 북제 시대 대불. 한때 중국 최대급이었습니다.",
        fr: "Un Bouddha des Qi du Nord taillé dans la falaise, autrefois l'un des plus grands de Chine.",
        de: "Ein in die Klippe gehauener Buddha der Nördlichen Qi, einst einer der größten Chinas.",
        ru: "Вырубленный в скале Будда эпохи Северной Ци, некогда один из крупнейших в Китае.",
        ar: "بوذا من عهد تشي الشمالية منقوش في الجرف، وكان من أكبر تماثيل الصين."
      }
    },
    {
      id: "taiyuan-ancient-county", zh: "太原古县城", kind: "palace", palette: "clay", hours: 2.5, ticket: "free", photosPending: true,
      photos: ["/uploads/real/bing-ty-county-1.jpg"], photoCredit: "Bing Images",
      name: { en: "Taiyuan Ancient County", es: "Antiguo Condado de Taiyuan", ja: "太原古県城", ko: "타이위안 고현성", fr: "Ancien comté de Taiyuan", de: "Alte Grafschaft Taiyuan", ru: "Древний уездный город Тайюань", ar: "مقاطعة تاييوان القديمة" },
      blurb: {
        en: "A rebuilt Ming-style walled town with temples, guild halls, courtyards and evening lanterns.",
        es: "Una ciudad amurallada de estilo Ming reconstruida, con templos, salones gremiales, patios y faroles nocturnos.",
        ja: "明代風の城壁都市を再建。寺、会館、四合院、夜の提灯があります。",
        ko: "명나라풍 성곽 도시를 재건. 사원, 회관, 사합원, 야간 등불이 있습니다.",
        fr: "Une ville fortifiée de style Ming reconstruite avec temples, maisons de guildes, cours et lanternes.",
        de: "Eine wiederaufgebaute ummauerte Stadt im Ming-Stil mit Tempeln, Zunfthäusern, Höfen und Laternen.",
        ru: "Восстановленный укреплённый город в стиле Мин с храмами, гильдейскими домами, дворами и фонарями.",
        ar: "بلدة مسورة على طراز مينغ أعيد بناؤها بمعابد وقاعات نقابات وأفنية وفوانيس ليلية."
      }
    }
  );

  city.route = [
    { stops: [
      { id: "jinci-temple", hours: 2.5, transport: "taxi" },
      { id: "shanxi-museum", hours: 2, transport: "taxi" },
      { id: "taiyuan-ancient-county", hours: 2.5, transport: "taxi" }
    ] },
    { stops: [
      { id: "yongzuo-temple", hours: 1.5, transport: "taxi" },
      { id: "mengshan-buddha", hours: 2.5, transport: "taxi" }
    ] }
  ];
})();
