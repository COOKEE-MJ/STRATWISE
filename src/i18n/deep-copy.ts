import type { LangCode } from "@/i18n/translations";

export const deepEn = {
  // Export Dossier Modal
  "dossier.trigger": "Export Advisory Dossier",
  "dossier.title": "EXPORT ADVISORY DOSSIER",
  "dossier.subtitle": "Review and generate your formal strategy dossier (PDF)",
  "dossier.sectionsHeader": "Sections to Include ({count} of {total})",
  "dossier.selectAll": "Select All",
  "dossier.clearAll": "Clear",
  "dossier.emptyWarning": "Select at least one section to export.",
  "dossier.printHint":
    'Print tip: Keep "Headers and footers" turned off in your browser\'s Save as PDF dialog if it overrides the clean dossier footer.',
  "dossier.cancel": "Cancel",
  "dossier.download": "Download PDF Dossier",

  // Landing section headers & FAQs
  "landing.capPreview": "STRATEGY CAPABILITY PREVIEW",
  "landing.connectedAgents": "6 Connected AI Agents",
  "landing.kpiReadiness": "KPI Readiness Indicators",
  "landing.featuresTitle": "Platform Features & Core Qualities",
  "landing.faqTitle": "Frequently Asked Questions",
  "landing.faqSubtitle": "Plain answers about what Stratwise is and how it works.",
  "faq.0.q": "What is Stratwise and who is it built for?",
  "faq.0.a":
    "Stratwise is a strategy and scenario-planning workspace built for small and medium businesses that want practical guidance without hiring a traditional consultant.",
  "faq.1.q": "What does Stratwise actually do for my business?",
  "faq.1.a":
    "It turns your sales, expense, and inventory numbers into data quality checks, cited market benchmarks, a SWOT diagnosis, outcome forecasts, and a 30/60/90-day execution plan.",
  "faq.2.q": "What kind of business data can I upload?",
  "faq.2.a":
    "Sales reports, expenses and financials, and stock or inventory files in CSV or Excel format, plus supporting extra files like PDF or ZIP in the upload grid.",
  "faq.3.q": "How do the 6 AI agents collaborate?",
  "faq.3.a":
    "The Central AI Orchestrator coordinates your request across all 6 specialist agents (Data & Validation, Market Research, Business Analysis, Prediction, Strategy, and Risk Review), then a Quality Check Before Advice layer verifies evidence, calculations, source dates, assumptions, and overconfidence before you see the answer.",
  "faq.4.q": "Is my business data secure?",
  "faq.4.a":
    "Your data stays private to your workspace, and any financial or operational change needs your approval before it goes ahead.",
  "faq.5.q": "Can I customize the 30/60/90-day strategy plan?",
  "faq.5.a":
    "Yes. You can approve or defer each recommendation, adjust assumptions in the simulator, and tick off roadmap items as you go.",
  "faq.6.q": "Do I need to upload all 3 files before seeing insights?",
  "faq.6.a":
    "You can start with your core files and add more anytime using the + Add File / Upload slot as your records grow.",
  "faq.7.q": "How do scenario forecasts and owner sign-offs work?",
  "faq.7.a":
    "You can compare baseline, actual, and target projections across scenarios, then review or undo high-impact actions before execution.",
  "faq.8.q": "Can I re-run analysis after adding new files or logging results?",
  "faq.8.a":
    "Yes. Uploading updated files or logging post-action results lets you refresh your diagnosis, KPIs, and next-step priorities.",

  // Business Setup placeholders, validation, and InfoButton copy
  "setup.namePlaceholder": "e.g., The Clothing Store, Mumbai",
  "setup.cityPlaceholder": "e.g., Mumbai, Maharashtra",
  "setup.challengePlaceholder":
    "e.g., We have declining sales on winter stock, weekday footfall is down 18%, and advertising spend has increased without conversion.",
  "setup.nameError": "Please enter your business name to unlock the workspace.",
  "setup.industryInfo":
    "Adds useful context when comparing your margins, costs, and business trends with similar businesses.",
  "setup.priorityInfo":
    "Choose the one result that matters most right now: attract more customers, improve margins, sell existing stock, or expand.",
  "setup.challengeInfo":
    "Describe one or two current problems, such as fewer weekday customers, high storage costs, or stock that is taking too long to sell.",
} as const;

