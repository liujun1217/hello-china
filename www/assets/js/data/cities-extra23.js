/* Nantong expansion: four attractions and a four-day route. */
(function () {
  "use strict";
  var city = (window.HELLO_CHINA_CITIES && window.HELLO_CHINA_CITIES.cities || []).filter(function (c) {
    return c.id === "nantong";
  })[0];
  if (!city) return;

  city.attractions.push(
    {
      id: "nantong-wildlife-park", zh: "南通森林野生动物园", kind: "park", palette: "jade", hours: 4, ticket: "¥150", photosPending: true,
      photos: ["/uploads/real/bing-nt-wildlife-3.jpg"], photoCredit: "Bing Images",
      name: { en: "Nantong Forest Wildlife Park", es: "Parque de Vida Silvestre de Nantong", ja: "南通森林野生動物園", ko: "난퉁 삼림 야생동물원", fr: "Parc animalier forestier de Nantong", de: "Nantong Wald-Wildpark", ru: "Лесной парк дикой природы Наньтуна", ar: "حديقة نانتونغ للحيوانات البرية" },
      blurb: {
        en: "A drive-through and walking safari park with herbivores, big cats and a petting area, popular with families.",
        es: "Un safari para recorrer en coche o a pie con herbívoros, grandes felinos y una zona de contacto, ideal para familias.",
        ja: "車や徒歩で巡るサファリパーク。草食動物、大型ネコ科、ふれあいエリアがあり、家族連れに人気です。",
        ko: "차량과 도보로 관람하는 사파리 공원. 초식동물, 대형 고양이과, 체험 구역이 있어 가족에게 인기입니다.",
        fr: "Un safari en voiture ou à pied avec herbivores, grands félins et espace de contact, apprécié des familles.",
        de: "Ein Drive-through- und Fußsafari-Park mit Pflanzenfressern, Großkatzen und Streichelbereich, beliebt bei Familien.",
        ru: "Сафари-парк для осмотра на машине и пешком с травоядными, крупными кошками и контактной зоной.",
        ar: "حديقة سفاري بالسيارة سيراً على الأقدام، بآكلات أعشاب وقطط كبيرة ومنطقة تفاعل، مناسبة للعائلات."
      }
    },
    {
      id: "tangzha-ancient-town", zh: "唐闸古镇", kind: "lane", palette: "dusk", hours: 1.5, ticket: "free", photosPending: true,
      photos: ["/uploads/real/bing-nt-tangzha-2.jpg"], photoCredit: "Bing Images",
      name: { en: "Tangzha Ancient Town", es: "Ciudad Antigua de Tangzha", ja: "唐闸古鎮", ko: "탕자 고진", fr: "Vieille ville de Tangzha", de: "Altstadt Tangzha", ru: "Древний город Танчжа", ar: "بلدة تانغتشا القديمة" },
      blurb: {
        en: "A canal-side industrial heritage quarter of red-brick mills, warehouses and restored riverside streets.",
        es: "Un barrio de patrimonio industrial junto al canal con fábricas de ladrillo rojo, almacenes y calles restauradas.",
        ja: "運河沿いの産業遺産地区。赤レンガの工場、倉庫、再整備された川沿いの通りがあります。",
        ko: "운하변 산업 유산 지구. 붉은 벽돌 공장, 창고, 복원된 강변 거리가 있습니다.",
        fr: "Un quartier du patrimoine industriel au bord du canal avec usines en brique rouge, entrepôts et rues restaurées.",
        de: "Ein Industriedenkmalviertel am Kanal mit roten Ziegelfabriken, Lagerhäusern und restaurierten Uferstraßen.",
        ru: "Квартал промышленного наследия у канала с краснокирпичными фабриками, складами и восстановленными улицами.",
        ar: "حي تراث صناعي على القناة بمصانع طوب أحمر ومخازن وشوارع مرممة."
      }
    },
    {
      id: "shuihui-garden", zh: "如皋水绘园", kind: "garden", palette: "jade", hours: 2, ticket: "¥50", photosPending: true,
      photos: ["/uploads/real/bing-nt-shuihui-2.jpg"], photoCredit: "Bing Images",
      name: { en: "Shuihui Garden", es: "Jardín Shuihui", ja: "水絵園", ko: "수이후이 정원", fr: "Jardin Shuihui", de: "Shuihui-Garten", ru: "Сад Шуйхуэй", ar: "حديقة شويوي" },
      blurb: {
        en: "A Ming-Qing garden in Rugao built around water, with pavilions, rockeries and a small opera stage.",
        es: "Un jardín Ming-Qing en Rugao construido alrededor del agua, con pabellones, rocallas y un pequeño escenario de ópera.",
        ja: "如皋にある明・清の水辺の庭園。東屋、築山、小さな演舞台があります。",
        ko: "루가오의 명·청 물 중심 정원. 정자, 기암, 작은 공연 무대가 있습니다.",
        fr: "Un jardin Ming-Qing à Rugao construit autour de l'eau, avec pavillons, rocailles et petite scène d'opéra.",
        de: "Ein Ming-Qing-Garten in Rugao rund um Wasser, mit Pavillons, Felsgrotten und kleiner Opernbühne.",
        ru: "Садово-парковый ансамбль Мин-Цин в Жугао у воды с павильонами, скалами и сценой.",
        ar: "حديقة من عهدي مينغ وتشينغ في روغاو حول الماء، بأجنحة وصخور ومسرح صغير."
      }
    },
    {
      id: "qidong-yuantuojiao", zh: "启东圆陀角", kind: "water", palette: "dusk", hours: 2, ticket: "free", photosPending: true,
      photos: ["/uploads/real/bing-nt-qidong-2.jpg"], photoCredit: "Bing Images",
      name: { en: "Qidong Yuantuojiao", es: "Qidong Yuantuojiao", ja: "啓東円陀角", ko: "치둥 위안투오자오", fr: "Qidong Yuantuojiao", de: "Qidong Yuantuojiao", ru: "Цидун Юаньтοцзяо", ar: "تشيدونغ يوانتووجياو" },
      blurb: {
        en: "The eastern tip of the Yangtze estuary, with coastal lawns, a lighthouse and wide views over the Yellow Sea.",
        es: "El extremo oriental del estuario del Yangtsé, con praderas costeras, un faro y amplias vistas al mar Amarillo.",
        ja: "長江デルタの東端。海辺の芝生、灯台、黄海の広い眺めがあります。",
        ko: "양쯔강 하구의 동쪽 끝. 해안 잔디, 등대, 황해 전망이 있습니다.",
        fr: "La pointe est de l'estuaire du Yangtsé, avec pelouses côtières, phare et larges vues sur la mer Jaune.",
        de: "Die Ostspitze der Yangtse-Mündung mit Küstenrasen, Leuchtturm und weitem Blick auf das Gelbe Meer.",
        ru: "Восточная оконечность устья Янцзы с прибрежными газонами, маяком и видом на Жёлтое море.",
        ar: "الطرف الشرقي لمصب اليانغتسي، بمساحات خضراء ساحلية ومنارة وإطلالات واسعة على البحر الأصفر."
      }
    }
  );

  city.route = [
    { stops: [
      { id: "langshan", hours: 2.5, transport: "taxi" },
      { id: "nantong-museum", hours: 2, transport: "taxi" },
      { id: "haohe-river", hours: 1.5, transport: "walk" }
    ] },
    { stops: [
      { id: "tangzha-ancient-town", hours: 1.5, transport: "taxi" },
      { id: "nantong-wildlife-park", hours: 4, transport: "taxi" }
    ] },
    { stops: [{ id: "shuihui-garden", hours: 2, transport: "taxi" }] },
    { stops: [{ id: "qidong-yuantuojiao", hours: 2, transport: "taxi" }] }
  ];
})();
