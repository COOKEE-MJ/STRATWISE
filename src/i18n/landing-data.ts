import type { LangCode } from "@/i18n/translations";

export type PreviewAgentCopy = { name: string; desc: string };
export type JourneyStepCopy = {
  title: string;
  desc: string;
  actionTitle: string;
  actionHint: string;
};
export type FeatureCardCopy = { title: string; text: string };
export type MeshAgentCopy = {
  name: string;
  pill: string;
  summary: string;
  capabilities: [string, string, string];
  output: string;
};

export type LandingCopy = {
  readyBadge: string;
  readinessChips: [string, string, string, string, string];
  previewAgents: [
    PreviewAgentCopy,
    PreviewAgentCopy,
    PreviewAgentCopy,
    PreviewAgentCopy,
    PreviewAgentCopy,
    PreviewAgentCopy,
  ];
  journey: {
    heading: string;
    subtitle: string;
    stepBadge: (current: number, total: number) => string;
    previous: string;
    next: string;
    nextLabel: string;
    previousLabel: string;
    finalStep: string;
    nextStepPrefix: string;
    steps: [
      JourneyStepCopy,
      JourneyStepCopy,
      JourneyStepCopy,
      JourneyStepCopy,
      JourneyStepCopy,
      JourneyStepCopy,
      JourneyStepCopy,
      JourneyStepCopy,
    ];
  };
  features: [FeatureCardCopy, FeatureCardCopy, FeatureCardCopy, FeatureCardCopy];
  mesh: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    keyCapability: string;
    output: string;
    bannerTitle: string;
    bannerDesc: string;
    safeguards: [string, string, string];
    agents: [
      MeshAgentCopy,
      MeshAgentCopy,
      MeshAgentCopy,
      MeshAgentCopy,
      MeshAgentCopy,
      MeshAgentCopy,
    ];
  };
};