export type DeepCopyKey = keyof typeof deepEn;
export type DeepCopyDict = Record<DeepCopyKey, string>;

const deepHi: DeepCopyDict = {
  "dossier.trigger": "सलाह रिपोर्ट सहेजें",
  "dossier.title": "सलाह रिपोर्ट सहेजें",
  "dossier.subtitle": "अपनी औपचारिक रणनीति रिपोर्ट की समीक्षा करें और सहेजें (PDF)",
  "dossier.sectionsHeader": "शामिल करने योग्य अनुभाग ({count} / {total})",
  "dossier.selectAll": "सभी चुनें",
  "dossier.clearAll": "साफ करें",
  "dossier.emptyWarning": "सहेजने के लिए कम से कम एक अनुभाग चुनें।",
  "dossier.printHint": "मुद्रण सुझाव: साफ निचली पट्टी के लिए अपने ब्राउज़र में शीर्ष और पाद पंक्तियां बंद रखें।",
  "dossier.cancel": "रद्द करें",
  "dossier.download": "PDF रिपोर्ट डाउनलोड करें",

  "landing.capPreview": "रणनीति क्षमता झलक",
  "landing.connectedAgents": "6 जुड़ी हुई सहायक प्रणालियां",
  "landing.kpiReadiness": "मुख्य सूचकांक तैयारी संकेत",
  "landing.featuresTitle": "मंच की विशेषताएं एवं मुख्य गुण",
  "landing.faqTitle": "अक्सर पूछे जाने वाले प्रश्न",
  "landing.faqSubtitle": "स्ट्रैटवाइज क्या है और यह कैसे काम करता है, इसके सरल उत्तर।",
  "faq.0.q": "स्ट्रैटवाइज क्या है और यह किसके लिए बना है?",
  "faq.0.a":
    "स्ट्रैटवाइज छोटे और मध्यम व्यवसायों के लिए एक रणनीति एवं योजना कार्यक्षेत्र है, जो पारंपरिक सलाहकार रखे बिना व्यावहारिक मार्गदर्शन चाहते हैं।",
  "faq.1.q": "स्ट्रैटवाइज मेरे व्यवसाय के लिए वास्तव में क्या करता है?",
  "faq.1.a":
    "यह आपकी बिक्री, खर्च और भंडार के आंकड़ों को गुणवत्ता जांच, बाजार तुलना, स्पष्ट विश्लेषण, परिणाम अनुमान और 30/60/90-दिन की कार्ययोजना में बदलता है।",
  "faq.2.q": "मैं किस प्रकार के व्यावसायिक आंकड़े जोड़ सकता हूं?",
  "faq.2.a":
    "बिक्री विवरण, खर्च एवं वित्तीय लेखे और भंडार संचिकाएं (CSV या Excel), साथ ही PDF या ZIP जैसी सहायक संचिकाएं।",
  "faq.3.q": "छहों विशेषज्ञ विभाग साथ में कैसे काम करते हैं?",
  "faq.3.a":
    "मुख्य समन्वयक आपके अनुरोध को सभी 6 विशेषज्ञ विभागों (आंकड़ा जांच, बाजार शोध, व्यवसाय विश्लेषण, अनुमान, रणनीति और जोखिम समीक्षा) में बांटता है और सलाह से पहले गुणवत्ता जांच करता है।",
  "faq.4.q": "क्या मेरे व्यावसायिक आंकड़े सुरक्षित हैं?",
  "faq.4.a":
    "आपके आंकड़े केवल आपके कार्यक्षेत्र में निजी रहते हैं और किसी भी वित्तीय या परिचालन बदलाव से पहले आपकी अनुमति जरूरी होती है।",
  "faq.5.q": "क्या मैं 30/60/90-दिन की योजना को अपने अनुसार बदल सकता हूं?",
  "faq.5.a":
    "हां। आप प्रत्येक सुझाव को स्वीकार या स्थगित कर सकते हैं, परीक्षक में मान बदल सकते हैं और पूर्ण कार्यों को चिह्नित कर सकते हैं।",
  "faq.6.q": "क्या निष्कर्ष देखने से पहले तीनों संचिकाएं जोड़ना जरूरी है?",
  "faq.6.a": "आप मुख्य आंकड़ों से शुरुआत कर सकते हैं और आवश्यकता पड़ने पर कभी भी और संचिकाएं जोड़ सकते हैं।",
  "faq.7.q": "परिदृश्य अनुमान और मालिक की स्वीकृति कैसे काम करती है?",
  "faq.7.a":
    "आप मूल, वास्तविक और लक्ष्य अनुमानों की तुलना कर सकते हैं और बड़े निर्णयों को लागू करने से पहले जांच या निरस्त कर सकते हैं।",
  "faq.8.q": "क्या नए आंकड़े जोड़ने के बाद मैं विश्लेषण फिर चला सकता हूं?",
  "faq.8.a":
    "हां। अद्यतन संचिकाएं या परिणाम दर्ज करने पर आप निदान, मुख्य सूचकांक और प्राथमिकताएं ताजा कर सकते हैं।",

  "setup.namePlaceholder": "जैसे: द क्लॉथिंग स्टोर, मुंबई",
  "setup.cityPlaceholder": "जैसे: मुंबई, महाराष्ट्र",
  "setup.challengePlaceholder":
    "जैसे: सर्दियों के स्टॉक की बिक्री घट रही है, कार्यदिवस ग्राहक संख्या कम है और विज्ञापन खर्च बढ़ रहा है।",
  "setup.nameError": "कार्यक्षेत्र खोलने के लिए कृपया अपने व्यवसाय का नाम दर्ज करें।",
  "setup.industryInfo":
    "लाभ, खर्च और व्यावसायिक रुझानों की समान व्यवसायों से तुलना के लिए उपयोगी संदर्भ देता है।",
  "setup.priorityInfo":
    "अभी सबसे महत्वपूर्ण परिणाम चुनें: अधिक ग्राहक पाएं, लाभ दर सुधारें, मौजूदा स्टॉक बेचें या विस्तार करें।",
  "setup.challengeInfo":
    "एक या दो मौजूदा समस्याएं लिखें, जैसे सप्ताह के दिनों में कम ग्राहक, अधिक भंडारण खर्च या देर से बिकने वाला स्टॉक।",
};

