import type { LangCode } from "@/i18n/translations";

export const LUNA_GREETING =
  "Hi! I'm Luna, your assistant here. Ask me any question about navigating the website, where to upload things, or how to use any feature!";

export const LUNA_GREETINGS: Record<LangCode, string> = {
  en: LUNA_GREETING,
  hi: "नमस्ते! मैं लूना हूं, आपकी सहायक मार्गदर्शक। इस मंच के उपयोग, आंकड़े दर्ज करने या किसी भी विशेषता के बारे में बेझिझक पूछें।",
  bn: "নমস্কার! আমি লুনা, আপনার সহকারী পথপ্রদর্শক। এই মঞ্চের ব্যবহার, তথ্য প্রদান বা যেকোনো বৈশিষ্ট্য সম্পর্কে জিজ্ঞাসা করুন।",
  mr: "नमस्कार! मी लूना आहे, तुमची सहाय्यक मार्गदर्शक। वापर, माहिती नोंद किंवा कोणत्याही वैशिष्ट्याबद्दल निःसंकोच विचारा.",
  ta: "வணக்கம்! நான் லூனா, உங்கள் உதவி வழிகாட்டி. பயன்பாடு, தரவு பதிவு அல்லது எந்த அம்சத்தைப் பற்றியும் கேளுங்கள்.",
  te: "నమస్కారం! నేను లూనాను, మీ సహాయక మార్గదర్శిని. వినియోగం, సమాచార నమోదు లేదా ఏ లక్షణం గురించైనా అడగండి.",
};

export const LUNA_SETUP_CHIPS = [
  "Why are the other tabs locked?",
  "What should I pick as my strategic priority?",
  "Can I change these details later?",
  "What do the i icons do?",
] as const;

export const LUNA_WORKSPACE_CHIPS = [
  "How do I upload data?",
  "What is Input Audit?",
  "Where do I find action plans?",
  "How do I export the report?",
  "How do I test what-if risks?",
  "Luna vs Workspace?",
  "Why do some say Estimate?",
  "How do I reset baseline?",
] as const;

export const LUNA_SETUP_CHIPS_BY_LANG: Record<LangCode, readonly string[]> = {
  en: LUNA_SETUP_CHIPS,
  hi: [
    "अन्य विभाग क्यों बंद हैं?",
    "रणनीतिक प्राथमिकता क्या चुनूं?",
    "क्या ये विवरण बाद में बदल सकते हैं?",
    "i चिह्न क्या करते हैं?",
  ],
  bn: [
    "অন্য বিভাগগুলো বন্ধ কেন?",
    "কৌশলগত অগ্রাধিকার কী বাছব?",
    "পরে কি বিবরণ বদলানো যাবে?",
    "i চিহ্নের কাজ কী?",
  ],
  mr: [
    "इतर विभाग बंद का आहेत?",
    "धोरणात्मक प्राधान्य काय निवडू?",
    "नंतर तपशील बदलता येतील का?",
    "i चिन्हाचा उपयोग काय?",
  ],
  ta: [
    "மற்ற பகுதிகள் ஏன் பூட்டப்பட்டுள்ளன?",
    "முன்னுரிமையாக எதைத் தேர்வு செய்வது?",
    "விவரங்களைப் பின்னர் மாற்ற முடியுமா?",
    "i குறியீடுகள் என்ன செய்கின்றன?",
  ],
  te: [
    "ఇతర విభాగాలు ఎందుకు మూసి ఉన్నాయి?",
    "ప్రాధాన్యతగా ఏమి ఎంచుకోవాలి?",
    "తర్వాత వివరాలు మార్చవచ్చా?",
    "i గుర్తులు ఏమి చేస్తాయి?",
  ],
};

