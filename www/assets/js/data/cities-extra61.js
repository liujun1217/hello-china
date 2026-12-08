/* Hefei expansion: two attractions and a two-day route. */
(function () {
  "use strict";
  var city = (window.HELLO_CHINA_CITIES && window.HELLO_CHINA_CITIES.cities || []).filter(function (c) {
    return c.id === "hefei";
  })[0];
  if (!city) return;

  city.attractions.push(
    {
      id: "xiaoyaojin-park", zh: "逍遥津公园", kind: "park", palette: "jade", hours: 1.5, ticket: "free", photosPending: true,
      photos: ["/uploads/real/bing-hf-xiaoyaojin-2.jpg"], photoCredit: "Bing Images",
      name: { en: "Xiaoyaojin Park", es: "Parque Xiaoyaojin", ja: "逍遥津公園", ko: "샤오야오진 공원", fr: "Parc Xiaoyaojin", de: "Xiaoyaojin-Park", ru: "Парк Сяояоцзинь", ar: "حديقة شياوياوجين" },
      blurb: {
        en: "A lakeside park in the old city, with pavilions, a Three Kingdoms battle site and a small zoo.",
        es: "Un parque junto al lago en la ciudad antigua, con pabellones, un sitio de batalla de los Tres Reinos y un pequeño zoo.",
        ja: "旧市街の湖畔公園。東屋、三国志の古戦場、小さな動物園があります。",
        ko: "옛 도시의 호숫가 공원. 정자, 삼국지 전투 유적, 작은 동물원이 있습니다.",
        fr: "Un parc au bord du lac dans la vieille ville, avec pavillons, un site de bataille des Trois Royaumes et un petit zoo.",
        de: "Ein Park am See in der Altstadt mit Pavillons, einer Schlachtstätte der Drei Reiche und einem kleinen Zoo.",
        ru: "Прибрежный парк в старом городе с павильонами, местом битвы Троецарствия и небольшим зоопарком.",
        ar: "حديقة على البحيرة في المدينة القديمة، بأجنحة وموقع معركة الممالك الثلاث وحديقة حيوانات صغيرة."
      }
    },
    {
      id: "chaohu-lake", zh: "巢湖", kind: "water", palette: "mist", hours: 3, ticket: "free", photosPending: true,
      photos: ["/uploads/real/bing-hf-chaohu-1.jpg"], photoCredit: "Bing Images",
      name: { en: "Chaohu Lake", es: "Lago Chaohu", ja: "巣湖", ko: "차오호", fr: "Lac Chaohu", de: "Chaohu-See", ru: "Озеро Чаоху", ar: "بحيرة تشاوهو" },
      blurb: {
        en: "One of China's five largest freshwater lakes, with wetlands, fishing villages and lakeside temples.",
        es: "Uno de los cinco mayores lagos de agua dulce de China, con humedales, pueblos pesqueros y templos ribereños.",
        ja: "中国五大淡水湖の一つ。湿地、漁村、湖畔の寺があります。",
        ko: "중국 5대 담수호 중 하나. 습지, 어촌, 호숫가 사원이 있습니다.",
        fr: "L'un des cinq plus grands lacs d'eau douce de Chine, avec zones humides, villages de pêcheurs et temples.",
        de: "Einer der fünf größten Süßwasserseen Chinas mit Feuchtgebieten, Fischerdörfern und Ufertemplen.",
        ru: "Одно из пяти крупнейших пресноводных озёр Китая с водно-болотными угодьями, рыбацкими деревнями и храмами.",
        ar: "إحدى أكبر خمس بحيرات عذبة في الصين، بمستنقعات وقرى صيادين ومعابد على الضفة."
      }
    }
  );

  city.route = [
    { stops: [
      { id: "baogong-temple", hours: 1.5, transport: "walk" },
      { id: "xiaoyaojin-park", hours: 1.5, transport: "walk" },
      { id: "anhui-museum", hours: 2, transport: "taxi" }
    ] },
    { stops: [
      { id: "sanhe-ancient-town", hours: 2.5, transport: "taxi" },
      { id: "chaohu-lake", hours: 3, transport: "taxi" }
    ] }
  ];
})();