export const LANDING_COPY: Record<LangCode, LandingCopy> = {
  en: {
    readyBadge: "Ready",
    readinessChips: ["Sales", "Revenue", "Expenses", "Inventory", "Customer"],
    previewAgents: [
      {
        name: "A. Data & Validation Agent",
        desc: "Collects information, checks figures, spots missing data, flags inconsistencies",
      },
      {
        name: "B. Market Research Agent",
        desc: "Finds industry trends, competitor moves, customer needs, market opportunities",
      },
      {
        name: "C. Business Analysis Agent",
        desc: "Studies revenue, costs, operations; prepares SWOT and finds root causes",
      },
      {
        name: "D. Prediction Agent",
        desc: "Builds forecasts and best / expected / downside scenarios using stated assumptions",
      },
      {
        name: "E. Strategy Agent",
        desc: "Creates options and ranks them by impact, cost, effort, timing, available resources",
      },
      {
        name: "F. Risk Review Agent",
        desc: "Checks feasibility, possible losses, dependencies, warning signs before advice is delivered",
      },
    ],
    journey: {
      heading: "THE 8-STEP CONSULTATION JOURNEY",
      subtitle: "An orchestrated guided step-by-step business strategy process",
      stepBadge: (c, t) => `STEP ${c} OF ${t} · ACTIVE`,
      previous: "Previous",
      next: "Next",
      nextLabel: "Next",
      previousLabel: "Previous",
      finalStep: "Final step · Ready to launch",
      nextStepPrefix: "Next Step:",
      steps: [
        {
          title: "Understand Business",
          desc: "Define your company profile, core objectives, and operating constraints through a guided conversational intake.",
          actionTitle: "Conversational profile & goal intake",
          actionHint: "Capture industry, stage, location, and your top strategic focus area.",
        },
        {
          title: "Collect Data",
          desc: "Gather localized offline and online operational and financial information to build your strategy foundation. Submit sales ledgers, expenses, and inventory records for review.",
          actionTitle: "Upload business data & records",
          actionHint: "Preview only - uploads are handled inside the workspace",
        },
        {
          title: "Check Quality",
          desc: "Check for missing, outdated, or conflicting records, ask targeted follow-up questions, and label assumptions clearly instead of guessing.",
          actionTitle: "Data quality & assumption check",
          actionHint:
            "Flag missing, outdated, or conflicting entries and confirm assumptions before modeling.",
        },
        {
          title: "Research Market",
          desc: "Compile competitive benchmarks, industry trends, and target market insights.",
          actionTitle: "Synthesize market benchmarks",
          actionHint: "Pair local demand signals and competitor trends directly with your numbers.",
        },
        {
          title: "Diagnose Problem",
          desc: "Assess root causes, performance bottlenecks, and SWOT factors.",
          actionTitle: "Run root-cause & SWOT diagnosis",
          actionHint: "Pinpoint margin leaks, slow-moving categories, and core growth strengths.",
        },
        {
          title: "Forecast Outcomes",
          desc: "Simulate cash-flow, sales trends, and 90-day scenario projections.",
          actionTitle: "Model 90-day scenarios",
          actionHint:
            "Compare upside, expected, and downside projections before committing capital.",
        },
        {
          title: "Compare & Recommend",
          desc: "Evaluate strategic alternatives, risk profiles, and expected returns.",
          actionTitle: "Review ranked strategic options",
          actionHint:
            "Weigh impact, cost, effort, and risk side by side with human approval controls.",
        },
        {
          title: "Act, Measure & Improve",
          desc: "Track KPIs before and after execution, review 30/60/90-day milestones, and re-evaluate recommendations whenever actual results miss targets.",
          actionTitle: "Execute, measure & iterate",
          actionHint:
            "Compare pre- and post-action KPIs across 30/60/90-day milestones and recalibrate plans.",
        },
      ],
    },
    features: [
      {
        title: "Contextual SME Strategy",
        text: "Processes localized operational data across online and offline environments for deep nuance.",
      },
      {
        title: "Live Market Synthesis",
        text: "Feeds real-time competitor indicators and industry trends directly into playbooks.",
      },
      {
        title: "No-Code Actionable Dashboards",
        text: "Translates complex operations into clear 30/60/90-day roadmaps & checklists.",
      },
      {
        title: "Continuous KPI Impact Tracking",
        text: "Monitors performance vectors before and after implementing recommendations.",
      },
    ],
    mesh: {
      eyebrow: "THE STRATWISE SPECIALIST TEAM",
      heading: "Six specialist agents, one orchestrator",
      subtitle:
        "The Central AI Orchestrator coordinates your request, assigns tasks across all 6 specialist agents (A-F), combines findings, and asks for missing info before delivery.",
      keyCapability: "Key Capability:",
      output: "Output:",
      bannerTitle: "Central AI Orchestrator · Quality Check Before Advice",
      bannerDesc:
        "The Orchestrator coordinates the request, assigns tasks, combines findings, and asks for missing info. Before delivery, the Quality Check layer verifies evidence, calculations, source dates, assumptions, and overconfidence.",
      safeguards: ["Evidence & Calculations", "Source Dates & Assumptions", "Overconfidence Check"],
      agents: [
        {
          name: "Data & Validation Agent",
          pill: "Data Integrity & Verification",
          summary:
            "Collects information, checks figures, spots missing data, and flags inconsistencies before analysis begins.",
          capabilities: [
            "Schema & Figure Checks",
            "Missing Data Detection",
            "Duplicate Resolution",
          ],
          output: "Validated dataset quality report & anomaly confirmations",
        },
        {
          name: "Market Research Agent",
          pill: "Industry & Competitor Intelligence",
          summary:
            "Finds industry trends, competitor moves, customer needs, and market opportunities tied to your sector.",
          capabilities: ["Sector Benchmarking", "Competitor Moves", "Opportunity Mapping"],
          output: "Cited industry baseline comparisons & macro context",
        },
        {
          name: "Business Analysis Agent",
          pill: "Internal Diagnostic Engine",
          summary:
            "Studies revenue, costs, and operations; prepares SWOT and finds root causes behind performance shifts.",
          capabilities: ["Revenue & Cost Audit", "Root-Cause Analysis", "SWOT Synthesis"],
          output: "Primary internal strengths, weaknesses & margin drivers",
        },
        {
          name: "Prediction Agent",
          pill: "Scenario & Financial Modeling",
          summary:
            "Builds forecasts and best / expected / downside scenarios using stated assumptions.",
          capabilities: [
            "90-Day Cash Flow",
            "Best / Expected / Downside",
            "Assumption Sensitivity",
          ],
          output: "Baseline, target, and risk-adjusted outcome forecasts",
        },
        {
          name: "Strategy Agent",
          pill: "Options & Ranking Engine",
          summary:
            "Creates options and ranks them by impact, cost, effort, timing, and available resources.",
          capabilities: ["Option Ranking", "Resource Fit Check", "30/60/90-Day Sequencing"],
          output: "Prioritized strategy recommendations & execution plan",
        },
        {
          name: "Risk Review Agent",
          pill: "Feasibility & Safeguard Gate",
          summary:
            "Checks feasibility, possible losses, dependencies, and warning signs before advice is delivered.",
          capabilities: [
            "Feasibility Stress-Test",
            "Loss & Dependency Check",
            "Warning Indicators",
          ],
          output: "Probability scores and risk-reduction guardrails",
        },
      ],
    },
  },
  hi: {
    readyBadge: "तैयार",
    readinessChips: ["बिक्री", "राजस्व", "खर्च", "भंडार", "ग्राहक"],
    previewAgents: [
      {
        name: "क. आंकड़ा एवं जांच विभाग",
        desc: "जानकारी जुटाता है, संख्याएं जांचता है, छूटे आंकड़े पकड़ता है और विसंगतियां चिह्नित करता है",
      },
      {
        name: "ख. बाजार शोध विभाग",
        desc: "उद्योग रुझान, प्रतिस्पर्धी कदम, ग्राहक जरूरतें और बाजार अवसर खोजता है",
      },
      {
        name: "ग. व्यवसाय विश्लेषण विभाग",
        desc: "आय, लागत और संचालन का अध्ययन करता है तथा मूल कारण पहचानता है",
      },
      {
        name: "घ. परिणाम अनुमान विभाग",
        desc: "स्पष्ट मान्यताओं के आधार पर सर्वोत्तम, अपेक्षित और प्रतिकूल परिदृश्य बनाता है",
      },
      {
        name: "ङ. रणनीति निर्माण विभाग",
        desc: "विकल्प तैयार करता है और प्रभाव, लागत, समय व संसाधनों के अनुसार क्रम में रखता है",
      },
      {
        name: "च. जोखिम समीक्षा विभाग",
        desc: "सलाह देने से पहले व्यावहारिकता, संभावित हानि और चेतावनी संकेत जांचता है",
      },
    ],
    journey: {
      heading: "8-चरणीय परामर्श यात्रा",
      subtitle: "चरणबद्ध और व्यवस्थित व्यावसायिक रणनीति प्रक्रिया",
      stepBadge: (c, t) => `चरण ${c} / ${t} · सक्रिय`,
      previous: "पीछे",
      next: "आगे",
      nextLabel: "अगला",
      previousLabel: "पिछला",
      finalStep: "अंतिम चरण · शुरुआत के लिए तैयार",
      nextStepPrefix: "अगला चरण:",
      steps: [
        {
          title: "व्यवसाय समझें",
          desc: "सरल मार्गदर्शन द्वारा अपने व्यवसाय की रूपरेखा, मुख्य उद्देश्य और सीमाएं तय करें।",
          actionTitle: "संवाद द्वारा व्यवसाय परिचय",
          actionHint: "उद्योग, स्थिति, स्थान और मुख्य प्राथमिकता दर्ज करें।",
        },
        {
          title: "आंकड़े जुटाएं",
          desc: "रणनीति की नींव बनाने के लिए बिक्री, खर्च और भंडार से जुड़े आंकड़े एकत्र करें।",
          actionTitle: "व्यावसायिक आंकड़े और अभिलेख",
          actionHint: "केवल पूर्वावलोकन - संचिकाएं कार्यक्षेत्र में जोड़ी जाती हैं",
        },
        {
          title: "गुणवत्ता जांचें",
          desc: "छूटे, पुराने या विरोधी आंकड़े पहचानें और अनुमान लगाने के बजाय मान्यताओं को स्पष्ट करें।",
          actionTitle: "गुणवत्ता एवं मान्यता जांच",
          actionHint: "अपूर्ण या विरोधी प्रविष्टियों को चिह्नित कर मॉडलिंग से पहले पुष्टि करें।",
        },
        {
          title: "बाजार शोध",
          desc: "प्रतिस्पर्धी मानक, उद्योग रुझान और लक्षित बाजार की जानकारी संकलित करें।",
          actionTitle: "बाजार तुलना संश्लेषण",
          actionHint: "स्थानीय मांग और प्रतिस्पर्धी रुझानों को अपने आंकड़ों से जोड़ें।",
        },
        {
          title: "समस्या निदान",
          desc: "मूल कारण, संचालन बाधाएं और ताकत-कमजोरी का आकलन करें।",
          actionTitle: "मूल कारण एवं स्थिति विश्लेषण",
          actionHint: "लाभ रिसाव, धीमे उत्पाद और विकास के अवसर पहचानें।",
        },
        {
          title: "परिणाम अनुमान",
          desc: "नकदी प्रवाह, बिक्री रुझान और 90-दिन के परिदृश्यों का परीक्षण करें।",
          actionTitle: "90-दिन परिदृश्य अनुमान",
          actionHint: "पूंजी लगाने से पहले सर्वोत्तम, अपेक्षित और प्रतिकूल स्थिति जांचें।",
        },
        {
          title: "तुलना एवं सुझाव",
          desc: "रणनीतिक विकल्पों, जोखिम स्तर और अपेक्षित लाभ का मूल्यांकन करें।",
          actionTitle: "प्राथमिकता के अनुसार विकल्प",
          actionHint: "मालिक की अनुमति के साथ प्रभाव, लागत और जोखिम की तुलना करें।",
        },
        {
          title: "कार्य, मापन एवं सुधार",
          desc: "30/60/90-दिन के लक्ष्यों पर प्रगति मापें और आवश्यकता होने पर योजना सुधारें।",
          actionTitle: "कार्यान्वयन, मापन व सुधार",
          actionHint: "कार्य से पहले और बाद के सूचकांकों की तुलना कर योजना संवारें।",
        },
      ],
    },
    features: [
      {
        title: "स्थानीय व्यवसाय रणनीति",
        text: "ऑनलाइन और ऑफलाइन संचालन के आंकड़ों को गहराई से समझता है।",
      },
      {
        title: "ताजा बाजार संश्लेषण",
        text: "प्रतिस्पर्धी संकेतों और उद्योग रुझानों को सीधे कार्ययोजना में जोड़ता है।",
      },
      {
        title: "सरल कार्यशील पटल",
        text: "जटिल संचालन को स्पष्ट 30/60/90-दिन की कार्यसूची में बदलता है।",
      },
      {
        title: "निरंतर प्रभाव मापन",
        text: "सुझाव लागू करने से पहले और बाद के प्रदर्शन की निगरानी करता है।",
      },
    ],
    mesh: {
      eyebrow: "स्ट्रैटवाइज विशेषज्ञ समूह",
      heading: "छह विशेषज्ञ विभाग, एक मुख्य समन्वयक",
      subtitle:
        "मुख्य समन्वयक आपके अनुरोध को सभी 6 विशेषज्ञ विभागों (क-च) में बांटता है, निष्कर्ष जोड़ता है और सलाह से पहले अधूरी जानकारी मांगता है।",
      keyCapability: "मुख्य क्षमता:",
      output: "परिणाम:",
      bannerTitle: "मुख्य समन्वयक · सलाह से पहले गुणवत्ता जांच",
      bannerDesc:
        "समन्वयक कार्य बांटता है और निष्कर्ष जोड़ता है। अंतिम उत्तर से पहले गुणवत्ता जांच स्तर प्रमाण, गणना, स्रोत तिथि और मान्यताओं की पुष्टि करता है।",
      safeguards: ["प्रमाण एवं गणना", "स्रोत तिथि एवं मान्यताएं", "अति-आत्मविश्वास जांच"],
      agents: [
        {
          name: "आंकड़ा एवं जांच विभाग",
          pill: "आंकड़ा शुद्धता एवं सत्यापन",
          summary: "विश्लेषण शुरू होने से पहले आंकड़े जांचता है और विसंगतियां पकड़ता है।",
          capabilities: ["आंकड़ा संरचना जांच", "छूटे मानों की पहचान", "दोहराव सुधार"],
          output: "सत्यापित गुणवत्ता प्रतिवेदन एवं विसंगति पुष्टि",
        },
        {
          name: "बाजार शोध विभाग",
          pill: "उद्योग एवं प्रतिस्पर्धी समझ",
          summary: "आपके क्षेत्र से जुड़े रुझान, प्रतिस्पर्धी कदम और अवसर खोजता है।",
          capabilities: ["क्षेत्र तुलना", "प्रतिस्पर्धी गतिविधि", "अवसर मानचित्रण"],
          output: "संदर्भित उद्योग तुलना एवं व्यापक बाजार परिदृश्य",
        },
        {
          name: "व्यवसाय विश्लेषण विभाग",
          pill: "आंतरिक निदान तंत्र",
          summary: "आय, लागत और संचालन का अध्ययन कर प्रदर्शन बदलाव के मूल कारण ढूंढता है।",
          capabilities: ["आय एवं लागत समीक्षा", "मूल कारण खोज", "ताकत-कमजोरी विश्लेषण"],
          output: "प्रमुख ताकत, कमजोरियां एवं लाभ कारक",
        },
        {
          name: "परिणाम अनुमान विभाग",
          pill: "परिदृश्य एवं वित्तीय मॉडलिंग",
          summary: "तय मान्यताओं से सर्वोत्तम, अपेक्षित और प्रतिकूल अनुमान तैयार करता है।",
          capabilities: ["90-दिन नकदी प्रवाह", "तीन परिदृश्य तुलना", "मान्यता संवेदनशीलता"],
          output: "मूल, लक्ष्य एवं जोखिम-समायोजित अनुमान",
        },
        {
          name: "रणनीति निर्माण विभाग",
          pill: "विकल्प एवं क्रम निर्धारण",
          summary: "प्रभाव, लागत, समय और संसाधन के आधार पर सुझावों को क्रम में रखता है।",
          capabilities: ["विकल्प क्रमबद्धता", "संसाधन उपयुक्तता", "30/60/90-दिन क्रम"],
          output: "प्राथमिकता के अनुसार रणनीति एवं कार्ययोजना",
        },
        {
          name: "जोखिम समीक्षा विभाग",
          pill: "व्यावहारिकता एवं सुरक्षा द्वार",
          summary: "सलाह देने से पहले संभावित हानि, निर्भरता और चेतावनी संकेतों की जांच करता है।",
          capabilities: ["व्यावहारिकता परीक्षण", "हानि व निर्भरता जांच", "चेतावनी संकेत"],
          output: "संभावना अंक और जोखिम-घटाव सुरक्षा उपाय",
        },
      ],
    },
  },
  bn: {
    readyBadge: "প্রস্তুত",
    readinessChips: ["বিক্রয়", "আয়", "ব্যয়", "মজুদ", "গ্রাহক"],
    previewAgents: [
      {
        name: "ক. তথ্য ও যাচাই বিভাগ",
        desc: "তথ্য সংগ্রহ করে, হিসাব যাচাই করে ও অসঙ্গতি চিহ্নিত করে",
      },
      {
        name: "খ. বাজার গবেষণা বিভাগ",
        desc: "শিল্পের প্রবণতা, প্রতিযোগীর পদক্ষেপ ও বাজারের সুযোগ খুঁজে বের করে",
      },
      {
        name: "গ. ব্যবসা বিশ্লেষণ বিভাগ",
        desc: "আয়, ব্যয় ও কার্যক্রম বিশ্লেষণ করে মূল কারণ নির্ণয় করে",
      },
      {
        name: "ঘ. পূর্বাভাস বিভাগ",
        desc: "নির্দিষ্ট অনুমানের ভিত্তিতে সেরা, প্রত্যাশিত ও প্রতিকূল পরিস্থিতি তৈরি করে",
      },
      {
        name: "ঙ. কৌশল বিভাগ",
        desc: "প্রভাব, ব্যয় ও সময় অনুযায়ী বিকল্পগুলো ক্রমবদ্ধ করে",
      },
      {
        name: "চ. ঝুঁকি পর্যালোচনা বিভাগ",
        desc: "পরামর্শের আগে সম্ভাব্য ক্ষতি ও সতর্ক সংকেত পরীক্ষা করে",
      },
    ],
    journey: {
      heading: "৮-ধাপের পরামর্শ যাত্রা",
      subtitle: "ধাপে ধাপে পরিচালিত ব্যবসায়িক কৌশল প্রক্রিয়া",
      stepBadge: (c, t) => `ধাপ ${c} / ${t} · সক্রিয়`,
      previous: "পেছনে",
      next: "পরবর্তী",
      nextLabel: "পরবর্তী",
      previousLabel: "পূর্ববর্তী",
      finalStep: "চূড়ান্ত ধাপ · শুরুর জন্য প্রস্তুত",
      nextStepPrefix: "পরবর্তী ধাপ:",
      steps: [
        {
          title: "ব্যবসা বুঝুন",
          desc: "আপনার ব্যবসার পরিচয়, লক্ষ্য ও সীমাবদ্ধতা নির্ধারণ করুন।",
          actionTitle: "সহজ পরিচিতি ও লক্ষ্য গ্রহণ",
          actionHint: "শিল্প, পর্যায়, অবস্থান ও প্রধান অগ্রাধিকার লিখুন।",
        },
        {
          title: "তথ্য সংগ্রহ",
          desc: "কৌশলের ভিত্তি গড়তে বিক্রয়, ব্যয় ও মজুদের তথ্য সংগ্রহ করুন।",
          actionTitle: "ব্যবসায়িক তথ্য ও নথি",
          actionHint: "কেবল পূর্বরূপ - নথি কর্মক্ষেত্রে যোগ করা হয়",
        },
        {
          title: "মান যাচাই",
          desc: "অনুপস্থিত বা অসঙ্গতিপূর্ণ তথ্য শনাক্ত করুন ও অনুমান স্পষ্ট করুন।",
          actionTitle: "তথ্যের মান ও অনুমান যাচাই",
          actionHint: "বিশ্লেষণের আগে অনুপস্থিত তথ্য নিশ্চিত করুন।",
        },
        {
          title: "বাজার গবেষণা",
          desc: "প্রতিযোগী মানদণ্ড, শিল্প প্রবণতা ও বাজার তথ্য সংকলন করুন।",
          actionTitle: "বাজার তুলনা সংশ্লেষণ",
          actionHint: "স্থানীয় চাহিদাকে আপনার হিসাবের সাথে যুক্ত করুন।",
        },
        {
          title: "সমস্যা নির্ণয়",
          desc: "মূল কারণ, বাধা ও শক্তি-দুর্বলতা মূল্যায়ন করুন।",
          actionTitle: "মূল কারণ ও অবস্থা বিশ্লেষণ",
          actionHint: "মুনাফার ঘাটতি ও বৃদ্ধির সুযোগ চিহ্নিত করুন।",
        },
        {
          title: "ফলাফল পূর্বাভাস",
          desc: "নগদ প্রবাহ, বিক্রয় প্রবণতা ও ৯০ দিনের পূর্বাভাস দেখুন।",
          actionTitle: "৯০ দিনের পরিস্থিতি মডেল",
          actionHint: "সিদ্ধান্তের আগে সেরা ও প্রতিকূল অবস্থা তুলনা করুন।",
        },
        {
          title: "তুলনা ও প্রস্তাব",
          desc: "বিকল্প কৌশল, ঝুঁকি ও প্রত্যাশিত লাভ মূল্যায়ন করুন।",
          actionTitle: "অগ্রাধিকার অনুযায়ী বিকল্প",
          actionHint: "মালিকের অনুমোদনে প্রভাব, ব্যয় ও ঝুঁকি যাচাই করুন।",
        },
        {
          title: "কাজ, পরিমাপ ও উন্নতি",
          desc: "৩০/৬০/৯০ দিনের মাইলফলক পর্যবেক্ষণ করে পরিকল্পনা হালনাগাদ করুন।",
          actionTitle: "বাস্তবায়ন, পরিমাপ ও সংশোধন",
          actionHint: "আগের ও পরের সূচক তুলনা করে কৌশল উন্নত করুন।",
        },
      ],
    },
    features: [
      { title: "স্থানীয় ব্যবসা কৌশল", text: "অনলাইন ও অফলাইন কার্যক্রম গভীরভাবে বিশ্লেষণ করে।" },
      { title: "তাৎক্ষণিক বাজার বিশ্লেষণ", text: "প্রতিযোগীর সংকেত ও প্রবণতা পরিকল্পনায় যুক্ত করে।" },
      { title: "সহজ কর্মপর্ষদ", text: "জটিল কাজকে ৩০/৬০/৯০ দিনের স্পষ্ট তালিকায় রূপ দেয়।" },
      { title: "নিরবচ্ছিন্ন সূচক পর্যবেক্ষণ", text: "প্রস্তাব কার্যকরের আগে ও পরে ফলাফল যাচাই করে।" },
    ],
    mesh: {
      eyebrow: "স্ট্র্যাটওয়াইজ বিশেষজ্ঞ দল",
      heading: "ছয় বিশেষজ্ঞ বিভাগ, এক সমন্বয়ক",
      subtitle: "প্রধান সমন্বয়ক ৬টি বিশেষজ্ঞ বিভাগে কাজ ভাগ করে ফলাফল যাচাই করেন।",
      keyCapability: "মূল সক্ষমতা:",
      output: "ফলাফল:",
      bannerTitle: "প্রধান সমন্বয়ক · পরামর্শের আগে মান যাচাই",
      bannerDesc: "উত্তর দেওয়ার আগে প্রমাণ, হিসাব, উৎস তারিখ ও অনুমান পরীক্ষা করা হয়।",
      safeguards: ["প্রমাণ ও হিসাব", "উৎস তারিখ ও অনুমান", "অতি-আত্মবিশ্বাস যাচাই"],
      agents: [
        {
          name: "তথ্য ও যাচাই বিভাগ",
          pill: "তথ্যের শুদ্ধতা ও যাচাই",
          summary: "বিশ্লেষণের আগে হিসাব পরীক্ষা করে অসঙ্গতি চিহ্নিত করে।",
          capabilities: ["কাঠামো যাচাই", "অনুপস্থিত তথ্য শনাক্ত", "দ্বৈত তথ্য সমাধান"],
          output: "যাচাইকৃত মান প্রতিবেদন",
        },
        {
          name: "বাজার গবেষণা বিভাগ",
          pill: "শিল্প ও প্রতিযোগী বিশ্লেষণ",
          summary: "শিল্প প্রবণতা, প্রতিযোগী পদক্ষেপ ও সুযোগ খুঁজে বের করে।",
          capabilities: ["খাতভিত্তিক তুলনা", "প্রতিযোগী গতিবিধি", "সুযোগ নির্ণয়"],
          output: "উল্লেখিত শিল্প তুলনা ও বাজার চিত্র",
        },
        {
          name: "ব্যবসা বিশ্লেষণ বিভাগ",
          pill: "অভ্যন্তরীণ নির্ণয় ব্যবস্থা",
          summary: "আয়, ব্যয় ও কার্যক্রম পরীক্ষা করে মূল কারণ বের করে।",
          capabilities: ["আয়-ব্যয় নিরীক্ষা", "মূল কারণ বিশ্লেষণ", "শক্তি-দুর্বলতা"],
          output: "প্রধান শক্তি, দুর্বলতা ও মুনাফার চালক",
        },
        {
          name: "পূর্বাভাস বিভাগ",
          pill: "পরিস্থিতি ও আর্থিক মডেলিং",
          summary: "অনুমানের ভিত্তিতে সেরা, প্রত্যাশিত ও প্রতিকূল পূর্বাভাস দেয়।",
          capabilities: ["৯০ দিনের নগদ প্রবাহ", "তিন পরিস্থিতি তুলনা", "অনুমান সংবেদনশীলতা"],
          output: "মূল, লক্ষ্য ও ঝুঁকি-সমন্বিত পূর্বাভাস",
        },
        {
          name: "কৌশল বিভাগ",
          pill: "বিকল্প ও ক্রম নির্ধারণ",
          summary: "প্রভাব, ব্যয় ও সময় অনুযায়ী বিকল্প সাজায়।",
          capabilities: ["বিকল্প ক্রমবদ্ধতা", "সম্পদ উপযোগিতা", "৩০/৬০/৯০ দিনের ধারা"],
          output: "অগ্রাধিকার কৌশল ও কর্মপরিকল্পনা",
        },
        {
          name: "ঝুঁকি পর্যালোচনা বিভাগ",
          pill: "বাস্তবায়নযোগ্যতা ও সুরক্ষা",
          summary: "পরামর্শের আগে সম্ভাব্য ক্ষতি ও সতর্ক সংকেত যাচাই করে।",
          capabilities: ["সম্ভাব্যতা পরীক্ষা", "ক্ষতি ও নির্ভরতা যাচাই", "সতর্ক সংকেত"],
          output: "সম্ভাবনা সূচক ও ঝুঁকি-হ্রাস নির্দেশনা",
        },
      ],
    },
  },
  mr: {
    readyBadge: "तयार",
    readinessChips: ["विक्री", "महसूल", "खर्च", "साठा", "ग्राहक"],
    previewAgents: [
      {
        name: "अ. माहिती व तपासणी विभाग",
        desc: "माहिती गोळा करतो, आकडे तपासतो व विसंगती शोधतो",
      },
      {
        name: "ब. बाजार संशोधन विभाग",
        desc: "उद्योग कल, स्पर्धकांच्या हालचाली व संधी शोधतो",
      },
      {
        name: "क. व्यवसाय विश्लेषण विभाग",
        desc: "उत्पन्न, खर्च व कामकाज अभ्यासून मूळ कारणे शोधतो",
      },
      {
        name: "ड. अंदाज विभाग",
        desc: "गृहीतकांवरून उत्तम, अपेक्षित व प्रतिकूल परिस्थिती तयार करतो",
      },
      {
        name: "इ. धोरण विभाग",
        desc: "प्रभाव, खर्च आणि वेळेनुसार पर्यायांची क्रमवारी लावतो",
      },
      {
        name: "फ. जोखीम समीक्षा विभाग",
        desc: "सल्ल्यापूर्वी व्यवहार्यता, संभाव्य तोटा व धोक्याचे संकेत तपासतो",
      },
    ],
    journey: {
      heading: "८-टप्प्यांची सल्ला यात्रा",
      subtitle: "टप्प्याटप्प्याने मार्गदर्शन करणारी व्यावसायिक धोरण प्रक्रिया",
      stepBadge: (c, t) => `टप्पा ${c} / ${t} · सक्रिय`,
      previous: "मागे",
      next: "पुढे",
      nextLabel: "पुढील",
      previousLabel: "मागील",
      finalStep: "अंतिम टप्पा · सुरुवातीस तयार",
      nextStepPrefix: "पुढील टप्पा:",
      steps: [
        {
          title: "व्यवसाय समजून घ्या",
          desc: "व्यवसायाची माहिती, उद्दिष्टे व मर्यादा निश्चित करा.",
          actionTitle: "परिचय व उद्दिष्ट नोंद",
          actionHint: "उद्योग, स्थिती, ठिकाण व प्राधान्य नोंदवा.",
        },
        {
          title: "माहिती गोळा करा",
          desc: "विक्री, खर्च व साठ्याची माहिती एकत्र करा.",
          actionTitle: "व्यावसायिक माहिती व धारिका",
          actionHint: "केवळ झलक - धारिका कार्यक्षेत्रात जोडल्या जातात",
        },
        {
          title: "दर्जा तपासा",
          desc: "गहाळ किंवा विसंगत नोंदी ओळखा व गृहीतके स्पष्ट करा.",
          actionTitle: "दर्जा व गृहीतक तपासणी",
          actionHint: "मॉडेलिंगपूर्वी अपूर्ण माहितीची पुष्टी करा.",
        },
        {
          title: "बाजार संशोधन",
          desc: "स्पर्धक मानके, कल व बाजार माहिती संकलित करा.",
          actionTitle: "बाजार तुलना संकलन",
          actionHint: "स्थानिक मागणी तुमच्या आकडेवारीशी जोडा.",
        },
        {
          title: "समस्या निदान",
          desc: "मूळ कारणे, अडथळे आणि शक्ती-कमकुवतपणा तपासा.",
          actionTitle: "मूळ कारण व स्थिती विश्लेषण",
          actionHint: "नफा गळती व वाढीच्या संधी ओळखा.",
        },
        {
          title: "परिणाम अंदाज",
          desc: "रोख प्रवाह, विक्री कल व ९० दिवसांचे अंदाज तपासा.",
          actionTitle: "९० दिवसांचे परिदृश्य",
          actionHint: "निर्णयापूर्वी सर्वोत्तम व प्रतिकूल स्थितींची तुलना करा.",
        },
        {
          title: "तुलना व शिफारस",
          desc: "धोरणात्मक पर्याय, जोखीम व अपेक्षित परतावा मोजा.",
          actionTitle: "प्राधान्यक्रमाने पर्याय",
          actionHint: "मालकाच्या मंजुरीने प्रभाव व खर्चाची तुलना करा.",
        },
        {
          title: "कृती, मोजमाप व सुधारणा",
          desc: "३०/६०/९० दिवसांच्या टप्प्यांवर प्रगती मोजा व योजना सुधारा.",
          actionTitle: "अंमलबजावणी व सुधारणा",
          actionHint: "पूर्वीचे व नंतरचे निर्देशांक तपासून योजना अद्यतनित करा.",
        },
      ],
    },
    features: [
      { title: "स्थानिक व्यवसाय धोरण", text: "ऑनलाइन व ऑफलाइन माहितीचा सखोल अभ्यास करतो." },
      { title: "ताजे बाजार संकलन", text: "स्पर्धक संकेत व कल थेट योजनेत जोडतो." },
      { title: "सोपे कार्यफलक", text: "गुंतागुंतीची कामे ३०/६०/९० दिवसांच्या यादीत मांडतो." },
      { title: "सतत परिणाम मापन", text: "शिफारसींनंतरच्या प्रगतीवर लक्ष ठेवतो." },
    ],
    mesh: {
      eyebrow: "स्ट्रॅटवाईज विशेषज्ञ गट",
      heading: "सहा विशेषज्ञ विभाग, एक समन्वयक",
      subtitle: "मुख्य समन्वयक ६ विभागांत काम वाटून निष्कर्ष एकत्र करतो.",
      keyCapability: "मुख्य क्षमता:",
      output: "निष्पत्ती:",
      bannerTitle: "मुख्य समन्वयक · सल्ल्यापूर्वी गुणवत्ता तपासणी",
      bannerDesc: "उत्तर देण्यापूर्वी पुरावे, गणित, स्रोत दिनांक व गृहीतके तपासली जातात.",
      safeguards: ["पुरावे व गणित", "स्रोत दिनांक व गृहीतके", "अतिआत्मविश्वास तपासणी"],
      agents: [
        {
          name: "माहिती व तपासणी विभाग",
          pill: "माहिती अचूकता व पडताळणी",
          summary: "विश्लेषणापूर्वी आकडे तपासून विसंगती शोधतो.",
          capabilities: ["संरचना तपासणी", "गहाळ नोंदी शोध", "दुहेरी नोंद दुरुस्ती"],
          output: "पडताळलेला दर्जा अहवाल",
        },
        {
          name: "बाजार संशोधन विभाग",
          pill: "उद्योग व स्पर्धक समज",
          summary: "क्षेत्रातील कल, स्पर्धक हालचाली व संधी शोधतो.",
          capabilities: ["क्षेत्र तुलना", "स्पर्धक हालचाली", "संधी नकाशा"],
          output: "संदर्भित उद्योग तुलना",
        },
        {
          name: "व्यवसाय विश्लेषण विभाग",
          pill: "अंतर्गत निदान यंत्रणा",
          summary: "उत्पन्न, खर्च व कामकाज अभ्यासून मूळ कारणे शोधतो.",
          capabilities: ["उत्पन्न-खर्च परीक्षण", "मूळ कारण विश्लेषण", "शक्ती-कमकुवतपणा"],
          output: "मुख्य शक्ती व नफा घटक",
        },
        {
          name: "अंदाज विभाग",
          pill: "परिस्थिती व आर्थिक मॉडेलिंग",
          summary: "गृहीतकांवरून उत्तम, अपेक्षित व प्रतिकूल अंदाज तयार करतो.",
          capabilities: ["९० दिवसांचा रोख प्रवाह", "तीन परिस्थिती तुलना", "गृहीतक संवेदनशीलता"],
          output: "मूळ व लक्ष्य अंदाज",
        },
        {
          name: "धोरण विभाग",
          pill: "पर्याय व क्रमवारी",
          summary: "प्रभाव, खर्च व वेळेनुसार पर्याय क्रमवार लावतो.",
          capabilities: ["पर्याय क्रमवारी", "साधनसुसंगती", "३०/६०/९० दिवस क्रम"],
          output: "प्राधान्य धोरण व कृती योजना",
        },
        {
          name: "जोखीम समीक्षा विभाग",
          pill: "व्यवहार्यता व सुरक्षा द्वार",
          summary: "सल्ल्यापूर्वी संभाव्य तोटा व धोक्याचे संकेत तपासतो.",
          capabilities: ["व्यवहार्यता चाचणी", "तोटा व अवलंबित्व तपासणी", "इशारा संकेत"],
          output: "संभावना गुण व सुरक्षा मार्गदर्शक",
        },
      ],
    },
  },
  ta: {
    readyBadge: "தயார்",
    readinessChips: ["விற்பனை", "வருவாய்", "செலவு", "இருப்பு", "வாடிக்கையாளர்"],
    previewAgents: [
      {
        name: "அ. தரவு மற்றும் சரிபார்ப்பு",
        desc: "தரவைச் சேகரித்து, சரிபார்த்து, முரண்பாடுகளைக் கண்டறிகிறது",
      },
      { name: "ஆ. சந்தை ஆய்வு", desc: "போக்கையும் போட்டியாளர் நகர்வுகளையும் வாய்ப்புகளையும் அறிகிறது" },
      { name: "இ. வணிக ஆய்வு", desc: "வருவாய் மற்றும் செலவை ஆராய்ந்து மூல காரணங்களைக் கண்டறிகிறது" },
      { name: "ஈ. கணிப்பு பிரிவு", desc: "சிறந்த, எதிர்பார்த்த மற்றும் குறைவான சூழல்களைக் கணிக்கிறது" },
      { name: "உ. உத்தி பிரிவு", desc: "தாக்கம் மற்றும் செலவு அடிப்படையில் விருப்பங்களை வரிசைப்படுத்துகிறது" },
      {
        name: "ஊ. இடர் மதிப்பாய்வு",
        desc: "பரிந்துரைக்கு முன் சாத்தியக்கூறு மற்றும் இழப்புகளைச் சரிபார்க்கிறது",
      },
    ],
    journey: {
      heading: "8-படி ஆலோசனை பயணம்",
      subtitle: "படிப்படியான வணிக உத்தி செயல்முறை",
      stepBadge: (c, t) => `படி ${c} / ${t} · செயல்பாட்டில்`,
      previous: "பின்னால்",
      next: "அடுத்து",
      nextLabel: "அடுத்தது",
      previousLabel: "முந்தையது",
      finalStep: "இறுதிப் படி · தொடங்கத் தயார்",
      nextStepPrefix: "அடுத்த படி:",
      steps: [
        {
          title: "வணிகத்தைப் புரிதல்",
          desc: "வணிக விவரம், இலக்குகள் மற்றும் வரம்புகளை வரையறுக்கவும்.",
          actionTitle: "சுயவிவரம் & இலக்கு பதிவு",
          actionHint: "தொழில், நிலை, இடம் மற்றும் முன்னுரிமையைப் பதிவு செய்க.",
        },
        {
          title: "தரவு சேகரிப்பு",
          desc: "விற்பனை, செலவு மற்றும் இருப்பு தகவல்களைத் திரட்டவும்.",
          actionTitle: "வணிகத் தரவு & ஆவணங்கள்",
          actionHint: "முன்னோட்டம் மட்டுமே - பணித்தளத்தில் பதிவேற்றவும்",
        },
        {
          title: "தரம் சரிபார்ப்பு",
          desc: "விடுபட்ட அல்லது முரண்பட்ட தகவல்களைச் சரிபார்க்கவும்.",
          actionTitle: "தரச் சரிபார்ப்பு",
          actionHint: "கணிப்புக்கு முன் அனுமானங்களை உறுதி செய்க.",
        },
        {
          title: "சந்தை ஆய்வு",
          desc: "போட்டி அளவுகோல்கள் மற்றும் போக்குகளைத் தொகுக்கவும்.",
          actionTitle: "சந்தை ஒப்பீடு",
          actionHint: "உள்ளூர் தேவையை உங்கள் எண்களுடன் இணைக்கவும்.",
        },
        {
          title: "சிக்கல் கண்டறிதல்",
          desc: "மூல காரணங்கள் மற்றும் தடைகளை மதிப்பிடவும்.",
          actionTitle: "மூல காரண ஆய்வு",
          actionHint: "லாபக் கசிவு மற்றும் வளர்ச்சி வாய்ப்பை அறிக.",
        },
        {
          title: "முடிவு கணிப்பு",
          desc: "பணப்புழக்கம் மற்றும் 90 நாள் சூழல்களைச் சோதிக்கவும்.",
          actionTitle: "90 நாள் சூழல் மாதிரி",
          actionHint: "முடிவுக்கு முன் சிறந்த மற்றும் குறைவான சூழலை ஒப்பிடுக.",
        },
        {
          title: "ஒப்பீடு & பரிந்துரை",
          desc: "மாற்று உத்திகள் மற்றும் இடர்களை மதிப்பிடவும்.",
          actionTitle: "வரிசைப்படுத்தப்பட்ட விருப்பங்கள்",
          actionHint: "உரிமையாளர் ஒப்புதலுடன் தாக்கம் மற்றும் செலவை எடைபோடுக.",
        },
        {
          title: "செயல் & மேம்பாடு",
          desc: "30/60/90 நாள் இலக்குகளைக் கண்காணித்துத் திட்டத்தை மேம்படுத்தவும்.",
          actionTitle: "செயல்படுத்துதல் & அளவீடு",
          actionHint: "முன் மற்றும் பின் குறியீடுகளை ஒப்பிடுக.",
        },
      ],
    },
    features: [
      { title: "சூழல் சார்ந்த உத்தி", text: "இணைய மற்றும் நேரடி வணிகத் தரவை ஆராய்கிறது." },
      { title: "நேரடி சந்தை தொகுப்பு", text: "போட்டியாளர் அறிகுறிகளைத் திட்டத்தில் இணைக்கிறது." },
      { title: "எளிய செயல் பலகை", text: "சிக்கலான பணிகளை 30/60/90 நாள் பட்டியலாக மாற்றுகிறது." },
      { title: "தொடர் குறியீடு கண்காணிப்பு", text: "பரிந்துரைகளுக்குப் பின் முன்னேற்றத்தை அளக்கிறது." },
    ],
    mesh: {
      eyebrow: "ஸ்ட்ராட்வைஸ் நிபுணர் குழு",
      heading: "ஆறு நிபுணர் பிரிவுகள், ஒரு ஒருங்கிணைப்பாளர்",
      subtitle: "மைய ஒருங்கிணைப்பாளர் 6 பிரிவுகளிடம் பணியைப் பிரித்துத் தரச் சரிபார்ப்பு செய்கிறார்.",
      keyCapability: "முக்கிய திறன்:",
      output: "வெளியீடு:",
      bannerTitle: "மைய ஒருங்கிணைப்பாளர் · ஆலோசனைக்கு முன் தரச் சரிபார்ப்பு",
      bannerDesc: "ஆதாரம், கணக்கீடு, தேதி மற்றும் அனுமானங்களைச் சரிபார்த்த பின் பதில் வழங்கப்படும்.",
      safeguards: ["ஆதாரம் & கணக்கீடு", "மூல தேதி & அனுமானம்", "மிகை நம்பிக்கை சரிபார்ப்பு"],
      agents: [
        {
          name: "தரவு மற்றும் சரிபார்ப்பு",
          pill: "தரவு துல்லியம்",
          summary: "ஆய்வுக்கு முன் தரவைச் சரிபார்த்து முரண்பாடுகளைக் கண்டறிகிறது.",
          capabilities: ["அமைப்பு சரிபார்ப்பு", "விடுபட்ட தரவு", "இரட்டிப்பு நீக்கம்"],
          output: "சரிபார்க்கப்பட்ட தர அறிக்கை",
        },
        {
          name: "சந்தை ஆய்வு",
          pill: "தொழில் நுண்ணறிவு",
          summary: "போக்குகள், போட்டியாளர் நகர்வு மற்றும் வாய்ப்புகளை அறிகிறது.",
          capabilities: ["துறை ஒப்பீடு", "போட்டியாளர் நகர்வு", "வாய்ப்பு வரைபடம்"],
          output: "சந்தை அடிப்படை ஒப்பீடு",
        },
        {
          name: "வணிக ஆய்வு",
          pill: "உள் கண்டறிதல்",
          summary: "வருவாய், செலவு ஆராய்ந்து மூல காரணத்தைக் கண்டறிகிறது.",
          capabilities: ["வருவாய்-செலவு ஆய்வு", "மூல காரண ஆய்வு", "பலம்-பலவீனம்"],
          output: "முக்கிய பலம் & லாப காரணிகள்",
        },
        {
          name: "கணிப்பு பிரிவு",
          pill: "சூழல் மாதிரியாக்கம்",
          summary: "மூன்று சூழல்களில் கணிப்புகளை உருவாக்குகிறது.",
          capabilities: ["90 நாள் பணப்புழக்கம்", "மூன்று சூழல் ஒப்பீடு", "அனுமான உணர்திறன்"],
          output: "இலக்கு மற்றும் இடர் கணிப்புகள்",
        },
        {
          name: "உத்தி பிரிவு",
          pill: "விருப்ப வரிசைப்படுத்தல்",
          summary: "தாக்கம், செலவு மற்றும் நேரத்தால் விருப்பங்களை வரிசைப்படுத்துகிறது.",
          capabilities: ["விருப்ப வரிசை", "வளப் பொருத்தம்", "30/60/90 நாள் வரிசை"],
          output: "முன்னுரிமை உத்தி திட்டம்",
        },
        {
          name: "இடர் மதிப்பாய்வு",
          pill: "பாதுகாப்பு சோதனை",
          summary: "இழப்பு மற்றும் எச்சரிக்கை அறிகுறிகளைச் சரிபார்க்கிறது.",
          capabilities: ["சாத்தியக்கூறு சோதனை", "இழப்பு சரிபார்ப்பு", "எச்சரிக்கை அறிகுறி"],
          output: "இடர் குறைப்பு வழிகாட்டல்",
        },
      ],
    },
  },
  te: {
    readyBadge: "సిద్ధం",
    readinessChips: ["అమ్మకాలు", "ఆదాయం", "ఖర్చులు", "నిల్వ", "వినియోగదారు"],
    previewAgents: [
      { name: "అ. సమాచారం & తనిఖీ", desc: "వివరాలు సేకరించి, లెక్కలు తనిఖీ చేసి అసంబద్ధతలను గుర్తిస్తుంది" },
      { name: "ఆ. మార్కెట్ పరిశోధన", desc: "ధోరణులు, పోటీదారు కదలికలు మరియు అవకాశాలను కనుగొంటుంది" },
      { name: "ఇ. వ్యాపార విశ్లేషణ", desc: "ఆదాయం మరియు ఖర్చులను పరిశీలించి మూల కారణాలు గుర్తిస్తుంది" },
      { name: "ఈ. అంచనా విభాగం", desc: "ఉత్తమ, ఆశించిన మరియు ప్రతికూల పరిస్థితులను అంచనా వేస్తుంది" },
      { name: "ఉ. వ్యూహ విభాగం", desc: "ప్రభావం మరియు ఖర్చు ఆధారంగా ఎంపికలను క్రమబద్ధీకరిస్తుంది" },
      { name: "ఊ. ప్రమాద సమీక్ష", desc: "సలహాకు ముందు సాధ్యత మరియు నష్టాలను తనిఖీ చేస్తుంది" },
    ],
    journey: {
      heading: "8-దశల సంప్రదింపు ప్రయాణం",
      subtitle: "దశలవారీగా మార్గదర్శనం చేసే వ్యాపార వ్యూహ ప్రక్రియ",
      stepBadge: (c, t) => `దశ ${c} / ${t} · సక్రియం`,
      previous: "వెనుకకు",
      next: "తదుపరి",
      nextLabel: "తదుపరి",
      previousLabel: "మునుపటి",
      finalStep: "చివరి దశ · ప్రారంభానికి సిద్ధం",
      nextStepPrefix: "తదుపరి దశ:",
      steps: [
        {
          title: "వ్యాపారాన్ని అర్థం చేసుకోండి",
          desc: "వ్యాపార ప్రొఫైల్, లక్ష్యాలు మరియు పరిమితులను నిర్ణయించండి.",
          actionTitle: "ప్రొఫైల్ & లక్ష్య నమోదు",
          actionHint: "రంగం, దశ, ప్రాంతం మరియు ప్రాధాన్యత నమోదు చేయండి.",
        },
        {
          title: "సమాచారం సేకరించండి",
          desc: "అమ్మకాలు, ఖర్చులు మరియు నిల్వ వివరాలను సేకరించండి.",
          actionTitle: "వ్యాపార సమాచారం & పత్రాలు",
          actionHint: "పూర్వదృశ్యం మాత్రమే - కార్యక్షేత్రంలో జోడించండి",
        },
        {
          title: "నాణ్యత తనిఖీ",
          desc: "లోపించిన లేదా విరుద్ధమైన వివరాలను తనిఖీ చేసి స్పష్టం చేయండి.",
          actionTitle: "నాణ్యత & అంచనా తనిఖీ",
          actionHint: "మోడలింగ్‌కు ముందు వివరాలను ధృవీకరించండి.",
        },
        {
          title: "మార్కెట్ పరిశోధన",
          desc: "పోటీ ప్రమాణాలు మరియు పరిశ్రమ ధోరణులను సేకరించండి.",
          actionTitle: "మార్కెట్ పోలిక",
          actionHint: "స్థానిక డిమాండ్‌ను మీ అంకెలతో జత చేయండి.",
        },
        {
          title: "సమస్య నిర్ధారణ",
          desc: "మూల కారణాలు మరియు అడ్డంకులను విశ్లేషించండి.",
          actionTitle: "మూల కారణ విశ్లేషణ",
          actionHint: "లాభ లోపాలు మరియు వృద్ధి బలాలను గుర్తించండి.",
        },
        {
          title: "ఫలితాల అంచనా",
          desc: "నగదు ప్రవాహం మరియు 90 రోజుల పరిస్థితులను పరీక్షించండి.",
          actionTitle: "90 రోజుల నమూనా",
          actionHint: "నిర్ణయానికి ముందు ఉత్తమ మరియు ప్రతికూల పరిస్థితులు పోల్చండి.",
        },
        {
          title: "పోలిక & సూచన",
          desc: "వ్యూహాత్మక ప్రత్యామ్నాయాలు మరియు ప్రమాదాలను అంచనా వేయండి.",
          actionTitle: "క్రమబద్ధీకరించిన ఎంపికలు",
          actionHint: "యజమాని ఆమోదంతో ప్రభావం మరియు ఖర్చును పోల్చండి.",
        },
        {
          title: "చర్య, కొలత & మెరుగుదల",
          desc: "30/60/90 రోజుల మైలురాళ్లను సమీక్షించి ప్రణాళిక మెరుగుపరచండి.",
          actionTitle: "అమలు & కొలత",
          actionHint: "చర్యకు ముందు మరియు తర్వాత సూచికలను పోల్చండి.",
        },
      ],
    },
    features: [
      { title: "సందర్భానుసార వ్యూహం", text: "ఆన్‌లైన్ మరియు ఆఫ్‌లైన్ వివరాలను లోతుగా విశ్లేషిస్తుంది." },
      { title: "తాజా మార్కెట్ సంకలనం", text: "పోటీదారు సంకేతాలను నేరుగా ప్రణాళికలో కలుపుతుంది." },
      { title: "సులభ కార్యాచరణ పలకలు", text: "క్లిష్ట పనులను 30/60/90 రోజుల జాబితాగా మారుస్తుంది." },
      { title: "నిరంతర ప్రభావ ట్రాకింగ్", text: "సూచనల తర్వాత పనితీరును పర్యవేక్షిస్తుంది." },
    ],
    mesh: {
      eyebrow: "స్ట్రాట్‌వైజ్ నిపుణుల బృందం",
      heading: "ఆరు నిపుణ విభాగాలు, ఒక సమన్వయకర్త",
      subtitle: "ప్రధాన సమన్వయకర్త 6 విభాగాల్లో పనిని విభజించి నాణ్యతను తనిఖీ చేస్తారు.",
      keyCapability: "ప్రధాన సామర్థ్యం:",
      output: "ఫలితం:",
      bannerTitle: "ప్రధాన సమన్వయకర్త · సలహాకు ముందు నాణ్యత తనిఖీ",
      bannerDesc: "ఆధారాలు, గణనలు, తేదీలు మరియు ఊహలను ధృవీకరించాక సమాధానం వస్తుంది.",
      safeguards: ["ఆధారాలు & గణనలు", "మూల తేదీ & ఊహలు", "అతివిశ్వాస తనిఖీ"],
      agents: [
        {
          name: "సమాచారం & తనిఖీ",
          pill: "సమాచార స్వచ్ఛత",
          summary: "విశ్లేషణకు ముందు లెక్కలు తనిఖీ చేసి లోపాలు గుర్తిస్తుంది.",
          capabilities: ["నిర్మాణ తనిఖీ", "లోపించిన వివరాలు", "నకిలీల తొలగింపు"],
          output: "ధృవీకరించిన నాణ్యత నివేదిక",
        },
        {
          name: "మార్కెట్ పరిశోధన",
          pill: "పరిశ్రమ అవగాహన",
          summary: "ధోరణులు, పోటీదారు కదలికలు మరియు అవకాశాలను గుర్తిస్తుంది.",
          capabilities: ["రంగ పోలిక", "పోటీ కదలికలు", "అవకాశ మ్యాపింగ్"],
          output: "పరిశ్రమ ప్రాథమిక పోలిక",
        },
        {
          name: "వ్యాపార విశ్లేషణ",
          pill: "అంతర్గత నిర్ధారణ",
          summary: "ఆదాయం మరియు ఖర్చులు పరిశీలించి మూల కారణాలు వెతుకుతుంది.",
          capabilities: ["ఆదాయ-ఖర్చు ఆడిట్", "మూల కారణ విశ్లేషణ", "బలాలు-బలహీనతలు"],
          output: "ప్రధాన బలాలు & లాభ కారకాలు",
        },
        {
          name: "అంచనా విభాగం",
          pill: "పరిస్థితి నమూనా",
          summary: "మూడు పరిస్థితుల్లో ఆర్థిక అంచనాలు రూపొందిస్తుంది.",
          capabilities: ["90 రోజుల నగదు ప్రవాహం", "మూడు పరిస్థితుల పోలిక", "ఊహల సున్నితత్వం"],
          output: "లక్ష్య & ప్రమాద సర్దుబాటు అంచనాలు",
        },
        {
          name: "వ్యూహ విభాగం",
          pill: "ఎంపికల క్రమం",
          summary: "ప్రభావం, ఖర్చు మరియు సమయం ఆధారంగా క్రమబద్ధీకరిస్తుంది.",
          capabilities: ["ఎంపిక క్రమం", "వనరుల సరిపోలిక", "30/60/90 రోజుల క్రమం"],
          output: "ప్రాధాన్య వ్యూహ ప్రణాళిక",
        },
        {
          name: "ప్రమాద సమీక్ష",
          pill: "భద్రత తనిఖీ",
          summary: "సలహాకు ముందు నష్టాలు మరియు హెచ్చరిక సంకేతాలు పరిశీలిస్తుంది.",
          capabilities: ["సాధ్యత పరీక్ష", "నష్ట తనిఖీ", "హెచ్చరిక సంకేతాలు"],
          output: "ప్రమాద తగ్గింపు మార్గదర్శకాలు",
        },
      ],
    },
  },
};
