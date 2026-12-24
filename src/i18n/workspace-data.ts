import type { LangCode } from "@/i18n/translations";

export type WorkspaceCopy = {
  // Methodology block
  methodTitle: string;
  methodInfoTitle: string;
  methodInfo: string;
  view: string;
  hide: string;
  archTitle: string;

  // Decision buttons
  approveAction: string;
  approvedByYou: string;
  deferred: string;
  defer: string;
  undo: string;

  // Evidence drawer
  drawerTitle: (count: number) => string;
  drawerDesc: string;
  submittedMetrics: string;
  verifiedSources: string;
  verifiedSourcesInfo: string;
  noSources: string;
  workingAssumptions: string;
  workingAssumptionsInfo: string;
  noAssumptions: string;
  forecastConfidence: string;
  forecastConfidenceInfo: string;
  awaitingData: string;
  allVerified: (total: number) => string;
  partialProvided: (count: number, total: number) => string;

  // Consultation workspace
  orchestratorTitle: string;
  execDiagnosis: string;
  execDiagnosisInfo: string;
  rootCausesSub: string;
  actionableRecs: string;
  actionableRecsInfo: string;
  viewInputAudit: string;
  openSimulator: string;
  signOffHeading: string;
  signOffAction: string;
  signOffInfo: string;
  composerPlaceholder: string;
  composerEmptyPlaceholder: string;
  send: string;
  showControls: string;
};