const deepBn: DeepCopyDict = {
  "dossier.trigger": "পরামর্শ প্রতিবেদন সংরক্ষণ",
  "dossier.title": "পরামর্শ প্রতিবেদন সংরক্ষণ",
  "dossier.subtitle": "আপনার আনুষ্ঠানিক কৌশল প্রতিবেদন পর্যালোচনা ও সংরক্ষণ করুন (PDF)",
  "dossier.sectionsHeader": "অন্তর্ভুক্ত বিভাগ ({count} / {total})",
  "dossier.selectAll": "সব নির্বাচন",
  "dossier.clearAll": "মুছে ফেলুন",
  "dossier.emptyWarning": "সংরক্ষণের জন্য অন্তত একটি বিভাগ নির্বাচন করুন।",
  "dossier.printHint": "মুদ্রণ পরামর্শ: পরিষ্কার নিচের পট্টির জন্য ব্রাউজারে শীর্ষ ও পাদটীকা বন্ধ রাখুন।",
  "dossier.cancel": "বাতিল",
  "dossier.download": "PDF প্রতিবেদন ডাউনলোড",

  "landing.capPreview": "কৌশলগত সক্ষমতা ঝলক",
  "landing.connectedAgents": "৬টি সংযুক্ত পরামর্শ ব্যবস্থা",
  "landing.kpiReadiness": "মূল সূচক প্রস্তুতি সংকেত",
  "landing.featuresTitle": "প্ল্যাটফর্মের বৈশিষ্ট্য ও মূল গুণাবলি",
  "landing.faqTitle": "সাধারণ জিজ্ঞাসা",
  "landing.faqSubtitle": "স্ট্র্যাটওয়াইজ কী এবং কীভাবে কাজ করে তার সহজ উত্তর।",
  "faq.0.q": "স্ট্র্যাটওয়াইজ কী এবং কাদের জন্য তৈরি?",
  "faq.0.a":
    "স্ট্র্যাটওয়াইজ ক্ষুদ্র ও মাঝারি ব্যবসার জন্য একটি কৌশলগত কর্মক্ষেত্র, যারা প্রথাগত পরামর্শদাতা ছাড়া ব্যবহারিক দিকনির্দেশনা চান।",
  "faq.1.q": "স্ট্র্যাটওয়াইজ আমার ব্যবসার জন্য কী করে?",
  "faq.1.a":
    "এটি আপনার বিক্রয়, ব্যয় ও মজুদের তথ্যকে মান যাচাই, বাজার তুলনা, বিশ্লেষণ, পূর্বাভাস ও ৩০/৬০/৯০ দিনের পরিকল্পনায় রূপান্তর করে।",
  "faq.2.q": "আমি কী ধরনের ব্যবসায়িক তথ্য যোগ করতে পারি?",
  "faq.2.a": "বিক্রয় প্রতিবেদন, ব্যয় হিসাব ও মজুদের তালিকা (CSV বা Excel), এবং PDF বা ZIP নথি।",
  "faq.3.q": "৬টি বিশেষজ্ঞ বিভাগ কীভাবে একসাথে কাজ করে?",
  "faq.3.a":
    "প্রধান সমন্বয়ক আপনার অনুরোধ ৬টি বিশেষজ্ঞ বিভাগে ভাগ করে দেয় এবং পরামর্শ দেখানোর আগে মান যাচাই করে।",
  "faq.4.q": "আমার ব্যবসায়িক তথ্য কি নিরাপদ?",
  "faq.4.a":
    "আপনার তথ্য সম্পূর্ণ ব্যক্তিগত থাকে এবং প্রতিটি আর্থিক বা পরিচালনাগত পরিবর্তনের আগে আপনার অনুমোদন প্রয়োজন।",
  "faq.5.q": "আমি কি ৩০/৬০/৯০ দিনের পরিকল্পনা পরিবর্তন করতে পারি?",
  "faq.5.a":
    "হ্যাঁ। প্রতিটি প্রস্তাব অনুমোদন বা স্থগিত করতে পারেন, মান বদলাতে পারেন ও শেষ হওয়া কাজ চিহ্নিত করতে পারেন।",
  "faq.6.q": "বিশ্লেষণ দেখতে কি তিনটি নথিই দিতে হবে?",
  "faq.6.a": "মূল তথ্য দিয়ে শুরু করে যেকোনো সময় নতুন নথি যোগ করতে পারবেন।",
  "faq.7.q": "পরিস্থিতি পূর্বাভাস ও মালিকের অনুমোদন কীভাবে কাজ করে?",
  "faq.7.a": "মূল, বর্তমান ও লক্ষ্য পূর্বাভাস তুলনা করে বড় সিদ্ধান্ত কার্যকরের আগে যাচাই করতে পারেন।",
  "faq.8.q": "নতুন তথ্য যোগ করলে কি আবার বিশ্লেষণ চালানো যাবে?",
  "faq.8.a": "হ্যাঁ। নতুন নথি বা ফলাফল যোগ করে বিশ্লেষণ ও সূচক হালনাগাদ করা যাবে।",

  "setup.namePlaceholder": "যেমন: দ্য ক্লথিং স্টোর, কলকাতা",
  "setup.cityPlaceholder": "যেমন: কলকাতা, পশ্চিমবঙ্গ",
  "setup.challengePlaceholder": "যেমন: শীতের মজুদের বিক্রয় কমছে এবং বিজ্ঞাপনের ব্যয় বাড়ছে।",
  "setup.nameError": "কর্মক্ষেত্র খুলতে ব্যবসার নাম লিখুন।",
  "setup.industryInfo":
    "সমজাতীয় ব্যবসার সঙ্গে মুনাফা, ব্যয় ও ব্যবসার প্রবণতা তুলনার জন্য প্রাসঙ্গিক তথ্য দেয়।",
  "setup.priorityInfo": "বর্তমানে সবচেয়ে জরুরি লক্ষ্য বেছে নিন (বৃদ্ধি, মুনাফা, বিক্রয় বা সম্প্রসারণ)।",
  "setup.challengeInfo":
    "এক বা দুটি বর্তমান সমস্যা লিখুন, যেমন কর্মদিবসে কম ক্রেতা, বেশি গুদাম খরচ বা ধীরে বিক্রি হওয়া মজুদ।",
};

