import type { LangCode } from "@/i18n/translations";

export type InfoPopoverKey =
  | "stage"
  | "priority"
  | "challenge"
  | "uploadQuality"
  | "step03"
  | "chatEvidence"
  | "chatExport"
  | "dashGrossMargin"
  | "dashSlowStock"
  | "dashConfidence"
  | "dashForecast"
  | "dashRecs"
  | "dashImpactRating"
  | "dashKpiComp"
  | "roadmapImpact"
  | "metricRepeat"
  | "metricTurnover"
  | "simChart";

export type InfoPopoverCopy = { title: string; body: string };

export const INFO_POPOVERS: Record<LangCode, Record<InfoPopoverKey, InfoPopoverCopy>> = {
  en: {
    stage: {
      title: "Business Stage",
      body: "Early (0-1 yr): Setting foundations and testing market. Growing (1-3 yrs): Scaling sales and hiring staff. Established (3+ yrs): Optimizing margins and expanding.",
    },
    priority: {
      title: "Primary Strategic Priority",
      body: "Choose the single outcome that matters most right now so recommendations are ranked accordingly (Growth, Profit, Sales, or Expansion).",
    },
    challenge: {
      title: "What to write here",
      body: "Describe 1-2 current problems, such as declining weekend footfall, high storage costs, or clearing slow-moving stock.",
    },
    uploadQuality: {
      title: "Automated Data Quality Check",
      body: "Checks file format, rows, and figures for inconsistencies before sending to strategy analysis.",
    },
    step03: {
      title: "Step 03 Data Quality & Validation Check",
      body: "Checks if entered figures are complete and mathematically consistent before generating recommendations.",
    },
    chatEvidence: {
      title: "Evidence & Sources",
      body: "View the verified business numbers and assumptions currently used for this consultation.",
    },
    chatExport: {
      title: "Export Advisory Dossier",
      body: "Download a comprehensive PDF report containing your diagnosis, recommendations, and action plan.",
    },
    dashGrossMargin: {
      title: "Gross Margin",
      body: "Profit after product cost. E.g., if you sell an item for ₹100 and it costs you ₹60 to buy, your margin is 40%.",
    },
    dashSlowStock: {
      title: "Slow-Moving Stock",
      body: "Inventory sitting on shelves for >60/90 days without selling. High slow-moving stock ties up cash that could be used elsewhere.",
    },
    dashConfidence: {
      title: "Forecast Confidence",
      body: "How reliable the forecasts are based on how complete and accurate your entered business numbers are.",
    },
    dashForecast: {
      title: "90-Day Outcome Scenarios",
      body: "Simulates the cash flow path based on implementing recommended strategies (Expected) vs doing nothing (Downside).",
    },
    dashRecs: {
      title: "Ranked Strategy Recommendations",
      body: "Strategies are ordered by priority. Rank #1 offers the fastest cash flow relief with the lowest risk and upfront cost.",
    },
    dashImpactRating: {
      title: "Impact Rating",
      body: "Estimated financial lift versus operational difficulty.",
    },
    dashKpiComp: {
      title: "KPI Impact Comparison",
      body: "Tracks how much your key business metrics improve from Baseline to Actual versus your 90-day Target.",
    },
    roadmapImpact: {
      title: "Estimated Impact",
      body: "Combined estimated savings and unlocked cash from completing the 3 tasks.",
    },
    metricRepeat: {
      title: "Repeat Purchase Rate",
      body: "Percentage of customers who buy from you more than once. Higher rate means lower marketing costs.",
    },
    metricTurnover: {
      title: "Inventory Turnover",
      body: "How many times your stock is sold and replaced per year. Higher turnover means cash is not sitting idle on shelves.",
    },
    simChart: {
      title: "90-Day Simulation",
      body: "Compares projected cash paths across upside, base, and downside assumptions.",
    },
  },
  hi: {
    stage: {
      title: "व्यवसाय की स्थिति",
      body: "प्रारंभिक (0-1 वर्ष): नींव रखना और बाजार परखना। बढ़ता हुआ (1-3 वर्ष): बिक्री बढ़ाना व टीम जोड़ना। स्थापित (3+ वर्ष): लाभ सुधारना व विस्तार।",
    },
    priority: {
      title: "मुख्य रणनीतिक प्राथमिकता",
      body: "अभी सबसे महत्वपूर्ण एक लक्ष्य चुनें ताकि सुझाव उसी के अनुसार क्रम में रहें (विकास, लाभ, बिक्री या विस्तार)।",
    },
    challenge: {
      title: "यहां क्या लिखें",
      body: "1-2 मौजूदा समस्याएं लिखें, जैसे कम ग्राहक आवक, अधिक भंडारण खर्च या धीमी बिक्री वाला स्टॉक।",
    },
    uploadQuality: {
      title: "स्वचालित गुणवत्ता जांच",
      body: "विश्लेषण से पहले संचिका प्रारूप, पंक्तियों और संख्याओं की विसंगतियों की जांच करता है।",
    },
    step03: {
      title: "चरण 03 आंकड़ा गुणवत्ता एवं सत्यापन जांच",
      body: "सुझाव तैयार करने से पहले दर्ज संख्याओं की पूर्णता और गणितीय संगतता जांचता है।",
    },
    chatEvidence: {
      title: "प्रमाण एवं स्रोत",
      body: "इस परामर्श में उपयोग किए गए सत्यापित व्यावसायिक आंकड़े और मान्यताएं देखें।",
    },
    chatExport: {
      title: "सलाह रिपोर्ट सहेजें",
      body: "निदान, सुझाव और कार्ययोजना सहित पूर्ण PDF रिपोर्ट डाउनलोड करें।",
    },
    dashGrossMargin: {
      title: "सकल लाभ दर",
      body: "वस्तु लागत के बाद का लाभ। जैसे 100 रुपये की बिक्री और 60 रुपये लागत पर आपका लाभ 40% है।",
    },
    dashSlowStock: {
      title: "धीमी बिक्री वाला भंडार",
      body: "60/90 दिनों से अधिक बिना बिके रखा माल। इससे कार्यशील पूंजी अटक जाती है।",
    },
    dashConfidence: {
      title: "अनुमान विश्वसनीयता",
      body: "आपके दर्ज आंकड़ों की पूर्णता और सटीकता के आधार पर अनुमानों की विश्वसनीयता।",
    },
    dashForecast: {
      title: "90-दिन परिणाम परिदृश्य",
      body: "सुझाई गई रणनीति अपनाने (अपेक्षित) बनाम कुछ न करने (प्रतिकूल) के नकदी प्रभाव की तुलना।",
    },
    dashRecs: {
      title: "प्राथमिकता के अनुसार रणनीति सुझाव",
      body: "रणनीतियां प्राथमिकता क्रम में हैं। क्रम #1 कम जोखिम व कम खर्च में सबसे तेज राहत देता है।",
    },
    dashImpactRating: {
      title: "प्रभाव स्तर",
      body: "अनुमानित वित्तीय लाभ बनाम संचालन कठिनाई।",
    },
    dashKpiComp: {
      title: "मुख्य सूचकांक तुलना",
      body: "मूल स्थिति से वर्तमान और 90-दिन के लक्ष्य तक प्रमुख सूचकांकों का सुधार दर्शाता है।",
    },
    roadmapImpact: {
      title: "अनुमानित प्रभाव",
      body: "तीनों कार्य पूरे करने से अनुमानित कुल बचत और मुक्त हुई नकदी।",
    },
    metricRepeat: {
      title: "दोहराव खरीद दर",
      body: "एक से अधिक बार खरीदने वाले ग्राहकों का प्रतिशत। अधिक दर से विज्ञापन खर्च घटता है।",
    },
    metricTurnover: {
      title: "भंडार बिक्री गति",
      body: "वर्ष में आपका स्टॉक कितनी बार बिककर बदलता है। अधिक गति से पूंजी अटकती नहीं है।",
    },
    simChart: {
      title: "90-दिन परीक्षण",
      body: "सर्वोत्तम, अपेक्षित और प्रतिकूल मान्यताओं पर अनुमानित नकदी प्रवाह की तुलना।",
    },
  },
  bn: {
    stage: {
      title: "ব্যবসার পর্যায়",
      body: "প্রাথমিক (০-১ বছর): ভিত্তি তৈরি। বর্ধনশীল (১-৩ বছর): বিক্রয় বৃদ্ধি। প্রতিষ্ঠিত (৩+ বছর): মুনাফা উন্নয়ন ও সম্প্রসারণ।",
    },
    priority: {
      title: "প্রধান কৌশলগত অগ্রাধিকার",
      body: "বর্তমানে সবচেয়ে গুরুত্বপূর্ণ লক্ষ্যটি নির্বাচন করুন (বৃদ্ধি, মুনাফা, বিক্রয় বা সম্প্রসারণ)।",
    },
    challenge: {
      title: "এখানে কী লিখবেন",
      body: "১-২টি বর্তমান সমস্যা স্পষ্টভাবে লিখুন, যেমন কম ক্রেতা বা ধীরগতির মজুদ।",
    },
    uploadQuality: {
      title: "স্বয়ংক্রিয় মান যাচাই",
      body: "বিশ্লেষণের আগে নথির গঠন ও সংখ্যার অসঙ্গতি পরীক্ষা করে।",
    },
    step03: {
      title: "ধাপ ০৩ তথ্যের মান ও যাচাইকরণ",
      body: "প্রস্তাবের আগে তথ্যের সম্পূর্ণতা ও গাণিতিক সঙ্গতি যাচাই করে।",
    },
    chatEvidence: {
      title: "প্রমাণ ও উৎস",
      body: "এই পরামর্শে ব্যবহৃত যাচাইকৃত তথ্য ও অনুমানগুলো দেখুন।",
    },
    chatExport: {
      title: "পরামর্শ প্রতিবেদন সংরক্ষণ",
      body: "বিশ্লেষণ, প্রস্তাব ও কর্মপরিকল্পনাসহ পূর্ণ PDF প্রতিবেদন ডাউনলোড করুন।",
    },
    dashGrossMargin: {
      title: "মোট মুনাফা হার",
      body: "পণ্য ব্যয়ের পরের মুনাফা।",
    },
    dashSlowStock: {
      title: "ধীরগতির মজুদ",
      body: "৬০/৯০ দিনের বেশি অবিক্রীত মজুদ যা নগদ অর্থ আটকে রাখে।",
    },
    dashConfidence: {
      title: "পূর্বাভাস নির্ভরযোগ্যতা",
      body: "প্রদত্ত তথ্যের সম্পূর্ণতার ওপর ভিত্তি করে পূর্বাভাসের নির্ভরযোগ্যতা।",
    },
    dashForecast: {
      title: "৯০ দিনের ফলাফল পরিস্থিতি",
      body: "প্রস্তাবিত কৌশল প্রয়োগ বনাম কিছু না করার নগদ প্রভাবের তুলনা।",
    },
    dashRecs: {
      title: "অগ্রাধিকার কৌশল প্রস্তাব",
      body: "অগ্রাধিকার ক্রমে সাজানো কৌশলসমূহ।",
    },
    dashImpactRating: {
      title: "প্রভাবের মাত্রা",
      body: "আনুমানিক আর্থিক লাভ বনাম কাজের জটিলতা।",
    },
    dashKpiComp: {
      title: "মূল সূচক তুলনা",
      body: "মূল থেকে বর্তমান ও ৯০ দিনের লক্ষ্যের উন্নতি দেখায়।",
    },
    roadmapImpact: {
      title: "আনুমানিক প্রভাব",
      body: "৩টি কাজ শেষ করলে আনুমানিক মোট সাশ্রয় ও মুক্ত নগদ।",
    },
    metricRepeat: {
      title: "পুনরায় ক্রয়ের হার",
      body: "একাধিকবার কেনাকাটা করা গ্রাহকদের শতকরা হার।",
    },
    metricTurnover: {
      title: "মজুদ আবর্তন",
      body: "বছরে কতবার আপনার মজুদ বিক্রি ও প্রতিস্থাপিত হয়।",
    },
    simChart: {
      title: "৯০ দিনের পরীক্ষা",
      body: "সেরা, প্রত্যাশিত ও প্রতিকূল অনুমানে নগদ প্রবাহের তুলনা।",
    },
  },
  mr: {
    stage: {
      title: "व्यवसायाची स्थिती",
      body: "प्रारंभिक (०-१ वर्ष): पायाभरणी. वाढता (१-३ वर्षे): विक्री वाढ. प्रस्थापित (३+ वर्षे): नफा सुधारणा व विस्तार.",
    },
    priority: {
      title: "मुख्य धोरणात्मक प्राधान्य",
      body: "सध्याचे सर्वात महत्त्वाचे उद्दिष्ट निवडा (वाढ, नफा, विक्री किंवा विस्तार).",
    },
    challenge: {
      title: "येथे काय लिहावे",
      body: "१-२ सध्याच्या अडचणी लिहा, उदा. कमी ग्राहक आवक किंवा संथ साठा.",
    },
    uploadQuality: {
      title: "स्वयंचलित दर्जा तपासणी",
      body: "विश्लेषणापूर्वी धारिका व आकडेवारीतील विसंगती तपासतो.",
    },
    step03: {
      title: "टप्पा ०३ माहिती दर्जा व पडताळणी",
      body: "शिफारसीपूर्वी आकडेवारीची पूर्णता व सुसंगती तपासतो.",
    },
    chatEvidence: {
      title: "पुरावे व स्रोत",
      body: "या सल्ल्यात वापरलेले पडताळलेले आकडे व गृहीतके पहा.",
    },
    chatExport: {
      title: "सल्ला अहवाल जतन करा",
      body: "निदान, सूचना व कृती योजनेसह पूर्ण PDF अहवाल डाउनलोड करा.",
    },
    dashGrossMargin: {
      title: "ढोबळ नफा दर",
      body: "उत्पादन खर्च वजा जाता मिळणारा नफा.",
    },
    dashSlowStock: {
      title: "कमी विक्रीचा साठा",
      body: "६०/९० दिवसांहून अधिक न विकलेला माल ज्यात रोकड अडकते.",
    },
    dashConfidence: {
      title: "अंदाज विश्वासार्हता",
      body: "नोंदवलेल्या आकड्यांच्या अचूकतेवरून अंदाजाची विश्वासार्हता.",
    },
    dashForecast: {
      title: "९० दिवसांचे परिणाम परिदृश्य",
      body: "शिफारसी लागू करणे विरुद्ध काही न करणे याची तुलना.",
    },
    dashRecs: {
      title: "प्राधान्यक्रमाने धोरण सूचना",
      body: "तातडीच्या व कमी जोखमीच्या क्रमाने सूचना.",
    },
    dashImpactRating: {
      title: "परिणाम पातळी",
      body: "अंदाजित आर्थिक फायदा विरुद्ध अंमलबजावणी अडचण.",
    },
    dashKpiComp: {
      title: "मुख्य निर्देशांक तुलना",
      body: "मूळ ते प्रत्यक्ष ते ९० दिवस लक्ष्यापर्यंतची सुधारणा.",
    },
    roadmapImpact: {
      title: "अंदाजित परिणाम",
      body: "तिन्ही कामे पूर्ण झाल्यावर अंदाजित बचत व मोकळी रोकड.",
    },
    metricRepeat: {
      title: "पुनर्खरेदी दर",
      body: "एकपेक्षा अधिक वेळा खरेदी करणाऱ्या ग्राहकांची टक्केवारी.",
    },
    metricTurnover: {
      title: "साठा उलाढाल",
      body: "वर्षभरात साठा किती वेळा विकला व बदलला जातो.",
    },
    simChart: {
      title: "९० दिवस चाचणी",
      body: "उत्तम, अपेक्षित व प्रतिकूल गृहीतकांमधील रोख प्रवाहाची तुलना.",
    },
  },
  ta: {
    stage: {
      title: "வணிக நிலை",
      body: "ஆரம்பம் (0-1 ஆண்டு): அடித்தளம். வளரும் (1-3 ஆண்டுகள்): விற்பனை வளர்ச்சி. நிலைபெற்றது (3+ ஆண்டுகள்): லாப மேம்பாடு & விரிவாக்கம்.",
    },
    priority: {
      title: "முக்கிய உத்தி முன்னுரிமை",
      body: "தற்போது முக்கியமான ஒரு இலக்கைத் தேர்ந்தெடுக்கவும் (வளர்ச்சி, லாபம், விற்பனை, விரிவாக்கம்).",
    },
    challenge: {
      title: "இங்கே என்ன எழுதுவது",
      body: "தற்போதைய 1-2 சிக்கல்களைத் தெளிவாக எழுதுங்கள்.",
    },
    uploadQuality: {
      title: "தானியங்கி தரச் சரிபார்ப்பு",
      body: "ஆய்வுக்கு முன் கோப்பு மற்றும் எண் முரண்பாடுகளைச் சரிபார்க்கும்.",
    },
    step03: {
      title: "படி 03 தரவு தரம் & சரிபார்ப்பு",
      body: "பரிந்துரைகளுக்கு முன் எண்களின் முழுமை மற்றும் ஒத்திசைவைச் சரிபார்க்கும்.",
    },
    chatEvidence: {
      title: "ஆதாரங்கள் & சான்றுகள்",
      body: "இந்த ஆலோசனையில் பயன்படுத்தப்பட்ட சரிபார்க்கப்பட்ட தரவுகள்.",
    },
    chatExport: {
      title: "ஆலோசனை அறிக்கை சேமி",
      body: "ஆய்வு, பரிந்துரை மற்றும் திட்டத்துடன் PDF அறிக்கையைப் பதிவிறக்கவும்.",
    },
    dashGrossMargin: {
      title: "மொத்த லாபம்",
      body: "அடக்க செலவுக்குப் பின் கிடைக்கும் லாப சதவீதம்.",
    },
    dashSlowStock: {
      title: "மெதுவாக விற்கும் இருப்பு",
      body: "60/90 நாட்களுக்கு மேல் விற்காத சரக்கு.",
    },
    dashConfidence: {
      title: "கணிப்பு நம்பகத்தன்மை",
      body: "தரவின் முழுமை அடிப்படையில் கணிப்பின் நம்பகத்தன்மை.",
    },
    dashForecast: {
      title: "90 நாள் சூழல் கணிப்பு",
      body: "பரிந்துரைகளைச் செயல்படுத்துதல் மற்றும் எதுவும் செய்யாமை ஒப்பீடு.",
    },
    dashRecs: {
      title: "முன்னுரிமை உத்தி பரிந்துரைகள்",
      body: "குறைந்த இடரில் விரைவான பலன் தரும் வரிசை.",
    },
    dashImpactRating: {
      title: "தாக்க மதிப்பீடு",
      body: "மதிப்பிடப்பட்ட நிதி உயர்வு vs செயல் சிரமம்.",
    },
    dashKpiComp: {
      title: "முக்கிய குறியீடு ஒப்பீடு",
      body: "அடிப்படை முதல் 90 நாள் இலக்கு வரையான முன்னேற்றம்.",
    },
    roadmapImpact: {
      title: "மதிப்பிடப்பட்ட தாக்கம்",
      body: "3 பணிகளை முடிப்பதால் கிடைக்கும் சேமிப்பு & பணப்புழக்கம்.",
    },
    metricRepeat: {
      title: "மீள் கொள்முதல் விகிதம்",
      body: "மீண்டும் வாங்கும் வாடிக்கையாளர் சதவீதம்.",
    },
    metricTurnover: {
      title: "இருப்பு சுழற்சி",
      body: "ஆண்டில் இருப்பு எத்தனை முறை விற்கப்பட்டு மாற்றப்படுகிறது.",
    },
    simChart: {
      title: "90 நாள் சோதனை",
      body: "சிறந்த, எதிர்பார்த்த மற்றும் குறைவான சூழல்களின் பணப்புழக்க ஒப்பீடு.",
    },
  },
  te: {
    stage: {
      title: "వ్యాపార దశ",
      body: "ప్రారంభం (0-1 ఏడాది): పునాది. ఎదుగుతున్న (1-3 ఏళ్ళు): అమ్మకాల పెంపు. స్థిరపడినది (3+ ఏళ్ళు): లాభ మెరుగుదల & విస్తరణ.",
    },
    priority: {
      title: "ప్రధాన వ్యూహాత్మక ప్రాధాన్యత",
      body: "ప్రస్తుతం ముఖ్యమైన లక్ష్యాన్ని ఎంచుకోండి (అభివృద్ధి, లాభం, అమ్మకాలు, విస్తరణ).",
    },
    challenge: {
      title: "ఇక్కడ ఏమి రాయాలి",
      body: "ప్రస్తుత 1-2 ప్రధాన సమస్యలను స్పష్టంగా రాయండి.",
    },
    uploadQuality: {
      title: "స్వయంచాలక నాణ్యత తనిఖీ",
      body: "విశ్లేషణకు ముందు ఫైల్ మరియు అంకెల అసంగతులను తనిఖీ చేస్తుంది.",
    },
    step03: {
      title: "దశ 03 సమాచార నాణ్యత & ధృవీకరణ",
      body: "సూచనలకు ముందు అంకెల పూర్తిత మరియు స్థిరత్వాన్ని తనిఖీ చేస్తుంది.",
    },
    chatEvidence: {
      title: "ఆధారాలు & మూలాలు",
      body: "ఈ సంప్రదింపులో ఉపయోగించిన ధృవీకరించిన సమాచారం మరియు ఊహలు చూడండి.",
    },
    chatExport: {
      title: "సలహా నివేదిక సేవ్ చేయండి",
      body: "నిర్ధారణ, సూచనలు మరియు ప్రణాళికతో పూర్తి PDF నివేదికను డౌన్‌లోడ్ చేయండి.",
    },
    dashGrossMargin: {
      title: "స్థూల లాభం",
      body: "వస్తువు వ్యయం తర్వాత మిగిలే లాభ శాతం.",
    },
    dashSlowStock: {
      title: "నెమ్మదిగా అమ్ముడయ్యే నిల్వ",
      body: "60/90 రోజులకు పైగా అమ్ముడుపోని సరుకు.",
    },
    dashConfidence: {
      title: "అంచనా విశ్వసనీయత",
      body: "సమాచార పూర్తిత ఆధారంగా అంచనాల విశ్వసనీయత.",
    },
    dashForecast: {
      title: "90 రోజుల ఫలిత పరిస్థితులు",
      body: "సూచించిన వ్యూహం అమలు vs ఏమీ చేయకపోవడం మధ్య పోలిక.",
    },
    dashRecs: {
      title: "ప్రాధాన్య వ్యూహ సూచనలు",
      body: "తక్కువ ప్రమాదంతో వేగవంతమైన ఫలితమిచ్చే క్రమం.",
    },
    dashImpactRating: {
      title: "ప్రభావ స్థాయి",
      body: "అంచనా ఆర్థిక లాభం vs అమలు కష్టం.",
    },
    dashKpiComp: {
      title: "ముఖ్య సూచికల పోలిక",
      body: "ప్రాథమిక స్థితి నుండి 90 రోజుల లక్ష్యం వరకు మెరుగుదల.",
    },
    roadmapImpact: {
      title: "అంచనా ప్రభావం",
      body: "3 పనులు పూర్తి చేస్తే అంచనా ఆదా మరియు విడుదలయ్యే నగదు.",
    },
    metricRepeat: {
      title: "పునరావృత కొనుగోలు రేటు",
      body: "ఒకటి కంటే ఎక్కువసార్లు కొనుగోలు చేసే కస్టమర్ల శాతం.",
    },
    metricTurnover: {
      title: "నిల్వ టర్నోవర్",
      body: "సంవత్సరంలో నిల్వ ఎన్నిసార్లు అమ్ముడై మారుతుందో చూపిస్తుంది.",
    },
    simChart: {
      title: "90 రోజుల పరీక్ష",
      body: "ఉత్తమ, ఆశించిన మరియు ప్రతికూల పరిస్థితుల్లో నగదు ప్రవాహ పోలిక.",
    },
  },
};
