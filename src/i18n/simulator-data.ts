import type { LangCode } from "@/i18n/translations";
import type { RiskLabel, ScenarioId } from "@/lib/simulator";
import type { ActionId } from "@/lib/workspace-data";

export type SimulatorCopy = {
  liveBadge: string;
  awaitingBadge: string;
  sampleBadge: string;
  intakeReadyBadge: string;
  cards: Record<ScenarioId, { title: string; desc: string; pill: string }>;
  projectedCash: string;
  margin: string;
  riskRating: string;
  riskLabels: Record<RiskLabel, string>;
  footnote: string;
  slidersHeading: string;
  adLabel: string;
  adHint: (inrText: string) => string;
  adDisplay: (pct: number) => string;
  markdownLabel: string;
  markdownHint: (pct: number) => string;
  holdLabel: string;
  holdHint: string;
  holdDisplay: (days: number) => string;
  freezeLabel: string;
  freezeHint: string;
  unsavedHint: string;
  chartHeading: string;
  queueHeading: string;
  colAction: string;
  colCapital: string;
  colRisk: string;
  colStatus: string;
  colDecision: string;
  awaitingApproval: string;
  approved: string;
  deferred: string;
  actions: Record<ActionId, string>;
};

export const SIMULATOR_COPY: Record<LangCode, SimulatorCopy> = {
  en: {
    liveBadge: "Live Simulation Mode",
    awaitingBadge: "Awaiting Business Data",
    sampleBadge: "Sample / Illustrative Data",
    intakeReadyBadge: "Intake Ready",
    cards: {
      best: {
        title: "Best Case (Upside)",
        desc: "High promotional elasticity & rapid inventory turn",
        pill: "Upside Potential",
      },
      expected: {
        title: "Expected Strategy (Base)",
        desc: "Targeted markdown + dynamic marketing spend",
        pill: "Recommended · 6 Agents Aligned",
      },
      downside: {
        title: "Downside Risk (Stress Case)",
        desc: "Delayed markdown conversion & slow winter clearance",
        pill: "Vulnerability Flag",
      },
    },
    projectedCash: "Projected Net Cash Flow",
    margin: "Margin",
    riskRating: "Risk Rating",
    riskLabels: { Low: "Low", Medium: "Medium", High: "High" },
    footnote: "Percent in brackets is the projected revenue change against today.",
    slidersHeading: "Interactive Strategy Assumption Sliders",
    adLabel: "Marketing & Ad Spend",
    adHint: (inrText) => `${inrText} moved to retention offers`,
    adDisplay: (pct) => `${pct}% reallocation`,
    markdownLabel: "Winter Markdown Discount Rate",
    markdownHint: (pct) => `${pct}% clearance discount`,
    holdLabel: "Inventory Hold Duration",
    holdHint: "Reduced from 62 days",
    holdDisplay: (days) => `${days} Days`,
    freezeLabel: "Reorder Freeze Threshold",
    freezeHint: "Pause Categories B & C reorders",
    unsavedHint: "Changes not applied yet",
    chartHeading: "90-Day Cash Flow & Revenue Simulation",
    queueHeading: "Human Approval Queue (High-Impact Operational Decisions)",
    colAction: "Action",
    colCapital: "Est. Capital Freed",
    colRisk: "Risk",
    colStatus: "Status",
    colDecision: "Decision",
    awaitingApproval: "Awaiting Approval",
    approved: "Approved",
    deferred: "Deferred",
    actions: {
      markdown: "Implement 18% Markdown on Category B Winter Apparel (Clearance)",
      reorder: "Pause Winter Inventory Restocking for Categories B & C",
      adspend: "Reallocate ₹30,000 Weekday Ad Budget to Retention Offers",
    },
  },
  hi: {
    liveBadge: "जीवंत परीक्षण स्थिति",
    awaitingBadge: "व्यवसाय आंकड़ों की प्रतीक्षा",
    sampleBadge: "नमूना / उदाहरणात्मक आंकड़े",
    intakeReadyBadge: "आंकड़े तैयार",
    cards: {
      best: {
        title: "सर्वोत्तम स्थिति (उच्च लाभ)",
        desc: "तेज प्रचार प्रभाव और शीघ्र भंडार निकासी",
        pill: "उच्च लाभ संभावना",
      },
      expected: {
        title: "अपेक्षित रणनीति (मूल)",
        desc: "लक्षित छूट एवं संतुलित विज्ञापन खर्च",
        pill: "अनुशंसित · सभी विभाग सहमत",
      },
      downside: {
        title: "प्रतिकूल स्थिति (दबाव परीक्षण)",
        desc: "धीमी छूट प्रतिक्रिया एवं देरी से स्टॉक निकासी",
        pill: "सावधानी संकेत",
      },
    },
    projectedCash: "अनुमानित शुद्ध नकदी प्रवाह",
    margin: "लाभ दर",
    riskRating: "जोखिम स्तर",
    riskLabels: { Low: "कम", Medium: "मध्यम", High: "उच्च" },
    footnote: "कोष्ठक में प्रतिशत आज की तुलना में अनुमानित राजस्व बदलाव दर्शाता है।",
    slidersHeading: "रणनीतिक मान्यता नियंत्रक",
    adLabel: "विपणन एवं विज्ञापन खर्च",
    adHint: (inrText) => `${inrText} ग्राहक जुड़ाव प्रस्तावों में स्थानांतरित`,
    adDisplay: (pct) => `${pct}% पुनर्वितरण`,
    markdownLabel: "सर्दियों के स्टॉक पर छूट दर",
    markdownHint: (pct) => `${pct}% निकासी छूट`,
    holdLabel: "भंडार रखने की अवधि",
    holdHint: "62 दिन से घटाकर",
    holdDisplay: (days) => `${days} दिन`,
    freezeLabel: "पुनः खरीद रोक सीमा",
    freezeHint: "श्रेणी ख व ग की नई खरीद रोकें",
    unsavedHint: "बदलाव अभी लागू नहीं किए गए",
    chartHeading: "90-दिन नकदी प्रवाह एवं राजस्व परीक्षण",
    queueHeading: "मालिक स्वीकृति सूची (महत्वपूर्ण परिचालन निर्णय)",
    colAction: "कार्य",
    colCapital: "अनुमानित मुक्त पूंजी",
    colRisk: "जोखिम",
    colStatus: "स्थिति",
    colDecision: "निर्णय",
    awaitingApproval: "स्वीकृति की प्रतीक्षा",
    approved: "स्वीकृत",
    deferred: "स्थगित",
    actions: {
      markdown: "श्रेणी ख के सर्दियों के कपड़ों पर 18% निकासी छूट लागू करें",
      reorder: "श्रेणी ख व ग की सर्दियों की पुनः खरीद रोकें",
      adspend: "₹30,000 कार्यदिवस विज्ञापन बजट ग्राहक प्रस्तावों में लगाएं",
    },
  },
  bn: {
    liveBadge: "সক্রিয় পরীক্ষা অবস্থা",
    awaitingBadge: "তথ্যের অপেক্ষায়",
    sampleBadge: "নমুনা / উদাহরণ তথ্য",
    intakeReadyBadge: "তথ্য প্রস্তুত",
    cards: {
      best: {
        title: "সেরা পরিস্থিতি",
        desc: "উচ্চ প্রচার প্রভাব ও দ্রুত মজুদ বিক্রি",
        pill: "উন্নতির সম্ভাবনা",
      },
      expected: {
        title: "প্রত্যাশিত কৌশল (মূল)",
        desc: "লক্ষ্যভিত্তিক ছাড় ও গতিশীল ব্যয়",
        pill: "প্রস্তাবিত · সকল বিভাগ একমত",
      },
      downside: {
        title: "প্রতিকূল ঝুঁকি",
        desc: "ধীর ছাড় প্রতিক্রিয়া ও মন্থর বিক্রি",
        pill: "সতর্কতা সংকেত",
      },
    },
    projectedCash: "আনুমানিক নিট নগদ প্রবাহ",
    margin: "মুনাফা হার",
    riskRating: "ঝুঁকির মাত্রা",
    riskLabels: { Low: "কম", Medium: "মধ্যম", High: "উচ্চ" },
    footnote: "বন্ধনীর শতাংশ আজকের তুলনায় আনুমানিক আয় পরিবর্তন নির্দেশ করে।",
    slidersHeading: "কৌশলগত অনুমান নিয়ন্ত্রক",
    adLabel: "বিপণন ও বিজ্ঞাপন ব্যয়",
    adHint: (inrText) => `${inrText} গ্রাহক ধরে রাখায় স্থানান্তরিত`,
    adDisplay: (pct) => `${pct}% পুনর্বণ্টন`,
    markdownLabel: "শীতের মজুদে ছাড়ের হার",
    markdownHint: (pct) => `${pct}% ছাড়`,
    holdLabel: "মজুদ রাখার সময়কাল",
    holdHint: "৬২ দিন থেকে কমানো হয়েছে",
    holdDisplay: (days) => `${days} দিন`,
    freezeLabel: "পুনরায় ক্রয় বিরতি সীমা",
    freezeHint: "বিভাগ খ ও গ-এর ক্রয় বিরত রাখুন",
    unsavedHint: "পরিবর্তন এখনও প্রয়োগ হয়নি",
    chartHeading: "৯০ দিনের নগদ প্রবাহ ও আয় পরীক্ষা",
    queueHeading: "মালিকের অনুমোদন তালিকা",
    colAction: "কাজ",
    colCapital: "আনুমানিক মুক্ত মূলধন",
    colRisk: "ঝুঁকি",
    colStatus: "অবস্থা",
    colDecision: "সিদ্ধান্ত",
    awaitingApproval: "অনুমোদনের অপেক্ষায়",
    approved: "অনুমোদিত",
    deferred: "স্থগিত",
    actions: {
      markdown: "বিভাগ খ-এর শীতের পোশাকে ১৮% ছাড় দিন",
      reorder: "বিভাগ খ ও গ-এর পুনরায় ক্রয় বিরত রাখুন",
      adspend: "₹৩০,০০০ বিজ্ঞাপন বাজেট গ্রাহক অফারে ব্যবহার করুন",
    },
  },
  mr: {
    liveBadge: "थेट चाचणी स्थिती",
    awaitingBadge: "माहितीची प्रतीक्षा",
    sampleBadge: "नमुना माहिती",
    intakeReadyBadge: "माहिती तयार",
    cards: {
      best: { title: "उत्तम परिस्थिती", desc: "उच्च प्रचार प्रतिसाद व जलद विक्री", pill: "वाढीची शक्यता" },
      expected: { title: "अपेक्षित धोरण (मूळ)", desc: "लक्षित सवलत व संतुलित खर्च", pill: "शिफारस केलेले" },
      downside: {
        title: "प्रतिकूल जोखीम",
        desc: "धीमा प्रतिसाद व संथ साठा विक्री",
        pill: "सावधगिरी संकेत",
      },
    },
    projectedCash: "अंदाजित निव्वळ रोख प्रवाह",
    margin: "नफा दर",
    riskRating: "जोखीम पातळी",
    riskLabels: { Low: "कमी", Medium: "मध्यम", High: "उच्च" },
    footnote: "कंसातील टक्केवारी आजच्या तुलनेत अंदाजित महसूल बदल दर्शवते.",
    slidersHeading: "धोरणात्मक गृहीतक नियंत्रक",
    adLabel: "विपणन व जाहिरात खर्च",
    adHint: (inrText) => `${inrText} ग्राहक टिकवण्यावर वळवले`,
    adDisplay: (pct) => `${pct}% पुनर्वितरण`,
    markdownLabel: "थंडीच्या साठ्यावरील सवलत दर",
    markdownHint: (pct) => `${pct}% सवलत`,
    holdLabel: "साठा ठेवण्याचा कालावधी",
    holdHint: "६२ दिवसांवरून कमी केले",
    holdDisplay: (days) => `${days} दिवस`,
    freezeLabel: "पुनर्खरेदी स्थगिती मर्यादा",
    freezeHint: "श्रेणी ब व क ची पुनर्खरेदी थांबवा",
    unsavedHint: "बदल अजून लागू केलेले नाहीत",
    chartHeading: "९० दिवसांचा रोख प्रवाह व महसूल अंदाज",
    queueHeading: "मालक मंजुरी यादी (महत्त्वाचे निर्णय)",
    colAction: "कृती",
    colCapital: "अंदाजित मोकळे भांडवल",
    colRisk: "जोखीम",
    colStatus: "स्थिती",
    colDecision: "निर्णय",
    awaitingApproval: "मंजुरीच्या प्रतीक्षेत",
    approved: "मंजूर",
    deferred: "स्थगित",
    actions: {
      markdown: "श्रेणी ब च्या कपड्यांवर १८% सवलत लागू करा",
      reorder: "श्रेणी ब व क ची पुनर्खरेदी थांबवा",
      adspend: "₹३०,००० जाहिरात खर्च ग्राहक योजनांवर वापरा",
    },
  },
  ta: {
    liveBadge: "நேரடி சோதனை முறை",
    awaitingBadge: "தரவு காத்திருப்பில்",
    sampleBadge: "மாதிரி தரவு",
    intakeReadyBadge: "தரவு தயார்",
    cards: {
      best: { title: "சிறந்த சூழல்", desc: "உயர் சலுகை பலன் & விரைவான விற்பனை", pill: "வளர்ச்சி வாய்ப்பு" },
      expected: {
        title: "எதிர்பார்த்த உத்தி (அடிப்படை)",
        desc: "இலக்கு தள்ளுபடி & சமநிலை செலவு",
        pill: "பரிந்துரைக்கப்பட்டது",
      },
      downside: { title: "குறைந்த சூழல் (இடர்)", desc: "மெதுவான தள்ளுபடி பலன்", pill: "எச்சரிக்கை குறி" },
    },
    projectedCash: "மதிப்பிடப்பட்ட பணப்புழக்கம்",
    margin: "லாப வரம்பு",
    riskRating: "இடர் மதிப்பீடு",
    riskLabels: { Low: "குறைவு", Medium: "நடுத்தரம்", High: "அதிகம்" },
    footnote: "அடைப்புக்குறிக்குள் உள்ள சதவீதம் இன்றைய வருவாய் மாற்றத்தைக் குறிக்கும்.",
    slidersHeading: "உத்தி அனுமான கட்டுப்பாடுகள்",
    adLabel: "விளம்பர செலவு",
    adHint: (inrText) => `${inrText} வாடிக்கையாளர் தக்கவைப்புக்கு மாற்றம்`,
    adDisplay: (pct) => `${pct}% மறு ஒதுக்கீடு`,
    markdownLabel: "குளிர்கால தள்ளுபடி விகிதம்",
    markdownHint: (pct) => `${pct}% தள்ளுபடி`,
    holdLabel: "இருப்பு வைத்திருக்கும் காலம்",
    holdHint: "62 நாட்களிலிருந்து குறைக்கப்பட்டது",
    holdDisplay: (days) => `${days} நாட்கள்`,
    freezeLabel: "மறு கொள்முதல் நிறுத்த வரம்பு",
    freezeHint: "வகை B & C மறு கொள்முதல் நிறுத்தம்",
    unsavedHint: "மாற்றங்கள் இன்னும் சேமிக்கப்படவில்லை",
    chartHeading: "90 நாள் பணப்புழக்க & வருவாய் சோதனை",
    queueHeading: "உரிமையாளர் ஒப்புதல் வரிசை",
    colAction: "செயல்",
    colCapital: "விடுவிக்கப்படும் மூலதனம்",
    colRisk: "இடர்",
    colStatus: "நிலை",
    colDecision: "முடிவு",
    awaitingApproval: "ஒப்புதலுக்காகக் காத்திருக்கிறது",
    approved: "ஒப்புதல் அளிக்கப்பட்டது",
    deferred: "ஒத்திவைக்கப்பட்டது",
    actions: {
      markdown: "வகை B ஆடைகளுக்கு 18% தள்ளுபடி",
      reorder: "வகை B & C மறு கொள்முதல் நிறுத்தம்",
      adspend: "₹30,000 விளம்பர செலவைச் சலுகைக்கு மாற்றம்",
    },
  },
  te: {
    liveBadge: "ప్రత్యక్ష పరీక్ష మోడ్",
    awaitingBadge: "సమాచారం కోసం వేచి ఉంది",
    sampleBadge: "నమూనా సమాచారం",
    intakeReadyBadge: "సమాచారం సిద్ధం",
    cards: {
      best: { title: "ఉత్తమ పరిస్థితి", desc: "అధిక ప్రచార స్పందన & వేగవంతమైన అమ్మకాలు", pill: "వృద్ధి అవకాశం" },
      expected: {
        title: "ఆశించిన వ్యూహం (ప్రాథమిక)",
        desc: "లక్ష్య తగ్గింపు & సమతుల్య ఖర్చు",
        pill: "సూచించబడింది",
      },
      downside: { title: "ప్రతికూల ప్రమాదం", desc: "నెమ్మదైన తగ్గింపు స్పందన", pill: "జాగ్రత్త సూచన" },
    },
    projectedCash: "అంచనా నికర నగదు ప్రవాహం",
    margin: "లాభం",
    riskRating: "ప్రమాద స్థాయి",
    riskLabels: { Low: "తక్కువ", Medium: "మధ్యస్థం", High: "అధికం" },
    footnote: "బ్రాకెట్లలోని శాతం నేటితో పోలిస్తే ఆదాయ మార్పును చూపిస్తుంది.",
    slidersHeading: "వ్యూహాత్మక ఊహల నియంత్రకాలు",
    adLabel: "మార్కెటింగ్ & ప్రకటనల ఖర్చు",
    adHint: (inrText) => `${inrText} కస్టమర్ నిలుపుదలకు బదిలీ`,
    adDisplay: (pct) => `${pct}% పునఃపంపిణీ`,
    markdownLabel: "చలికాలపు తగ్గింపు రేటు",
    markdownHint: (pct) => `${pct}% తగ్గింపు`,
    holdLabel: "నిల్వ ఉంచే కాలం",
    holdHint: "62 రోజుల నుండి తగ్గించబడింది",
    holdDisplay: (days) => `${days} రోజులు`,
    freezeLabel: "రీఆర్డర్ నిలిపివేత పరిమితి",
    freezeHint: "వర్గం B & C రీఆర్డర్లు ఆపండి",
    unsavedHint: "మార్పులు ఇంకా వర్తించలేదు",
    chartHeading: "90 రోజుల నగదు ప్రవాహ & ఆదాయ పరీక్ష",
    queueHeading: "యజమాని ఆమోద జాబితా",
    colAction: "చర్య",
    colCapital: "అంచనా విడుదల మూలధనం",
    colRisk: "ప్రమాదం",
    colStatus: "స్థితి",
    colDecision: "నిర్ణయం",
    awaitingApproval: "ఆమోదం కోసం వేచి ఉంది",
    approved: "ఆమోదించబడింది",
    deferred: "వాయిదా",
    actions: {
      markdown: "వర్గం B బట్టలపై 18% తగ్గింపు",
      reorder: "వర్గం B & C మళ్లీ కొనుగోలు నిలిపివేత",
      adspend: "₹30,000 ప్రకటనల బడ్జెట్ ఆఫర్లకు బదిలీ",
    },
  },
};
