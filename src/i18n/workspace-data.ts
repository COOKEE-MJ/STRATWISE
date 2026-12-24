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
    methodTitle: "How We Prepare Your Advice",
    methodInfoTitle: "How this advice is prepared",
    methodInfo:
      "We review the business figures you share, note assumptions, and explain key risks before suggesting next steps.",
    view: "View",
    hide: "Hide",
    archTitle: "How the review works",

    approveAction: "Approve Action",
    approvedByYou: "Approved by you",
    deferred: "Deferred",
    defer: "Defer",
    undo: "Undo",

    drawerTitle: (n) => `Citations & Evidence (${n})`,
    drawerDesc: "Sources and assumptions derived strictly from your current session.",
    submittedMetrics: "SUBMITTED METRICS",
    verifiedSources: "Business Figures & Sources",
    verifiedSourcesInfo:
      "Numbers and records you entered or attached. Attached files are listed, but their contents are not checked.",
    noSources: "No business figures or files added yet",
    workingAssumptions: "Working Assumptions",
    workingAssumptionsInfo:
      "Contextual estimates used to supplement missing figures where exact data wasn't provided.",
    noAssumptions: "No assumptions generated yet.",
    forecastConfidence: "Forecast Confidence",
    forecastConfidenceInfo:
      "Add actual sales and expense records, fill in stock-age details, and replace estimates with actuals to raise confidence.",
    awaitingData: "N/A - awaiting data",
    allVerified: (total) => `All ${total} core figures entered`,
    partialProvided: (count, total) => `${count} of ${total} data points provided`,

    orchestratorTitle: "Your Strategy Consultation",
    execDiagnosis: "Business Diagnosis",
    execDiagnosisInfo:
      "Main issues suggested by the information you shared. Review them against your experience of the business.",
    rootCausesSub: "3 Key Issues to Review",
    actionableRecs: "Actionable Recommendations",
    actionableRecsInfo:
      "Practical actions ordered around your main business goal. Review the likely cost and risk before deciding.",
    viewInputAudit: "Review Your Information",
    openSimulator: "Open Scenario Planner",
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
    methodTitle: "आपकी सलाह कैसे तैयार होती है",
    methodInfoTitle: "यह सलाह कैसे तैयार होती है",
    methodInfo:
      "हम आपके दिए व्यावसायिक आंकड़ों की समीक्षा करते हैं, मान्यताओं को बताते हैं और अगले कदम सुझाने से पहले जरूरी जोखिम समझाते हैं।",
    view: "देखें",
    hide: "छिपाएं",
    archTitle: "समीक्षा की प्रक्रिया",

    approveAction: "स्वीकृत करें",
    approvedByYou: "आपके द्वारा स्वीकृत",
    deferred: "स्थगित",
    defer: "स्थगित करें",
    undo: "वापस लें",

    drawerTitle: (n) => `संदर्भ एवं प्रमाण (${n})`,
    drawerDesc: "केवल आपके वर्तमान सत्र से लिए गए स्रोत एवं मान्यताएं।",
    submittedMetrics: "दर्ज मुख्य मान",
    verifiedSources: "व्यावसायिक आंकड़े एवं स्रोत",
    verifiedSourcesInfo:
      "आपके दर्ज या संलग्न किए गए आंकड़े और रिकॉर्ड। संलग्न फाइलें दिखती हैं, लेकिन उनकी सामग्री जांची नहीं जाती।",
    noSources: "अभी कोई व्यावसायिक आंकड़ा या फाइल नहीं जोड़ी गई",
    workingAssumptions: "कार्यशील मान्यताएं",
    workingAssumptionsInfo: "जहां सटीक मान नहीं दिए गए वहां उपयोग किए गए प्रासंगिक अनुमान।",
    noAssumptions: "अभी कोई मान्यता तैयार नहीं हुई है।",
    forecastConfidence: "अनुमान विश्वसनीयता",
    forecastConfidenceInfo:
      "विश्वसनीयता बढ़ाने के लिए वास्तविक बिक्री और खर्च के रिकॉर्ड जोड़ें, भंडार की उम्र से जुड़ी जानकारी भरें और अनुमान की जगह वास्तविक आंकड़े दें।",
    awaitingData: "लागू नहीं - आंकड़ों की प्रतीक्षा",
    allVerified: (total) => `सभी ${total} मुख्य आंकड़े दर्ज हैं`,
    partialProvided: (count, total) => `${total} में से ${count} मान प्रदान किए गए`,

    orchestratorTitle: "आपकी रणनीति परामर्श",
    execDiagnosis: "व्यवसाय की स्थिति",
    execDiagnosisInfo: "आपकी दी जानकारी से दिखने वाली मुख्य समस्याएं। इन्हें अपने व्यवसाय के अनुभव से जांचें।",
    rootCausesSub: "समीक्षा के लिए 3 मुख्य मुद्दे",
    actionableRecs: "व्यावहारिक सुझाव",
    actionableRecsInfo:
      "मुख्य व्यावसायिक लक्ष्य के अनुसार क्रमबद्ध व्यावहारिक कदम। निर्णय से पहले लागत और जोखिम देखें।",
    viewInputAudit: "अपनी जानकारी की समीक्षा करें",
    openSimulator: "परिदृश्य योजना खोलें",
    signOffHeading: "महत्वपूर्ण कार्य हेतु मालिक की अनुमति आवश्यक",
    signOffAction: "श्रेणी ख व ग के सर्दियों के कपड़ों की पुनः खरीद रोकें (लगभग ₹1.45 लाख सुरक्षित)",
    signOffInfo: "मुख्य रणनीतिक निर्णय जिन्हें पटल पर जोड़ने से पहले आपकी स्पष्ट स्वीकृति जरूरी है।",
    composerPlaceholder: "अपनी रणनीति या अनुमान के बारे में प्रश्न लिखें...",
    composerEmptyPlaceholder: "परामर्श शुरू करने के लिए आंकड़ा प्रविष्टि में विवरण जोड़ें...",
    send: "भेजें",
    showControls: "विकल्प दिखाएं",
  },
  bn: {
    methodTitle: "আপনার পরামর্শ কীভাবে তৈরি হয়",
    methodInfoTitle: "এই পরামর্শ কীভাবে তৈরি হয়",
    methodInfo:
      "আপনার দেওয়া ব্যবসার হিসাব দেখি, অনুমানগুলো জানাই এবং পরের পদক্ষেপের আগে গুরুত্বপূর্ণ ঝুঁকি ব্যাখ্যা করি।",
    view: "দেখুন",
    hide: "লুকান",
    archTitle: "পর্যালোচনার ধাপ",
    approveAction: "অনুমোদন করুন",
    approvedByYou: "আপনার অনুমোদিত",
    deferred: "স্থগিত",
    defer: "স্থগিত করুন",
    undo: "ফিরিয়ে আনুন",
    drawerTitle: (n) => `সূত্র ও প্রমাণ (${n})`,
    drawerDesc: "কেবল আপনার বর্তমান সেশনের উৎস ও অনুমান।",
    submittedMetrics: "প্রদত্ত মূল সূচক",
    verifiedSources: "ব্যবসার হিসাব ও উৎস",
    verifiedSourcesInfo:
      "আপনার দেওয়া বা সংযুক্ত হিসাব ও নথি। সংযুক্ত ফাইলের ভেতরের তথ্য পরীক্ষা করা হয় না।",
    noSources: "এখনও ব্যবসার হিসাব বা ফাইল যোগ করা হয়নি",
    workingAssumptions: "কার্যকরী অনুমান",
    workingAssumptionsInfo: "অনুপস্থিত তথ্যের ক্ষেত্রে ব্যবহৃত প্রাসঙ্গিক অনুমান।",
    noAssumptions: "এখনও কোনো অনুমান তৈরি হয়নি।",
    forecastConfidence: "পূর্বাভাস নির্ভরযোগ্যতা",
    forecastConfidenceInfo:
      "নির্ভরযোগ্যতা বাড়াতে প্রকৃত বিক্রয় ও খরচের নথি দিন, মজুদের বয়সের তথ্য পূরণ করুন এবং অনুমানের বদলে প্রকৃত হিসাব দিন।",
    awaitingData: "প্রযোজ্য নয় - তথ্যের অপেক্ষায়",
    allVerified: (total) => `সব ${total}টি মূল হিসাব দেওয়া হয়েছে`,
    partialProvided: (count, total) => `${total}টির মধ্যে ${count}টি তথ্য দেওয়া হয়েছে`,
    orchestratorTitle: "আপনার ব্যবসার কৌশল পরামর্শ",
    execDiagnosis: "ব্যবসার অবস্থা",
    execDiagnosisInfo: "আপনার দেওয়া তথ্য থেকে বোঝা প্রধান সমস্যা। নিজের অভিজ্ঞতার সঙ্গে মিলিয়ে দেখুন।",
    rootCausesSub: "পর্যালোচনার জন্য ৩টি বিষয়",
    actionableRecs: "করণীয় প্রস্তাবনা",
    actionableRecsInfo:
      "আপনার প্রধান ব্যবসায়িক লক্ষ্য অনুযায়ী সাজানো বাস্তব পদক্ষেপ। সিদ্ধান্তের আগে খরচ ও ঝুঁকি দেখুন।",
    viewInputAudit: "আপনার তথ্য পর্যালোচনা",
    openSimulator: "পরিকল্পনার পরিস্থিতি দেখুন",
    signOffHeading: "গুরুত্বপূর্ণ সিদ্ধান্তে মালিকের অনুমোদন প্রয়োজন",
    signOffAction: "বিভাগ খ ও গ-এর শীতের পোশাক পুনরায় কেনা স্থগিত (আনুমানিক ₹১.৪৫ লক্ষ সাশ্রয়)",
    signOffInfo: "বোর্ডে যুক্ত করার আগে এই সিদ্ধান্তে আপনার স্পষ্ট অনুমোদন প্রয়োজন।",
    composerPlaceholder: "আপনার কৌশল বা পূর্বাভাস সম্পর্কে লিখুন...",
    composerEmptyPlaceholder: "পরামর্শ শুরু করতে তথ্য প্রদান করুন...",
    send: "পাঠান",
    showControls: "নিয়ন্ত্রণ দেখান",
  },
  mr: {
    methodTitle: "तुमचा सल्ला कसा तयार होतो",
    methodInfoTitle: "हा सल्ला कसा तयार होतो",
    methodInfo:
      "तुम्ही दिलेल्या व्यावसायिक आकड्यांचा आढावा घेतो, गृहीतके स्पष्ट करतो आणि पुढील पावले सुचवण्यापूर्वी महत्त्वाच्या जोखमी सांगतो.",
    view: "पहा",
    hide: "लपवा",
    archTitle: "आढाव्याची पद्धत",
    approveAction: "मंजूर करा",
    approvedByYou: "तुमच्याद्वारे मंजूर",
    deferred: "स्थगित",
    defer: "स्थगित करा",
    undo: "रद्द करा",
    drawerTitle: (n) => `संदर्भ व पुरावे (${n})`,
    drawerDesc: "केवळ सध्याच्या सत्रातील स्रोत व गृहीतके.",
    submittedMetrics: "नोंदवलेले मुख्य निर्देशांक",
    verifiedSources: "व्यावसायिक आकडे व स्रोत",
    verifiedSourcesInfo:
      "तुम्ही नोंदवलेले किंवा जोडलेले आकडे व नोंदी. जोडलेल्या फाइलमधील माहिती तपासली जात नाही.",
    noSources: "अद्याप व्यावसायिक आकडे किंवा फाइल जोडलेली नाही",
    workingAssumptions: "कार्यरत गृहीतके",
    workingAssumptionsInfo: "गहाळ आकडेवारीसाठी वापरलेले अंदाज.",
    noAssumptions: "अद्याप कोणतेही गृहीतक नाही.",
    forecastConfidence: "अंदाज विश्वासार्हता",
    forecastConfidenceInfo:
      "विश्वास वाढवण्यासाठी प्रत्यक्ष विक्री व खर्चाच्या नोंदी जोडा, साठ्याच्या वयातील माहिती भरा आणि अंदाजाऐवजी प्रत्यक्ष आकडे द्या.",
    awaitingData: "लागू नाही - माहितीची प्रतीक्षा",
    allVerified: (total) => `सर्व ${total} मुख्य आकडे नोंदवले`,
    partialProvided: (count, total) => `${total} पैकी ${count} आकडे दिले`,
    orchestratorTitle: "तुमच्या व्यवसायासाठी धोरण सल्ला",
    execDiagnosis: "व्यवसायाचा आढावा",
    execDiagnosisInfo: "तुम्ही दिलेल्या माहितीतून दिसणाऱ्या मुख्य अडचणी. तुमच्या अनुभवाशी त्यांची पडताळणी करा.",
    rootCausesSub: "आढाव्यासाठी ३ मुख्य मुद्दे",
    actionableRecs: "कृतीयोग्य शिफारसी",
    actionableRecsInfo: "मुख्य व्यावसायिक उद्दिष्टानुसार क्रमबद्ध कृती. निर्णयापूर्वी खर्च व जोखीम तपासा.",
    viewInputAudit: "तुमची माहिती तपासा",
    openSimulator: "पर्यायांचे नियोजन उघडा",
    signOffHeading: "महत्त्वाच्या निर्णयासाठी मालकाची मंजुरी आवश्यक",
    signOffAction: "श्रेणी ब व क च्या कपड्यांची पुनर्खरेदी थांबवा (अंदाजे ₹१.४५ लाख बचत)",
    signOffInfo: "फलकावर जोडण्यापूर्वी तुमची स्पष्ट मंजुरी आवश्यक.",
    composerPlaceholder: "तुमच्या धोरणाबाबत प्रश्न विचारा...",
    composerEmptyPlaceholder: "सल्ला सुरू करण्यासाठी माहिती नोंदवा...",
    send: "पाठवा",
    showControls: "पर्याय दाखवा",
  },
  ta: {
    methodTitle: "உங்கள் ஆலோசனை எப்படித் தயாராகிறது",
    methodInfoTitle: "இந்த ஆலோசனை எப்படித் தயாராகிறது",
    methodInfo:
      "நீங்கள் பகிரும் வணிக எண்களைப் பார்த்து, மதிப்பீடுகளைத் தெளிவுபடுத்தி, அடுத்த படிகளைச் சொல்லும் முன் முக்கிய இடர்களை விளக்குகிறோம்.",
    view: "பார்க்க",
    hide: "மறை",
    archTitle: "மதிப்பாய்வு முறை",
    approveAction: "ஒப்புதல் அளி",
    approvedByYou: "நீங்கள் ஒப்புதல் அளித்தீர்கள்",
    deferred: "ஒத்திவைக்கப்பட்டது",
    defer: "ஒத்திவை",
    undo: "மீளமை",
    drawerTitle: (n) => `ஆதாரங்கள் & சான்றுகள் (${n})`,
    drawerDesc: "தற்போதைய அமர்வில் இருந்து பெறப்பட்ட ஆதாரங்கள்.",
    submittedMetrics: "வழங்கப்பட்ட குறியீடுகள்",
    verifiedSources: "வணிக எண்கள் & ஆதாரங்கள்",
    verifiedSourcesInfo:
      "நீங்கள் உள்ளிட்ட அல்லது இணைத்த எண்கள் மற்றும் பதிவுகள். இணைத்த கோப்புகளின் உள்ளடக்கம் சரிபார்க்கப்படாது.",
    noSources: "வணிக எண்கள் அல்லது கோப்புகள் இன்னும் சேர்க்கப்படவில்லை",
    workingAssumptions: "செயல்பாட்டு அனுமானங்கள்",
    workingAssumptionsInfo: "விடுபட்ட எண்களுக்குப் பயன்படுத்தப்பட்ட மதிப்பீடுகள்.",
    noAssumptions: "இன்னும் அனுமானங்கள் இல்லை.",
    forecastConfidence: "கணிப்பு நம்பகத்தன்மை",
    forecastConfidenceInfo:
      "நம்பகத்தன்மையை உயர்த்த உண்மையான விற்பனை மற்றும் செலவுப் பதிவுகளைச் சேர்த்து, இருப்பு வயது விவரங்களை நிரப்பி, மதிப்பீடுகளுக்குப் பதில் உண்மை எண்களைப் பயன்படுத்தவும்.",
    awaitingData: "தரவு காத்திருப்பில்",
    allVerified: (total) => `அனைத்து ${total} முக்கிய எண்களும் உள்ளிடப்பட்டன`,
    partialProvided: (count, total) => `${total}-இல் ${count} வழங்கப்பட்டன`,
    orchestratorTitle: "உங்கள் வணிக உத்தி ஆலோசனை",
    execDiagnosis: "வணிக நிலை",
    execDiagnosisInfo:
      "நீங்கள் பகிர்ந்த தகவலில் தெரியும் முக்கிய சிக்கல்கள். உங்கள் வணிக அனுபவத்துடன் ஒப்பிட்டுப் பாருங்கள்.",
    rootCausesSub: "மதிப்பாய்வு செய்ய 3 முக்கிய அம்சங்கள்",
    actionableRecs: "நடைமுறை பரிந்துரைகள்",
    actionableRecsInfo:
      "முக்கிய வணிக இலக்கின் அடிப்படையில் வரிசைப்படுத்தப்பட்ட செயல்கள். முடிவுக்கு முன் செலவையும் இடரையும் பாருங்கள்.",
    viewInputAudit: "உங்கள் தகவலைப் பாருங்கள்",
    openSimulator: "சாத்தியமான முடிவுகளைப் பார்",
    signOffHeading: "முக்கிய செயலுக்கு உரிமையாளர் ஒப்புதல் தேவை",
    signOffAction: "வகை B & C மறு கொள்முதல் நிறுத்தம் (மதிப்பீடு ₹1.45L சேமிப்பு)",
    signOffInfo: "பலகையில் சேர்க்க உங்கள் ஒப்புதல் அவசியம்.",
    composerPlaceholder: "உங்கள் உத்தி அல்லது கணிப்பு குறித்து கேளுங்கள்...",
    composerEmptyPlaceholder: "தரவு பதிவு செய்த பின் கேட்கலாம்...",
    send: "அனுப்பு",
    showControls: "கட்டுப்பாடுகளைக் காட்டு",
  },
  te: {
    methodTitle: "మీ సలహా ఎలా సిద్ధమవుతుంది",
    methodInfoTitle: "ఈ సలహా ఎలా సిద్ధమవుతుంది",
    methodInfo:
      "మీరు ఇచ్చిన వ్యాపార అంకెలను పరిశీలించి, అంచనాలను స్పష్టం చేసి, తదుపరి చర్యలు సూచించే ముందు ముఖ్య ప్రమాదాలను వివరిస్తాం.",
    view: "చూడండి",
    hide: "దాచండి",
    archTitle: "సమీక్ష విధానం",
    approveAction: "ఆమోదించండి",
    approvedByYou: "మీరు ఆమోదించారు",
    deferred: "వాయిదా",
    defer: "వాయిదా వేయండి",
    undo: "రద్దు చేయండి",
    drawerTitle: (n) => `మూలాలు & ఆధారాలు (${n})`,
    drawerDesc: "ప్రస్తుత సెషన్ నుండి తీసుకున్న మూలాలు మరియు ఊహలు.",
    submittedMetrics: "నమోదు చేసిన సూచికలు",
    verifiedSources: "వ్యాపార అంకెలు & మూలాలు",
    verifiedSourcesInfo: "మీరు నమోదు చేసిన లేదా జోడించిన అంకెలు, రికార్డులు. జోడించిన ఫైళ్లలోని సమాచారం తనిఖీ చేయబడదు.",
    noSources: "ఇంకా వ్యాపార అంకెలు లేదా ఫైళ్లు జోడించలేదు",
    workingAssumptions: "పని ఊహలు",
    workingAssumptionsInfo: "లేని అంకెల కోసం వాడిన సందర్భోచిత అంచనాలు.",
    noAssumptions: "ఇంకా ఊహలు లేవు.",
    forecastConfidence: "అంచనా విశ్వసనీయత",
    forecastConfidenceInfo:
      "నమ్మకాన్ని పెంచడానికి వాస్తవ అమ్మకాలు, ఖర్చుల రికార్డులు జోడించి, నిల్వ వయస్సు వివరాలు నింపి, అంచనాల బదులు వాస్తవ అంకెలు వాడండి.",
    awaitingData: "సమాచారం కోసం వేచి ఉంది",
    allVerified: (total) => `అన్ని ${total} ముఖ్య అంకెలు నమోదు చేశారు`,
    partialProvided: (count, total) => `${total} లో ${count} అందించబడ్డాయి`,
    orchestratorTitle: "మీ వ్యాపార వ్యూహ సలహా",
    execDiagnosis: "వ్యాపార స్థితి",
    execDiagnosisInfo: "మీరు ఇచ్చిన సమాచారం సూచించే ప్రధాన సమస్యలు. మీ వ్యాపార అనుభవంతో పోల్చి చూడండి.",
    rootCausesSub: "సమీక్షించాల్సిన 3 ముఖ్య అంశాలు",
    actionableRecs: "ఆచరణాత్మక సూచనలు",
    actionableRecsInfo:
      "ప్రధాన వ్యాపార లక్ష్యానికి అనుగుణంగా క్రమబద్ధం చేసిన చర్యలు. నిర్ణయానికి ముందు ఖర్చు, ప్రమాదం చూడండి.",
    viewInputAudit: "మీ సమాచారాన్ని సమీక్షించండి",
    openSimulator: "ఫలితాల ప్రణాళిక తెరవండి",
    signOffHeading: "ముఖ్యమైన చర్యకు యజమాని ఆమోదం అవసరం",
    signOffAction: "వర్గం B & C మళ్లీ కొనుగోలు నిలిపివేత (అంచనా ₹1.45L ఆదా)",
    signOffInfo: "పలకలో చేర్చడానికి ముందు మీ ఆమోదం అవసరం.",
    composerPlaceholder: "మీ వ్యూహం లేదా అంచనాల గురించి అడగండి...",
    composerEmptyPlaceholder: "సంప్రదింపు కోసం ముందుగా సమాచారం జోడించండి...",
    send: "పంపండి",
    showControls: "నియంత్రణలు చూపండి",
  },
};
