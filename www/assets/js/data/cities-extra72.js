/* Pingyao expansion: five text-first attractions with pending photos. */
(function () {
  "use strict";
  var city = (window.HELLO_CHINA_CITIES && window.HELLO_CHINA_CITIES.cities || []).filter(function (c) {
    return c.id === "pingyao";
  })[0];
  if (!city) return;

  city.attractions.push(
    {
      id: "pingyao-county-office", zh: "平遥县衙", kind: "palace", palette: "clay", hours: 1.5, ticket: "¥35", photos: [], photosPending: true,
      name: { en: "Pingyao County Office", es: "Oficina del Condado de Pingyao", ja: "平遥県衙", ko: "핑야오 현아", fr: "Bureau du comté de Pingyao", de: "Bezirksamt Pingyao", ru: "Уездная управа Пинъяо", ar: "مكتب مقاطعة بينغياو" },
      blurb: {
        en: "A well-preserved Qing county government compound with courts, prison, torture exhibits and daily magistrate shows.",
        es: "Un conjunto gubernamental de condado Qing bien conservado con patios, prisión, exposiciones y espectáculos diarios del magistrado.",
        ja: "保存状態の良い清代県衙。法廷、牢獄、拷問展示、毎日の県令ショーがあります。",
        ko: "잘 보존된 청나라 현아. 법정, 감옥, 고문 전시, 매일 현령 공연이 있습니다.",
        fr: "Un ensemble administratif de comté Qing bien conservé avec cours, prison, expositions et spectacles quotidiens du magistrat.",
        de: "Ein gut erhaltenes Bezirksamtsensemble aus der Qing-Zeit mit Höfen, Gefängnis, Folterexponaten und täglichen Magistratsshows.",
        ru: "Хорошо сохранившаяся уездная управа эпохи Цин с дворами, тюрьмой, экспозицией пыток и ежедневными представлениями судьи.",
        ar: "مجمع إداري لمقاطعة في عهد تشينغ محفوظ جيداً بأفنية وسجن ومعروضات وعروض يومية للقاضي."
      }
    },
    {
      id: "pingyao-confucian-temple", zh: "平遥文庙", kind: "temple", palette: "clay", hours: 1, ticket: "¥30", photos: [], photosPending: true,
      name: { en: "Pingyao Confucian Temple", es: "Templo Confuciano de Pingyao", ja: "平遥文廟", ko: "핑야오 문묘", fr: "Temple confucéen de Pingyao", de: "Konfuzius-Tempel Pingyao", ru: "Конфуцианский храм Пинъяо", ar: "معبد كونفوشيوس بينغياو" },
      blurb: {
        en: "One of China's oldest Confucian temples, with a Song hall, stone steles and the imperial examination rooms.",
        es: "Uno de los templos confucianos más antiguos de China, con una sala Song, estelas de piedra y las salas de exámenes imperiales.",
        ja: "中国最古級の文廟。宋の大殿、石碑、科挙の試験場があります。",
        ko: "중국에서 가장 오래된 문묘 중 하나. 송나라 전각, 석비, 과거 시험장이 있습니다.",
        fr: "L'un des plus anciens temples confucéens de Chine, avec une salle Song, des stèles et les salles d'examen impérial.",
        de: "Einer der ältesten Konfuzius-Tempel Chinas mit Song-Halle, Steinstelen und Prüfungsräumen.",
        ru: "Один из старейших конфуцианских храмов Китая с залом Сун, стелами и залами экзаменов.",
        ar: "من أقدم معابد كونفوشيوس في الصين بقاعة سونغ وشواهد حجرية وقاعات الامتحانات الإمبراطورية."
      }
    },
    {
      id: "pingyao-chenghuang", zh: "平遥城隍庙", kind: "temple", palette: "clay", hours: 1, ticket: "¥30", photos: [], photosPending: true,
      name: { en: "Pingyao City God Temple", es: "Templo del Dios de la Ciudad de Pingyao", ja: "平遥城隍廟", ko: "핑야오 성황묘", fr: "Temple du dieu de la ville de Pingyao", de: "Pingyao-Stadtgotttempel", ru: "Храм городского бога Пинъяо", ar: "معبد إله المدينة بينغياو" },
      blurb: {
        en: "A colourful Taoist temple with painted murals, opera stage and halls dedicated to the city god and underworld judges.",
        es: "Un colorido templo taoísta con murales, escenario de ópera y salas dedicadas al dios de la ciudad y los jueces del inframundo.",
        ja: "彩色壁画、芝居舞台、城隍と冥界判官の堂がある道教寺院。",
        ko: "채색 벽화, 극장 무대, 성황과 명계 판관 전각이 있는 도교 사원.",
        fr: "Un temple taoïste coloré avec peintures murales, scène d'opéra et salles dédiées au dieu de la ville et aux juges des enfers.",
        de: "Ein farbenfroher taoistischer Tempel mit Wandmalereien, Opernbühne und Hallen für Stadtgott und Unterwelt Richter.",
        ru: "Красочный даосский храм с росписями, оперной сценой и залами городского бога и судей подземного мира.",
        ar: "معبد طاوي ملون بلوحات جدارية ومسرح أوبرا وقاعات لإله المدينة وقضاة العالم السفلي."
      }
    },
    {
      id: "qingxu-temple", zh: "清虚观", kind: "temple", palette: "clay", hours: 1, ticket: "¥30", photos: [], photosPending: true,
      name: { en: "Qingxu Temple", es: "Templo Qingxu", ja: "清虚観", ko: "칭쉬관", fr: "Temple Qingxu", de: "Qingxu-Tempel", ru: "Храм Цинсюй", ar: "معبد تشينغشو" },
      blurb: {
        en: "A Yuan-dynasty Taoist temple in the old town, now a museum of Pingyao's stone carvings and Buddhist statues.",
        es: "Un templo taoísta de la dinastía Yuan en el casco antiguo, hoy museo de tallas de piedra y estatuas budistas de Pingyao.",
        ja: "旧市街の元代道教寺院。現在は平遥の石刻と仏像の博物館です。",
        ko: "옛 거리의 원나라 도교 사원. 지금은 핑야오 석각과 불상 박물관입니다.",
        fr: "Un temple taoïste Yuan dans la vieille ville, aujourd'hui musée des sculptures et statues bouddhistes de Pingyao.",
        de: "Ein taoistischer Tempel der Yuan-Zeit in der Altstadt, heute Museum für Steinschnitzereien und Buddhastatuen.",
        ru: "Даосский храм эпохи Юань в старом городе, ныне музей каменной резьбы и буддийских статуй Пинъяо.",
        ar: "معبد طاوي من عهد يوان في البلدة القديمة، أصبح متحفاً للنقوش الحجرية والتماثيل البوذية في بينغياو."
      }
    },
    {
      id: "youjian-pingyao", zh: "又见平遥剧场", kind: "palace", palette: "dusk", hours: 2, ticket: "¥238", photos: [], photosPending: true,
      name: { en: "See Pingyao Again Theatre", es: "Teatro See Pingyao Again", ja: "又見平遥劇場", ko: "유견평요 극장", fr: "Théâtre See Pingyao Again", de: "See Pingyao Again Theater", ru: "Театр «Снова Пинъяо»", ar: "مسرح see pingyao again" },
      blurb: {
        en: "An immersive walk-through theatre telling a Pingyao family story, with moving stages and period sets.",
        es: "Un teatro inmersivo que recorre la historia de una familia de Pingyao, con escenarios móviles y decorados de época.",
        ja: "平遥の家族の物語を描く没入型劇場。移動する舞台と時代装置があります。",
        ko: "핑야오 가족 이야기를 담은 몰입형 극장. 움직이는 무대와 시대 세트가 있습니다.",
        fr: "Un théâtre immersif itinérant racontant l'histoire d'une famille de Pingyao, avec scènes mobiles et décors d'époque.",
        de: "Ein immersives Durchwanderungstheater über eine Pingyao-Familie mit beweglichen Bühnen und historischen Kulissen.",
        ru: "Иммерсивный театр-прогулка об истории семьи из Пинъяо с движущимися сценами и историческими декорациями.",
        ar: "مسرح غامر للتجول يحكي قصة عائلة من بينغياو بمسارح متحركة وديكورات تاريخية."
      }
    }
  );

  city.route = [
    { stops: [
      { id: "pingyao-wall", hours: 2, transport: "walk" },
      { id: "rishengchang", hours: 1.5, transport: "walk" },
      { id: "ming-qing-street", hours: 1.5, transport: "walk" }
    ] },
    { stops: [
      { id: "pingyao-county-office", hours: 1.5, transport: "walk" },
      { id: "pingyao-confucian-temple", hours: 1, transport: "walk" },
      { id: "pingyao-chenghuang", hours: 1, transport: "walk" },
      { id: "qingxu-temple", hours: 1, transport: "walk" }
    ] },
    { stops: [
      { id: "shuanglin-temple", hours: 2, transport: "taxi" },
      { id: "zhenguo-temple", hours: 1.5, transport: "taxi" },
      { id: "youjian-pingyao", hours: 2, transport: "taxi" }
    ] }
  ];
})();
