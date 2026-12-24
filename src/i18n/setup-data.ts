import type { LangCode } from "@/i18n/translations";
import type { Priority } from "@/lib/app-state";

export type SetupCopy = {
  newBadge: string;
  registeredBadge: string;
  stepPrefix: string;
  activeSuffix: string;
  steps: [string, string, string, string];
  industries: Record<string, string>;
  stages: Record<string, string>;
  priorities: Record<Priority, { title: string; desc: string }>;
  privacyLine: string;
};

export const SETUP_COPY: Record<LangCode, SetupCopy> = {
  en: {
    newBadge: "New Strategy Profile",
    registeredBadge: "Registered Profile · All Tabs Unlocked",
    stepPrefix: "Step",
    activeSuffix: " · Active",
    steps: ["Registration", "Data Upload", "Agent Consultation", "Strategy Dashboard"],
    industries: {
      "Retail & Apparel": "Retail & Apparel",
      "Food & Café": "Food & Café",
      "E-commerce": "E-commerce",
      Services: "Services",
      Manufacturing: "Manufacturing",
      Other: "Other",
    },
    stages: {
      "Idea stage": "Idea stage",
      "Early (under 1 year)": "Early (under 1 year)",
      "Growing (1–3 years)": "Growing (1-3 years)",
      "Established (3+ years)": "Established (3+ years)",
    },
    priorities: {
      Growth: { title: "Growth", desc: "Acquire customers & scale revenue" },
      Profit: { title: "Profit", desc: "Optimize margins & cut cost leakages" },
      Sales: { title: "Sales", desc: "Reverse flat or declining sales volume" },
      Expansion: { title: "Expansion", desc: "Launch new products or locations" },
    },
    privacyLine: "Data encrypted · 100% private · Human-in-the-loop strategy",
  },
  hi: {
    newBadge: "नया रणनीति परिचय",
    registeredBadge: "पंजीकृत परिचय · सभी विभाग खुले",
    stepPrefix: "चरण",
    activeSuffix: " · सक्रिय",
    steps: ["पंजीकरण", "आंकड़ा प्रविष्टि", "परामर्श सत्र", "रणनीति पटल"],
    industries: {
      "Retail & Apparel": "खुदरा एवं परिधान",
      "Food & Café": "भोजन एवं पेय",
      "E-commerce": "ऑनलाइन व्यापार",
      Services: "सेवाएं",
      Manufacturing: "विनिर्माण",
      Other: "अन्य",
    },
    stages: {
      "Idea stage": "विचार स्तर",
      "Early (under 1 year)": "प्रारंभिक (1 वर्ष से कम)",
      "Growing (1–3 years)": "बढ़ता हुआ (1-3 वर्ष)",
      "Established (3+ years)": "स्थापित (3+ वर्ष)",
    },
    priorities: {
      Growth: { title: "विकास", desc: "नए ग्राहक जोड़ें और राजस्व बढ़ाएं" },
      Profit: { title: "लाभ", desc: "मार्जिन सुधारें और व्यय रिसाव घटाएं" },
      Sales: { title: "बिक्री", desc: "स्थिर या घटती बिक्री को बढ़ाएं" },
      Expansion: { title: "विस्तार", desc: "नए उत्पाद या शाखाएं शुरू करें" },
    },
    privacyLine: "सुरक्षित आंकड़े · पूर्ण गोपनीयता · मालिक की सहमति से निर्णय",
  },
  bn: {
    newBadge: "নতুন কৌশল পরিচিতি",
    registeredBadge: "নিবন্ধিত পরিচিতি · সকল বিভাগ খোলা",
    stepPrefix: "ধাপ",
    activeSuffix: " · সক্রিয়",
    steps: ["নিবন্ধন", "তথ্য প্রদান", "পরামর্শ সেশন", "কৌশল পর্ষদ"],
    industries: {
      "Retail & Apparel": "খুচরা ও পোশাক",
      "Food & Café": "খাদ্য ও পানীয়",
      "E-commerce": "অনলাইন বাণিজ্য",
      Services: "সেবা",
      Manufacturing: "উৎপাদন",
      Other: "অন্যান্য",
    },
    stages: {
      "Idea stage": "ধারণা পর্যায়",
      "Early (under 1 year)": "প্রাথমিক (১ বছরের কম)",
      "Growing (1–3 years)": "বর্ধনশীল (১-৩ বছর)",
      "Established (3+ years)": "প্রতিষ্ঠিত (৩+ বছর)",
    },
    priorities: {
      Growth: { title: "বৃদ্ধি", desc: "নতুন গ্রাহক আনুন ও আয় বাড়ান" },
      Profit: { title: "মুনাফা", desc: "লাভের হার বাড়ান ও অপচয় কমান" },
      Sales: { title: "বিক্রয়", desc: "স্থির বা কম বিক্রয় পুনরুদ্ধার করুন" },
      Expansion: { title: "সম্প্রসারণ", desc: "নতুন পণ্য বা শাখা চালু করুন" },
    },
    privacyLine: "সুরক্ষিত তথ্য · সম্পূর্ণ গোপনীয়তা · মালিকের অনুমোদনে সিদ্ধান্ত",
  },
  mr: {
    newBadge: "नवीन धोरण परिचय",
    registeredBadge: "नोंदणीकृत परिचय · सर्व विभाग खुले",
    stepPrefix: "टप्पा",
    activeSuffix: " · सक्रिय",
    steps: ["नोंदणी", "माहिती नोंद", "सल्ला सत्र", "धोरण फलक"],
    industries: {
      "Retail & Apparel": "किरकोळ व वस्त्रोद्योग",
      "Food & Café": "खाद्य व पेये",
      "E-commerce": "ऑनलाइन व्यापार",
      Services: "सेवा",
      Manufacturing: "उत्पादन",
      Other: "इतर",
    },
    stages: {
      "Idea stage": "कल्पना स्तर",
      "Early (under 1 year)": "प्रारंभिक (१ वर्षापेक्षा कमी)",
      "Growing (1–3 years)": "वाढता (१-३ वर्षे)",
      "Established (3+ years)": "प्रस्थापित (३+ वर्षे)",
    },
    priorities: {
      Growth: { title: "वाढ", desc: "नवीन ग्राहक मिळवा व महसूल वाढवा" },
      Profit: { title: "नफा", desc: "नफा सुधारा व खर्च गळती कमी करा" },
      Sales: { title: "विक्री", desc: "स्थिर किंवा घटती विक्री वाढवा" },
      Expansion: { title: "विस्तार", desc: "नवीन उत्पादने किंवा शाखा सुरू करा" },
    },
    privacyLine: "सुरक्षित माहिती · पूर्ण गोपनीयता · मालकाच्या संमतीने निर्णय",
  },
  ta: {
    newBadge: "புதிய உத்தி சுயவிவரம்",
    registeredBadge: "பதிவான சுயவிவரம் · அனைத்தும் திறக்கப்பட்டது",
    stepPrefix: "படி",
    activeSuffix: " · செயல்பாட்டில்",
    steps: ["பதிவு", "தரவு பதிவு", "ஆலோசனை", "உத்தி பலகை"],
    industries: {
      "Retail & Apparel": "சில்லறை மற்றும் ஆடைகள்",
      "Food & Café": "உணவு மற்றும் பானம்",
      "E-commerce": "இணைய வணிகம்",
      Services: "சேவைகள்",
      Manufacturing: "உற்பத்தி",
      Other: "மற்றவை",
    },
    stages: {
      "Idea stage": "கருத்து நிலை",
      "Early (under 1 year)": "ஆரம்பம் (1 ஆண்டிற்குள்)",
      "Growing (1–3 years)": "வளரும் நிலை (1-3 ஆண்டுகள்)",
      "Established (3+ years)": "நிலைபெற்றது (3+ ஆண்டுகள்)",
    },
    priorities: {
      Growth: { title: "வளர்ச்சி", desc: "புதிய வாடிக்கையாளர் & வருவாய் உயர்வு" },
      Profit: { title: "லாபம்", desc: "லாப வரம்பை மேம்படுத்தி செலவு குறைப்பு" },
      Sales: { title: "விற்பனை", desc: "குறையும் விற்பனையை உயர்த்தல்" },
      Expansion: { title: "விரிவாக்கம்", desc: "புதிய தயாரிப்பு அல்லது கிளை தொடக்கம்" },
    },
    privacyLine: "பாதுகாப்பான தரவு · முழு ரகசியத்தன்மை · உரிமையாளர் ஒப்புதலுடன் முடிவு",
  },
  te: {
    newBadge: "కొత్త వ్యూహ ప్రొఫైల్",
    registeredBadge: "నమోదైన ప్రొఫైల్ · అన్ని విభాగాలు తెరిచాయి",
    stepPrefix: "దశ",
    activeSuffix: " · సక్రియం",
    steps: ["నమోదు", "సమాచార నమోదు", "సంప్రదింపు", "వ్యూహ పలక"],
    industries: {
      "Retail & Apparel": "రిటైల్ & వస్త్రాలు",
      "Food & Café": "ఆహారం & పానీయాలు",
      "E-commerce": "ఆన్‌లైన్ వ్యాపారం",
      Services: "సేవలు",
      Manufacturing: "తయారీ",
      Other: "ఇతరములు",
    },
    stages: {
      "Idea stage": "ఆలోచన దశ",
      "Early (under 1 year)": "ప్రారంభం (1 ఏడాదిలోపు)",
      "Growing (1–3 years)": "ఎదుగుతున్న దశ (1-3 ఏళ్ళు)",
      "Established (3+ years)": "స్థిరపడినది (3+ ఏళ్ళు)",
    },
    priorities: {
      Growth: { title: "అభివృద్ధి", desc: "కొత్త వినియోగదారులు & ఆదాయ పెంపు" },
      Profit: { title: "లాభం", desc: "మార్జిన్ పెంచి ఖర్చు తగ్గింపు" },
      Sales: { title: "అమ్మకాలు", desc: "తగ్గుతున్న అమ్మకాలను పెంచడం" },
      Expansion: { title: "విస్తరణ", desc: "కొత్త ఉత్పత్తులు లేదా శాఖల ప్రారంభం" },
    },
    privacyLine: "సురక్షిత సమాచారం · పూర్తి గోప్యత · యజమాని అనుమతితో నిర్ణయాలు",
  },
};
