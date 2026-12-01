/* 你好中国 · Hello China — 7 travel scenes × 8 phrases.
   Each phrase: id, zh, pinyin, tr {en, es, ja, ko, fr, de, ru, ar}. */
(function () {
  "use strict";

  var SCENES = [
    {
      id: "greetings",
      icon: "👋",
      name: {
        en: "Greetings & courtesy",
        es: "Saludos y cortesía",
        ja: "あいさつと礼儀",
        ko: "인사와 예절",
        fr: "Salutations et politesse",
        de: "Begrüßung & Höflichkeit",
        ru: "Приветствия и вежливость",
        ar: "التحيات والمجاملات"
      },
      desc: {
        en: "The phrases that open every door — and the ones that save you when you're stuck.",
        es: "Las frases que abren todas las puertas y las que te salvan cuando no entiendes nada.",
        ja: "どこでも使える基本のあいさつと、困ったときの一言。",
        ko: "어디서나 통하는 기본 인사와 막혔을 때 써먹는 표현.",
        fr: "Les phrases qui ouvrent toutes les portes — et celles qui vous sauvent quand vous êtes bloqué.",
        de: "Die Sätze, die jede Tür öffnen – und die, die dich retten, wenn du nicht weiterkommst.",
        ru: "Фразы, которые открывают любые двери, и те, что выручают, когда вы застряли.",
        ar: "عبارات تفتح كل الأبواب، وأخرى تنقذك حين لا تفهم شيئًا."
      },
      tip: {
        en: "Chinese doesn't need “please” in every sentence. A smile plus 请问 (qǐng wèn, “excuse me”) is polite enough.",
        es: "El chino no necesita «por favor» en cada frase. Una sonrisa y 请问 (qǐng wèn, «disculpe») bastan.",
        ja: "中国語は毎回「お願いします」を付ける必要はありません。笑顔と 请问（qǐng wèn、「すみません」）で十分です。",
        ko: "중국어는 문장마다 '부탁합니다'를 붙이지 않아도 됩니다. 미소와 请问(qǐng wèn, '실례합니다')면 충분해요.",
        fr: "Le chinois n'a pas besoin de « s'il vous plaît » à chaque phrase. Un sourire et 请问 (qǐng wèn, « excusez-moi ») suffisent.",
        de: "Chinesisch braucht kein „bitte“ in jedem Satz. Ein Lächeln und 请问 (qǐng wèn, „entschuldigen Sie“) reichen.",
        ru: "В китайском не нужно говорить «пожалуйста» в каждой фразе. Улыбки и 请问 (qǐng wèn, «извините») достаточно.",
        ar: "لا تحتاج الصينية إلى كلمة «من فضلك» في كل جملة. ابتسامة مع 请问 (qǐng wèn، «عذرًا») تكفي."
      },
      phrases: [
        {
          id: "s1p1", zh: "你好！", pinyin: "nǐ hǎo",
          tr: {
            en: "Hello!", es: "¡Hola!", ja: "こんにちは！", ko: "안녕하세요!",
            fr: "Bonjour !", de: "Hallo!", ru: "Здравствуйте!", ar: "مرحبًا!"
          }
        },
        {
          id: "s1p2", zh: "谢谢！", pinyin: "xiè xie",
          tr: {
            en: "Thank you!", es: "¡Gracias!", ja: "ありがとうございます！", ko: "감사합니다!",
            fr: "Merci !", de: "Danke!", ru: "Спасибо!", ar: "شكرًا!"
          }
        },
        {
          id: "s1p3", zh: "不客气。", pinyin: "bú kè qi",
          tr: {
            en: "You're welcome.", es: "De nada.", ja: "どういたしまして。", ko: "별말씀을요.",
            fr: "Je vous en prie.", de: "Gern geschehen.", ru: "Не за что.", ar: "على الرحب والسعة."
          }
        },
        {
          id: "s1p4", zh: "对不起。", pinyin: "duì bu qǐ",
          tr: {
            en: "Sorry.", es: "Lo siento.", ja: "すみません。", ko: "죄송합니다.",
            fr: "Désolé.", de: "Entschuldigung.", ru: "Извините.", ar: "آسف."
          }
        },
        {
          id: "s1p5", zh: "不好意思，请问……", pinyin: "bù hǎo yì si, qǐng wèn…",
          tr: {
            en: "Excuse me, may I ask…", es: "Disculpe, ¿me permite preguntar…?", ja: "すみません、お尋ねします…", ko: "실례합니다, 여쭤볼게요…",
            fr: "Excusez-moi, puis-je demander… ?", de: "Entschuldigung, darf ich fragen …?", ru: "Извините, можно спросить…", ar: "عذرًا، هل يمكنني السؤال…"
          }
        },
        {
          id: "s1p6", zh: "再见！", pinyin: "zài jiàn",
          tr: {
            en: "Goodbye!", es: "¡Adiós!", ja: "さようなら！", ko: "안녕히 가세요!",
            fr: "Au revoir !", de: "Auf Wiedersehen!", ru: "До свидания!", ar: "إلى اللقاء!"
          }
        },
        {
          id: "s1p7", zh: "你会说英语吗？", pinyin: "nǐ huì shuō yīng yǔ ma?",
          tr: {
            en: "Do you speak English?", es: "¿Habla inglés?", ja: "英語を話せますか？", ko: "영어 할 줄 아세요?",
            fr: "Parlez-vous anglais ?", de: "Sprechen Sie Englisch?", ru: "Вы говорите по-английски?", ar: "هل تتحدث الإنجليزية؟"
          }
        },
        {
          id: "s1p8", zh: "我听不懂。", pinyin: "wǒ tīng bu dǒng",
          tr: {
            en: "I don't understand.", es: "No entiendo.", ja: "わかりません。", ko: "이해가 안 돼요.",
            fr: "Je ne comprends pas.", de: "Ich verstehe nicht.", ru: "Я не понимаю.", ar: "لا أفهم."
          }
        }
      ]
    },

    {
      id: "money",
      icon: "💳",
      name: {
        en: "Numbers & paying",
        es: "Números y pagos",
        ja: "数字と支払い",
        ko: "숫자와 결제",
        fr: "Nombres et paiement",
        de: "Zahlen & Bezahlen",
        ru: "Числа и оплата",
        ar: "الأرقام والدفع"
      },
      desc: {
        en: "Numbers, prices and the payment apps everyone uses in China.",
        es: "Números, precios y las apps de pago que todos usan en China.",
        ja: "数字・値段・中国でみんなが使う支払いアプリ。",
        ko: "숫자, 가격, 그리고 중국에서 모두 쓰는 결제 앱.",
        fr: "Les nombres, les prix et les applis de paiement que tout le monde utilise en Chine.",
        de: "Zahlen, Preise und die Bezahl-Apps, die in China alle nutzen.",
        ru: "Числа, цены и платёжные приложения, которыми пользуются все в Китае.",
        ar: "الأرقام والأسعار وتطبيقات الدفع التي يستخدمها الجميع في الصين."
      },
      tip: {
        en: "Cash works, but locals pay with WeChat Pay or Alipay. Foreign cards can be linked with a passport.",
        es: "El efectivo se acepta, pero la gente paga con WeChat Pay o Alipay. Puedes vincular tu tarjeta extranjera con el pasaporte.",
        ja: "現金も使えますが、現地の人はWeChatペイかアリペイで支払います。海外のカードもパスポートで登録できます。",
        ko: "현금도 되지만 현지인은 위챗페이나 알리페이로 결제합니다. 외국 카드도 여권으로 등록할 수 있어요.",
        fr: "L'argent liquide est accepté, mais les habitants paient avec WeChat Pay ou Alipay. Une carte étrangère peut être liée avec un passeport.",
        de: "Bargeld wird akzeptiert, aber Einheimische zahlen mit WeChat Pay oder Alipay. Ausländische Karten lassen sich mit dem Reisepass verknüpfen.",
        ru: "Наличные принимают, но местные платят через WeChat Pay или Alipay. Иностранную карту можно привязать по паспорту.",
        ar: "النقد مقبول، لكن السكان يدفعون عبر WeChat Pay أو Alipay. يمكن ربط البطاقة الأجنبية بجواز السفر."
      },
      phrases: [
        {
          id: "s2p1", zh: "多少钱？", pinyin: "duō shao qián?",
          tr: {
            en: "How much is it?", es: "¿Cuánto cuesta?", ja: "いくらですか？", ko: "얼마예요?",
            fr: "Combien ça coûte ?", de: "Wie viel kostet das?", ru: "Сколько стоит?", ar: "كم السعر؟"
          }
        },
        {
          id: "s2p2", zh: "太贵了。", pinyin: "tài guì le",
          tr: {
            en: "That's too expensive.", es: "Es demasiado caro.", ja: "高すぎます。", ko: "너무 비싸요.",
            fr: "C'est trop cher.", de: "Das ist zu teuer.", ru: "Слишком дорого.", ar: "هذا غالٍ جدًا."
          }
        },
        {
          id: "s2p3", zh: "可以便宜一点吗？", pinyin: "kě yǐ pián yi yì diǎn ma?",
          tr: {
            en: "Can you make it a bit cheaper?", es: "¿Puede bajar un poco el precio?", ja: "少し安くしてもらえますか？", ko: "조금 깎아 주실 수 있나요?",
            fr: "Pouvez-vous baisser un peu le prix ?", de: "Können Sie es etwas billiger machen?", ru: "Можно немного дешевле?", ar: "هل يمكن تخفيض السعر قليلًا؟"
          }
        },
        {
          id: "s2p4", zh: "可以刷卡吗？", pinyin: "kě yǐ shuā kǎ ma?",
          tr: {
            en: "Can I pay by card?", es: "¿Puedo pagar con tarjeta?", ja: "カードで払えますか？", ko: "카드로 결제할 수 있나요?",
            fr: "Je peux payer par carte ?", de: "Kann ich mit Karte zahlen?", ru: "Можно оплатить картой?", ar: "هل يمكنني الدفع بالبطاقة؟"
          }
        },
        {
          id: "s2p5", zh: "可以用微信支付吗？", pinyin: "kě yǐ yòng wēi xìn zhī fù ma?",
          tr: {
            en: "Can I use WeChat Pay?", es: "¿Puedo pagar con WeChat Pay?", ja: "WeChatペイは使えますか？", ko: "위챗페이로 결제할 수 있나요?",
            fr: "Je peux payer avec WeChat Pay ?", de: "Kann ich mit WeChat Pay bezahlen?", ru: "Можно оплатить через WeChat Pay?", ar: "هل يمكنني الدفع عبر WeChat Pay؟"
          }
        },
        {
          id: "s2p6", zh: "我买这个。", pinyin: "wǒ mǎi zhè ge",
          tr: {
            en: "I'll take this one.", es: "Quiero este.", ja: "これをください。", ko: "이걸로 주세요.",
            fr: "Je prends celui-ci.", de: "Ich nehme das hier.", ru: "Я возьму это.", ar: "أريد هذا."
          }
        },
        {
          id: "s2p7", zh: "请给我发票。", pinyin: "qǐng gěi wǒ fā piào",
          tr: {
            en: "Could I have a receipt?", es: "¿Me da un recibo?", ja: "領収書をください。", ko: "영수증 주세요.",
            fr: "Un reçu, s'il vous plaît.", de: "Könnte ich eine Quittung bekommen?", ru: "Дайте, пожалуйста, чек.", ar: "أعطني فاتورة، من فضلك."
          }
        },
        {
          id: "s2p8", zh: "不用找了。", pinyin: "bú yòng zhǎo le",
          tr: {
            en: "Keep the change.", es: "Quédese con el cambio.", ja: "お釣りは結構です。", ko: "거스름돈은 됐습니다.",
            fr: "Gardez la monnaie.", de: "Stimmt so.", ru: "Сдачу оставьте себе.", ar: "احتفظ بالباقي."
          }
        }
      ]
    },

    {
      id: "transport",
      icon: "🚇",
      name: {
        en: "Getting around",
        es: "Transporte",
        ja: "交通・移動",
        ko: "교통·이동",
        fr: "Se déplacer",
        de: "Unterwegs",
        ru: "Транспорт",
        ar: "التنقل والمواصلات"
      },
      desc: {
        en: "Airport, subway, taxi — say where you're going and know what it costs.",
        es: "Aeropuerto, metro, taxi: di adónde vas y cuánto cuesta.",
        ja: "空港・地下鉄・タクシー。行き先を伝えて、料金も確認。",
        ko: "공항, 지하철, 택시 — 목적지를 말하고 요금도 확인하세요.",
        fr: "Aéroport, métro, taxi : dites où vous allez et combien ça coûte.",
        de: "Flughafen, U-Bahn, Taxi – sag, wohin du willst, und was es kostet.",
        ru: "Аэропорт, метро, такси — скажите, куда едете, и сколько это стоит.",
        ar: "المطار والمترو وسيارة الأجرة: قل إلى أين تريد وكم التكلفة."
      },
      tip: {
        en: "Show the driver the address in Chinese characters — pronunciation alone often isn't enough.",
        es: "Muéstrale al conductor la dirección en caracteres chinos: la pronunciación no siempre basta.",
        ja: "運転手には住所を漢字で見せましょう。発音だけでは通じないことがあります。",
        ko: "기사에게 주소를 한자로 보여 주세요. 발음만으로는 통하지 않을 때가 많아요.",
        fr: "Montrez l'adresse en caractères chinois au chauffeur : la prononciation ne suffit souvent pas.",
        de: "Zeig dem Fahrer die Adresse in chinesischen Schriftzeichen – die Aussprache allein reicht oft nicht.",
        ru: "Покажите водителю адрес иероглифами: одного произношения часто недостаточно.",
        ar: "أظهر العنوان للسائق بالحروف الصينية، فالنطق وحده لا يكفي غالبًا."
      },
      phrases: [
        {
          id: "s3p1", zh: "请问地铁站怎么走？", pinyin: "qǐng wèn dì tiě zhàn zěn me zǒu?",
          tr: {
            en: "How do I get to the subway station?", es: "¿Cómo llego a la estación de metro?", ja: "地下鉄の駅はどう行けばいいですか？", ko: "지하철역은 어떻게 가나요?",
            fr: "Comment aller à la station de métro ?", de: "Wie komme ich zur U-Bahn-Station?", ru: "Как пройти к метро?", ar: "كيف أصل إلى محطة المترو؟"
          }
        },
        {
          id: "s3p2", zh: "我要去机场。", pinyin: "wǒ yào qù jī chǎng",
          tr: {
            en: "I'd like to go to the airport.", es: "Quiero ir al aeropuerto.", ja: "空港に行きたいです。", ko: "공항에 가고 싶어요.",
            fr: "Je voudrais aller à l'aéroport.", de: "Ich möchte zum Flughafen.", ru: "Мне нужно в аэропорт.", ar: "أريد الذهاب إلى المطار."
          }
        },
        {
          id: "s3p3", zh: "请带我去这个地址。", pinyin: "qǐng dài wǒ qù zhè ge dì zhǐ",
          tr: {
            en: "Please take me to this address.", es: "Lléveme a esta dirección, por favor.", ja: "この住所までお願いします。", ko: "이 주소로 가 주세요.",
            fr: "Emmenez-moi à cette adresse, s'il vous plaît.", de: "Bitte bringen Sie mich zu dieser Adresse.", ru: "Отвезите меня по этому адресу, пожалуйста.", ar: "خذني إلى هذا العنوان، من فضلك."
          }
        },
        {
          id: "s3p4", zh: "到那里要多久？", pinyin: "dào nà lǐ yào duō jiǔ?",
          tr: {
            en: "How long does it take to get there?", es: "¿Cuánto se tarda en llegar?", ja: "そこまでどのくらいかかりますか？", ko: "거기까지 얼마나 걸리나요?",
            fr: "Combien de temps faut-il pour y aller ?", de: "Wie lange dauert es bis dorthin?", ru: "Сколько времени туда ехать?", ar: "كم يستغرق الوصول إلى هناك؟"
          }
        },
        {
          id: "s3p5", zh: "我要买一张票。", pinyin: "wǒ yào mǎi yì zhāng piào",
          tr: {
            en: "One ticket, please.", es: "Un billete, por favor.", ja: "切符を一枚ください。", ko: "표 한 장 주세요.",
            fr: "Un billet, s'il vous plaît.", de: "Eine Fahrkarte, bitte.", ru: "Один билет, пожалуйста.", ar: "تذكرة واحدة، من فضلك."
          }
        },
        {
          id: "s3p6", zh: "请在这里停车。", pinyin: "qǐng zài zhè lǐ tíng chē",
          tr: {
            en: "Please stop here.", es: "Pare aquí, por favor.", ja: "ここで止めてください。", ko: "여기서 세워 주세요.",
            fr: "Arrêtez-vous ici, s'il vous plaît.", de: "Bitte halten Sie hier.", ru: "Остановите здесь, пожалуйста.", ar: "توقف هنا، من فضلك."
          }
        },
        {
          id: "s3p7", zh: "这趟车到……吗？", pinyin: "zhè tàng chē dào … ma?",
          tr: {
            en: "Does this bus/train go to…?", es: "¿Este autobús/tren va a…?", ja: "この電車・バスは…に行きますか？", ko: "이 차가 …에 가나요?",
            fr: "Ce bus/train va-t-il à… ?", de: "Fährt dieser Bus/Zug nach …?", ru: "Этот автобус/поезд идёт до…?", ar: "هل يذهب هذا الباص/القطار إلى…؟"
          }
        },
        {
          id: "s3p8", zh: "我坐错车了。", pinyin: "wǒ zuò cuò chē le",
          tr: {
            en: "I'm on the wrong bus/train.", es: "Me he equivocado de autobús/tren.", ja: "乗り間違えました。", ko: "차를 잘못 탔어요.",
            fr: "Je me suis trompé de bus/train.", de: "Ich habe den falschen Bus/Zug genommen.", ru: "Я сел не в тот автобус/поезд.", ar: "لقد ركبت الحافلة/القطار الخطأ."
          }
        }
      ]
    },

    {
      id: "food",
      icon: "🥢",
      name: {
        en: "Food & dining",
        es: "Comida y restaurantes",
        ja: "食事・レストラン",
        ko: "식사와 주문",
        fr: "Restauration",
        de: "Essen & Restaurant",
        ru: "Еда и рестораны",
        ar: "الطعام والمطاعم"
      },
      desc: {
        en: "Order what you want, skip what you can't eat, and get the bill.",
        es: "Pide lo que quieres, evita lo que no puedes comer y pide la cuenta.",
        ja: "食べたいものを頼み、苦手なものを避け、最後はお会計。",
        ko: "원하는 걸 주문하고, 못 먹는 건 피하고, 계산까지.",
        fr: "Commandez ce que vous voulez, évitez ce que vous ne mangez pas, et demandez l'addition.",
        de: "Bestelle, was du willst, lasse weg, was du nicht isst, und zahle am Ende.",
        ru: "Закажите то, что хотите, исключите то, что нельзя, и попросите счёт.",
        ar: "اطلب ما تشتهيه، وتجنّب ما لا تستطيع تناوله، ثم اطلب الحساب."
      },
      tip: {
        en: "Say 不要辣 (bú yào là) before ordering — “spicy” in China is often hotter than you expect.",
        es: "Di 不要辣 (bú yào là) antes de pedir: el «picante» en China suele ser más fuerte de lo que crees.",
        ja: "注文前に 不要辣（bú yào là）と伝えましょう。中国の「辛い」は想像以上です。",
        ko: "주문 전에 不要辣(bú yào là)라고 말하세요. 중국의 '매운맛'은 생각보다 훨씬 강해요.",
        fr: "Dites 不要辣 (bú yào là) avant de commander : en Chine, « épicé » est souvent plus fort que prévu.",
        de: "Sag vor der Bestellung 不要辣 (bú yào là) – „scharf“ ist in China oft schärfer als erwartet.",
        ru: "Скажите 不要辣 (bú yào là) до заказа: «острое» в Китае часто острее, чем кажется.",
        ar: "قل 不要辣 (bú yào là) قبل الطلب، فالحار في الصين أقوى مما تتوقع."
      },
      phrases: [
        {
          id: "s4p1", zh: "请给我菜单。", pinyin: "qǐng gěi wǒ cài dān",
          tr: {
            en: "Could I see the menu?", es: "¿Me trae el menú?", ja: "メニューをください。", ko: "메뉴판 주세요.",
            fr: "La carte, s'il vous plaît.", de: "Die Speisekarte, bitte.", ru: "Дайте, пожалуйста, меню.", ar: "أعطني قائمة الطعام، من فضلك."
          }
        },
        {
          id: "s4p2", zh: "我要这个。", pinyin: "wǒ yào zhè ge",
          tr: {
            en: "I'll have this.", es: "Quiero esto.", ja: "これをください。", ko: "이걸로 주세요.",
            fr: "Je prends ça.", de: "Ich nehme das.", ru: "Я буду это.", ar: "سآخذ هذا."
          }
        },
        {
          id: "s4p3", zh: "不要辣。", pinyin: "bú yào là",
          tr: {
            en: "Not spicy, please.", es: "Sin picante, por favor.", ja: "辛くしないでください。", ko: "맵지 않게 해 주세요.",
            fr: "Pas épicé, s'il vous plaît.", de: "Bitte nicht scharf.", ru: "Не остро, пожалуйста.", ar: "بدون فلفل حار، من فضلك."
          }
        },
        {
          id: "s4p4", zh: "我不吃猪肉。", pinyin: "wǒ bù chī zhū ròu",
          tr: {
            en: "I don't eat pork.", es: "No como cerdo.", ja: "豚肉は食べません。", ko: "돼지고기는 안 먹어요.",
            fr: "Je ne mange pas de porc.", de: "Ich esse kein Schweinefleisch.", ru: "Я не ем свинину.", ar: "لا آكل لحم الخنزير."
          }
        },
        {
          id: "s4p5", zh: "有素食吗？", pinyin: "yǒu sù shí ma?",
          tr: {
            en: "Do you have vegetarian options?", es: "¿Tienen opciones vegetarianas?", ja: "ベジタリアン料理はありますか？", ko: "채식 메뉴가 있나요?",
            fr: "Avez-vous des plats végétariens ?", de: "Haben Sie vegetarische Gerichte?", ru: "У вас есть вегетарианские блюда?", ar: "هل لديكم أطباق نباتية؟"
          }
        },
        {
          id: "s4p6", zh: "请给我一杯水。", pinyin: "qǐng gěi wǒ yì bēi shuǐ",
          tr: {
            en: "A glass of water, please.", es: "Un vaso de agua, por favor.", ja: "お水を一杯ください。", ko: "물 한 잔 주세요.",
            fr: "Un verre d'eau, s'il vous plaît.", de: "Ein Glas Wasser, bitte.", ru: "Стакан воды, пожалуйста.", ar: "كأس ماء، من فضلك."
          }
        },
        {
          id: "s4p7", zh: "太好吃了！", pinyin: "tài hǎo chī le!",
          tr: {
            en: "It's delicious!", es: "¡Está delicioso!", ja: "とてもおいしいです！", ko: "정말 맛있어요!",
            fr: "C'est délicieux !", de: "Das ist köstlich!", ru: "Очень вкусно!", ar: "إنه لذيذ جدًا!"
          }
        },
        {
          id: "s4p8", zh: "买单。", pinyin: "mǎi dān",
          tr: {
            en: "The bill, please.", es: "La cuenta, por favor.", ja: "お会計をお願いします。", ko: "계산해 주세요.",
            fr: "L'addition, s'il vous plaît.", de: "Die Rechnung, bitte.", ru: "Счёт, пожалуйста.", ar: "الحساب، من فضلك."
          }
        }
      ]
    },

    {
      id: "shopping",
      icon: "🛍️",
      name: {
        en: "Shopping",
        es: "Compras",
        ja: "買い物",
        ko: "쇼핑",
        fr: "Achats",
        de: "Einkaufen",
        ru: "Покупки",
        ar: "التسوق"
      },
      desc: {
        en: "Try things on, ask for sizes, and haggle a little.",
        es: "Pruébate ropa, pide tallas y regatea un poco.",
        ja: "試着して、サイズを聞いて、少し値切ってみる。",
        ko: "입어 보고, 사이즈를 묻고, 조금 흥정해 보세요.",
        fr: "Essayez, demandez les tailles et marchandez un peu.",
        de: "Anprobieren, nach Größen fragen und ein bisschen feilschen.",
        ru: "Примерьте, спросите размер и немного поторгуйтесь.",
        ar: "جرّب الملابس، واسأل عن المقاسات، وفاوض قليلًا."
      },
      tip: {
        en: "Markets expect a little bargaining; malls don't. Ask politely with 可以便宜一点吗.",
        es: "En los mercados se regatea un poco; en los centros comerciales, no. Pregunta con 可以便宜一点吗.",
        ja: "市場では少し値切るのが普通ですが、モールでは値切りません。可以便宜一点吗 と丁寧に聞きましょう。",
        ko: "시장에서는 약간 흥정하는 게 보통이지만 몰에서는 하지 않아요. 可以便宜一点吗라고 정중히 물어보세요.",
        fr: "On marchande un peu sur les marchés, pas dans les centres commerciaux. Demandez avec 可以便宜一点吗.",
        de: "Auf Märkten wird ein wenig gefeilscht, im Einkaufszentrum nicht. Frag höflich mit 可以便宜一点吗.",
        ru: "На рынках немного торгуются, в торговых центрах — нет. Спросите вежливо: 可以便宜一点吗.",
        ar: "في الأسواق يمكن التفاوض قليلًا، أما في المولات فلا. اسأل بلطف: 可以便宜一点吗."
      },
      phrases: [
        {
          id: "s5p1", zh: "我可以试一下吗？", pinyin: "wǒ kě yǐ shì yí xià ma?",
          tr: {
            en: "Can I try it on?", es: "¿Puedo probármelo?", ja: "試着してもいいですか？", ko: "입어 봐도 될까요?",
            fr: "Je peux essayer ?", de: "Kann ich das anprobieren?", ru: "Можно примерить?", ar: "هل يمكنني تجربته؟"
          }
        },
        {
          id: "s5p2", zh: "有大一号的吗？", pinyin: "yǒu dà yí hào de ma?",
          tr: {
            en: "Do you have a bigger size?", es: "¿Tiene una talla más grande?", ja: "もう一つ大きいサイズはありますか？", ko: "한 사이즈 큰 거 있나요?",
            fr: "Vous avez une taille au-dessus ?", de: "Haben Sie eine Nummer größer?", ru: "Есть размер побольше?", ar: "هل لديكم مقاس أكبر؟"
          }
        },
        {
          id: "s5p3", zh: "有别的颜色吗？", pinyin: "yǒu bié de yán sè ma?",
          tr: {
            en: "Do you have other colors?", es: "¿Tiene otros colores?", ja: "他の色はありますか？", ko: "다른 색상 있나요?",
            fr: "Vous avez d'autres couleurs ?", de: "Haben Sie andere Farben?", ru: "Есть другие цвета?", ar: "هل لديكم ألوان أخرى؟"
          }
        },
        {
          id: "s5p4", zh: "我只是看看。", pinyin: "wǒ zhǐ shì kàn kan",
          tr: {
            en: "I'm just looking.", es: "Solo estoy mirando.", ja: "見ているだけです。", ko: "그냥 구경하는 거예요.",
            fr: "Je regarde seulement.", de: "Ich schaue mich nur um.", ru: "Я просто смотрю.", ar: "أنا أتفرج فقط."
          }
        },
        {
          id: "s5p5", zh: "这个多少钱？", pinyin: "zhè ge duō shao qián?",
          tr: {
            en: "How much is this?", es: "¿Cuánto cuesta esto?", ja: "これはいくらですか？", ko: "이거 얼마예요?",
            fr: "Combien coûte celui-ci ?", de: "Wie viel kostet das?", ru: "Сколько это стоит?", ar: "كم سعر هذا؟"
          }
        },
        {
          id: "s5p6", zh: "可以退税吗？", pinyin: "kě yǐ tuì shuì ma?",
          tr: {
            en: "Can I get a tax refund?", es: "¿Puedo pedir la devolución de impuestos?", ja: "免税手続きはできますか？", ko: "세금 환급 받을 수 있나요?",
            fr: "Je peux demander la détaxe ?", de: "Kann ich mir die Steuer erstatten lassen?", ru: "Можно оформить tax free?", ar: "هل يمكنني استرداد الضريبة؟"
          }
        },
        {
          id: "s5p7", zh: "请帮我包起来。", pinyin: "qǐng bāng wǒ bāo qǐ lái",
          tr: {
            en: "Please wrap it up.", es: "¿Me lo envuelve, por favor?", ja: "包んでください。", ko: "포장해 주세요.",
            fr: "Emballé, s'il vous plaît.", de: "Bitte einpacken.", ru: "Заверните, пожалуйста.", ar: "غلّفه، من فضلك."
          }
        },
        {
          id: "s5p8", zh: "我要退货。", pinyin: "wǒ yào tuì huò",
          tr: {
            en: "I'd like to return this.", es: "Quiero devolver esto.", ja: "返品したいです。", ko: "반품하고 싶어요.",
            fr: "Je voudrais le retourner.", de: "Ich möchte das zurückgeben.", ru: "Я хочу вернуть это.", ar: "أريد إرجاع هذا."
          }
        }
      ]
    },

    {
      id: "hotel",
      icon: "🏨",
      name: {
        en: "Hotel",
        es: "Hotel",
        ja: "ホテル",
        ko: "호텔",
        fr: "Hôtel",
        de: "Hotel",
        ru: "Отель",
        ar: "الفندق"
      },
      desc: {
        en: "Check in, connect to Wi-Fi, and sort out the room.",
        es: "Haz el check-in, conéctate al Wi-Fi y resuelve lo de la habitación.",
        ja: "チェックインして、Wi-Fiにつないで、部屋のことを伝える。",
        ko: "체크인하고, 와이파이를 연결하고, 방 문제를 해결하세요.",
        fr: "Enregistrez-vous, connectez-vous au Wi-Fi et réglez les soucis de chambre.",
        de: "Einchecken, WLAN verbinden und Zimmerprobleme klären.",
        ru: "Заселитесь, подключитесь к Wi-Fi и решите вопросы по номеру.",
        ar: "سجّل الدخول، واتصل بالواي فاي، وعالج أمور الغرفة."
      },
      tip: {
        en: "Hotels must register foreign guests, so have your passport ready at check-in.",
        es: "Los hoteles deben registrar a los huéspedes extranjeros: ten el pasaporte a mano al hacer el check-in.",
        ja: "ホテルは外国人宿泊者の登録が必要です。チェックイン時にパスポートを用意しましょう。",
        ko: "호텔은 외국인 투숙객을 등록해야 합니다. 체크인할 때 여권을 준비하세요.",
        fr: "Les hôtels doivent enregistrer les clients étrangers : gardez votre passeport à portée de main.",
        de: "Hotels müssen ausländische Gäste registrieren – halte beim Check-in deinen Reisepass bereit.",
        ru: "Отели обязаны регистрировать иностранных гостей, поэтому держите паспорт под рукой.",
        ar: "يجب على الفنادق تسجيل الضيوف الأجانب، لذا أبقِ جواز سفرك جاهزًا عند تسجيل الدخول."
      },
      phrases: [
        {
          id: "s6p1", zh: "我有预订。", pinyin: "wǒ yǒu yù dìng",
          tr: {
            en: "I have a reservation.", es: "Tengo una reserva.", ja: "予約しています。", ko: "예약했습니다.",
            fr: "J'ai une réservation.", de: "Ich habe reserviert.", ru: "У меня есть бронь.", ar: "لدي حجز."
          }
        },
        {
          id: "s6p2", zh: "我要办理入住。", pinyin: "wǒ yào bàn lǐ rù zhù",
          tr: {
            en: "I'd like to check in.", es: "Quiero hacer el check-in.", ja: "チェックインをお願いします。", ko: "체크인하고 싶어요.",
            fr: "Je voudrais m'enregistrer.", de: "Ich möchte einchecken.", ru: "Я хочу заселиться.", ar: "أريد تسجيل الدخول."
          }
        },
        {
          id: "s6p3", zh: "Wi-Fi 密码是多少？", pinyin: "Wi-Fi mì mǎ shì duō shao?",
          tr: {
            en: "What's the Wi-Fi password?", es: "¿Cuál es la contraseña del Wi-Fi?", ja: "Wi-Fiのパスワードは何ですか？", ko: "와이파이 비밀번호가 뭐예요?",
            fr: "Quel est le mot de passe du Wi-Fi ?", de: "Wie lautet das WLAN-Passwort?", ru: "Какой пароль от Wi-Fi?", ar: "ما كلمة سر الواي فاي؟"
          }
        },
        {
          id: "s6p4", zh: "房间里有热水吗？", pinyin: "fáng jiān lǐ yǒu rè shuǐ ma?",
          tr: {
            en: "Is there hot water in the room?", es: "¿Hay agua caliente en la habitación?", ja: "部屋にお湯はありますか？", ko: "방에 뜨거운 물이 있나요?",
            fr: "Y a-t-il de l'eau chaude dans la chambre ?", de: "Gibt es heißes Wasser im Zimmer?", ru: "В номере есть горячая вода?", ar: "هل يوجد ماء ساخن في الغرفة؟"
          }
        },
        {
          id: "s6p5", zh: "空调坏了。", pinyin: "kōng tiáo huài le",
          tr: {
            en: "The air conditioner isn't working.", es: "El aire acondicionado no funciona.", ja: "エアコンが壊れています。", ko: "에어컨이 고장 났어요.",
            fr: "La climatisation ne marche pas.", de: "Die Klimaanlage funktioniert nicht.", ru: "Кондиционер не работает.", ar: "المكيف لا يعمل."
          }
        },
        {
          id: "s6p6", zh: "可以帮我叫一辆出租车吗？", pinyin: "kě yǐ bāng wǒ jiào yí liàng chū zū chē ma?",
          tr: {
            en: "Could you call me a taxi?", es: "¿Puede pedirme un taxi?", ja: "タクシーを呼んでもらえますか？", ko: "택시를 불러 주시겠어요?",
            fr: "Pouvez-vous m'appeler un taxi ?", de: "Können Sie mir ein Taxi rufen?", ru: "Вы можете вызвать мне такси?", ar: "هل يمكنكم طلب سيارة أجرة لي؟"
          }
        },
        {
          id: "s6p7", zh: "我可以寄存行李吗？", pinyin: "wǒ kě yǐ jì cún xíng li ma?",
          tr: {
            en: "Can I leave my luggage here?", es: "¿Puedo dejar el equipaje?", ja: "荷物を預かってもらえますか？", ko: "짐을 맡길 수 있나요?",
            fr: "Je peux laisser mes bagages ?", de: "Kann ich mein Gepäck hier lassen?", ru: "Можно оставить багаж?", ar: "هل يمكنني ترك أمتعتي هنا؟"
          }
        },
        {
          id: "s6p8", zh: "我要退房。", pinyin: "wǒ yào tuì fáng",
          tr: {
            en: "I'd like to check out.", es: "Quiero hacer el check-out.", ja: "チェックアウトをお願いします。", ko: "체크아웃하고 싶어요.",
            fr: "Je voudrais libérer la chambre.", de: "Ich möchte auschecken.", ru: "Я хочу выписаться.", ar: "أريد تسجيل المغادرة."
          }
        }
      ]
    },

    {
      id: "emergency",
      icon: "🆘",
      name: {
        en: "Emergencies",
        es: "Emergencias",
        ja: "緊急時",
        ko: "긴급 상황",
        fr: "Urgences",
        de: "Notfälle",
        ru: "Экстренные случаи",
        ar: "حالات الطوارئ"
      },
      desc: {
        en: "The lines you hope never to use — but should know by heart.",
        es: "Las frases que ojalá nunca uses, pero que deberías saber de memoria.",
        ja: "使うことがないと願いたい、でも覚えておきたい一言。",
        ko: "쓸 일이 없길 바라지만, 꼭 외워 두어야 할 표현.",
        fr: "Les phrases que vous espérez ne jamais utiliser — mais à connaître par cœur.",
        de: "Sätze, die du hoffentlich nie brauchst – die du aber auswendig können solltest.",
        ru: "Фразы, которые, надеемся, не пригодятся, но знать их стоит наизусть.",
        ar: "عبارات تتمنى ألا تحتاجها، لكن يجب أن تحفظها عن ظهر قلب."
      },
      tip: {
        en: "Save 110 (police), 120 (ambulance), 119 (fire). English-speaking operators aren't guaranteed.",
        es: "Guarda 110 (policía), 120 (ambulancia), 119 (bomberos). No siempre hay operadores que hablen inglés.",
        ja: "110（警察）・120（救急）・119（消防）を控えておきましょう。英語対応は保証されません。",
        ko: "110(경찰), 120(구급차), 119(소방)을 저장해 두세요. 영어 통역이 항상 보장되지는 않습니다.",
        fr: "Notez le 110 (police), le 120 (ambulance) et le 119 (pompiers). Les opérateurs anglophones ne sont pas garantis.",
        de: "Speichere 110 (Polizei), 120 (Krankenwagen), 119 (Feuerwehr). Englischsprachige Mitarbeiter sind nicht garantiert.",
        ru: "Запомните 110 (полиция), 120 (скорая), 119 (пожарные). Англоязычный оператор не гарантирован.",
        ar: "احفظ 110 (الشرطة) و120 (الإسعاف) و119 (الإطفاء). لا يُضمن وجود موظف يتحدث الإنجليزية."
      },
      phrases: [
        {
          id: "s7p1", zh: "救命！", pinyin: "jiù mìng!",
          tr: {
            en: "Help!", es: "¡Socorro!", ja: "助けて！", ko: "도와주세요!",
            fr: "Au secours !", de: "Hilfe!", ru: "Помогите!", ar: "النجدة!"
          }
        },
        {
          id: "s7p2", zh: "请叫警察。", pinyin: "qǐng jiào jǐng chá",
          tr: {
            en: "Please call the police.", es: "Llame a la policía, por favor.", ja: "警察を呼んでください。", ko: "경찰을 불러 주세요.",
            fr: "Appelez la police, s'il vous plaît.", de: "Rufen Sie bitte die Polizei.", ru: "Вызовите полицию, пожалуйста.", ar: "اتصل بالشرطة، من فضلك."
          }
        },
        {
          id: "s7p3", zh: "请叫救护车。", pinyin: "qǐng jiào jiù hù chē",
          tr: {
            en: "Please call an ambulance.", es: "Llame a una ambulancia, por favor.", ja: "救急車を呼んでください。", ko: "구급차를 불러 주세요.",
            fr: "Appelez une ambulance, s'il vous plaît.", de: "Rufen Sie bitte einen Krankenwagen.", ru: "Вызовите скорую, пожалуйста.", ar: "اتصل بالإسعاف، من فضلك."
          }
        },
        {
          id: "s7p4", zh: "我生病了。", pinyin: "wǒ shēng bìng le",
          tr: {
            en: "I'm sick.", es: "Estoy enfermo.", ja: "体調が悪いです。", ko: "아파요.",
            fr: "Je suis malade.", de: "Ich bin krank.", ru: "Я заболел.", ar: "أنا مريض."
          }
        },
        {
          id: "s7p5", zh: "我丢了护照。", pinyin: "wǒ diū le hù zhào",
          tr: {
            en: "I lost my passport.", es: "He perdido mi pasaporte.", ja: "パスポートをなくしました。", ko: "여권을 잃어버렸어요.",
            fr: "J'ai perdu mon passeport.", de: "Ich habe meinen Pass verloren.", ru: "Я потерял паспорт.", ar: "لقد فقدت جواز سفري."
          }
        },
        {
          id: "s7p6", zh: "医院在哪里？", pinyin: "yī yuàn zài nǎ lǐ?",
          tr: {
            en: "Where is the hospital?", es: "¿Dónde está el hospital?", ja: "病院はどこですか？", ko: "병원이 어디예요?",
            fr: "Où est l'hôpital ?", de: "Wo ist das Krankenhaus?", ru: "Где находится больница?", ar: "أين المستشفى؟"
          }
        },
        {
          id: "s7p7", zh: "我对花生过敏。", pinyin: "wǒ duì huā shēng guò mǐn",
          tr: {
            en: "I'm allergic to peanuts.", es: "Soy alérgico a los cacahuetes.", ja: "ピーナッツアレルギーがあります。", ko: "땅콩 알레르기가 있어요.",
            fr: "Je suis allergique aux cacahuètes.", de: "Ich bin allergisch gegen Erdnüsse.", ru: "У меня аллергия на арахис.", ar: "لدي حساسية من الفول السوداني."
          }
        },
        {
          id: "s7p8", zh: "请帮帮我。", pinyin: "qǐng bāng bang wǒ",
          tr: {
            en: "Please help me.", es: "Ayúdeme, por favor.", ja: "助けてください。", ko: "좀 도와주세요.",
            fr: "Aidez-moi, s'il vous plaît.", de: "Bitte helfen Sie mir.", ru: "Пожалуйста, помогите мне.", ar: "ساعدني، من فضلك."
          }
        }
      ]
    }
  ];

  window.HELLO_CHINA_DATA = { scenes: SCENES };
})();