const deepMr: DeepCopyDict = {
  "dossier.trigger": "सल्ला अहवाल जतन करा",
  "dossier.title": "सल्ला अहवाल जतन करा",
  "dossier.subtitle": "तुमचा औपचारिक धोरण अहवाल तपासा आणि जतन करा (PDF)",
  "dossier.sectionsHeader": "समाविष्ट विभाग ({count} / {total})",
  "dossier.selectAll": "सर्व निवडा",
  "dossier.clearAll": "काढा",
  "dossier.emptyWarning": "जतन करण्यासाठी किमान एक विभाग निवडा.",
  "dossier.printHint": "मुद्रण टीप: स्वच्छ तळटीपेसाठी ब्राउझरमध्ये शीर्ष व तळ ओळी बंद ठेवा.",
  "dossier.cancel": "रद्द करा",
  "dossier.download": "PDF अहवाल डाउनलोड करा",

  "landing.capPreview": "धोरण क्षमता झलक",
  "landing.connectedAgents": "६ जोडलेल्या सहाय्यक प्रणाली",
  "landing.kpiReadiness": "मुख्य निर्देशांक तयारी संकेत",
  "landing.featuresTitle": "मंचाची वैशिष्ट्ये व मुख्य गुण",
  "landing.faqTitle": "नेहमी विचारले जाणारे प्रश्न",
  "landing.faqSubtitle": "स्ट्रॅटवाईज काय आहे व कसे काम करते याची सोपी उत्तरे.",
  "faq.0.q": "स्ट्रॅटवाईज काय आहे आणि कोणासाठी आहे?",
  "faq.0.a":
    "स्ट्रॅटवाईज लहान व मध्यम व्यवसायांसाठी धोरण कार्यक्षेत्र आहे जे पारंपरिक सल्लागाराशिवाय व्यावहारिक मार्गदर्शन इच्छितात.",
  "faq.1.q": "स्ट्रॅटवाईज माझ्या व्यवसायासाठी काय करते?",
  "faq.1.a":
    "ते तुमची विक्री, खर्च आणि साठ्याची माहिती तपासणी, बाजार तुलना, विश्लेषण, अंदाज आणि ३०/६०/९० दिवसांच्या योजनेत रूपांतरित करते.",
  "faq.2.q": "मी कोणती व्यावसायिक माहिती जोडू शकतो?",
  "faq.2.a": "विक्री अहवाल, खर्च हिशोब आणि साठ्याच्या धारिका (CSV, Excel, PDF किंवा ZIP).",
  "faq.3.q": "६ विशेषज्ञ विभाग एकत्र कसे काम करतात?",
  "faq.3.a": "मुख्य समन्वयक काम ६ विभागांत वाटतो व सल्ल्यापूर्वी गुणवत्तेची तपासणी करतो.",
  "faq.4.q": "माझी माहिती सुरक्षित आहे का?",
  "faq.4.a": "तुमची माहिती तुमच्या खात्यात खाजगी राहते व बदलांपूर्वी तुमची मंजुरी आवश्यक असते.",
  "faq.5.q": "मी ३०/६०/९० दिवसांची योजना बदलू शकतो का?",
  "faq.5.a": "होय. प्रत्येक सूचना मंजूर किंवा स्थगित करू शकता आणि पूर्ण कामे चिन्हांकित करू शकता.",
  "faq.6.q": "सर्व ३ धारिका देणे आवश्यक आहे का?",
  "faq.6.a": "नाही, मुख्य माहितीने सुरुवात करून नंतर कधीही अधिक धारिका जोडू शकता.",
  "faq.7.q": "अंदाज आणि मालकाची मंजुरी कशी काम करते?",
  "faq.7.a": "मूळ, प्रत्यक्ष व लक्ष्य अंदाजांची तुलना करून मोठ्या निर्णयांची पडताळणी करा.",
  "faq.8.q": "नवीन माहिती दिल्यावर पुन्हा विश्लेषण होईल का?",
  "faq.8.a": "होय, नवीन धारिका किंवा निकाल नोंदवून विश्लेषण अद्यतनित करू शकता.",

  "setup.namePlaceholder": "उदा. द क्लॉथिंग स्टोर, पुणे",
  "setup.cityPlaceholder": "उदा. पुणे, महाराष्ट्र",
  "setup.challengePlaceholder": "उदा. थंडीतील साठ्याची विक्री कमी झाली असून जाहिरात खर्च वाढला आहे.",
  "setup.nameError": "कार्यक्षेत्र उघडण्यासाठी व्यवसायाचे नाव भरा.",
  "setup.industryInfo": "समान व्यवसायांशी नफा, खर्च व व्यवसायातील बदलांची तुलना करण्यासाठी संदर्भ देते.",
  "setup.priorityInfo": "सध्याचे मुख्य उद्दिष्ट निवडा (वाढ, नफा, विक्री किंवा विस्तार).",
  "setup.challengeInfo":
    "एक किंवा दोन सध्याच्या अडचणी लिहा, उदा. कामकाजाच्या दिवशी कमी ग्राहक, जास्त साठवण खर्च किंवा उशिरा विकला जाणारा माल.",
};

