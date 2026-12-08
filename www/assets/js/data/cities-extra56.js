/* Pingyao expansion: two attractions and a two-day route. */
(function () {
  "use strict";
  var city = (window.HELLO_CHINA_CITIES && window.HELLO_CHINA_CITIES.cities || []).filter(function (c) {
    return c.id === "pingyao";
  })[0];
  if (!city) return;

  city.attractions.push(
    {
      id: "shuanglin-temple", zh: "双林寺", kind: "temple", palette: "clay", hours: 2, ticket: "¥35", photosPending: true,
      photos: ["/uploads/real/bing-py-shuanglin-1.jpg"], photoCredit: "Bing Images",
      name: { en: "Shuanglin Temple", es: "Templo Shuanglin", ja: "双林寺", ko: "솽린사", fr: "Temple Shuanglin", de: "Shuanglin-Tempel", ru: "Храм Шуанлинь", ar: "معبد شوانغلين" },
      blurb: {
        en: "A Ming-Qing temple outside Pingyao famous for its vivid painted clay sculptures of Buddhas and guardians.",
        es: "Un templo Ming-Qing a las afueras de Pingyao, famoso por sus vívidas esculturas de arcilla policromada.",
        ja: "平遥郊外の明・清の寺。彩色された仏像と守護像で知られます。",
        ko: "핑야오 외곽의 명·청 사원. 생생한 채색 소조 불상과 수호상으로 유명합니다.",
        fr: "Un temple Ming-Qing près de Pingyao, célèbre pour ses sculptures en argile polychrome de bouddhas et gardiens.",
        de: "Ein Ming-Qing-Tempel bei Pingyao, berühmt für seine lebendigen bemalten Tonfiguren von Buddhas und Wächtern.",
        ru: "Храм эпох Мин и Цин под Пинъяо, известный яркими расписными глиняными скульптурами будд и стражей.",
        ar: "معبد من عهدي مينغ وتشينغ قرب بينغياو، يشتهر بمنحوتاته الطينية الملونة للبوذا والحراس."
      }
    },
    {
      id: "zhenguo-temple", zh: "镇国寺", kind: "temple", palette: "stone", hours: 1.5, ticket: "¥25", photosPending: true,
      photos: ["/uploads/real/bing-py-zhenguo-1.jpg"], photoCredit: "Bing Images",
      name: { en: "Zhenguo Temple", es: "Templo Zhenguo", ja: "鎮国寺", ko: "전궈사", fr: "Temple Zhenguo", de: "Zhenguo-Tempel", ru: "Храм Чжэньго", ar: "معبد تشنغو" },
      blurb: {
        en: "A quiet Buddhist temple with a rare Five Dynasties wooden hall and an ancient brick pagoda.",
        es: "Un tranquilo templo budista con una rara sala de madera de las Cinco Dinastías y una antigua pagoda de ladrillo.",
        ja: "五代の貴重な木造堂と古い煉瓦塔がある静かな仏教寺院。",
        ko: "오대의 희귀한 목조 법당과 오래된 벽돌 탑이 있는 조용한 불교 사원.",
        fr: "Un temple bouddhiste tranquille avec une rare salle en bois des Cinq Dynasties et une ancienne pagode de brique.",
        de: "Ein ruhiger buddhistischer Tempel mit einer seltenen Holzhalle aus den Fünf Dynastien und einer alten Ziegelpagode.",
        ru: "Тихий буддийский храм с редким деревянным залом эпохи Пяти династий и древней кирпичной пагодой.",
        ar: "معبد بوذي هادئ بقاعة خشبية نادرة من عهد الأسر الخمس وباغودا طوب قديمة."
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
      { id: "shuanglin-temple", hours: 2, transport: "taxi" },
      { id: "zhenguo-temple", hours: 1.5, transport: "taxi" }
    ] }
  ];
})();
