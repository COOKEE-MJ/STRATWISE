import type { LangCode } from "@/i18n/translations";

export type MethodologyPillarCopy = {
  tag: string;
  title: string;
  body: string;
  graphicLabels: [string, string, string];
};

export type MethodologyCopy = {
  kicker: string;
  badge: string;
  heading: string;
  subtitle: string;
  pillars: [MethodologyPillarCopy, MethodologyPillarCopy, MethodologyPillarCopy];
  kpiHeading: string;
  kpis: [string, string, string, string, string];
  detailsLink: string;
};

export const METHODOLOGY_COPY: Record<LangCode, MethodologyCopy> = {
  en: {
    kicker: "THE STRATWISE METHODOLOGY",
    badge: "OUR ADVISORY DNA",
    heading: "How We See Your Business",
    subtitle:
      "A unified owner-first advisory method that connects daily numbers to long-term decisions.",
    pillars: [
      {
        tag: "01 - DATA FOUNDATION",
        title: "Owner-Shared Figures",
        body: "We gather and double-check your existing sales, costs, inventory, and customer activity to ensure the foundation is completely clear and error-free.",
        graphicLabels: ["Ledgers", "Inputs", "Verified"],
      },
      {
        tag: "02 - MARKET & CONTEXT",
        title: "Industry Benchmarks",
        body: "We cross-reference your performance with broader market patterns, seasonal customer demand, and regional trends to spot hidden operational opportunities.",
        graphicLabels: ["Customer demand", "Seasonal cycle", "Opportunity band"],
      },
      {
        tag: "03 - RISK-ADJUSTED FORECASTS",
        title: "Actionable 30-60-90 Day Scenarios",
        body: "We project best, expected, and downside safety cases, translating insights into clear, prioritized next steps ranked by capital efficiency and risk.",
        graphicLabels: ["30 days", "60 days", "Safety"],
      },
    ],
    kpiHeading: "KPI READINESS INDICATORS",
    kpis: ["Sales", "Revenue", "Expenses", "Inventory", "Customer"],
    detailsLink: "View Our Methodology Details",
  },
  hi: {
    kicker: "स्ट्रैटवाइज पद्धति",
    badge: "हमारा सलाहकार आधार",
    heading: "हम आपके व्यापार को कैसे देखते हैं",
    subtitle: "एक एकीकृत मालिक-प्रथम सलाह पद्धति जो रोजमर्रा के आंकड़ों को दीर्घकालिक निर्णयों से जोड़ती है।",
    pillars: [
      {
        tag: "01 - आंकड़ा आधार",
        title: "मालिक द्वारा साझा आंकड़े",
        body: "हम आपकी मौजूदा बिक्री, खर्च, माल और ग्राहक गतिविधि को एकत्र कर दोहराते हैं ताकि आधार पूरी तरह स्पष्ट और त्रुटि-मुक्त रहे।",
        graphicLabels: ["बहीखाते", "प्रविष्टियां", "सत्यापित"],
      },
      {
        tag: "02 - बाजार और संदर्भ",
        title: "उद्योग मानक",
        body: "हम आपके प्रदर्शन की तुलना व्यापक बाजार रुझानों, मौसमी ग्राहक मांग और क्षेत्रीय बदलावों से करते हैं ताकि छिपे अवसर सामने आएं।",
        graphicLabels: ["ग्राहक मांग", "मौसमी चक्र", "अवसर क्षेत्र"],
      },
      {
        tag: "03 - जोखिम-समायोजित अनुमान",
        title: "व्यावहारिक 30-60-90 दिन के परिदृश्य",
        body: "हम बेहतर, सामान्य और सुरक्षित निचली स्थिति का अनुमान लगाते हैं और निष्कर्षों को पूंजी उपयोग व जोखिम के क्रम में स्पष्ट कदमों में बदलते हैं।",
        graphicLabels: ["30 दिन", "60 दिन", "सुरक्षा"],
      },
    ],
    kpiHeading: "प्रमुख संकेतक तैयारी",
    kpis: ["बिक्री", "आय", "खर्च", "माल", "ग्राहक"],
    detailsLink: "हमारी पद्धति का विवरण देखें",
  },
  bn: {
    kicker: "স্ট্র্যাটওয়াইজ পদ্ধতি",
    badge: "আমাদের পরামর্শ ভিত্তি",
    heading: "আমরা আপনার ব্যবসাকে যেভাবে দেখি",
    subtitle:
      "একটি সমন্বিত মালিক-প্রথম পরামর্শ পদ্ধতি যা প্রতিদিনের হিসাবকে দীর্ঘমেয়াদি সিদ্ধান্তের সাথে যুক্ত করে।",
    pillars: [
      {
        tag: "01 - তথ্য ভিত্তি",
        title: "মালিকের দেওয়া হিসাব",
        body: "আমরা আপনার বিক্রি, খরচ, মজুত ও ক্রেতার তথ্য সংগ্রহ করে পুনরায় যাচাই করি, যাতে ভিত্তিটি সম্পূর্ণ স্পষ্ট ও নির্ভুল থাকে।",
        graphicLabels: ["খাতা", "তথ্য", "যাচাইকৃত"],
      },
      {
        tag: "02 - বাজার ও প্রেক্ষাপট",
        title: "শিল্প মানদণ্ড",
        body: "আমরা আপনার ফলাফলকে বৃহত্তর বাজারের ধারা, মৌসুমি চাহিদা ও আঞ্চলিক প্রবণতার সাথে মিলিয়ে লুকানো সুযোগ খুঁজে বের করি।",
        graphicLabels: ["ক্রেতার চাহিদা", "মৌসুমি চক্র", "সুযোগ পরিসর"],
      },
      {
        tag: "03 - ঝুঁকি-বিবেচিত পূর্বাভাস",
        title: "কার্যকর ৩০-৬০-৯০ দিনের দৃশ্যপট",
        body: "আমরা সেরা, প্রত্যাশিত ও নিরাপদ নিম্ন অবস্থার পূর্বাভাস দিয়ে মূলধনের দক্ষতা ও ঝুঁকির ভিত্তিতে স্পষ্ট পরবর্তী ধাপ সাজাই।",
        graphicLabels: ["৩০ দিন", "৬০ দিন", "নিরাপত্তা"],
      },
    ],
    kpiHeading: "মূল সূচক প্রস্তুতি",
    kpis: ["বিক্রি", "আয়", "খরচ", "মজুত", "ক্রেতা"],
    detailsLink: "আমাদের পদ্ধতির বিস্তারিত দেখুন",
  },
  mr: {
    kicker: "स्ट्रॅटवाइज पद्धत",
    badge: "आमचा सल्ला आधार",
    heading: "आम्ही तुमच्या व्यवसायाकडे कसे पाहतो",
    subtitle: "दररोजच्या आकड्यांना दीर्घकालीन निर्णयांशी जोडणारी एकत्रित मालक-प्रथम सल्ला पद्धत.",
    pillars: [
      {
        tag: "01 - माहितीचा पाया",
        title: "मालकाने दिलेले आकडे",
        body: "आम्ही तुमची विक्री, खर्च, साठा आणि ग्राहक हालचाली एकत्र करून पुन्हा तपासतो, जेणेकरून पाया पूर्णपणे स्पष्ट आणि अचूक राहील.",
        graphicLabels: ["वहीखाते", "नोंदी", "तपासलेले"],
      },
      {
        tag: "02 - बाजार व संदर्भ",
        title: "उद्योग मानके",
        body: "आम्ही तुमच्या कामगिरीची तुलना व्यापक बाजार कल, हंगामी ग्राहक मागणी आणि प्रादेशिक बदलांशी करून लपलेल्या संधी शोधतो.",
        graphicLabels: ["ग्राहक मागणी", "हंगामी चक्र", "संधी पट्टा"],
      },
      {
        tag: "03 - धोका-समायोजित अंदाज",
        title: "कृतीयोग्य ३०-६०-९० दिवसांचे मार्ग",
        body: "आम्ही उत्तम, सामान्य आणि सुरक्षित खालची स्थिती दर्शवून भांडवल कार्यक्षमता व जोखमीनुसार प्राधान्यक्रम ठरवतो.",
        graphicLabels: ["३० दिवस", "६० दिवस", "सुरक्षा"],
      },
    ],
    kpiHeading: "मुख्य निर्देशक तयारी",
    kpis: ["विक्री", "उत्पन्न", "खर्च", "साठा", "ग्राहक"],
    detailsLink: "आमच्या पद्धतीचा तपशील पहा",
  },
  ta: {
    kicker: "ஸ்ட்ராட்வைஸ் வழிமுறை",
    badge: "எங்கள் ஆலோசனை அடித்தளம்",
    heading: "உங்கள் வணிகத்தை நாங்கள் பார்க்கும் விதம்",
    subtitle: "அன்றாட எண்களை நீண்டகால முடிவுகளுடன் இணைக்கும் உரிமையாளர்-முதல் ஆலோசனை முறை.",
    pillars: [
      {
        tag: "01 - தகவல் அடித்தளம்",
        title: "உரிமையாளர் பகிர்ந்த கணக்குகள்",
        body: "அடித்தளம் தெளிவாகவும் பிழையற்றதாகவும் இருக்க, உங்கள் விற்பனை, செலவு, இருப்பு மற்றும் வாடிக்கையாளர் விவரங்களை இருமுறை சரிபார்க்கிறோம்.",
        graphicLabels: ["கணக்குகள்", "உள்ளீடுகள்", "சரிபார்க்கப்பட்டது"],
      },
      {
        tag: "02 - சந்தை மற்றும் சூழல்",
        title: "தொழில் தரநிலைகள்",
        body: "மறைந்த வாய்ப்புகளைக் கண்டறிய, உங்கள் செயல்திறனைப் பரந்த சந்தை போக்குகள் மற்றும் பருவகாலத் தேவைகளுடன் ஒப்பிடுகிறோம்.",
        graphicLabels: ["வாடிக்கையாளர் தேவை", "பருவச் சுழற்சி", "வாய்ப்பு வரம்பு"],
      },
      {
        tag: "03 - இடர்-சரிசெய்த முன்னறிவிப்பு",
        title: "செயல்படுத்தக்கூடிய 30-60-90 நாள் திட்டங்கள்",
        body: "சிறந்த, எதிர்பார்க்கப்படும் மற்றும் பாதுகாப்பு நிலைகளைக் கணித்து, மூலதனப் பயன் மற்றும் இடர் அடிப்படையில் அடுத்த படிகளை வரிசைப்படுத்துகிறோம்.",
        graphicLabels: ["30 நாட்கள்", "60 நாட்கள்", "பாதுகாப்பு"],
      },
    ],
    kpiHeading: "முக்கிய குறியீட்டுத் தயார்நிலை",
    kpis: ["விற்பனை", "வருவாய்", "செலவுகள்", "இருப்பு", "வாடிக்கையாளர்"],
    detailsLink: "எங்கள் வழிமுறை விவரங்களைக் காண்க",
  },
  te: {
    kicker: "స్ట్రాట్‌వైజ్ విధానం",
    badge: "మా సలహా పునాది",
    heading: "మీ వ్యాపారాన్ని మేము చూసే విధానం",
    subtitle: "రోజువారీ సంఖ్యలను దీర్ఘకాలిక నిర్ణయాలతో అనుసంధానించే యజమాని-మొదటి సలహా విధానం.",
    pillars: [
      {
        tag: "01 - సమాచార పునాది",
        title: "యజమాని పంచుకున్న గణాంకాలు",
        body: "పునాది పూర్తిగా స్పష్టంగా మరియు దోషరహితంగా ఉండేలా మీ అమ్మకాలు, ఖర్చులు, సరుకు మరియు కస్టమర్ కార్యకలాపాలను మేము రెండుసార్లు తనిఖీ చేస్తాము.",
        graphicLabels: ["లెడ్జర్లు", "ఇన్‌పుట్లు", "ధృవీకరించబడింది"],
      },
      {
        tag: "02 - మార్కెట్ మరియు సందర్భం",
        title: "పరిశ్రమ ప్రమాణాలు",
        body: "దాగిన అవకాశాలను గుర్తించడానికి మీ పనితీరును విస్తృత మార్కెట్ ధోరణులు, సీజనల్ డిమాండ్ మరియు ప్రాంతీయ మార్పులతో పోలుస్తాము.",
        graphicLabels: ["కస్టమర్ డిమాండ్", "సీజనల్ చక్రం", "అవకాశ పరిధి"],
      },
      {
        tag: "03 - ప్రమాద-సవరించిన అంచనాలు",
        title: "ఆచరణాత్మక 30-60-90 రోజుల దృశ్యాలు",
        body: "ఉత్తమ, ఆశించిన మరియు సురక్షిత స్థితులను అంచనా వేసి, మూలధన సామర్థ్యం మరియు ప్రమాదం ఆధారంగా తదుపరి దశలను ప్రాధాన్యత క్రమంలో చూపిస్తాము.",
        graphicLabels: ["30 రోజులు", "60 రోజులు", "భద్రత"],
      },
    ],
    kpiHeading: "కీలక సూచికల సంసిద్ధత",
    kpis: ["అమ్మకాలు", "ఆదాయం", "ఖర్చులు", "సరుకు", "కస్టమర్"],
    detailsLink: "మా విధానం వివరాలను చూడండి",
  },
};
