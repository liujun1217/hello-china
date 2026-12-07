/* Zhangjiajie expansion: two attractions and a four-day route. */
(function () {
  "use strict";
  var city = (window.HELLO_CHINA_CITIES && window.HELLO_CHINA_CITIES.cities || []).filter(function (c) {
    return c.id === "zhangjiajie";
  })[0];
  if (!city) return;

  city.attractions.push(
    {
      id: "fenghuang-ancient-town", zh: "凤凰古城", kind: "water", palette: "dusk", hours: 5, ticket: "free", photosPending: true,
      photos: ["/uploads/real/bing-zjj-fenghuang-1.jpg"], photoCredit: "Bing Images",
      name: { en: "Fenghuang Ancient Town", es: "Ciudad Antigua de Fenghuang", ja: "鳳凰古城", ko: "펑황 고성", fr: "Vieille ville de Fenghuang", de: "Altstadt Fenghuang", ru: "Древний город Фэнхуан", ar: "بلدة فينغهوانغ القديمة" },
      blurb: {
        en: "A riverside town of stilt houses, stone bridges and lantern-lit lanes, best seen in the evening.",
        es: "Una ciudad ribereña de casas sobre pilotes, puentes de piedra y callejones iluminados, mejor al anochecer.",
        ja: "高床式の家、石橋、提灯の路地が並ぶ川沿いの町。夕方がおすすめです。",
        ko: "수상 가옥, 돌다리, 등불 골목이 있는 강변 마을. 저녁이 좋습니다.",
        fr: "Une ville fluviale de maisons sur pilotis, ponts de pierre et ruelles éclairées, à voir le soir.",
        de: "Eine Flussstadt mit Pfahlhäusern, Steinbrücken und laternenbeleuchteten Gassen, am besten abends.",
        ru: "Прибрежный городок с домами на сваях, каменными мостами и переулками с фонарями; лучше вечером.",
        ar: "بلدة نهرية ببيوت على ركائز وجسور حجرية وأزقة مضاءة بالفوانيس، والأفضل مساءً."
      }
    },
    {
      id: "baofeng-lake", zh: "宝峰湖", kind: "water", palette: "jade", hours: 2, ticket: "¥96", photosPending: true,
      photos: ["/uploads/real/bing-zjj-baofeng-1.jpg"], photoCredit: "Bing Images",
      name: { en: "Baofeng Lake", es: "Lago Baofeng", ja: "宝峰湖", ko: "바오펑호", fr: "Lac Baofeng", de: "Baofeng-See", ru: "Озеро Баофэн", ar: "بحيرة باوفنغ" },
      blurb: {
        en: "A small emerald lake among sandstone peaks, explored by boat with Tujia folk songs echoing across the water.",
        es: "Un pequeño lago esmeralda entre picos de arenisca, explorado en barco con canciones tujia sobre el agua.",
        ja: "砂岩の峰々に囲まれた小さなエメラルドの湖。船で巡り、土家族の歌が響きます。",
        ko: "사암 봉우리에 둘러싸인 작은 에메랄드 호수. 배를 타면 투자족 노래가 울려 퍼집니다.",
        fr: "Un petit lac émeraude parmi les pics de grès, à explorer en bateau au son des chants tujia.",
        de: "Ein kleiner Smaragdsee zwischen Sandsteinspitzen, per Boot mit Tujia-Volksliedern.",
        ru: "Небольшое изумрудное озеро среди песчаниковых пиков; катание на лодке под песни туцзя.",
        ar: "بحيرة زمردية صغيرة بين قمم الحجر الرملي، تُستكشف بالقارب مع أغاني توجيا."
      }
    }
  );

  city.route = [
    { stops: [{ id: "zhangjiajie-forest-park", hours: 6, transport: "taxi" }] },
    { stops: [{ id: "tianmen-mountain", hours: 5, transport: "taxi" }] },
    { stops: [
      { id: "glass-bridge", hours: 2, transport: "taxi" },
      { id: "baofeng-lake", hours: 2, transport: "taxi" }
    ] },
    { stops: [{ id: "fenghuang-ancient-town", hours: 5, transport: "taxi" }] }
  ];
})();