const deepTa: DeepCopyDict = {
  "dossier.trigger": "ஆலோசனை அறிக்கை சேமி",
  "dossier.title": "ஆலோசனை அறிக்கை சேமி",
  "dossier.subtitle": "உங்கள் அதிகாரப்பூர்வ உத்தி அறிக்கையைச் சரிபார்த்து சேமிக்கவும் (PDF)",
  "dossier.sectionsHeader": "சேர்க்கப்படும் பகுதிகள் ({count} / {total})",
  "dossier.selectAll": "அனைத்தும் தேர்ந்தெடு",
  "dossier.clearAll": "நீக்குக",
  "dossier.emptyWarning": "சேமிக்க குறைந்தது ஒரு பகுதியைத் தேர்ந்தெடுக்கவும்.",
  "dossier.printHint":
    "அச்சு குறிப்பு: சுத்தமான அடிக்குறிப்புக்கு உலாவியின் தலைப்பு மற்றும் அடிக்குறிப்புகளை அணைக்கவும்.",
  "dossier.cancel": "ரத்து செய்க",
  "dossier.download": "PDF அறிக்கை பதிவிறக்கு",

  "landing.capPreview": "உத்தி திறன் முன்னோட்டம்",
  "landing.connectedAgents": "6 இணைக்கப்பட்ட ஆலோசனை அமைப்புகள்",
  "landing.kpiReadiness": "முக்கிய குறியீடு தயார்நிலை",
  "landing.featuresTitle": "தளத்தின் சிறப்பம்சங்கள் மற்றும் தரங்கள்",
  "landing.faqTitle": "அடிக்கடி கேட்கப்படும் கேள்விகள்",
  "landing.faqSubtitle": "ஸ்ட்ராட்வைஸ் என்றால் என்ன மற்றும் எவ்வாறு இயங்குகிறது.",
  "faq.0.q": "ஸ்ட்ராட்வைஸ் என்றால் என்ன, யாருக்காக உருவாக்கப்பட்டது?",
  "faq.0.a": "பாரம்பரிய ஆலோசகர் இல்லாமல் நடைமுறை வழிகாட்டல் விரும்பும் சிறு வணிகங்களுக்கான உத்தி பணித்தளம்.",
  "faq.1.q": "ஸ்ட்ராட்வைஸ் என் வணிகத்திற்கு என்ன செய்யும்?",
  "faq.1.a":
    "விற்பனை, செலவு மற்றும் இருப்பு தகவல்களைச் சரிபார்ப்பு, ஒப்பீடு மற்றும் 30/60/90 நாள் திட்டமாக மாற்றும்.",
  "faq.2.q": "எந்த வகையான வணிகத் தரவைச் சேர்க்கலாம்?",
  "faq.2.a": "விற்பனை அறிக்கை, செலவு கணக்கு மற்றும் இருப்பு பட்டியல் (CSV, Excel, PDF, ZIP).",
  "faq.3.q": "6 நிபுணர் பிரிவுகளும் எவ்வாறு இணைந்து செயல்படுகின்றன?",
  "faq.3.a": "மைய ஒருங்கிணைப்பாளர் பணியைப் பிரித்து வழங்கி, பதிலுக்கு முன் தரச் சரிபார்ப்பு செய்கிறார்.",
  "faq.4.q": "என் வணிகத் தரவு பாதுகாப்பானதா?",
  "faq.4.a": "உங்கள் தரவு தனிப்பட்டதாக இருக்கும்; மாற்றங்களுக்கு முன் உங்கள் ஒப்புதல் அவசியம்.",
  "faq.5.q": "30/60/90 நாள் திட்டத்தை மாற்ற முடியுமா?",
  "faq.5.a": "ஆம். பரிந்துரைகளை ஒப்புதல் அல்லது ஒத்திவைப்பு செய்து முடிந்த பணிகளைக் குறிக்கலாம்.",
  "faq.6.q": "மூன்று கோப்புகளையும் முதலிலேயே சேர்க்க வேண்டுமா?",
  "faq.6.a": "அடிப்படை தகவலுடன் தொடங்கி எப்போது வேண்டுமானாலும் கூடுதல் கோப்பு சேர்க்கலாம்.",
  "faq.7.q": "சூழல் கணிப்பும் ஒப்புதலும் எவ்வாறு செயல்படுகின்றன?",
  "faq.7.a": "அடிப்படை, தற்போதைய மற்றும் இலக்கு மதிப்புகளை ஒப்பிட்டு முடிவுகளைச் சரிபார்க்கலாம்.",
  "faq.8.q": "புதிய தரவு சேர்த்த பின் ஆய்வை மீண்டும் இயக்கலாமா?",
  "faq.8.a": "ஆம். புதிய தகவல்களைச் சேர்த்து குறியீடுகளைப் புதுப்பிக்கலாம்.",

  "setup.namePlaceholder": "எ.கா. த கிளாத்திங் ஸ்டோர், சென்னை",
  "setup.cityPlaceholder": "எ.கா. சென்னை, தமிழ்நாடு",
  "setup.challengePlaceholder": "எ.கா. விற்பனை குறைந்துள்ளது, விளம்பர செலவு அதிகரித்துள்ளது.",
  "setup.nameError": "பணித்தளத்தைத் திறக்க வணிகப் பெயரை உள்ளிடவும்.",
  "setup.industryInfo":
    "ஒத்த வணிகங்களுடன் லாபம், செலவு மற்றும் வணிகப் போக்குகளை ஒப்பிட உதவும் தகவலை வழங்குகிறது.",
  "setup.priorityInfo": "தற்போது முக்கியமான இலக்கைத் தேர்ந்தெடுக்கவும் (வளர்ச்சி, லாபம், விற்பனை, விரிவாக்கம்).",
  "setup.challengeInfo":
    "வாரநாள் வாடிக்கையாளர் வருகை குறைவு, சேமிப்புச் செலவு அதிகம் அல்லது மெதுவாக விற்கும் இருப்பு போன்ற ஒன்று அல்லது இரண்டு சிக்கல்களை எழுதவும்.",
};

