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