export const LUNA_WORKSPACE_CHIPS_BY_LANG: Record<LangCode, readonly string[]> = {
  en: LUNA_WORKSPACE_CHIPS,
  hi: [
    "आंकड़े कैसे दर्ज करूं?",
    "आगत जांच क्या है?",
    "कार्य योजना कहां मिलेगी?",
    "रिपोर्ट कैसे सहेजूं?",
    "जोखिम कैसे जांचूं?",
    "लूना बनाम कार्यक्षेत्र?",
  ],
  bn: [
    "তথ্য কীভাবে দেব?",
    "তথ্য যাচাই কী?",
    "কর্মপরিকল্পনা কোথায় পাব?",
    "প্রতিবেদন কীভাবে সংরক্ষণ করব?",
    "ঝুঁকি কীভাবে পরীক্ষা করব?",
    "লুনা বনাম কর্মক্ষেত্র?",
  ],
  mr: [
    "माहिती कशी नोंदवू?",
    "आगत तपासणी म्हणजे काय?",
    "कार्ययोजना कुठे मिळेल?",
    "अहवाल कसा जतन करू?",
    "जोखीम कशी तपासू?",
    "लूना विरुद्ध कार्यक्षेत्र?",
  ],
  ta: [
    "தரவு எப்படி சேர்ப்பது?",
    "உள்ளீட்டு ஆய்வு என்றால் என்ன?",
    "செயல்திட்டம் எங்கே கிடைக்கும்?",
    "அறிக்கையை எப்படி சேமிப்பது?",
    "இடர்களை எப்படிச் சோதிப்பது?",
    "லூனா மற்றும் பணித்தளம்?",
  ],
  te: [
    "సమాచారం ఎలా ఇవ్వాలి?",
    "ఇచ్చిన సమాచార తనిఖీ అంటే ఏమిటి?",
    "కార్యప్రణాళిక ఎక్కడ ఉంటుంది?",
    "నివేదికను ఎలా సేవ్ చేయాలి?",
    "ప్రమాదాలను ఎలా పరీక్షించాలి?",
    "లూనా మరియు కార్యక్షేత్రం?",
  ],
};

const FALLBACK_REPLIES: Record<LangCode, string> = {
  en: "I can help you navigate Stratwise! Try the sidebar tabs: Business Setup (profile), Data Upload (enter numbers or upload files), Input Audit (readiness check), Consultation Workspace (strategic Q&A), Strategy Dashboard (plans & KPIs), or Decision & Risk Simulator (what-if scenarios).",
  hi: "मैं इस मंच के उपयोग में आपकी मदद कर सकती हूं। बाएं ओर के विभाग आजमाएं: व्यवसाय विवरण, आंकड़ा प्रविष्टि, आगत जांच, परामर्श कार्यक्षेत्र, रणनीति पटल और निर्णय एवं जोखिम परीक्षक।",
  bn: "আমি আপনাকে এই মঞ্চটি ব্যবহারে সাহায্য করতে পারি। বাম পাশের বিভাগগুলো দেখুন: ব্যবসার বিবরণ, তথ্য প্রদান, প্রদত্ত তথ্য যাচাই, পরামর্শ কর্মক্ষেত্র, কৌশল পর্ষদ এবং ঝুঁকি পরীক্ষক।",
  mr: "मी तुम्हाला या मंचाच्या वापरात मदत करू शकते. डावीकडील विभाग वापरा: व्यवसाय तपशील, माहिती नोंद, आगत तपासणी, सल्ला कार्यक्षेत्र, धोरण फलक आणि जोखीम परीक्षक.",
  ta: "இந்தத் தளத்தைப் பயன்படுத்த நான் உதவுகிறேன். இடதுபுற பகுதிகளைப் பயன்படுத்துங்கள்: வணிக விவரம், தரவு பதிவு, உள்ளீட்டு ஆய்வு, ஆலோசனை பணித்தளம், உத்தி பலகை மற்றும் இடர் ஆய்வி.",
  te: "ఈ వేదికను ఉపయోగించడంలో నేను సహాయం చేస్తాను. ఎడమవైపు విభాగాలను చూడండి: వ్యాపార వివరాలు, సమాచార నమోదు, సమాచార తనిఖీ, సంప్రదింపు కార్యక్షేత్రం, వ్యూహ పలక మరియు ప్రమాద పరీక్షకుడు.",
};

const LOCKED_REPLIES: Record<LangCode, string> = {
  en: "Complete Business Setup (Step 1 of 4) and click 'Register & Continue to Data Upload' to unlock the rest of the workspace.",
  hi: "अन्य सभी विभाग खोलने के लिए व्यवसाय विवरण (चरण 1 / 4) पूरा करें और पंजीकृत करें बटन दबाएं।",
  bn: "বাকি সব বিভাগ খুলতে ব্যবসার বিবরণ (ধাপ ১ / ৪) সম্পূর্ণ করে নিবন্ধন করুন।",
  mr: "इतर सर्व विभाग उघडण्यासाठी व्यवसाय तपशील (टप्पा १ / ४) पूर्ण करून नोंदणी करा.",
  ta: "மற்ற அனைத்து பகுதிகளையும் திறக்க வணிக விவரத்தை (படி 1 / 4) முடித்து பதிவு செய்க.",
  te: "మిగిలిన అన్ని విభాగాలు తెరవడానికి వ్యాపార వివరాలు (దశ 1 / 4) పూర్తి చేసి నమోదు చేయండి.",
};