const deepTe: DeepCopyDict = {
  "dossier.trigger": "సలహా నివేదిక సేవ్ చేయండి",
  "dossier.title": "సలహా నివేదిక సేవ్ చేయండి",
  "dossier.subtitle": "మీ అధికారిక వ్యూహ నివేదికను సమీక్షించి సేవ్ చేయండి (PDF)",
  "dossier.sectionsHeader": "చేర్చాల్సిన విభాగాలు ({count} / {total})",
  "dossier.selectAll": "అన్నీ ఎంచుకోండి",
  "dossier.clearAll": "తొలగించండి",
  "dossier.emptyWarning": "సేవ్ చేయడానికి కనీసం ఒక విభాగాన్ని ఎంచుకోండి.",
  "dossier.printHint": "ముద్రణ సూచన: శుభ్రమైన దిగువ పట్టీ కోసం బ్రౌజర్‌లో హెడర్లు మరియు ఫుటర్లను ఆఫ్ చేయండి.",
  "dossier.cancel": "రద్దు చేయండి",
  "dossier.download": "PDF నివేదిక డౌన్‌లోడ్ చేయండి",

  "landing.capPreview": "వ్యూహ సామర్థ్య పూర్వదృశ్యం",
  "landing.connectedAgents": "6 అనుసంధానిత సలహా వ్యవస్థలు",
  "landing.kpiReadiness": "ముఖ్య సూచికల సిద్ధత",
  "landing.featuresTitle": "వేదిక లక్షణాలు & ప్రధాన గుణాలు",
  "landing.faqTitle": "తరచుగా అడిగే ప్రశ్నలు",
  "landing.faqSubtitle": "స్ట్రాట్‌వైజ్ ఏమిటి మరియు ఇది ఎలా పనిచేస్తుందో సరళమైన సమాధానాలు.",
  "faq.0.q": "స్ట్రాట్‌వైజ్ అంటే ఏమిటి, ఎవరి కోసం?",
  "faq.0.a": "సంప్రదాయ సలహాదారు లేకుండా ఆచరణాత్మక మార్గదర్శనం కోరే చిన్న వ్యాపారాల కోసం రూపొందించిన వ్యూహ కార్యక్షేత్రం.",
  "faq.1.q": "స్ట్రాట్‌వైజ్ నా వ్యాపారానికి ఏమి చేస్తుంది?",
  "faq.1.a": "అమ్మకాలు, ఖర్చులు మరియు నిల్వ వివరాలను నాణ్యత తనిఖీ, పోలిక మరియు 30/60/90 రోజుల ప్రణాళికగా మారుస్తుంది.",
  "faq.2.q": "నేను ఎలాంటి వ్యాపార సమాచారాన్ని జోడించవచ్చు?",
  "faq.2.a": "అమ్మకాల నివేదికలు, ఖర్చుల లెక్కలు మరియు నిల్వ జాబితాలు (CSV, Excel, PDF, ZIP).",
  "faq.3.q": "6 నిపుణ విభాగాలు ఎలా కలిసి పనిచేస్తాయి?",
  "faq.3.a": "ప్రధాన సమన్వయకర్త పనిని విభజించి, సమాధానానికి ముందు నాణ్యత తనిఖీ చేస్తారు.",
  "faq.4.q": "నా వ్యాపార సమాచారం సురక్షితమేనా?",
  "faq.4.a": "మీ సమాచారం మీ కార్యక్షేత్రంలో గోప్యంగా ఉంటుంది; మార్పులకు ముందు మీ ఆమోదం అవసరం.",
  "faq.5.q": "30/60/90 రోజుల ప్రణాళికను మార్చుకోవచ్చా?",
  "faq.5.a": "అవును. సూచనలను ఆమోదించవచ్చు లేదా వాయిదా వేయవచ్చు మరియు పూర్తయిన పనులను గుర్తించవచ్చు.",
  "faq.6.q": "మూడు ఫైళ్లను ముందే అప్‌లోడ్ చేయాలా?",
  "faq.6.a": "అవసరం లేదు, ప్రాథమిక సమాచారంతో ప్రారంభించి ఎప్పుడైనా మరిన్ని జోడించవచ్చు.",
  "faq.7.q": "పరిస్థితి అంచనాలు మరియు యజమాని ఆమోదం ఎలా పనిచేస్తాయి?",
  "faq.7.a": "ప్రాథమిక, ప్రస్తుత మరియు లక్ష్య అంచనాలను పోల్చి పెద్ద నిర్ణయాలను సమీక్షించవచ్చు.",
  "faq.8.q": "కొత్త సమాచారం చేర్చిన తర్వాత మళ్లీ విశ్లేషించవచ్చా?",
  "faq.8.a": "అవును. కొత్త ఫైళ్లు లేదా ఫలితాలను చేర్చి సూచికలను నవీకరించవచ్చు.",

  "setup.namePlaceholder": "ఉదా: ది క్లోతింగ్ స్టోర్, హైదరాబాద్",
  "setup.cityPlaceholder": "ఉదా: హైదరాబాద్, తెలంగాణ",
  "setup.challengePlaceholder": "ఉదా: అమ్మకాలు తగ్గాయి మరియు ప్రకటనల ఖర్చు పెరిగింది.",
  "setup.nameError": "కార్యక్షేత్రాన్ని తెరవడానికి వ్యాపార పేరును నమోదు చేయండి.",
  "setup.industryInfo": "ఇలాంటి వ్యాపారాలతో లాభం, ఖర్చులు, వ్యాపార ధోరణులను పోల్చడానికి అవసరమైన సందర్భాన్ని ఇస్తుంది.",
  "setup.priorityInfo": "ప్రస్తుతం ముఖ్యమైన లక్ష్యాన్ని ఎంచుకోండి (అభివృద్ధి, లాభం, అమ్మకాలు, విస్తరణ).",
  "setup.challengeInfo":
    "వారపు రోజులలో కస్టమర్లు తగ్గడం, నిల్వ ఖర్చు పెరగడం లేదా నెమ్మదిగా అమ్ముడయ్యే సరుకు వంటి ఒకటి లేదా రెండు సమస్యలు రాయండి.",
};

export const DEEP_TRANSLATIONS: Record<LangCode, DeepCopyDict> = {
  en: deepEn,
  hi: deepHi,
  bn: deepBn,
  mr: deepMr,
  ta: deepTa,
  te: deepTe,
};
