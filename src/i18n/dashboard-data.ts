import type { LangCode } from "@/i18n/translations";
import type { RoadmapPhase } from "@/lib/workspace-data";

export type RoadmapPhaseCopy = {
  tabLabel: string;
  planTitle: string;
  subtitle: string;
  summaryFocus: string;
  summaryKeyMetric: string;
  nextMilestone: string;
  tagValues: Record<string, string>;
  tasks: { title: string; instruction: string }[];
};

export type DashboardCopy = {
  forecastHeading: string;
  day90CashLabel: string;
  marginLabel: string;
  riskLabel: string;
  adjustSimulatorLink: string;
  swotTitle: string;
  swotSubtitle: string;
  swotQuadrants: Record<string, string>;
  kpiCompSubtitle: string;
  baseline: string;
  actual: string;
  target: string;
  metrics: Record<string, string>;
  aiRecommended: string;
  activeHorizon: string;
  progressText: (done: number, total: number, pct: number) => string;
  completedStatus: string;
  actionRequiredStatus: string;
  upcomingStatus: string;
  whatToDo: string;
  nextMilestoneLabel: string;
  tagLabels: Record<string, string>;
  phases: Record<RoadmapPhase["id"], RoadmapPhaseCopy>;
};

export const DASHBOARD_COPY: Record<LangCode, DashboardCopy> = {
  en: {
    forecastHeading: "Forecast & Outcome Scenarios (90-Day Outlook)",
    day90CashLabel: "Day 90 net cash flow",
    marginLabel: "Margin",
    riskLabel: "Risk",
    adjustSimulatorLink: "Adjust assumptions in the simulator →",
    swotTitle: "SWOT Analysis · Root Cause Diagnosis",
    swotSubtitle: "A simple view of business strengths, challenges, opportunities, and risks",
    swotQuadrants: {
      Strengths: "Strengths",
      Weaknesses: "Weaknesses",
      Opportunities: "Opportunities",
      Threats: "Threats",
    },
    kpiCompSubtitle: "Baseline vs. Current Actual vs. 90-Day Target",
    baseline: "Baseline",
    actual: "Actual",
    target: "Target",
    metrics: {
      "Repeat Purchase Rate": "Repeat Purchase Rate",
      "Gross Margin": "Gross Margin",
      "Inventory Turnover": "Inventory Turnover",
    },
    aiRecommended: "AI Recommended",
    activeHorizon: "Active Horizon",
    progressText: (done, total, pct) => `Progress: ${done} of ${total} tasks completed (${pct}%)`,
    completedStatus: "Completed",
    actionRequiredStatus: "Action Required",
    upcomingStatus: "Upcoming",
    whatToDo: "What to do:",
    nextMilestoneLabel: "Next Milestone:",
    tagLabels: {
      Priority: "Priority",
      Horizon: "Horizon",
      "Estimated Impact": "Estimated Impact",
    },
    phases: {
      d30: {
        tabLabel: "30-Day Plan",
        planTitle: "30-Day Stabilization Plan",
        subtitle:
          "Suggested by Strategy Agent · Focus: Immediate cash protection & inventory clearance",
        summaryFocus: "Slow Stock Clearance",
        summaryKeyMetric: "Inventory Turnover +15%",
        nextMilestone: "Clear slow-moving winter stock by Day 30 and unlock working capital.",
        tagValues: {
          Priority: "Urgent",
          Horizon: "Days 1-30",
          "Estimated Impact": "+₹1.45L Cash Unlocked",
        },
        tasks: [
          {
            title: "Pause winter apparel reorders",
            instruction:
              "Stop new purchases for Categories B & C until existing slow-moving stock clears.",
          },
          {
            title: "Launch 20% weekend clearance bundles",
            instruction:
              "Group slow-moving winter items with best-sellers to speed up inventory turnover.",
          },
          {
            title: "Audit supplier payment terms",
            instruction:
              "Ask top vendors to extend credit windows from 30 days to 45 or 60 days to ease cash pressure.",
          },
          {
            title: "Bundle slow stock with popular basics",
            instruction:
              "Pair remaining winter items with best-sellers to move stock without discounting every product.",
          },
          {
            title: "Review clearance results weekly",
            instruction:
              "Check units sold, margin, and cash recovered, then adjust the offer before Day 30.",
          },
        ],
      },
      d60: {
        tabLabel: "60-Day Plan",
        planTitle: "60-Day Optimization Plan",
        subtitle:
          "Suggested by Optimization Agent · Focus: Mid-week promotions & supplier term auditing",
        summaryFocus: "Weekday Promotions",
        summaryKeyMetric: "Gross Margin +3.2 pts",
        nextMilestone: "Lift weekday footfall and lock in improved supplier credit terms.",
        tagValues: {
          Priority: "High",
          Horizon: "Days 31-60",
          "Estimated Impact": "+₹62k Margin Lift",
        },
        tasks: [
          {
            title: "Launch mid-week loyalty promotions",
            instruction:
              "Run Tuesday-Thursday repeat-buyer offers via WhatsApp or SMS to smooth footfall.",
          },
          {
            title: "Renegotiate ad spend allocation",
            instruction:
              "Shift underperforming acquisition ads toward high-intent retention campaigns.",
          },
          {
            title: "Finalize vendor credit adjustments",
            instruction:
              "Document updated payment schedules and confirm reorder thresholds with suppliers.",
          },
        ],
      },
      d90: {
        tabLabel: "90-Day Plan",
        planTitle: "90-Day Scale Plan",
        subtitle:
          "Suggested by Prediction & Scale Agent · Focus: Reorder automation & ROI analysis",
        summaryFocus: "Reorder Planning",
        summaryKeyMetric: "Inventory Turnover 2.6x",
        nextMilestone: "Review post-action KPI variance and lock in next quarter's budget.",
        tagValues: {
          Priority: "Strategic",
          Horizon: "Days 61-90",
          "Estimated Impact": "+14% Repeat Sales",
        },
        tasks: [
          {
            title: "Automate core reorder alerts",
            instruction: "Set low-stock alerts on top 20% fast-moving SKUs to avoid lost sales.",
          },
          {
            title: "Measure 90-day promotion ROI",
            instruction:
              "Compare baseline vs actual repeat purchase rate, margin, and inventory turnover.",
          },
          {
            title: "Prepare seasonal range plan",
            instruction:
              "Use verified demand data to size the upcoming festive or seasonal buy conservatively.",
          },
        ],
      },
    },
  },
  hi: {
    forecastHeading: "अनुमान एवं परिणाम परिदृश्य (90-दिन दृष्टिकोण)",
    day90CashLabel: "90वें दिन शुद्ध नकदी प्रवाह",
    marginLabel: "लाभ दर",
    riskLabel: "जोखिम",
    adjustSimulatorLink: "जोखिम परीक्षक में मान्यताएं बदलें →",
    swotTitle: "स्थिति विश्लेषण · मूल कारण निदान",
    swotSubtitle: "व्यवसाय की ताकत, चुनौतियों, अवसरों और जोखिमों का सरल सार",
    swotQuadrants: {
      Strengths: "शक्तियां",
      Weaknesses: "कमजोरियां",
      Opportunities: "अवसर",
      Threats: "चुनौतियां",
    },
    kpiCompSubtitle: "मूल स्थिति बनाम वर्तमान बनाम 90-दिन लक्ष्य",
    baseline: "मूल",
    actual: "वर्तमान",
    target: "लक्ष्य",
    metrics: {
      "Repeat Purchase Rate": "दोहराव खरीद दर",
      "Gross Margin": "सकल लाभ दर",
      "Inventory Turnover": "भंडार बिक्री गति",
    },
    aiRecommended: "अनुशंसित",
    activeHorizon: "सक्रिय अवधि",
    progressText: (done, total, pct) => `प्रगति: ${total} में से ${done} कार्य पूर्ण (${pct}%)`,
    completedStatus: "पूर्ण",
    actionRequiredStatus: "कार्य आवश्यक",
    upcomingStatus: "आगामी",
    whatToDo: "क्या करें:",
    nextMilestoneLabel: "अगला पड़ाव:",
    tagLabels: {
      Priority: "प्राथमिकता",
      Horizon: "अवधि",
      "Estimated Impact": "अनुमानित प्रभाव",
    },
    phases: {
      d30: {
        tabLabel: "30-दिन योजना",
        planTitle: "30-दिन स्थिरीकरण योजना",
        subtitle: "रणनीति विभाग द्वारा · केंद्र: त्वरित नकदी सुरक्षा एवं भंडार निकासी",
        summaryFocus: "धीमे स्टॉक की निकासी",
        summaryKeyMetric: "भंडार बिक्री गति +15%",
        nextMilestone: "30वें दिन तक धीमा स्टॉक निकालकर कार्यशील पूंजी मुक्त करें।",
        tagValues: {
          Priority: "अत्यावश्यक",
          Horizon: "दिन 1-30",
          "Estimated Impact": "+₹1.45 लाख नकदी मुक्त",
        },
        tasks: [
          {
            title: "सर्दियों के कपड़ों की नई खरीद रोकें",
            instruction: "मौजूदा धीमा स्टॉक निकलने तक श्रेणी ख व ग की खरीद स्थगित रखें।",
          },
          {
            title: "20% सप्ताहांत संयोजन छूट शुरू करें",
            instruction: "धीमे स्टॉक को लोकप्रिय वस्तुओं के साथ जोड़कर बिक्री गति बढ़ाएं।",
          },
          {
            title: "आपूर्तिकर्ता भुगतान शर्तों की समीक्षा करें",
            instruction: "नकदी दबाव कम करने के लिए भुगतान समय 30 से 45 या 60 दिन बढ़ाएं।",
          },
          {
            title: "धीमे स्टॉक को लोकप्रिय मूल वस्तुओं के साथ जोड़ें",
            instruction:
              "बची सर्दियों की वस्तुओं को लोकप्रिय वस्तुओं के साथ जोड़ें, ताकि हर वस्तु पर छूट न देनी पड़े।",
          },
          {
            title: "हर सप्ताह छूट बिक्री की समीक्षा करें",
            instruction: "बिकी इकाइयां, लाभ और मिली नकदी जांचें, फिर 30वें दिन से पहले प्रस्ताव बदलें।",
          },
        ],
      },
      d60: {
        tabLabel: "60-दिन योजना",
        planTitle: "60-दिन सुधार योजना",
        subtitle: "सुधार विभाग द्वारा · केंद्र: मध्य-सप्ताह प्रचार व भुगतान शर्त सुधार",
        summaryFocus: "कार्यदिवस प्रचार",
        summaryKeyMetric: "सकल लाभ दर +3.2 अंक",
        nextMilestone: "कार्यदिवस ग्राहक आवक बढ़ाएं और बेहतर उधार शर्तें तय करें।",
        tagValues: {
          Priority: "उच्च",
          Horizon: "दिन 31-60",
          "Estimated Impact": "+₹62 हजार लाभ वृद्धि",
        },
        tasks: [
          {
            title: "मध्य-सप्ताह ग्राहक प्रस्ताव शुरू करें",
            instruction: "मंगलवार से गुरुवार दोहराव खरीदारों के लिए विशेष प्रस्ताव चलाएं।",
          },
          {
            title: "विज्ञापन खर्च का पुनर्वितरण करें",
            instruction: "कम परिणाम वाले विज्ञापनों से बजट हटाकर ग्राहक जुड़ाव पर लगाएं।",
          },
          {
            title: "आपूर्तिकर्ता भुगतान समय-सारिणी पक्की करें",
            instruction: "अपडेट की गई भुगतान व पुनः खरीद सीमाएं लिखित रूप में तय करें।",
          },
        ],
      },
      d90: {
        tabLabel: "90-दिन योजना",
        planTitle: "90-दिन विस्तार योजना",
        subtitle: "अनुमान एवं विस्तार विभाग द्वारा · केंद्र: पुनः खरीद नियम व लाभ समीक्षा",
        summaryFocus: "पुनः खरीद योजना",
        summaryKeyMetric: "भंडार बिक्री गति 2.6x",
        nextMilestone: "कार्यान्वयन के बाद के सूचकांकों की तुलना कर अगली तिमाही की योजना बनाएं।",
        tagValues: {
          Priority: "रणनीतिक",
          Horizon: "दिन 61-90",
          "Estimated Impact": "+14% दोहराव बिक्री",
        },
        tasks: [
          {
            title: "प्रमुख वस्तुओं के लिए चेतावनी नियम लगाएं",
            instruction: "शीर्ष 20% तेज बिकने वाली वस्तुओं पर कम स्टॉक चेतावनी तय करें।",
          },
          {
            title: "90-दिन प्रचार प्रतिफल मापें",
            instruction: "मूल बनाम वर्तमान दोहराव दर, लाभ दर और भंडार गति की तुलना करें।",
          },
          {
            title: "आगामी मौसमी खरीद योजना तैयार करें",
            instruction: "सत्यापित मांग के आधार पर अगली मौसमी खरीद संतुलित रखें।",
          },
        ],
      },
    },
  },
  bn: {
    forecastHeading: "পূর্বাভাস ও ফলাফল পরিস্থিতি (৯০ দিনের চিত্র)",
    day90CashLabel: "৯০তম দিনে নিট নগদ প্রবাহ",
    marginLabel: "মুনাফা হার",
    riskLabel: "ঝুঁকি",
    adjustSimulatorLink: "পরীক্ষকে অনুমান পরিবর্তন করুন →",
    swotTitle: "অবস্থা বিশ্লেষণ · মূল কারণ নির্ণয়",
    swotSubtitle: "ব্যবসার শক্তি, চ্যালেঞ্জ, সুযোগ ও ঝুঁকির সহজ সারাংশ",
    swotQuadrants: {
      Strengths: "শক্তি",
      Weaknesses: "দুর্বলতা",
      Opportunities: "সুযোগ",
      Threats: "চ্যালেঞ্জ",
    },
    kpiCompSubtitle: "মূল বনাম বর্তমান বনাম ৯০ দিনের লক্ষ্য",
    baseline: "মূল",
    actual: "বর্তমান",
    target: "লক্ষ্য",
    metrics: {
      "Repeat Purchase Rate": "পুনরায় ক্রয়ের হার",
      "Gross Margin": "মোট মুনাফা হার",
      "Inventory Turnover": "মজুদ আবর্তন",
    },
    aiRecommended: "প্রস্তাবিত",
    activeHorizon: "সক্রিয় সময়কাল",
    progressText: (done, total, pct) => `অগ্রগতি: ${total}টির মধ্যে ${done}টি সম্পন্ন (${pct}%)`,
    completedStatus: "সম্পন্ন",
    actionRequiredStatus: "করণীয়",
    upcomingStatus: "আসন্ন",
    whatToDo: "করণীয়:",
    nextMilestoneLabel: "পরবর্তী মাইলফলক:",
    tagLabels: { Priority: "অগ্রাধিকার", Horizon: "সময়সীমা", "Estimated Impact": "আনুমানিক প্রভাব" },
    phases: {
      d30: {
        tabLabel: "৩০ দিনের পরিকল্পনা",
        planTitle: "৩০ দিনের স্থিতিশীলতা পরিকল্পনা",
        subtitle: "কৌশল বিভাগ · লক্ষ্য: দ্রুত নগদ সুরক্ষা ও মজুদ বিক্রি",
        summaryFocus: "ধীর পণ্য বিক্রি",
        summaryKeyMetric: "মজুদ আবর্তন +১৫%",
        nextMilestone: "৩০তম দিনের মধ্যে ধীর মজুদ বিক্রি করে মূলধন মুক্ত করুন।",
        tagValues: {
          Priority: "জরুরি",
          Horizon: "দিন ১-৩০",
          "Estimated Impact": "+₹১.৪৫ লক্ষ নগদ মুক্ত",
        },
        tasks: [
          {
            title: "শীতের পোশাক পুনরায় কেনা বন্ধ করুন",
            instruction: "ধীর মজুদ শেষ না হওয়া পর্যন্ত নতুন ক্রয় স্থগিত রাখুন।",
          },
          {
            title: "২০% সাপ্তাহিক বান্ডেল ছাড় দিন",
            instruction: "জনপ্রিয় পণ্যের সাথে ধীর মজুদ মিলিয়ে বিক্রি বাড়ান।",
          },
          {
            title: "সরবরাহকারী পরিশোধের শর্ত যাচাই করুন",
            instruction: "পরিশোধের সময়সীমা ৩০ থেকে ৪৫ বা ৬০ দিন বাড়ান।",
          },
          {
            title: "ধীর পণ্য জনপ্রিয় মৌলিক পণ্যের সঙ্গে বান্ডেল করুন",
            instruction:
              "অবশিষ্ট শীতের পণ্য বেশি বিক্রি হওয়া পণ্যের সঙ্গে জুড়ুন, যাতে সব পণ্যে ছাড় দিতে না হয়।",
          },
          {
            title: "প্রতি সপ্তাহে ছাড়ের ফল পর্যালোচনা করুন",
            instruction: "বিক্রি, মুনাফা ও ফেরত নগদ দেখুন, তারপর ৩০তম দিনের আগে অফার বদলান।",
          },
        ],
      },
      d60: {
        tabLabel: "৬০ দিনের পরিকল্পনা",
        planTitle: "৬০ দিনের উন্নয়ন পরিকল্পনা",
        subtitle: "উন্নয়ন বিভাগ · লক্ষ্য: মধ্য-সপ্তাহ প্রচার ও শর্ত সংস্কার",
        summaryFocus: "কর্মদিবসের প্রচার",
        summaryKeyMetric: "মোট মুনাফা হার +৩.২ পয়েন্ট",
        nextMilestone: "সপ্তাহের দিনের ক্রেতা সংখ্যা ও পরিশোধের সুবিধা বাড়ান।",
        tagValues: { Priority: "উচ্চ", Horizon: "দিন ৩১-৬০", "Estimated Impact": "+₹৬২ হাজার লাভ" },
        tasks: [
          {
            title: "মধ্য-সপ্তাহ আনুগত্য অফার চালু করুন",
            instruction: "মঙ্গল-বৃহস্পতিবার নিয়মিত ক্রেতাদের জন্য বিশেষ ছাড় দিন।",
          },
          {
            title: "বিজ্ঞাপন ব্যয় পুনর্বণ্টন করুন",
            instruction: "কম কার্যকর বিজ্ঞাপন থেকে বাজেট গ্রাহক ধরে রাখায় নিন।",
          },
          {
            title: "সরবরাহকারীর নতুন সময়সূচি চূড়ান্ত করুন",
            instruction: "লিখিতভাবে নতুন পরিশোধ ও ক্রয় সীমা নিশ্চিত করুন।",
          },
        ],
      },
      d90: {
        tabLabel: "৯০ দিনের পরিকল্পনা",
        planTitle: "৯০ দিনের সম্প্রসারণ পরিকল্পনা",
        subtitle: "পূর্বাভাস ও সম্প্রসারণ বিভাগ · লক্ষ্য: ক্রয় নিয়ম ও ফলাফল পর্যালোচনা",
        summaryFocus: "পুনরায় কেনার পরিকল্পনা",
        summaryKeyMetric: "মজুদ আবর্তন 2.6x",
        nextMilestone: "ফলাফল পর্যালোচনা করে পরবর্তী প্রান্তিকের বাজেট ঠিক করুন।",
        tagValues: {
          Priority: "কৌশলগত",
          Horizon: "দিন ৬১-৯০",
          "Estimated Impact": "+১৪% পুনরায় বিক্রয়",
        },
        tasks: [
          {
            title: "মূল পণ্যে মজুদ সতর্কতা চালু করুন",
            instruction: "দ্রুত বিক্রিত শীর্ষ ২০% পণ্যে কম মজুদের সতর্কতা দিন।",
          },
          { title: "৯০ দিনের প্রচার ফলাফল মাপুন", instruction: "মূল ও বর্তমান সূচকগুলো তুলনা করুন।" },
          {
            title: "পরবর্তী মৌসুমি পরিকল্পনা তৈরি করুন",
            instruction: "যাচাইকৃত চাহিদা অনুযায়ী নতুন ক্রয় নির্ধারণ করুন।",
          },
        ],
      },
    },
  },
  mr: {
    forecastHeading: "अंदाज व परिणाम परिदृश्य (९० दिवस)",
    day90CashLabel: "९० व्या दिवशी निव्वळ रोख प्रवाह",
    marginLabel: "नफा दर",
    riskLabel: "जोखीम",
    adjustSimulatorLink: "परीक्षकात गृहीतके बदला →",
    swotTitle: "स्थिती विश्लेषण · मूळ कारण निदान",
    swotSubtitle: "व्यवसायातील ताकद, अडचणी, संधी व जोखमी यांचा सोपा आढावा",
    swotQuadrants: {
      Strengths: "शक्ती",
      Weaknesses: "कमकुवतपणा",
      Opportunities: "संधी",
      Threats: "आव्हाने",
    },
    kpiCompSubtitle: "मूळ विरुद्ध प्रत्यक्ष विरुद्ध ९० दिवस लक्ष्य",
    baseline: "मूळ",
    actual: "प्रत्यक्ष",
    target: "लक्ष्य",
    metrics: {
      "Repeat Purchase Rate": "पुनर्खरेदी दर",
      "Gross Margin": "ढोबळ नफा दर",
      "Inventory Turnover": "साठा उलाढाल",
    },
    aiRecommended: "शिफारस केलेले",
    activeHorizon: "सक्रिय कालावधी",
    progressText: (done, total, pct) => `प्रगती: ${total} पैकी ${done} कामे पूर्ण (${pct}%)`,
    completedStatus: "पूर्ण",
    actionRequiredStatus: "कृती आवश्यक",
    upcomingStatus: "आगामी",
    whatToDo: "काय करावे:",
    nextMilestoneLabel: "पुढील टप्पा:",
    tagLabels: { Priority: "प्राधान्य", Horizon: "कालावधी", "Estimated Impact": "अंदाजित परिणाम" },
    phases: {
      d30: {
        tabLabel: "३० दिवसांची योजना",
        planTitle: "३० दिवसांची स्थिरीकरण योजना",
        subtitle: "धोरण विभाग · रोख सुरक्षा व साठा विक्री",
        summaryFocus: "मंद साठा विक्री",
        summaryKeyMetric: "साठा विक्री वेग +१५%",
        nextMilestone: "३० व्या दिवसापर्यंत संथ साठा विकून खेळते भांडवल मोकळे करा.",
        tagValues: {
          Priority: "तातडीचे",
          Horizon: "दिवस १-३०",
          "Estimated Impact": "+₹१.४५ लाख रोख मुक्त",
        },
        tasks: [
          {
            title: "थंडीतील कपड्यांची पुनर्खरेदी थांबवा",
            instruction: "सध्याचा साठा संपेपर्यंत नवीन खरेदी करू नका.",
          },
          {
            title: "२०% आठवड्याच्या शेवटी सवलत सुरू करा",
            instruction: "लोकप्रिय वस्तूंशी संथ साठा जोडून विक्री वेग वाढवा.",
          },
          {
            title: "पुरवठादार देयक अटी तपासा",
            instruction: "रोख ताण कमी करण्यासाठी मुदत ४५ किंवा ६० दिवस वाढवा.",
          },
          {
            title: "मंद साठा लोकप्रिय मूलभूत वस्तूंशी जोडा",
            instruction: "उरलेल्या हिवाळी वस्तू लोकप्रिय वस्तूंशी जोडून प्रत्येक वस्तूवर सवलत देणे टाळा.",
          },
          {
            title: "दर आठवड्याला सवलतीच्या विक्रीचा आढावा घ्या",
            instruction: "विक्री, नफा आणि मिळालेली रोकड तपासून ३० व्या दिवसापूर्वी ऑफर बदला.",
          },
        ],
      },
      d60: {
        tabLabel: "६० दिवसांची योजना",
        planTitle: "६० दिवसांची सुधारणा योजना",
        subtitle: "सुधारणा विभाग · मध्य-आठवडा प्रचार व अटी सुधारणा",
        summaryFocus: "कामकाजाच्या दिवसांतील प्रचार",
        summaryKeyMetric: "एकूण नफा +३.२ गुण",
        nextMilestone: "कामकाजी दिवसांतील ग्राहक संख्या वाढवा.",
        tagValues: {
          Priority: "उच्च",
          Horizon: "दिवस ३१-६०",
          "Estimated Impact": "+₹६२ हजार नफा वाढ",
        },
        tasks: [
          {
            title: "मध्य-आठवडा ग्राहक योजना सुरू करा",
            instruction: "मंगळवार ते गुरुवार नियमित ग्राहकांसाठी सवलत द्या.",
          },
          {
            title: "जाहिरात खर्च पुनर्वितरण करा",
            instruction: "कमी फायद्याच्या जाहिरातींमधून बजेट ग्राहक टिकवण्यावर वळवा.",
          },
          {
            title: "पुरवठादार उधार अटी निश्चित करा",
            instruction: "सुधारित देयक वेळापत्रक लेखी निश्चित करा.",
          },
        ],
      },
      d90: {
        tabLabel: "९० दिवसांची योजना",
        planTitle: "९० दिवसांची विस्तार योजना",
        subtitle: "अंदाज व विस्तार विभाग · पुनर्खरेदी नियम व नफा आढावा",
        summaryFocus: "पुनर्खरेदी नियोजन",
        summaryKeyMetric: "साठा विक्री वेग 2.6x",
        nextMilestone: "प्रत्यक्ष निर्देशांक तपासून पुढील तिमाहीचे नियोजन करा.",
        tagValues: {
          Priority: "धोरणात्मक",
          Horizon: "दिवस ६१-९०",
          "Estimated Impact": "+१४% पुनर्खरेदी",
        },
        tasks: [
          {
            title: "मुख्य वस्तूंसाठी सूचना नियम लावा",
            instruction: "वेगाने विकल्या जाणाऱ्या २०% वस्तूंवर कमी साठा इशारा ठेवा.",
          },
          {
            title: "९० दिवसांचा प्रचार परतावा मोजा",
            instruction: "मूळ व प्रत्यक्ष निर्देशांकांची तुलना करा.",
          },
          {
            title: "पुढील हंगामी खरेदी आराखडा तयार करा",
            instruction: "पडताळलेल्या मागणीनुसार खरेदी ठरवा.",
          },
        ],
      },
    },
  },
  ta: {
    forecastHeading: "கணிப்பு & சூழல்கள் (90 நாள் பார்வை)",
    day90CashLabel: "90-ஆம் நாள் பணப்புழக்கம்",
    marginLabel: "லாப வரம்பு",
    riskLabel: "இடர்",
    adjustSimulatorLink: "ஆய்வியில் அனுமானங்களை மாற்று →",
    swotTitle: "நிலை ஆய்வு · மூல காரண கண்டறிதல்",
    swotSubtitle: "வணிகத்தின் பலம், சவால்கள், வாய்ப்புகள் மற்றும் இடர்களின் எளிய சுருக்கம்",
    swotQuadrants: {
      Strengths: "பலங்கள்",
      Weaknesses: "பலவீனங்கள்",
      Opportunities: "வாய்ப்புகள்",
      Threats: "சவால்கள்",
    },
    kpiCompSubtitle: "அடிப்படை vs தற்போதையது vs 90 நாள் இலக்கு",
    baseline: "அடிப்படை",
    actual: "தற்போதையது",
    target: "இலக்கு",
    metrics: {
      "Repeat Purchase Rate": "மீள் கொள்முதல் விகிதம்",
      "Gross Margin": "மொத்த லாபம்",
      "Inventory Turnover": "இருப்பு சுழற்சி",
    },
    aiRecommended: "பரிந்துரைக்கப்பட்டது",
    activeHorizon: "செயல்பாட்டுக் காலம்",
    progressText: (done, total, pct) => `முன்னேற்றம்: ${total}-இல் ${done} பணிகள் முடிந்தன (${pct}%)`,
    completedStatus: "முடிந்தது",
    actionRequiredStatus: "செயல் தேவை",
    upcomingStatus: "வரவிருப்பது",
    whatToDo: "செய்ய வேண்டியது:",
    nextMilestoneLabel: "அடுத்த இலக்கு:",
    tagLabels: { Priority: "முன்னுரிமை", Horizon: "காலம்", "Estimated Impact": "மதிப்பிடப்பட்ட தாக்கம்" },
    phases: {
      d30: {
        tabLabel: "30 நாள் திட்டம்",
        planTitle: "30 நாள் நிலைப்படுத்தல் திட்டம்",
        subtitle: "உத்தி பிரிவு · உடனடி பண பாதுகாப்பு & இருப்பு விற்பனை",
        summaryFocus: "மெதுவாக விற்கும் இருப்பை விற்பனை",
        summaryKeyMetric: "சரக்கு சுழற்சி +15%",
        nextMilestone: "30-ஆம் நாளுக்குள் தேங்கிய இருப்பை விற்பனை செய்க.",
        tagValues: {
          Priority: "அவசரம்",
          Horizon: "நாள் 1-30",
          "Estimated Impact": "+₹1.45L பணம் விடுவிப்பு",
        },
        tasks: [
          {
            title: "குளிர்கால மறு கொள்முதல் நிறுத்துக",
            instruction: "பழைய இருப்பு முடியும் வரை புதிய கொள்முதலை நிறுத்தவும்.",
          },
          {
            title: "20% வார இறுதி தொகுப்பு தள்ளுபடி",
            instruction: "மெதுவாக விற்கும் பொருட்களை பிரபல பொருட்களுடன் இணைக்கவும்.",
          },
          {
            title: "வழங்குநர் கட்டண விதிகளை ஆய்வு செய்க",
            instruction: "கடன் காலத்தை 45 அல்லது 60 நாட்களாக நீட்டிக்கக் கேளுங்கள்.",
          },
          {
            title: "மெதுவாக விற்கும் பொருட்களை அடிப்படைப் பொருட்களுடன் இணைக்கவும்",
            instruction:
              "மீதமுள்ள குளிர்காலப் பொருட்களை அதிகம் விற்கும் பொருட்களுடன் இணைத்து, எல்லாவற்றுக்கும் தள்ளுபடி தருவதைத் தவிர்க்கவும்.",
          },
          {
            title: "தள்ளுபடி விற்பனையை வாரந்தோறும் மதிப்பாய்வு செய்க",
            instruction: "விற்பனை, லாபம், மீட்கப்பட்ட பணத்தைப் பார்த்து 30-ஆம் நாளுக்கு முன் சலுகையை மாற்றவும்.",
          },
        ],
      },
      d60: {
        tabLabel: "60 நாள் திட்டம்",
        planTitle: "60 நாள் மேம்பாட்டுத் திட்டம்",
        subtitle: "மேம்பாட்டுப் பிரிவு · வார நடுச் சலுகை & விதி மாற்றம்",
        summaryFocus: "வாரநாள் விளம்பரங்கள்",
        summaryKeyMetric: "மொத்த லாபம் +3.2 புள்ளிகள்",
        nextMilestone: "வார நாட்களில் வாடிக்கையாளர் வருகையை அதிகரிக்கவும்.",
        tagValues: { Priority: "உயர்", Horizon: "நாள் 31-60", "Estimated Impact": "+₹62k லாப உயர்வு" },
        tasks: [
          {
            title: "வார நடு விசுவாச சலுகைகள்",
            instruction: "செவ்வாய்-வியாழன் மீள் வாடிக்கையாளர்களுக்கு சலுகை வழங்கவும்.",
          },
          {
            title: "விளம்பர செலவை மறு ஒதுக்கீடு செய்க",
            instruction: "குறைந்த பயன் விளம்பரத்திலிருந்து வாடிக்கையாளர் தக்கவைப்புக்கு மாற்றவும்.",
          },
          {
            title: "வழங்குநர் கடன் காலத்தை உறுதி செய்க",
            instruction: "புதிய கட்டண அட்டவணையை ஆவணப்படுத்தவும்.",
          },
        ],
      },
      d90: {
        tabLabel: "90 நாள் திட்டம்",
        planTitle: "90 நாள் விரிவாக்கத் திட்டம்",
        subtitle: "கணிப்பு பிரிவு · கொள்முதல் தானியங்கி & பயன் ஆய்வு",
        summaryFocus: "மறு கொள்முதல் திட்டம்",
        summaryKeyMetric: "சரக்கு சுழற்சி 2.6x",
        nextMilestone: "அடுத்த காலாண்டு பட்ஜெட்டை முடிவு செய்க.",
        tagValues: { Priority: "உத்தி", Horizon: "நாள் 61-90", "Estimated Impact": "+14% மீள் விற்பனை" },
        tasks: [
          {
            title: "குறைந்த இருப்பு எச்சரிக்கை அமைக்க",
            instruction: "முக்கிய 20% பொருட்களுக்கு எச்சரிக்கை வைக்கவும்.",
          },
          {
            title: "90 நாள் சலுகை பயனை அளவிட",
            instruction: "அடிப்படை மற்றும் தற்போதைய குறியீடுகளை ஒப்பிடுக.",
          },
          {
            title: "பருவகால கொள்முதல் திட்டம்",
            instruction: "உறுதிப்படுத்தப்பட்ட தேவைக்கு ஏற்ப கொள்முதல் செய்யவும்.",
          },
        ],
      },
    },
  },
  te: {
    forecastHeading: "అంచనా & పరిస్థితులు (90 రోజుల చిత్రం)",
    day90CashLabel: "90వ రోజు నికర నగదు ప్రవాహం",
    marginLabel: "లాభం",
    riskLabel: "ప్రమాదం",
    adjustSimulatorLink: "పరీక్షకుడిలో ఊహలను మార్చండి →",
    swotTitle: "స్థితి విశ్లేషణ · మూల కారణ నిర్ధారణ",
    swotSubtitle: "వ్యాపార బలాలు, సవాళ్లు, అవకాశాలు, ప్రమాదాల సరళమైన సారాంశం",
    swotQuadrants: {
      Strengths: "బలాలు",
      Weaknesses: "బలహీనతలు",
      Opportunities: "అవకాశాలు",
      Threats: "సవాళ్లు",
    },
    kpiCompSubtitle: "ప్రాథమిక vs ప్రస్తుత vs 90 రోజుల లక్ష్యం",
    baseline: "ప్రాథమిక",
    actual: "ప్రస్తుత",
    target: "లక్ష్యం",
    metrics: {
      "Repeat Purchase Rate": "పునరావృత కొనుగోలు రేటు",
      "Gross Margin": "స్థూల లాభం",
      "Inventory Turnover": "నిల్వ టర్నోవర్",
    },
    aiRecommended: "సూచించబడింది",
    activeHorizon: "సక్రియ కాలం",
    progressText: (done, total, pct) => `పురోగతి: ${total} లో ${done} పనులు పూర్తయ్యాయి (${pct}%)`,
    completedStatus: "పూర్తి",
    actionRequiredStatus: "చర్య అవసరం",
    upcomingStatus: "రాబోయేది",
    whatToDo: "చేయాల్సినది:",
    nextMilestoneLabel: "తదుపరి మైలురాయి:",
    tagLabels: { Priority: "ప్రాధాన్యత", Horizon: "కాలం", "Estimated Impact": "అంచనా ప్రభావం" },
    phases: {
      d30: {
        tabLabel: "30 రోజుల ప్రణాళిక",
        planTitle: "30 రోజుల స్థిరీకరణ ప్రణాళిక",
        subtitle: "వ్యూహ విభాగం · తక్షణ నగదు భద్రత & నిల్వ విక్రయం",
        summaryFocus: "నెమ్మదిగా కదిలే నిల్వ విక్రయం",
        summaryKeyMetric: "నిల్వ అమ్మకాల వేగం +15%",
        nextMilestone: "30వ రోజు నాటికి నెమ్మదైన నిల్వను విక్రయించి మూలధనాన్ని విడుదల చేయండి.",
        tagValues: {
          Priority: "అత్యవసరం",
          Horizon: "రోజులు 1-30",
          "Estimated Impact": "+₹1.45L నగదు విడుదల",
        },
        tasks: [
          {
            title: "చలికాలపు బట్టల మళ్లీ కొనుగోలు ఆపండి",
            instruction: "పాత నిల్వ పూర్తయ్యే వరకు కొత్త కొనుగోలు నిలిపివేయండి.",
          },
          {
            title: "20% వారాంతపు బండిల్ తగ్గింపు ప్రారంభించండి",
            instruction: "నెమ్మదైన వస్తువులను ప్రాచుర్యం పొందిన వస్తువులతో జతచేయండి.",
          },
          {
            title: "సరఫరాదారు చెల్లింపు నిబంధనలు సమీక్షించండి",
            instruction: "చెల్లింపు గడువును 45 లేదా 60 రోజులకు పొడిగించండి.",
          },
          {
            title: "నెమ్మదిగా అమ్ముడయ్యే నిల్వను ప్రాచుర్యం ఉన్న ప్రాథమిక వస్తువులతో జతచేయండి",
            instruction:
              "మిగిలిన చలికాలపు వస్తువులను ఎక్కువగా అమ్ముడయ్యే వస్తువులతో జతచేసి, ప్రతి వస్తువుపై తగ్గింపు ఇవ్వకుండా అమ్మండి.",
          },
          {
            title: "ప్రతి వారం తగ్గింపు అమ్మకాల ఫలితాలను సమీక్షించండి",
            instruction: "అమ్మిన యూనిట్లు, లాభం, తిరిగి వచ్చిన నగదును చూసి 30వ రోజుకు ముందు ఆఫర్ మార్చండి.",
          },
        ],
      },
      d60: {
        tabLabel: "60 రోజుల ప్రణాళిక",
        planTitle: "60 రోజుల మెరుగుదల ప్రణాళిక",
        subtitle: "మెరుగుదల విభాగం · మధ్య-వారం ప్రచారం & నిబంధన సవరణ",
        summaryFocus: "వారపు రోజుల ప్రచారాలు",
        summaryKeyMetric: "స్థూల లాభం +3.2 పాయింట్లు",
        nextMilestone: "వారపు రోజులలో వినియోగదారుల సంఖ్యను పెంచండి.",
        tagValues: {
          Priority: "అధికం",
          Horizon: "రోజులు 31-60",
          "Estimated Impact": "+₹62k లాభ పెంపు",
        },
        tasks: [
          {
            title: "మధ్య-వారం విశ్వాస ఆఫర్లు ప్రారంభించండి",
            instruction: "మంగళ-గురువారాల్లో పాత కస్టమర్లకు ఆఫర్లు ఇవ్వండి.",
          },
          {
            title: "ప్రకటనల ఖర్చు పునఃపంపిణీ చేయండి",
            instruction: "తక్కువ ఫలితమిచ్చే ప్రకటనల నుండి బడ్జెట్ మార్చండి.",
          },
          {
            title: "సరఫరాదారు క్రెడిట్ గడువు ఖరారు చేయండి",
            instruction: "కొత్త చెల్లింపు షెడ్యూల్‌ను లిఖితపూర్వకంగా నిర్ణయించండి.",
          },
        ],
      },
      d90: {
        tabLabel: "90 రోజుల ప్రణాళిక",
        planTitle: "90 రోజుల విస్తరణ ప్రణాళిక",
        subtitle: "అంచనా విభాగం · ఆటోమేటెడ్ రీఆర్డర్ & లాభ సమీక్ష",
        summaryFocus: "మళ్లీ ఆర్డర్ ప్రణాళిక",
        summaryKeyMetric: "నిల్వ అమ్మకాల వేగం 2.6x",
        nextMilestone: "తదుపరి త్రైమాసిక బడ్జెట్‌ను నిర్ణయించండి.",
        tagValues: {
          Priority: "వ్యూహాత్మకం",
          Horizon: "రోజులు 61-90",
          "Estimated Impact": "+14% పునరావృత అమ్మకాలు",
        },
        tasks: [
          {
            title: "తక్కువ నిల్వ హెచ్చరికలు సెట్ చేయండి",
            instruction: "ముఖ్య 20% వస్తువులకు అలర్ట్ ఏర్పాటు చేయండి.",
          },
          { title: "90 రోజుల ప్రచార ఫలితాలు కొలవండి", instruction: "ప్రాథమిక మరియు ప్రస్తుత సూచికలను పోల్చండి." },
          {
            title: "సీజనల్ కొనుగోలు ప్రణాళిక సిద్ధం చేయండి",
            instruction: "ధృవీకరించిన డిమాండ్ ప్రకారం కొనుగోలు పరిమాణం నిర్ణయించండి.",
          },
        ],
      },
    },
  },
};