type IntentRule = {
  keywords: string[];
  reply: string;
};

const RULES: IntentRule[] = [
  {
    keywords: [
      "lock",
      "locked",
      "disabled",
      "unlock",
      "other tabs",
      "cant click",
      "can't click",
      "बंद",
      "বন্ধ",
      "பூட்ட",
      "మూసి",
    ],
    reply: LOCKED_REPLIES.en,
  },
  {
    keywords: [
      "priority",
      "strategic priority",
      "growth",
      "profit",
      "sales",
      "expansion",
      "प्राथमिकता",
      "অগ্রাধিকার",
      "प्राधान्य",
      "முன்னுரிமை",
      "ప్రాధాన్యత",
    ],
    reply:
      "Pick the single outcome that matters most right now - Growth (more customers), Profit (better margins), Sales (moving stock), or Expansion (new products or locations).",
  },
  {
    keywords: [
      "change",
      "edit profile",
      "update details",
      "later",
      "switch business",
      "sign out",
      "logout",
    ],
    reply:
      "You can return to Business Setup anytime to update your profile, or use 'Sign Out / Switch Business' in the bottom-left sidebar to switch profiles.",
  },
  {
    keywords: ["i icon", "info icon", "info button", "tooltip", "question mark", "i icons"],
    reply:
      "Click any circular i button next to a label, metric, or heading for a short, plain-language explanation of what it means.",
  },
  {
    keywords: [
      "upload",
      "csv",
      "excel",
      "enter numbers",
      "manual",
      "conversational",
      "sample data",
    ],
    reply:
      "Open Data Upload from the left sidebar and choose Option 1: Quick Manual Entry, Option 2: Conversational Intake, or Option 3: Upload Any File (Optional). You can also load Sample Data to preview the flow.",
  },
  {
    keywords: ["input audit", "audit", "verify", "check", "checks", "readiness"],
    reply:
      "Input Audit is a plain-language readiness check on your submitted figures before recommendations are reviewed. It shows your overall readiness score, checked areas, estimated items, and what still needs your input.",
  },
  {
    keywords: [
      "action plan",
      "action plans",
      "recommendation",
      "recommendations",
      "strategy",
      "roadmap",
      "30/60/90",
      "dashboard",
    ],
    reply:
      "Open the Consultation Workspace to review the 30/60/90-day plans and mark steps complete. The Strategy Dashboard shows progress for the active plan, ranked recommendations, and KPI comparisons.",
  },
  {
    keywords: ["export", "pdf", "dossier", "report", "download", "print"],
    reply:
      "Click 'Export Advisory Dossier' in the top action bar of the Strategy Dashboard or Consultation Workspace to download the summary report.",
  },
  {
    keywords: [
      "simulator",
      "risk",
      "what-if",
      "what if",
      "slider",
      "sliders",
      "reset baseline",
      "baseline",
      "scenario",
    ],
    reply:
      "Open Decision & Risk Simulator to compare Best Case, Expected Strategy, and Downside Risk, adjust sliders or the Reorder Freeze Threshold, and click 'Recalculate 90-Day Forecast'. Use 'Reset Baseline' to return to starting values.",
  },
  {
    keywords: ["luna vs", "workspace", "consultation", "difference", "advice", "diagnose"],
    reply:
      "Use Luna for app navigation, buttons, and where to find features. Use Consultation Workspace for strategic Q&A, root-cause diagnosis, or sign-off on high-impact actions using your business numbers.",
  },
  {
    keywords: ["estimate", "assumption", "assumptions", "missing", "partial"],
    reply:
      "When an exact figure has not been entered yet, Stratwise marks it as an Estimate or Assumption and lists it under Working Assumptions in Citations & Evidence.",
  },
  {
    keywords: ["approve", "defer", "undo", "sign-off", "sign off", "approval"],
    reply:
      "On Strategy Dashboard cards and in the Human Approval Queue inside Decision & Risk Simulator, you can approve, defer, or click Undo on approved items.",
  },
];

export function getLunaReply(
  rawInput: string,
  isRegistered: boolean,
  lang: LangCode = "en",
): string {
  const query = rawInput.trim().toLowerCase();
  if (!query) {
    return FALLBACK_REPLIES[lang];
  }

  if (lang !== "en") {
    if (!isRegistered) return LOCKED_REPLIES[lang];
    return FALLBACK_REPLIES[lang];
  }

  for (const rule of RULES) {
    if (rule.keywords.some((kw) => query.includes(kw))) {
      return rule.reply;
    }
  }

  if (!isRegistered) {
    return LOCKED_REPLIES.en;
  }

  return FALLBACK_REPLIES.en;
}
