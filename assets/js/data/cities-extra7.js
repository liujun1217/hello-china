/* Five additional Shanghai attractions. Photos are intentionally left as
   illustrated fallbacks until licensed, location-specific images are supplied. */
(function () {
  "use strict";
  var city = (window.HELLO_CHINA_CITIES && window.HELLO_CHINA_CITIES.cities || []).filter(function (c) {
    return c.id === "shanghai";
  })[0];
  if (!city) return;

  city.attractions.push(
    {
      id: "wukang-road", zh: "武康路", kind: "lane", palette: "jade", hours: 1.5, ticket: "free", photosPending: true, photos: ["/uploads/real/shanghai-wukang-1.jpg"], photoCredit: "User provided",
      name: {
        en: "Wukang Road", es: "Calle Wukang", ja: "武康路", ko: "우캉루",
        fr: "Rue Wukang", de: "Wukang-Straße", ru: "Улица Укан", ar: "شارع ووكانغ"
      },
      blurb: {
        en: "A leafy former French Concession street of 1920s villas, cafés and the famous Wukang Mansion.",
        es: "Una calle arbolada de la antigua concesión francesa con villas de los años 20, cafés y el famoso Edificio Wukang.",
        ja: "旧フランス租界の緑豊かな通り。1920年代の邸宅、カフェ、武康大楼で知られます。",
        ko: "가로수길과 1920년대 저택, 카페, 우캉 빌딩으로 유명한 옛 프랑스 조계 거리.",
        fr: "Une rue arborée de l'ancienne concession française avec des villas des années 1920, des cafés et le célèbre immeuble Wukang.",
        de: "Eine grüne Straße der ehemaligen französischen Konzession mit Villen der 1920er, Cafés und dem berühmten Wukang-Gebäude.",
        ru: "Зелёная улица бывшей Французской концессии с виллами 1920-х, кафе и знаменитым домом Укан.",
        ar: "شارع أخضر في الامتياز الفرنسي السابق بفيلات من عشرينيات القرن الماضي ومقاهٍ ومبنى ووكانغ الشهير."
      }
    },
    {
      id: "tianzifang", zh: "田子坊", kind: "lane", palette: "clay", hours: 1.5, ticket: "free", photosPending: true, photos: ["/uploads/real/shanghai-tianzifang-1.jpg"], photoCredit: "User provided",
      name: {
        en: "Tianzifang", es: "Tianzifang", ja: "田子坊", ko: "톈쯔팡",
        fr: "Tianzifang", de: "Tianzifang", ru: "Тяньцзыфан", ar: "تيانزي فانغ"
      },
      blurb: {
        en: "A maze of shikumen lanes packed with studios, tiny shops, snack stalls and cafés.",
        es: "Un laberinto de callejones shikumen con estudios, tiendas, puestos de comida y cafés.",
        ja: "石庫門の路地が入り組んだエリア。スタジオ、小さな店、屋台、カフェが並びます。",
        ko: "스튜디오, 작은 상점, 간식 노점, 카페가 가득한 스쿠먼 골목의 미로.",
        fr: "Un dédale de ruelles shikumen rempli d'ateliers, de boutiques, de snacks et de cafés.",
        de: "Ein Labyrinth aus Shikumen-Gassen mit Ateliers, kleinen Läden, Imbissen und Cafés.",
        ru: "Лабиринт переулков шикумэнь с мастерскими, магазинчиками, закусочными и кафе.",
        ar: "متاهة من أزقة شيكومين تضم استوديوهات ومتاجر صغيرة وأكشاك طعام ومقاهي."
      }
    },
    {
      id: "shanghai-tower", zh: "上海中心", kind: "skyline", palette: "night", hours: 1.5, ticket: "¥180", photosPending: true, photos: ["/uploads/real/shanghai-tower-1.jpg"], photoCredit: "User provided",
      name: {
        en: "Shanghai Tower", es: "Torre de Shanghái", ja: "上海中心", ko: "상하이 타워",
        fr: "Tour de Shanghai", de: "Shanghai Tower", ru: "Шанхайская башня", ar: "برج شنغهاي"
      },
      blurb: {
        en: "China's tallest building, with a 118th-floor observation deck above the Lujiazui skyline.",
        es: "El edificio más alto de China, con un mirador en la planta 118 sobre el horizonte de Lujiazui.",
        ja: "中国で最も高いビル。118階の展望台から陸家嘴の摩天楼を見渡せます。",
        ko: "중국에서 가장 높은 빌딩. 118층 전망대에서 루자쭈이 스카이라인을 내려다봅니다.",
        fr: "Le plus haut bâtiment de Chine, avec un observatoire au 118e étage au-dessus de Lujiazui.",
        de: "Chinas höchstes Gebäude mit einer Aussichtsplattform im 118. Stock über der Skyline von Lujiazui.",
        ru: "Самое высокое здание Китая с смотровой площадкой на 118-м этаже над Луцзяцзуй.",
        ar: "أعلى مبنى في الصين، مع سطح مراقبة في الطابق 118 يطل على أبراج لوجيازوي."
      }
    },
    {
      id: "zhujiajiao", zh: "朱家角", kind: "water", palette: "jade", hours: 4, ticket: "free", photosPending: true, photos: ["/uploads/real/shanghai-zhujiajiao-1.jpg"], photoCredit: "User provided",
      name: {
        en: "Zhujiajiao", es: "Zhujiajiao", ja: "朱家角", ko: "주자자오",
        fr: "Zhujiajiao", de: "Zhujiajiao", ru: "Чжуцзяцзяо", ar: "تشوجياجياو"
      },
      blurb: {
        en: "A well-preserved canal town of stone bridges, whitewashed houses and slow boat rides, about an hour from the city.",
        es: "Una ciudad de canales bien conservada con puentes de piedra, casas encaladas y paseos en barco, a una hora de la ciudad.",
        ja: "石橋、白壁の家並み、遊覧船が残る保存状態の良い水郷。上海市内から約1時間。",
        ko: "돌다리와 흰 벽의 집, 뱃놀이가 남아 있는 잘 보존된 수향 마을. 시내에서 약 1시간.",
        fr: "Une ville d'eau bien préservée avec ponts de pierre, maisons blanchies et promenades en bateau, à une heure de la ville.",
        de: "Eine gut erhaltene Kanaltstadt mit Steinbrücken, weiß getünchten Häusern und Bootsfahrten, etwa eine Stunde von der Stadt entfernt.",
        ru: "Хорошо сохранившийся канальный городок с каменными мостами, белыми домами и прогулками на лодках, примерно в часе езды.",
        ar: "بلدة قنوات محفوظة جيداً بجسور حجرية وبيوت بيضاء ورحلات قوارب، على بعد نحو ساعة من المدينة."
      }
    },
    {
      id: "shanghai-disneyland", zh: "上海迪士尼乐园", kind: "park", palette: "rose", hours: 8, ticket: "from ¥475", photosPending: true, photos: ["/uploads/real/shanghai-disney-1.jpg"], photoCredit: "User provided",
      name: {
        en: "Shanghai Disneyland", es: "Disneyland de Shanghái", ja: "上海ディズニーランド", ko: "상하이 디즈니랜드",
        fr: "Parc Disneyland de Shanghai", de: "Shanghai Disneyland", ru: "Шанхайский Диснейленд", ar: "ديزني لاند شنغهاي"
      },
      blurb: {
        en: "A full-day theme park built around the Enchanted Storybook Castle, with rides, parades and fireworks.",
        es: "Un parque temático para un día completo alrededor del Castillo Encantado, con atracciones, desfiles y fuegos artificiales.",
        ja: "魔法の物語の城を中心にした1日楽しめるテーマパーク。アトラクション、パレード、花火があります。",
        ko: "마법의 이야기 성을 중심으로 한 하루 코스 테마파크. 놀이기구, 퍼레이드, 불꽃놀이가 있습니다.",
        fr: "Un parc à thème pour une journée entière autour du Château des Contes de Fées, avec attractions, parades et feux d'artifice.",
        de: "Ein ganztägiger Freizeitpark rund um das verzauberte Märchenschloss mit Fahrgeschäften, Paraden und Feuerwerk.",
        ru: "Тематический парк на целый день вокруг Зачарованного замка с аттракционами, парадами и фейерверками.",
        ar: "حديقة موضوعات ليوم كامل حول قلعة الحكايات الساحرة، مع ألعاب وعروض وألعاب نارية."
      }
    }
  );

  city.route = city.route.concat([
    { stops: [
      { id: "wukang-road", hours: 1.5, transport: "walk" },
      { id: "tianzifang", hours: 1.5, transport: "taxi" },
      { id: "shanghai-tower", hours: 1.5, transport: "metro" }
    ] },
    { stops: [{ id: "zhujiajiao", hours: 4, transport: "taxi" }] },
    { stops: [{ id: "shanghai-disneyland", hours: 8, transport: "metro" }] }
  ]);
})();
