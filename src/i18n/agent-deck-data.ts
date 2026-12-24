import type { LangCode } from "@/i18n/translations";

export type AgentDeckId = "intro" | "agentA" | "agentB" | "agentC" | "agentD" | "agentE" | "agentF";

export type AgentDeckCardCopy = {
  id: AgentDeckId;
  badge: string;
  name: string;
  role: string;
  speech: string;
};

export type AgentDeckCopy = {
  eyebrow: string;
  heading: string;
  subtitle: string;
  prev: string;
  next: string;
  autoPlay: string;
  pause: string;
  voiceOn: string;
  muted: string;
  speaking: string;
  replay: string;
  nextUpLabel: string;
  roleLabel: string;
  cardOf: (current: number, total: number) => string;
  hint: string;
  ariaDeck: string;
  ariaGoToCard: (index: number, name: string) => string;
  ariaVoiceToggle: (enabled: boolean) => string;
  ariaAutoPlayToggle: (playing: boolean) => string;
  cards: [
    AgentDeckCardCopy,
    AgentDeckCardCopy,
    AgentDeckCardCopy,
    AgentDeckCardCopy,
    AgentDeckCardCopy,
    AgentDeckCardCopy,
    AgentDeckCardCopy,
  ];
};

export const AGENT_DECK_COPY: Record<LangCode, AgentDeckCopy> = {
  en: {
    eyebrow: "THE STRATWISE SPECIALIST TEAM",
    heading: "MEET OUR AI AGENTS",
    subtitle:
      "Swipe or click through to meet the vintage-tech robotic helpers working on your business strategy.",
    prev: "PREV",
    next: "NEXT",
    autoPlay: "AUTO-PLAY",
    pause: "PAUSE",
    voiceOn: "VOICE ON",
    muted: "VOICE MUTED",
    speaking: "Speaking",
    replay: "Replay",
    nextUpLabel: "NEXT UP",
    roleLabel: "ROLE",
    cardOf: (current, total) => `${current} of ${total}`,
    hint: "Swipe, click arrows, or press Left / Right keys",
    ariaDeck: "Interactive deck of Stratwise specialist helpers",
    ariaGoToCard: (i, name) => `Go to card ${i}: ${name}`,
    ariaVoiceToggle: (enabled) => (enabled ? "Mute voice narration" : "Turn on voice narration"),
    ariaAutoPlayToggle: (playing) => (playing ? "Pause auto-play" : "Start auto-play"),
    cards: [
      {
        id: "intro",
        badge: "START HERE - INTRO CARD",
        name: "Introducing Your AI Strategy Team",
        role: "Team Overview",
        speech:
          "Hey! Welcome to Stratwise. I help you get started, and together with six helpers, we walk you through your business step by step.",
      },
      {
        id: "agentA",
        badge: "ACTIVE - AGENT 1 OF 6",
        name: "A. Data & Validation",
        role: "Number & Quality Check",
        speech:
          "Hi! I check your numbers before anyone gives advice. If something looks missing or does not add up, I gently point it out so your plan always starts from clean, honest facts.",
      },
      {
        id: "agentB",
        badge: "ACTIVE - AGENT 2 OF 6",
        name: "B. Market Research",
        role: "Trends & Demand Scan",
        speech:
          "I look outside your shop to see what customers want, how similar businesses are moving, and where fresh demand is growing. That way, your decisions match the real market.",
      },
      {
        id: "agentC",
        badge: "ACTIVE - AGENT 3 OF 6",
        name: "C. Business Analysis",
        role: "Cost & Margin Review",
        speech:
          "I study your sales, costs, and stock side by side. I help you spot what is working well, what is slowing you down, and the real reason profits go up or dip.",
      },
      {
        id: "agentD",
        badge: "ACTIVE - AGENT 4 OF 6",
        name: "D. Prediction",
        role: "90-Day Outlook",
        speech:
          "I map out three simple paths ahead: a good case, a steady middle case, and a careful downside case. I always tell you what assumptions sit behind every estimate.",
      },
      {
        id: "agentE",
        badge: "ACTIVE - AGENT 5 OF 6",
        name: "E. Strategy",
        role: "30/60/90 Action Plan",
        speech:
          "I turn all these findings into practical choices ranked by impact, cost, effort, and time. Then I lay them out in simple 30, 60, and 90-day steps that fit your resources.",
      },
      {
        id: "agentF",
        badge: "ACTIVE - AGENT 6 OF 6",
        name: "F. Risk Review",
        role: "Safety & Approval Check",
        speech:
          "Before anything reaches you, I check for hidden hurdles, cash pressure, and warning signs. And no big financial or business change ever moves forward without your approval.",
      },
    ],
  },
  hi: {
    eyebrow: "अपनी रणनीति टीम से मिलें",
    heading: "आपके छह विशेषज्ञ सहायक, सरल भाषा में",
    subtitle:
      "कार्ड स्वाइप करें और जानें कि हर सहायक आपके आंकड़े कैसे जांचता है, बाजार कैसे समझता है, और आपका अगला कदम सुरक्षित कैसे रखता है।",
    prev: "पिछला",
    next: "अगला",
    autoPlay: "स्वतः चलाएं",
    pause: "रोकें",
    voiceOn: "आवाज चालू",
    muted: "मौन",
    speaking: "बोल रहा है",
    replay: "फिर से सुनें",
    nextUpLabel: "अगला",
    roleLabel: "भूमिका",
    cardOf: (current, total) => `${total} में से ${current}`,
    hint: "स्वाइप करें, तीर दबाएं, या बाएं / दाएं कुंजी उपयोग करें",
    ariaDeck: "स्ट्रैटवाइज के विशेषज्ञ सहायकों के कार्ड",
    ariaGoToCard: (i, name) => `कार्ड ${i} पर जाएं: ${name}`,
    ariaVoiceToggle: (enabled) => (enabled ? "आवाज बंद करें" : "आवाज चालू करें"),
    ariaAutoPlayToggle: (playing) => (playing ? "स्वतः चाल रोकें" : "स्वतः चाल शुरू करें"),
    cards: [
      {
        id: "intro",
        badge: "यहाँ से शुरू करें",
        name: "आपकी स्ट्रैटवाइज टीम",
        role: "छह सहयोगी सहायक, एक साथ काम करते हुए",
        speech:
          "नमस्ते! स्ट्रैटवाइज के छह सहयोगी सहायकों से मिलिए। हम मिलकर आपके व्यापार के आंकड़े पढ़ते हैं, आस-पास की स्थिति देखते हैं, और सब कुछ सरल व सुरक्षित कदमों में बदलते हैं।",
      },
      {
        id: "agentA",
        badge: "सहायक A",
        name: "आंकड़ा जांच सहायक",
        role: "सबसे पहले आपके आंकड़ों की जांच करता है",
        speech:
          "नमस्ते! किसी भी सलाह से पहले मैं आपके आंकड़ों को जांचता हूं। अगर कुछ छूटा हो या मेल न खाता हो, तो मैं उसे साफ तौर पर बताता हूं ताकि योजना सही तथ्यों पर बने।",
      },
      {
        id: "agentB",
        badge: "सहायक B",
        name: "बाजार अध्ययन सहायक",
        role: "रुझान और ग्राहक मांग पर नजर रखता है",
        speech:
          "मैं आपकी दुकान के बाहर देखता हूं कि ग्राहक क्या चाहते हैं, दूसरे व्यापार क्या कर रहे हैं, और नई मांग कहां बढ़ रही है। इससे आपके फैसले बाजार से मेल खाते हैं।",
      },
      {
        id: "agentC",
        badge: "सहायक C",
        name: "व्यापार विश्लेषण सहायक",
        role: "पता लगाता है कि कमाई और खर्च कहां हो रहा है",
        speech:
          "मैं आपकी बिक्री, खर्च और माल को साथ रखकर देखता हूं। इससे यह साफ होता है कि क्या अच्छा चल रहा है, कहां रुकावट है, और मुनाफा बढ़ने या घटने की असली वजह क्या है।",
      },
      {
        id: "agentD",
        badge: "सहायक D",
        name: "पूर्वानुमान सहायक",
        role: "अगले 90 दिनों की संभावित तस्वीर दिखाता है",
        speech:
          "मैं आगे के तीन आसान रास्ते दिखाता हूं: बेहतर स्थिति, सामान्य स्थिति, और सावधानी वाली स्थिति। हर अनुमान के पीछे की मान्यता मैं हमेशा साफ बताता हूं।",
      },
      {
        id: "agentE",
        badge: "सहायक E",
        name: "रणनीति सहायक",
        role: "विचारों को साफ कार्ययोजना में बदलता है",
        speech:
          "मैं सभी जानकारी को प्रभाव, लागत, मेहनत और समय के आधार पर व्यावहारिक विकल्पों में बदलता हूं। फिर उन्हें 30, 60 और 90 दिनों के सरल चरणों में सजाता हूं।",
      },
      {
        id: "agentF",
        badge: "सहायक F",
        name: "जोखिम समीक्षा सहायक",
        role: "कदम उठाने से पहले आपको सुरक्षित रखता है",
        speech:
          "कोई भी सलाह आप तक पहुंचने से पहले मैं छिपी बाधाओं, नकदी के दबाव और चेतावनी संकेतों की जांच करता हूं। आपकी मंजूरी के बिना कोई बड़ा फैसला आगे नहीं बढ़ता।",
      },
    ],
  },
  bn: {
    eyebrow: "আপনার কৌশল দলের সাথে পরিচিত হোন",
    heading: "আপনার ছয়জন বিশেষজ্ঞ সহায়ক, সহজ কথায়",
    subtitle:
      "কার্ডগুলো সোয়াইপ করে দেখুন প্রতিটি সহায়ক কীভাবে আপনার হিসাব যাচাই করে, বাজার বোঝে এবং আপনার পরবর্তী পদক্ষেপ সুরক্ষিত রাখে।",
    prev: "আগের",
    next: "পরের",
    autoPlay: "স্বয়ংক্রিয়",
    pause: "থামান",
    voiceOn: "কণ্ঠ চালু",
    muted: "নীরব",
    speaking: "বলছে",
    replay: "আবার শুনুন",
    nextUpLabel: "পরবর্তী",
    roleLabel: "ভূমিকা",
    cardOf: (current, total) => `${total} এর মধ্যে ${current}`,
    hint: "সোয়াইপ করুন, তীর চিহ্নে ক্লিক করুন, বা বাম / ডান কী চাপুন",
    ariaDeck: "স্ট্র্যাটওয়াইজ বিশেষজ্ঞ সহায়কদের কার্ড",
    ariaGoToCard: (i, name) => `কার্ড ${i}-এ যান: ${name}`,
    ariaVoiceToggle: (enabled) => (enabled ? "কণ্ঠ বন্ধ করুন" : "কণ্ঠ চালু করুন"),
    ariaAutoPlayToggle: (playing) => (playing ? "স্বয়ংক্রিয় চলা থামান" : "স্বয়ংক্রিয় চলা শুরু করুন"),
    cards: [
      {
        id: "intro",
        badge: "এখান থেকে শুরু",
        name: "আপনার স্ট্র্যাটওয়াইজ দল",
        role: "ছয়জন সহায়ক একসাথে কাজ করছে",
        speech:
          "নমস্কার! স্ট্র্যাটওয়াইজের ছয়জন সহায়কের সাথে পরিচিত হোন। আমরা একসাথে আপনার ব্যবসার হিসাব পড়ি, চারপাশের বাজার বুঝি, আর সবকিছু সহজ ও নিরাপদ পদক্ষেপে সাজিয়ে দিই।",
      },
      {
        id: "agentA",
        badge: "সহায়ক A",
        name: "তথ্য যাচাই সহায়ক",
        role: "প্রথমে আপনার হিসাব ভালো করে যাচাই করে",
        speech:
          "নমস্কার! কোনো পরামর্শ দেওয়ার আগে আমি আপনার হিসাবগুলো মিলিয়ে দেখি। কিছু বাদ পড়লে বা অমিল থাকলে আমি সহজভাবে জানিয়ে দিই, যাতে পরিকল্পনা সঠিক তথ্যের ওপর তৈরি হয়।",
      },
      {
        id: "agentB",
        badge: "সহায়ক B",
        name: "বাজার অনুসন্ধান সহায়ক",
        role: "বাজারের ধারা ও ক্রেতার চাহিদা দেখে",
        speech:
          "আমি আপনার দোকানের বাইরে নজর রাখি ক্রেতারা কী চাইছেন, অন্য ব্যবসায়ীরা কী করছেন, আর নতুন চাহিদা কোথায় বাড়ছে। এতে আপনার সিদ্ধান্ত বাজারের সাথে মানিয়ে যায়।",
      },
      {
        id: "agentC",
        badge: "সহায়ক C",
        name: "ব্যবসা বিশ্লেষণ সহায়ক",
        role: "কোথায় লাভ হচ্ছে আর কোথায় খরচ বাড়ছে তা বোঝে",
        speech:
          "আমি আপনার বিক্রি, খরচ ও মজুত পাশাপাশি রেখে দেখি। এতে বোঝা যায় কী ভালো চলছে, কোথায় গতি কমছে, আর লাভ বাড়া বা কমার আসল কারণ কী।",
      },
      {
        id: "agentD",
        badge: "সহায়ক D",
        name: "পূর্বাভাস সহায়ক",
        role: "পরবর্তী ৯০ দিনের সম্ভাব্য ছবি দেখায়",
        speech:
          "আমি সামনের তিনটি সহজ পথ দেখাই: ভালো অবস্থা, স্বাভাবিক অবস্থা, এবং সতর্ক অবস্থা। প্রতিটি হিসাবের পেছনের ধারণাগুলো আমি সবসময় পরিষ্কার করে বলি।",
      },
      {
        id: "agentE",
        badge: "সহায়ক E",
        name: "কৌশল সহায়ক",
        role: "ভাবনাকে স্পষ্ট কর্মপরিকল্পনায় রূপ দেয়",
        speech:
          "আমি সব তথ্যকে প্রভাব, খরচ, পরিশ্রম ও সময়ের ভিত্তিতে কার্যকর বিকল্পে সাজাই। তারপর আপনার সামর্থ্য অনুযায়ী ৩০, ৬০ ও ৯০ দিনের সহজ ধাপে ভাগ করে দিই।",
      },
      {
        id: "agentF",
        badge: "সহায়ক F",
        name: "ঝুঁকি পর্যালোচনা সহায়ক",
        role: "পদক্ষেপ নেওয়ার আগে আপনাকে সুরক্ষিত রাখে",
        speech:
          "কোনো পরামর্শ আপনার কাছে পৌঁছানোর আগে আমি লুকানো বাধা, নগদের চাপ ও সতর্কবার্তা যাচাই করি। আপনার অনুমতি ছাড়া কোনো বড় সিদ্ধান্ত এগিয়ে যায় না।",
      },
    ],
  },
  mr: {
    eyebrow: "तुमच्या धोरण संघाला भेटा",
    heading: "तुमचे सहा तज्ज्ञ मदतनीस, सोप्या भाषेत",
    subtitle:
      "कार्ड स्वाइप करून पहा की प्रत्येक मदतनीस तुमचे आकडे कसे तपासतो, बाजार कसा समजतो आणि तुमचे पुढचे पाऊल सुरक्षित कसे ठेवतो.",
    prev: "मागील",
    next: "पुढील",
    autoPlay: "स्वयंचलित",
    pause: "थांबवा",
    voiceOn: "आवाज सुरू",
    muted: "मौन",
    speaking: "बोलत आहे",
    replay: "पुन्हा ऐका",
    nextUpLabel: "पुढील",
    roleLabel: "भूमिका",
    cardOf: (current, total) => `${total} पैकी ${current}`,
    hint: "स्वाइप करा, बाणांवर क्लिक करा किंवा डावी / उजवी कळ वापरा",
    ariaDeck: "स्ट्रॅटवाइज तज्ज्ञ मदतनीसांचे कार्ड",
    ariaGoToCard: (i, name) => `कार्ड ${i} वर जा: ${name}`,
    ariaVoiceToggle: (enabled) => (enabled ? "आवाज बंद करा" : "आवाज सुरू करा"),
    ariaAutoPlayToggle: (playing) => (playing ? "स्वयंचलित थांबवा" : "स्वयंचलित सुरू करा"),
    cards: [
      {
        id: "intro",
        badge: "येथून सुरू करा",
        name: "तुमचा स्ट्रॅटवाइज संघ",
        role: "सहा मदतनीस एकत्र काम करतात",
        speech:
          "नमस्कार! स्ट्रॅटवाइजच्या सहा मदतनीसांना भेटा. आम्ही एकत्र येऊन तुमच्या व्यवसायाचे आकडे वाचतो, बाजार पाहतो आणि सर्व काही सोप्या व सुरक्षित पायऱ्यांमध्ये मांडतो.",
      },
      {
        id: "agentA",
        badge: "मदतनीस A",
        name: "माहिती तपासणी मदतनीस",
        role: "आधी तुमचे आकडे काळजीपूर्वक तपासतो",
        speech:
          "नमस्कार! कोणताही सल्ला देण्यापूर्वी मी तुमचे आकडे तपासतो. काही माहिती राहिली असेल किंवा जुळत नसेल, तर मी स्पष्ट सांगतो जेणेकरून योजना अचूक तथ्यांवर उभी राहील.",
      },
      {
        id: "agentB",
        badge: "मदतनीस B",
        name: "बाजार अभ्यास मदतनीस",
        role: "कल आणि ग्राहकांच्या गरजांवर लक्ष ठेवतो",
        speech:
          "मी तुमच्या दुकानाबाहेर पाहतो की ग्राहकांना काय हवे आहे, इतर व्यवसाय काय करत आहेत आणि नवी मागणी कुठे वाढत आहे. त्यामुळे तुमचे निर्णय बाजाराला धरून होतात.",
      },
      {
        id: "agentC",
        badge: "मदतनीस C",
        name: "व्यवसाय विश्लेषण मदतनीस",
        role: "नफा कुठे होतो आणि खर्च कुठे वाढतो ते शोधतो",
        speech:
          "मी तुमची विक्री, खर्च आणि साठा एकत्र पाहतो. यातून काय चांगले चालले आहे, कुठे अडथळा आहे आणि नफा वाढण्याचे किंवा कमी होण्याचे खरे कारण काय हे समजते.",
      },
      {
        id: "agentD",
        badge: "मदतनीस D",
        name: "अंदाज मदतनीस",
        role: "पुढील ९० दिवसांचे संभाव्य चित्र दाखवतो",
        speech:
          "मी पुढचे तीन सोपे मार्ग दाखवतो: चांगली स्थिती, सामान्य स्थिती आणि सावध स्थिती. प्रत्येक अंदाजामागील गृहीतके मी नेहमी स्पष्ट ठेवतो.",
      },
      {
        id: "agentE",
        badge: "मदतनीस E",
        name: "धोरण मदतनीस",
        role: "कल्पनांना स्पष्ट कृती आराखड्यात बदलतो",
        speech:
          "मी सर्व माहितीचे परिणाम, खर्च, मेहनत आणि वेळ यांच्या आधारे उपयुक्त पर्यायांमध्ये रूपांतर करतो. मग ते ३०, ६० आणि ९० दिवसांच्या सोप्या टप्प्यांत मांडतो.",
      },
      {
        id: "agentF",
        badge: "मदतनीस F",
        name: "धोका पुनरावलोकन मदतनीस",
        role: "कृती करण्यापूर्वी तुम्हाला सुरक्षित ठेवतो",
        speech:
          "कोणताही सल्ला तुमच्यापर्यंत पोहोचण्यापूर्वी मी लपलेले अडथळे, पैशांचा ताण आणि धोक्याचे संकेत तपासतो. तुमच्या मंजुरीशिवाय कोणताही मोठा निर्णय पुढे जात नाही.",
      },
    ],
  },
  ta: {
    eyebrow: "உங்கள் உத்தி குழுவைச் சந்தியுங்கள்",
    heading: "உங்கள் ஆறு நிபுணர் உதவியாளர்கள், எளிய மொழியில்",
    subtitle:
      "அட்டைகளை நகர்த்தி, ஒவ்வொரு உதவியாளரும் உங்கள் கணக்குகளை எப்படிச் சரிபார்க்கிறார், சந்தையை எப்படிப் படிக்கிறார், அடுத்த அடியை எப்படிப் பாதுகாக்கிறார் என்று பாருங்கள்.",
    prev: "முந்தைய",
    next: "அடுத்த",
    autoPlay: "தானியங்கி",
    pause: "நிறுத்து",
    voiceOn: "குரல் இயக்கத்தில்",
    muted: "அமைதி",
    speaking: "பேசுகிறது",
    replay: "மீண்டும் கேள்",
    nextUpLabel: "அடுத்து",
    roleLabel: "பணி",
    cardOf: (current, total) => `${total} இல் ${current}`,
    hint: "நகர்த்துங்கள், அம்புக்குறிகளை அழுத்துங்கள், அல்லது இடது / வலது விசைகளைப் பயன்படுத்துங்கள்",
    ariaDeck: "ஸ்ட்ராட்வைஸ் நிபுணர் உதவியாளர்கள் அட்டைகள்",
    ariaGoToCard: (i, name) => `அட்டை ${i} க்குச் செல்: ${name}`,
    ariaVoiceToggle: (enabled) => (enabled ? "குரலை நிறுத்து" : "குரலை இயக்கு"),
    ariaAutoPlayToggle: (playing) => (playing ? "தானியங்கியை நிறுத்து" : "தானியங்கியைத் தொடங்கு"),
    cards: [
      {
        id: "intro",
        badge: "இங்கே தொடங்குங்கள்",
        name: "உங்கள் ஸ்ட்ராட்வைஸ் குழு",
        role: "ஆறு உதவியாளர்கள் இணைந்து செயல்படுகிறார்கள்",
        speech:
          "வணக்கம்! ஸ்ட்ராட்வைஸின் ஆறு உதவியாளர்களைச் சந்தியுங்கள். நாங்கள் இணைந்து உங்கள் வணிகக் கணக்குகளைப் படித்து, சந்தையைக் கவனித்து, எளிய மற்றும் பாதுகாப்பான படிகளாக மாற்றுகிறோம்.",
      },
      {
        id: "agentA",
        badge: "உதவியாளர் A",
        name: "தகவல் சரிபார்ப்பு உதவியாளர்",
        role: "முதலில் உங்கள் எண்களைச் சரிபார்க்கிறார்",
        speech:
          "வணக்கம்! எந்த ஆலோசனையும் வழங்கும் முன் உங்கள் கணக்குகளை நான் சரிபார்க்கிறேன். ஏதேனும் விடுபட்டிருந்தால் அல்லது பொருந்தாவிட்டால், அதைத் தெளிவாகக் கூறுகிறேன்.",
      },
      {
        id: "agentB",
        badge: "உதவியாளர் B",
        name: "சந்தை ஆய்வு உதவியாளர்",
        role: "போக்குகளையும் வாடிக்கையாளர் தேவைகளையும் கவனிக்கிறார்",
        speech:
          "வாடிக்கையாளர்கள் என்ன விரும்புகிறார்கள், பிற வணிகங்கள் என்ன செய்கின்றன, புதிய தேவை எங்கே வளர்கிறது என்பதை நான் கவனிக்கிறேன். இதனால் உங்கள் முடிவுகள் சந்தையோடு பொருந்தும்.",
      },
      {
        id: "agentC",
        badge: "உதவியாளர் C",
        name: "வணிகப் பகுப்பாய்வு உதவியாளர்",
        role: "லாபம் எங்கே வருகிறது, செலவு எங்கே உயர்கிறது எனக் கண்டறிகிறார்",
        speech:
          "உங்கள் விற்பனை, செலவு மற்றும் இருப்பை அருகருகே வைத்துப் பார்க்கிறேன். எது நன்றாக நடக்கிறது, எது தடையாக இருக்கிறது என்பதை எளிதாகக் காட்டுகிறேன்.",
      },
      {
        id: "agentD",
        badge: "உதவியாளர் D",
        name: "முன்னறிவிப்பு உதவியாளர்",
        role: "அடுத்த 90 நாட்களின் சாத்தியமான நிலையைக் காட்டுகிறார்",
        speech:
          "முன்னால் உள்ள மூன்று எளிய வழிகளைக் காட்டுகிறேன்: நல்ல நிலை, சாதாரண நிலை, மற்றும் எச்சரிக்கை நிலை. ஒவ்வொரு மதிப்பீட்டின் பின்னணியையும் தெளிவாகக் கூறுகிறேன்.",
      },
      {
        id: "agentE",
        badge: "உதவியாளர் E",
        name: "திட்ட உத்தி உதவியாளர்",
        role: "கருத்துக்களைத் தெளிவான செயல் திட்டமாக மாற்றுகிறார்",
        speech:
          "அனைத்துத் தகவல்களையும் பயன், செலவு, உழைப்பு மற்றும் நேரத்தின் அடிப்படையில் சிறந்த வழிகளாக வரிசைப்படுத்துகிறேன். பின்னர் 30, 60 மற்றும் 90 நாள் படிகளாக அமைக்கிறேன்.",
      },
      {
        id: "agentF",
        badge: "உதவியாளர் F",
        name: "இடர் மதிப்பாய்வு உதவியாளர்",
        role: "செயல்படுத்தும் முன் உங்களைப் பாதுகாக்கிறார்",
        speech:
          "எந்த ஆலோசனையும் உங்களை அடையும் முன் மறைந்த தடைகள், பண அழுத்தம் மற்றும் எச்சரிக்கைகளைச் சரிபார்க்கிறேன். உங்கள் அனுமதி இல்லாமல் எந்தப் பெரிய முடிவும் முன்னேறாது.",
      },
    ],
  },
  te: {
    eyebrow: "మీ వ్యూహ బృందాన్ని కలవండి",
    heading: "మీ ఆరుగురు నిపుణుల సహాయకులు, సరళమైన మాటల్లో",
    subtitle:
      "కార్డులను స్వైప్ చేసి, ప్రతి సహాయకుడు మీ లెక్కలను ఎలా తనిఖీ చేస్తాడో, మార్కెట్‌ను ఎలా అర్థం చేసుకుంటాడో, మీ తదుపరి అడుగును ఎలా రక్షిస్తాడో చూడండి.",
    prev: "మునుపటి",
    next: "తదుపరి",
    autoPlay: "స్వయంచాలకం",
    pause: "ఆపండి",
    voiceOn: "గొంతు ఆన్",
    muted: "నిశ్శబ్దం",
    speaking: "మాట్లాడుతోంది",
    replay: "మళ్ళీ వినండి",
    nextUpLabel: "తదుపరి",
    roleLabel: "పాత్ర",
    cardOf: (current, total) => `${total} లో ${current}`,
    hint: "స్వైప్ చేయండి, బాణాలను నొక్కండి, లేదా ఎడమ / కుడి కీలను వాడండి",
    ariaDeck: "స్ట్రాట్‌వైజ్ నిపుణుల సహాయకుల కార్డులు",
    ariaGoToCard: (i, name) => `కార్డ్ ${i} కు వెళ్ళండి: ${name}`,
    ariaVoiceToggle: (enabled) => (enabled ? "గొంతును ఆపండి" : "గొంతును ఆన్ చేయండి"),
    ariaAutoPlayToggle: (playing) => (playing ? "స్వయంచాలకం ఆపండి" : "స్వయంచాలకం ప్రారంభించండి"),
    cards: [
      {
        id: "intro",
        badge: "ఇక్కడ ప్రారంభించండి",
        name: "మీ స్ట్రాట్‌వైజ్ బృందం",
        role: "ఆరుగురు సహాయకులు కలిసి పనిచేస్తున్నారు",
        speech:
          "నమస్కారం! స్ట్రాట్‌వైజ్‌లోని ఆరుగురు సహాయకులను కలవండి. మేము కలిసి మీ వ్యాపార సంఖ్యలను చదివి, చుట్టూ ఉన్న మార్కెట్‌ను గమనించి, సులభమైన మరియు సురక్షితమైన అడుగులుగా మారుస్తాము.",
      },
      {
        id: "agentA",
        badge: "సహాయకుడు A",
        name: "సమాచార తనిఖీ సహాయకుడు",
        role: "ముందుగా మీ సంఖ్యలను సరిచూస్తాడు",
        speech:
          "నమస్కారం! ఎవరైనా సలహా ఇచ్చే ముందు నేను మీ లెక్కలను తనిఖీ చేస్తాను. ఏదైనా మిస్ అయితే లేదా సరిపోకపోతే, మీ ప్రణాళిక నిజమైన వాస్తవాలతో మొదలయ్యేలా స్పష్టంగా చెబుతాను.",
      },
      {
        id: "agentB",
        badge: "సహాయకుడు B",
        name: "మార్కెట్ పరిశోధన సహాయకుడు",
        role: "ధోరణులు మరియు కస్టమర్ మార్పులను గమనిస్తాడు",
        speech:
          "కస్టమర్లు ఏమి కోరుకుంటున్నారో, ఇతర వ్యాపారాలు ఎలా కదులుతున్నాయో, కొత్త డిమాండ్ ఎక్కడ పెరుగుతోందో నేను చూస్తాను. అప్పుడు మీ నిర్ణయాలు మార్కెట్‌కు సరిపోతాయి.",
      },
      {
        id: "agentC",
        badge: "సహాయకుడు C",
        name: "వ్యాపార విశ్లేషణ సహాయకుడు",
        role: "లాభం ఎక్కడ వస్తోందో, ఖర్చు ఎక్కడ పెరుగుతోందో కనుగొంటాడు",
        speech:
          "మీ అమ్మకాలు, ఖర్చులు మరియు సరుకును పక్కపక్కనే పెట్టి చూస్తాను. ఏది బాగా పనిచేస్తోందో, ఎక్కడ నెమ్మదిస్తోందో, లాభాల మార్పుకు అసలు కారణమేమిటో చూపిస్తాను.",
      },
      {
        id: "agentD",
        badge: "సహాయకుడు D",
        name: "అంచనా సహాయకుడు",
        role: "తదుపరి 90 రోజులు ఎలా ఉంటాయో చూపిస్తాడు",
        speech:
          "ముందున్న మూడు సులభమైన దారులను చూపిస్తాను: మంచి స్థితి, సాధారణ స్థితి, మరియు జాగ్రత్త స్థితి. ప్రతి అంచనా వెనుక ఉన్న ఊహలను నేను ఎప్పుడూ స్పష్టంగా చెబుతాను.",
      },
      {
        id: "agentE",
        badge: "సహాయకుడు E",
        name: "వ్యూహ సహాయకుడు",
        role: "ఆలోచనలను స్పష్టమైన కార్యాచరణ ప్రణాళికగా మారుస్తాడు",
        speech:
          "ఈ వివరాలన్నింటినీ ప్రభావం, ఖర్చు, శ్రమ మరియు సమయం ఆధారంగా ఉపయోగకరమైన ఎంపికలుగా అమర్చుతాను. తర్వాత 30, 60 మరియు 90 రోజుల సులభమైన దశలుగా అందిస్తాను.",
      },
      {
        id: "agentF",
        badge: "సహాయకుడు F",
        name: "ప్రమాద సమీక్ష సహాయకుడు",
        role: "చర్య తీసుకునే ముందు మిమ్మల్ని రక్షిస్తాడు",
        speech:
          "ఏ సలహా అయినా మీ వద్దకు వచ్చే ముందు దాగిన అడ్డంకులు, నగదు ఒత్తిడి మరియు హెచ్చరికలను తనిఖీ చేస్తాను. మీ ఆమోదం లేకుండా ఏ పెద్ద నిర్ణయమూ ముందుకు సాగదు.",
      },
    ],
  },
};