export const WORKSPACE_COPY: Record<LangCode, WorkspaceCopy> = {
  en: {
    methodTitle: "Methodology, Sources & Guardrails · 5 Pillars · 4 Intelligence Layers",
    methodInfoTitle: "Methodology, Sources & Guardrails",
    methodInfo:
      "Explains how our 6 AI agents check your numbers, apply market context, and flag risks before giving advice.",
    view: "View",
    hide: "Hide",
    archTitle: "4-Layer Intelligence Architecture",

    approveAction: "Approve Action",
    approvedByYou: "Approved by you",
    deferred: "Deferred",
    defer: "Defer",
    undo: "Undo",

    drawerTitle: (n) => `Citations & Evidence (${n})`,
    drawerDesc: "Sources and assumptions derived strictly from your current session.",
    submittedMetrics: "SUBMITTED METRICS",
    verifiedSources: "Verified Sources / Data",
    verifiedSourcesInfo: "The business profile and data points provided during intake.",
    noSources: "No verified sources or data provided yet",
    workingAssumptions: "Working Assumptions",
    workingAssumptionsInfo:
      "Contextual estimates used to supplement missing figures where exact data wasn't provided.",
    noAssumptions: "No assumptions generated yet.",
    forecastConfidence: "Forecast Confidence",
    forecastConfidenceInfo:
      "Shows how reliable the AI estimates are based on how complete and consistent your uploaded business numbers are.",
    awaitingData: "N/A - awaiting data",
    allVerified: (total) => `All ${total} core metrics verified & complete`,
    partialProvided: (count, total) => `${count} of ${total} data points provided`,

    orchestratorTitle: "STRATWISE CENTRAL ORCHESTRATOR · Strategic Consultation Response",
    execDiagnosis: "Executive Diagnosis",
    execDiagnosisInfo:
      "The primary operational bottlenecks identified by our agents from your input numbers.",
    rootCausesSub: "3 Root Causes Identified",
    actionableRecs: "Actionable Recommendations",
    actionableRecsInfo:
      "Ranked priority tactics chosen to address your primary strategic goal with minimal risk.",
    viewInputAudit: "View Input Audit",
    openSimulator: "Open Scenario Simulator",
    signOffHeading: "HIGH-IMPACT ACTION REQUIRES OWNER SIGN-OFF",
    signOffAction:
      "Pause winter apparel restocking for Categories B & C (Est. ₹1.45L capital preserved)",
    signOffInfo:
      "High-priority strategic decisions that require your explicit approval before integrating into your dashboard.",
    composerPlaceholder: "Ask Stratwise about your strategy or request specific forecasts...",
    composerEmptyPlaceholder: "Add business data on Data Upload to enable consultation prompts...",
    send: "Send",
    showControls: "Show controls",
  },
  hi: {
    methodTitle: "कार्यपद्धति, स्रोत एवं सुरक्षा नियम · 5 आधार · 4 बुद्धिमत्ता स्तर",
    methodInfoTitle: "कार्यपद्धति, स्रोत एवं सुरक्षा नियम",
    methodInfo:
      "यह बताता है कि सलाह देने से पहले हमारे 6 विशेषज्ञ विभाग आपके आंकड़े, बाजार संदर्भ और जोखिम कैसे जांचते हैं।",
    view: "देखें",
    hide: "छिपाएं",
    archTitle: "4-स्तरीय बुद्धिमत्ता संरचना",

    approveAction: "स्वीकृत करें",
    approvedByYou: "आपके द्वारा स्वीकृत",
    deferred: "स्थगित",
    defer: "स्थगित करें",
    undo: "वापस लें",

    drawerTitle: (n) => `संदर्भ एवं प्रमाण (${n})`,
    drawerDesc: "केवल आपके वर्तमान सत्र से लिए गए स्रोत एवं मान्यताएं।",
    submittedMetrics: "दर्ज मुख्य मान",
    verifiedSources: "सत्यापित स्रोत / आंकड़े",
    verifiedSourcesInfo: "प्रविष्टि के दौरान दिए गए व्यवसाय विवरण एवं मुख्य आंकड़े।",
    noSources: "अभी कोई सत्यापित स्रोत या आंकड़ा नहीं दिया गया",
    workingAssumptions: "कार्यशील मान्यताएं",
    workingAssumptionsInfo: "जहां सटीक मान नहीं दिए गए वहां उपयोग किए गए प्रासंगिक अनुमान।",
    noAssumptions: "अभी कोई मान्यता तैयार नहीं हुई है।",
    forecastConfidence: "अनुमान विश्वसनीयता",
    forecastConfidenceInfo: "आपके आंकड़ों की पूर्णता के आधार पर अनुमान की विश्वसनीयता दर्शाता है।",
    awaitingData: "लागू नहीं - आंकड़ों की प्रतीक्षा",
    allVerified: (total) => `सभी ${total} मुख्य मान सत्यापित एवं पूर्ण`,
    partialProvided: (count, total) => `${total} में से ${count} मान प्रदान किए गए`,

    orchestratorTitle: "स्ट्रैटवाइज मुख्य समन्वयक · रणनीतिक परामर्श उत्तर",
    execDiagnosis: "प्रमुख निदान",
    execDiagnosisInfo: "आपके दिए गए आंकड़ों से पहचानी गई मुख्य संचालन बाधाएं।",
    rootCausesSub: "3 मूल कारण पहचाने गए",
    actionableRecs: "व्यावहारिक सुझाव",
    actionableRecsInfo: "कम जोखिम के साथ मुख्य लक्ष्य पाने के लिए क्रमबद्ध रणनीतियां।",
    viewInputAudit: "आगत जांच देखें",
    openSimulator: "जोखिम परीक्षक खोलें",
    signOffHeading: "महत्वपूर्ण कार्य हेतु मालिक की अनुमति आवश्यक",
    signOffAction: "श्रेणी ख व ग के सर्दियों के कपड़ों की पुनः खरीद रोकें (लगभग ₹1.45 लाख सुरक्षित)",
    signOffInfo: "मुख्य रणनीतिक निर्णय जिन्हें पटल पर जोड़ने से पहले आपकी स्पष्ट स्वीकृति जरूरी है।",
    composerPlaceholder: "अपनी रणनीति या अनुमान के बारे में प्रश्न लिखें...",
    composerEmptyPlaceholder: "परामर्श शुरू करने के लिए आंकड़ा प्रविष्टि में विवरण जोड़ें...",
    send: "भेजें",
    showControls: "विकल्प दिखाएं",
  },
  bn: {
    methodTitle: "পদ্ধতি, উৎস ও সুরক্ষা নীতি · ৫টি স্তম্ভ · ৪টি স্তর",
    methodInfoTitle: "পদ্ধতি, উৎস ও সুরক্ষা নীতি",
    methodInfo: "পরামর্শের আগে কীভাবে তথ্য, বাজার ও ঝুঁকি যাচাই করা হয় তা ব্যাখ্যা করে।",
    view: "দেখুন",
    hide: "লুকান",
    archTitle: "৪-স্তরীয় বুদ্ধিমত্তা কাঠামো",
    approveAction: "অনুমোদন করুন",
    approvedByYou: "আপনার অনুমোদিত",
    deferred: "স্থগিত",
    defer: "স্থগিত করুন",
    undo: "ফিরিয়ে আনুন",
    drawerTitle: (n) => `সূত্র ও প্রমাণ (${n})`,
    drawerDesc: "কেবল আপনার বর্তমান সেশনের উৎস ও অনুমান।",
    submittedMetrics: "প্রদত্ত মূল সূচক",
    verifiedSources: "যাচাইকৃত উৎস / তথ্য",
    verifiedSourcesInfo: "প্রদত্ত ব্যবসার বিবরণ ও তথ্য।",
    noSources: "এখনও কোনো যাচাইকৃত উৎস দেওয়া হয়নি",
    workingAssumptions: "কার্যকরী অনুমান",
    workingAssumptionsInfo: "অনুপস্থিত তথ্যের ক্ষেত্রে ব্যবহৃত প্রাসঙ্গিক অনুমান।",
    noAssumptions: "এখনও কোনো অনুমান তৈরি হয়নি।",
    forecastConfidence: "পূর্বাভাস নির্ভরযোগ্যতা",
    forecastConfidenceInfo: "তথ্যের সম্পূর্ণতার ভিত্তিতে পূর্বাভাসের নির্ভরযোগ্যতা।",
    awaitingData: "প্রযোজ্য নয় - তথ্যের অপেক্ষায়",
    allVerified: (total) => `সব ${total}টি মূল সূচক যাচাইকৃত`,
    partialProvided: (count, total) => `${total}টির মধ্যে ${count}টি তথ্য দেওয়া হয়েছে`,
    orchestratorTitle: "স্ট্র্যাটওয়াইজ প্রধান সমন্বয়ক · পরামর্শ উত্তর",
    execDiagnosis: "প্রধান বিশ্লেষণ",
    execDiagnosisInfo: "আপনার তথ্য থেকে শনাক্ত প্রধান সমস্যা।",
    rootCausesSub: "৩টি মূল কারণ শনাক্ত",
    actionableRecs: "করণীয় প্রস্তাবনা",
    actionableRecsInfo: "কম ঝুঁকিতে লক্ষ্য অর্জনের ক্রমবদ্ধ কৌশল।",
    viewInputAudit: "তথ্য যাচাই দেখুন",
    openSimulator: "ঝুঁকি পরীক্ষক খুলুন",
    signOffHeading: "গুরুত্বপূর্ণ সিদ্ধান্তে মালিকের অনুমোদন প্রয়োজন",
    signOffAction: "বিভাগ খ ও গ-এর শীতের পোশাক পুনরায় কেনা স্থগিত (আনুমানিক ₹১.৪৫ লক্ষ সাশ্রয়)",
    signOffInfo: "বোর্ডে যুক্ত করার আগে এই সিদ্ধান্তে আপনার স্পষ্ট অনুমোদন প্রয়োজন।",
    composerPlaceholder: "আপনার কৌশল বা পূর্বাভাস সম্পর্কে লিখুন...",
    composerEmptyPlaceholder: "পরামর্শ শুরু করতে তথ্য প্রদান করুন...",
    send: "পাঠান",
    showControls: "নিয়ন্ত্রণ দেখান",
  },
  mr: {
    methodTitle: "कार्यपद्धती, स्रोत व सुरक्षा नियम · ५ आधार · ४ स्तर",
    methodInfoTitle: "कार्यपद्धती, स्रोत व सुरक्षा नियम",
    methodInfo: "सल्ल्यापूर्वी माहिती, बाजार व जोखीम कशी तपासली जाते ते स्पष्ट करते.",
    view: "पहा",
    hide: "लपवा",
    archTitle: "४-स्तरीय बुद्धिमत्ता रचना",
    approveAction: "मंजूर करा",
    approvedByYou: "तुमच्याद्वारे मंजूर",
    deferred: "स्थगित",
    defer: "स्थगित करा",
    undo: "रद्द करा",
    drawerTitle: (n) => `संदर्भ व पुरावे (${n})`,
    drawerDesc: "केवळ सध्याच्या सत्रातील स्रोत व गृहीतके.",
    submittedMetrics: "नोंदवलेले मुख्य निर्देशांक",
    verifiedSources: "पडताळलेले स्रोत / माहिती",
    verifiedSourcesInfo: "नोंदणीत दिलेली माहिती.",
    noSources: "अद्याप कोणताही पडताळलेला स्रोत नाही",
    workingAssumptions: "कार्यरत गृहीतके",
    workingAssumptionsInfo: "गहाळ आकडेवारीसाठी वापरलेले अंदाज.",
    noAssumptions: "अद्याप कोणतेही गृहीतक नाही.",
    forecastConfidence: "अंदाज विश्वासार्हता",
    forecastConfidenceInfo: "माहितीच्या पूर्णतेवर आधारित विश्वासार्हता.",
    awaitingData: "लागू नाही - माहितीची प्रतीक्षा",
    allVerified: (total) => `सर्व ${total} मुख्य आकडे पडताळले`,
    partialProvided: (count, total) => `${total} पैकी ${count} आकडे दिले`,
    orchestratorTitle: "स्ट्रॅटवाईज मुख्य समन्वयक · सल्ला उत्तर",
    execDiagnosis: "प्रमुख निदान",
    execDiagnosisInfo: "तुमच्या माहितीतून ओळखलेले मुख्य अडथळे.",
    rootCausesSub: "३ मूळ कारणे ओळखली",
    actionableRecs: "कृतीयोग्य शिफारसी",
    actionableRecsInfo: "कमी जोखमीत उद्दिष्ट गाठण्यासाठी क्रमबद्ध धोरणे.",
    viewInputAudit: "आगत तपासणी पहा",
    openSimulator: "जोखीम परीक्षक उघडा",
    signOffHeading: "महत्त्वाच्या निर्णयासाठी मालकाची मंजुरी आवश्यक",
    signOffAction: "श्रेणी ब व क च्या कपड्यांची पुनर्खरेदी थांबवा (अंदाजे ₹१.४५ लाख बचत)",
    signOffInfo: "फलकावर जोडण्यापूर्वी तुमची स्पष्ट मंजुरी आवश्यक.",
    composerPlaceholder: "तुमच्या धोरणाबाबत प्रश्न विचारा...",
    composerEmptyPlaceholder: "सल्ला सुरू करण्यासाठी माहिती नोंदवा...",
    send: "पाठवा",
    showControls: "पर्याय दाखवा",
  },
  ta: {
    methodTitle: "முறை, ஆதாரங்கள் & பாதுகாப்பு · 5 தூண்கள் · 4 நிலைகள்",
    methodInfoTitle: "முறை, ஆதாரங்கள் & பாதுகாப்பு",
    methodInfo: "ஆலோசனைக்கு முன் தரவு மற்றும் இடர்கள் எவ்வாறு சரிபார்க்கப்படுகின்றன என விளக்குகிறது.",
    view: "பார்க்க",
    hide: "மறை",
    archTitle: "4-நிலை நுண்ணறிவு அமைப்பு",
    approveAction: "ஒப்புதல் அளி",
    approvedByYou: "நீங்கள் ஒப்புதல் அளித்தீர்கள்",
    deferred: "ஒத்திவைக்கப்பட்டது",
    defer: "ஒத்திவை",
    undo: "மீளமை",
    drawerTitle: (n) => `ஆதாரங்கள் & சான்றுகள் (${n})`,
    drawerDesc: "தற்போதைய அமர்வில் இருந்து பெறப்பட்ட ஆதாரங்கள்.",
    submittedMetrics: "வழங்கப்பட்ட குறியீடுகள்",
    verifiedSources: "சரிபார்க்கப்பட்ட ஆதாரங்கள்",
    verifiedSourcesInfo: "நீங்கள் வழங்கிய வணிக விவரங்கள்.",
    noSources: "இன்னும் ஆதாரம் வழங்கப்படவில்லை",
    workingAssumptions: "செயல்பாட்டு அனுமானங்கள்",
    workingAssumptionsInfo: "விடுபட்ட எண்களுக்குப் பயன்படுத்தப்பட்ட மதிப்பீடுகள்.",
    noAssumptions: "இன்னும் அனுமானங்கள் இல்லை.",
    forecastConfidence: "கணிப்பு நம்பகத்தன்மை",
    forecastConfidenceInfo: "உங்கள் தரவின் முழுமை அடிப்படையில் நம்பகத்தன்மை.",
    awaitingData: "தரவு காத்திருப்பில்",
    allVerified: (total) => `அனைத்து ${total} குறியீடுகளும் சரிபார்க்கப்பட்டன`,
    partialProvided: (count, total) => `${total}-இல் ${count} வழங்கப்பட்டன`,
    orchestratorTitle: "ஸ்ட்ராட்வைஸ் மைய ஒருங்கிணைப்பாளர் · ஆலோசனை பதில்",
    execDiagnosis: "முக்கிய ஆய்வு",
    execDiagnosisInfo: "உங்கள் தரவிலிருந்து கண்டறியப்பட்ட முக்கிய தடைகள்.",
    rootCausesSub: "3 மூல காரணங்கள் கண்டறியப்பட்டன",
    actionableRecs: "நடைமுறை பரிந்துரைகள்",
    actionableRecsInfo: "குறைந்த இடரில் இலக்கை அடையும் வழிகள்.",
    viewInputAudit: "உள்ளீட்டு ஆய்வைப் பார்க்க",
    openSimulator: "இடர் ஆய்வியைத் திறக்க",
    signOffHeading: "முக்கிய செயலுக்கு உரிமையாளர் ஒப்புதல் தேவை",
    signOffAction: "வகை B & C மறு கொள்முதல் நிறுத்தம் (மதிப்பீடு ₹1.45L சேமிப்பு)",
    signOffInfo: "பலகையில் சேர்க்க உங்கள் ஒப்புதல் அவசியம்.",
    composerPlaceholder: "உங்கள் உத்தி அல்லது கணிப்பு குறித்து கேளுங்கள்...",
    composerEmptyPlaceholder: "தரவு பதிவு செய்த பின் கேட்கலாம்...",
    send: "அனுப்பு",
    showControls: "கட்டுப்பாடுகளைக் காட்டு",
  },
  te: {
    methodTitle: "విధానం, మూలాలు & భద్రతా నియమాలు · 5 స్తంభాలు · 4 స్థాయిలు",
    methodInfoTitle: "విధానం, మూలాలు & భద్రతా నియమాలు",
    methodInfo: "సలహాకు ముందు సమాచారం మరియు ప్రమాదాలు ఎలా తనిఖీ చేస్తారో వివరిస్తుంది.",
    view: "చూడండి",
    hide: "దాచండి",
    archTitle: "4-స్థాయిల మేధస్సు నిర్మాణం",
    approveAction: "ఆమోదించండి",
    approvedByYou: "మీరు ఆమోదించారు",
    deferred: "వాయిదా",
    defer: "వాయిదా వేయండి",
    undo: "రద్దు చేయండి",
    drawerTitle: (n) => `మూలాలు & ఆధారాలు (${n})`,
    drawerDesc: "ప్రస్తుత సెషన్ నుండి తీసుకున్న మూలాలు మరియు ఊహలు.",
    submittedMetrics: "నమోదు చేసిన సూచికలు",
    verifiedSources: "ధృవీకరించిన మూలాలు / సమాచారం",
    verifiedSourcesInfo: "మీరు అందించిన వ్యాపార వివరాలు.",
    noSources: "ఇంకా మూలాలు అందించలేదు",
    workingAssumptions: "పని ఊహలు",
    workingAssumptionsInfo: "లేని అంకెల కోసం వాడిన సందర్భోచిత అంచనాలు.",
    noAssumptions: "ఇంకా ఊహలు లేవు.",
    forecastConfidence: "అంచనా విశ్వసనీయత",
    forecastConfidenceInfo: "సమాచార పూర్తిత ఆధారంగా విశ్వసనీయత.",
    awaitingData: "సమాచారం కోసం వేచి ఉంది",
    allVerified: (total) => `అన్ని ${total} ముఖ్య సూచికలు ధృవీకరించబడ్డాయి`,
    partialProvided: (count, total) => `${total} లో ${count} అందించబడ్డాయి`,
    orchestratorTitle: "స్ట్రాట్‌వైజ్ ప్రధాన సమన్వయకర్త · సంప్రదింపు సమాధానం",
    execDiagnosis: "ప్రధాన నిర్ధారణ",
    execDiagnosisInfo: "మీ సమాచారం నుండి గుర్తించిన ప్రధాన అడ్డంకులు.",
    rootCausesSub: "3 మూల కారణాలు గుర్తించబడ్డాయి",
    actionableRecs: "ఆచరణాత్మక సూచనలు",
    actionableRecsInfo: "తక్కువ ప్రమాదంతో లక్ష్యాన్ని చేరుకునే వ్యూహాలు.",
    viewInputAudit: "సమాచార తనిఖీ చూడండి",
    openSimulator: "ప్రమాద పరీక్షకుడిని తెరవండి",
    signOffHeading: "ముఖ్యమైన చర్యకు యజమాని ఆమోదం అవసరం",
    signOffAction: "వర్గం B & C మళ్లీ కొనుగోలు నిలిపివేత (అంచనా ₹1.45L ఆదా)",
    signOffInfo: "పలకలో చేర్చడానికి ముందు మీ ఆమోదం అవసరం.",
    composerPlaceholder: "మీ వ్యూహం లేదా అంచనాల గురించి అడగండి...",
    composerEmptyPlaceholder: "సంప్రదింపు కోసం ముందుగా సమాచారం జోడించండి...",
    send: "పంపండి",
    showControls: "నియంత్రణలు చూపండి",
  },
};
