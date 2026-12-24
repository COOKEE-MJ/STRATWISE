import type { LangCode } from "@/i18n/translations";
import type { ActionId, TrustLevel } from "@/lib/workspace-data";

export type AdvisoryBadgeCopy = {
  verified: string;
  estimate: string;
  assumption: string;
  sample: string;
  userProvided: string;
  low: string;
  medium: string;
  high: string;
  impact: string;
  cost: string;
  effort: string;
  risk: string;
};

export type AdvisoryCopy = {
  badges: AdvisoryBadgeCopy;
  scenario: {
    best: string;
    expected: string;
    downside: string;
    expectedRange: string;
    day: string;
  };
  evidence: {
    retailIntake: string;
    businessIntake: string;
    conversational: string;
    manualEntry: string;
    metrics: string;
    dataPoints: string;
    sampleData: string;
    userInput: string;
    userProvided: string;
    sampleIllustrative: string;
    revenueSales: string;
    monthlySales: string;
    margin: string;
    keyExpenses: string;
    rent: string;
    salaries: string;
    marketing: string;
    inventory: string;
    inventoryStatus: string;
    value: string;
    slowMoving: string;
    businessContext: string;
    avgSpend: string;
    retailFootnote: string;
    missingField: string;
    uploadedFiles: string;
    ownerProvided: string;
  };
  quality: { title: string; text: string; action: string }[];
  uploadAssumptions: string[];
  kpis: {
    label: string;
    note: string;
    trendLabel: string;
  }[];
  swot: { title: string; items: string[] }[];
  recommendations: {
    title: string;
    summary: string;
    levels: Record<string, string>;
  }[];
  actions: Record<ActionId, string>;
  impactMetrics: Record<string, string>;
  followUp: { title: string; text: string };
};

export const ADVISORY_COPY: Record<LangCode, AdvisoryCopy> = {
  en: {
    badges: {
      verified: "Verified",
      estimate: "Estimate",
      assumption: "Assumption",
      sample: "Sample / Illustrative Data",
      userProvided: "User Provided",
      low: "Low",
      medium: "Medium",
      high: "High",
      impact: "Impact",
      cost: "Cost",
      effort: "Effort",
      risk: "Risk",
    },
    scenario: {
      best: "Best Case",
      expected: "Expected Strategy",
      downside: "Downside Risk",
      expectedRange: "Expected range",
      day: "Day",
    },
    evidence: {
      retailIntake: "Retail Intake Profile",
      businessIntake: "Business Intake Profile",
      conversational: "Conversational Intake",
      manualEntry: "Manual Entry",
      metrics: "metrics",
      dataPoints: "data points",
      sampleData: "Sample Data",
      userInput: "User Input",
      userProvided: "User Provided",
      sampleIllustrative: "Sample / Illustrative Data",
      revenueSales: "Revenue & Sales",
      monthlySales: "Monthly Sales",
      margin: "Margin",
      keyExpenses: "Key Expenses",
      rent: "Rent",
      salaries: "Salaries",
      marketing: "Marketing",
      inventory: "Inventory",
      inventoryStatus: "Inventory Status",
      value: "Value",
      slowMoving: "Slow-Moving",
      businessContext: "Business Context",
      avgSpend: "Avg Spend",
      retailFootnote: "Illustrative retail figures loaded via Sample Data for preview only.",
      missingField: "Missing field",
      uploadedFiles:
        "Uploaded files are attached in this browser session and have not been server-parsed for invoice duplicates or row-level audits.",
      ownerProvided:
        "All essential metrics were supplied directly by you; figures are treated as owner-provided estimates.",
    },
    quality: [
      {
        title: "Missing Values",
        text: "12 rows missing product category in sales_2026.csv",
        action: "Will tag as 'Unclassified Apparel'",
      },
      {
        title: "Duplicate Entries",
        text: "3 duplicate invoice IDs detected in sales_2026.csv",
        action: "Will deduplicate totals",
      },
      {
        title: "Date Range Validity",
        text: "Valid: Jan 1, 2026 - Dec 15, 2026 (11.5 months data)",
        action: "",
      },
      {
        title: "Column & Format Matching",
        text: "All required columns mapped successfully (Revenue, Costs, Stock Level, SKU)",
        action: "",
      },
    ],
    uploadAssumptions: [
      'Assume missing product category rows belong to "Unclassified Apparel" (impacts ~1.1% of revenue)',
      "Deduplicate the 3 duplicate invoice IDs from revenue and gross margin calculations",
      "Apply standard retail apparel seasonality adjustments for Q4 projections",
    ],
    kpis: [
      {
        label: "Monthly Revenue",
        note: "-6.2% vs last month",
        trendLabel: "Monthly revenue, last 8 months, falling from ₹5.4L to ₹4.82L",
      },
      {
        label: "Gross Margin",
        note: "-2.1% trend",
        trendLabel: "Gross margin, last 8 months, falling from 34% to 31.2%",
      },
      {
        label: "Slow-Moving Stock",
        note: "High risk threshold",
        trendLabel: "Slow-moving stock share, last 8 months, rising from 17% to 28.4%",
      },
      {
        label: "Forecast Confidence",
        note: "Based on 12-mo data",
        trendLabel: "Forecast confidence score, last 8 model runs, rising to 72 out of 100",
      },
    ],
    swot: [
      {
        title: "Strengths",
        items: ["Solid average order value (₹1,450 avg)", "Loyal weekend footfall"],
      },
      { title: "Weaknesses", items: ["28% slow-moving winter stock", "Weekday traffic down 14%"] },
      {
        title: "Opportunities",
        items: ["Targeted flash bundle markdown", "Mid-week loyalty promotions"],
      },
      {
        title: "Threats",
        items: ["Rising local competitor digital spend", "Competitor markdown campaigns up 12%"],
      },
    ],
    recommendations: [
      {
        title: "Targeted Markdown & Clearance Bundling on Slow-Moving Apparel",
        summary: "Estimated ₹1.2L cash flow unlocked; 4% gross margin hit on clearance lines.",
        levels: { Impact: "High", Cost: "Low", Effort: "Med", Risk: "Low" },
      },
      {
        title: "Mid-Week Loyalty Promotions Funded by Reallocated Ad Spend",
        summary:
          "Moves ₹30,000 of weekday ad budget into retention offers to lift repeat purchases.",
        levels: { Impact: "Med-High", Cost: "Med", Effort: "Low", Risk: "Low-Med" },
      },
      {
        title: "Pause Winter Apparel Reorders & Adjust Replenishment Thresholds",
        summary:
          "Preserves an estimated ₹1.45L; bestsellers may run short if festive demand arrives early.",
        levels: { Impact: "High", Cost: "Low", Effort: "Low", Risk: "Medium" },
      },
    ],
    actions: {
      markdown: "Implement 18% Markdown on Category B Winter Apparel (Clearance)",
      reorder: "Pause Winter Inventory Restocking for Categories B & C",
      adspend: "Reallocate ₹30,000 Weekday Ad Budget to Retention Offers",
    },
    impactMetrics: {
      "Repeat Purchase Rate": "Repeat Purchase Rate",
      "Gross Margin": "Gross Margin",
      "Inventory Turnover": "Inventory Turnover",
    },
    followUp: {
      title: "Follow-Up v2 - Post-action results",
      text: "Repeat purchase rate 14% - 17%, gross margin 31.2% - 32.1%, inventory turnover 1.8x - 2.1x.",
    },
  },
  hi: {
    badges: {
      verified: "सत्यापित",
      estimate: "अनुमान",
      assumption: "मान्यता",
      sample: "नमूना / उदाहरण डेटा",
      userProvided: "उपयोगकर्ता द्वारा दिया गया",
      low: "कम",
      medium: "मध्यम",
      high: "उच्च",
      impact: "प्रभाव",
      cost: "लागत",
      effort: "प्रयास",
      risk: "जोखिम",
    },
    scenario: {
      best: "बेहतरीन स्थिति",
      expected: "अनुमानित रणनीति",
      downside: "प्रतिकूल जोखिम",
      expectedRange: "अनुमानित दायरा",
      day: "दिन",
    },
    evidence: {
      retailIntake: "खुदरा व्यापार विवरण",
      businessIntake: "व्यवसाय विवरण",
      conversational: "संवाद द्वारा प्रविष्टि",
      manualEntry: "मैन्युअल प्रविष्टि",
      metrics: "सूचकांक",
      dataPoints: "आंकड़ा बिंदु",
      sampleData: "नमूना डेटा",
      userInput: "उपयोगकर्ता प्रविष्टि",
      userProvided: "उपयोगकर्ता द्वारा दिया गया",
      sampleIllustrative: "नमूना / उदाहरण डेटा",
      revenueSales: "आय एवं बिक्री",
      monthlySales: "मासिक बिक्री",
      margin: "लाभांश",
      keyExpenses: "मुख्य खर्च",
      rent: "किराया",
      salaries: "वेतन",
      marketing: "मार्केटिंग",
      inventory: "माल",
      inventoryStatus: "भंडार स्थिति",
      value: "मूल्य",
      slowMoving: "धीमी बिक्री",
      businessContext: "व्यवसाय संदर्भ",
      avgSpend: "औसत खर्च",
      retailFootnote: "केवल पूर्वावलोकन के लिए नमूना खुदरा आंकड़े दिए गए हैं।",
      missingField: "गुम जानकारी",
      uploadedFiles:
        "अपलोड की गई संचिकाएं इसी ब्राउज़र सत्र से जुड़ी हैं; सर्वर ने उनका स्तरवार मिलान नहीं किया है।",
      ownerProvided: "सभी मुख्य मान सीधे आपके द्वारा दिए गए थे; उन्हें मालिक-स्रोत अनुमान माना जाता है।",
    },
    quality: [
      {
        title: "गुम मान",
        text: "sales_2026.csv में 12 पंक्तियों का उत्पाद वर्ग गुम है",
        action: "'अवर्गीकृत वस्त्र' चिह्नित किया जाएगा",
      },
      {
        title: "दोहराई गई प्रविष्टियां",
        text: "sales_2026.csv में 3 दोहराई गई चालान पहचान मिलीं",
        action: "कुल योग में दोहराव हटाया जाएगा",
      },
      {
        title: "तिथि सीमा जांच",
        text: "वैध: 1 जनवरी 2026 - 15 दिसंबर 2026 (11.5 माह के डेटा)",
        action: "",
      },
      {
        title: "कॉलम एवं प्रारूप मिलान",
        text: "आवश्यक कॉलम सफलतापूर्वक मिले (आय, खर्च, भंडार, SKU)",
        action: "",
      },
    ],
    uploadAssumptions: [
      "गुम उत्पाद वर्ग को 'अवर्गीकृत वस्त्र' माना जाए (लगभग 1.1% आय पर प्रभाव)",
      "आय और लाभ गणना से 3 दोहराई गई चालान हटाएं",
      "चौथी तिमाही अनुमान में सामान्य खुदरा मौसमी बदलाव लागू करें",
    ],
    kpis: [
      {
        label: "मासिक आय",
        note: "पिछले माह से -6.2%",
        trendLabel: "पिछले 8 माह की मासिक आय ₹5.4 लाख से ₹4.82 लाख तक घटी",
      },
      {
        label: "सकल लाभांश",
        note: "-2.1% प्रवृत्ति",
        trendLabel: "पिछले 8 माह का सकल लाभांश 34% से 31.2% तक घटा",
      },
      {
        label: "धीमी बिक्री वाला माल",
        note: "उच्च जोखिम सीमा",
        trendLabel: "पिछले 8 माह में धीमी बिक्री माल का हिस्सा 17% से 28.4% तक बढ़ा",
      },
      {
        label: "अनुमान विश्वसनीयता",
        note: "12 माह के आंकड़ों पर आधारित",
        trendLabel: "पिछले 8 अनुमानों में विश्वसनीयता 72 तक बढ़ी",
      },
    ],
    swot: [
      {
        title: "Strengths",
        items: ["औसत ऑर्डर मूल्य मजबूत (औसतन ₹1,450)", "सप्ताहांत में निष्ठावान ग्राहक"],
      },
      {
        title: "Weaknesses",
        items: ["28% सर्दियों का धीमी बिक्री माल", "सप्ताह के बीच ग्राहक यातायात 14% कम"],
      },
      { title: "Opportunities", items: ["चयनित फ्लैश बंडल छूट", "मध्य-सप्ताह वफादारी प्रचार"] },
      {
        title: "Threats",
        items: ["स्थानीय प्रतिस्पर्धियों का डिजिटल खर्च बढ़ रहा", "प्रतिस्पर्धी छूट अभियान 12% बढ़े"],
      },
    ],
    recommendations: [
      {
        title: "धीमी बिकने वाले वस्त्रों पर लक्षित छूट और बंडल",
        summary: "अनुमानित ₹1.2 लाख नकदी प्रवाह मुक्त; क्लियरेंस पर 4% लाभांश घटाव।",
        levels: { Impact: "उच्च", Cost: "कम", Effort: "मध्यम", Risk: "कम" },
      },
      {
        title: "बदला हुआ विज्ञापन बजट देकर मध्य-सप्ताह वफादारी प्रचार",
        summary: "साप्ताहिक विज्ञापन में ₹30,000 को ग्राहक बनाए रखने पर लगाकर दोहराई बिक्री बढ़ाएं।",
        levels: { Impact: "मध्यम-उच्च", Cost: "मध्यम", Effort: "कम", Risk: "कम-मध्यम" },
      },
      {
        title: "सर्दियों के वस्त्रों की पुनर्खरीद रोकें और सीमा बदलें",
        summary: "अनुमानित ₹1.45 लाख बचते हैं; त्योहार मांग जल्दी आई तो लोकप्रिय वस्त्र कम पड़ सकते हैं।",
        levels: { Impact: "उच्च", Cost: "कम", Effort: "कम", Risk: "मध्यम" },
      },
    ],
    actions: {
      markdown: "श्रेणी B सर्दी वस्त्रों पर 18% छूट लागू करें",
      reorder: "श्रेणी B और C के सर्दी माल की पुनर्खरीद रोकें",
      adspend: "₹30,000 मध्य-सप्ताह विज्ञापन बजट वफादारी प्रचार में लगाएं",
    },
    impactMetrics: {
      "Repeat Purchase Rate": "दोहराई खरीद दर",
      "Gross Margin": "सकल लाभांश",
      "Inventory Turnover": "माल आवर्तन",
    },
    followUp: {
      title: "अनुवर्ती v2 - कार्रवाई के बाद परिणाम",
      text: "दोहराई खरीद दर 14% - 17%, सकल लाभांश 31.2% - 32.1%, माल आवर्तन 1.8x - 2.1x।",
    },
  },
  bn: {
    badges: {
      verified: "যাচাইকৃত",
      estimate: "আনুমানিক",
      assumption: "অনুমান",
      sample: "নমুনা / উদাহরণ তথ্য",
      userProvided: "ব্যবহারকারীর দেওয়া",
      low: "কম",
      medium: "মধ্যম",
      high: "উচ্চ",
      impact: "প্রভাব",
      cost: "খরচ",
      effort: "পরিশ্রম",
      risk: "ঝুঁকি",
    },
    scenario: {
      best: "সেরা পরিস্থিতি",
      expected: "প্রত্যাশিত কৌশল",
      downside: "ঝুঁকির অবস্থান",
      expectedRange: "প্রত্যাশিত পরিসর",
      day: "দিন",
    },
    evidence: {
      retailIntake: "খুচরা ব্যবসার তথ্য",
      businessIntake: "ব্যবসার তথ্য",
      conversational: "কথোপকথন ভিত্তিক প্রবেশ",
      manualEntry: "নিজে লিখুন",
      metrics: "সূচক",
      dataPoints: "তথ্য বিন্দু",
      sampleData: "নমুনা তথ্য",
      userInput: "ব্যবহারকারীর তথ্য",
      userProvided: "ব্যবহারকারীর দেওয়া",
      sampleIllustrative: "নমুনা / উদাহরণ তথ্য",
      revenueSales: "রাজস্ব ও বিক্রয়",
      monthlySales: "মাসিক বিক্রয়",
      margin: "মুনাফা",
      keyExpenses: "মূল খরচ",
      rent: "ভাড়া",
      salaries: "বেতন",
      marketing: "প্রচার",
      inventory: "মজুত",
      inventoryStatus: "মজুত অবস্থান",
      value: "মূল্য",
      slowMoving: "ধীর বিক্রি",
      businessContext: "ব্যবসার প্রেক্ষাপট",
      avgSpend: "গড় ব্যয়",
      retailFootnote: "শুধু প্রিভিউয়ের জন্য নমুনা খুচরা তথ্য দেওয়া হয়েছে।",
      missingField: "অনুপস্থিত তথ্য",
      uploadedFiles: "আপলোড করা ফাইল এই ব্রাউজার সেশনে যুক্ত আছে; সার্ভারে প্যার্স করা হয়নি।",
      ownerProvided: "সব মূল মান সরাসরি আপনাকে দেওয়া হয়েছিল; মালিক প্রদত্ত অনুমান হিসেবে গণ্য হবে।",
    },
    quality: [
      {
        title: "অনুপস্থিত মান",
        text: "sales_2026.csv-তে ১২টি পণ্য শ্রেণি অনুপস্থিত",
        action: "'অবর্ণিত পোশাক' হিসেবে চিহ্নিত হবে",
      },
      {
        title: "একই প্রবেশ",
        text: "sales_2026.csv-তে ৩টি একই চালান আইডি পাওয়া গেছে",
        action: "মোট হিসাবের পুনরাবৃত্তি সরানো হবে",
      },
      {
        title: "তারিখের বৈধতা",
        text: "বৈধ: ১ জানুয়ারি ২০২৬ - ১৫ ডিসেম্বর ২০২৬ (১১.৫ মাসের তথ্য)",
        action: "",
      },
      {
        title: "কলাম ও ফরম্যাট মিল",
        text: "প্রয়োজনীয় কলাম সফলভাবে মিলেছে (রাজস্ব, খরচ, মজুত, SKU)",
        action: "",
      },
    ],
    uploadAssumptions: [
      'অনুপস্থিত পণ্য শ্রেণিকে "অবর্ণিত পোশাক" ধরুন (রাজস্বের ~১.১% প্রভাব)',
      "রাজস্ব ও মোট মুনাফা হিসাব থেকে ৩টি একীভূত চালান সরান",
      "চতুর্থ ত্রৈমাসিক পূর্বাভাসে সাধারণ মৌসুমি সমন্বয় লাগান",
    ],
    kpis: [
      {
        label: "মাসিক রাজস্ব",
        note: "গত মাসের তুলনায় -৬.২%",
        trendLabel: "গত ৮ মাসে মাসিক রাজস্ব ₹৫.৪ লক্ষ থেকে ₹৪.৮২ লক্ষে কমেছে",
      },
      {
        label: "মোট মুনাফা",
        note: "-২.১% প্রবণতা",
        trendLabel: "গত ৮ মাসে মোট মুনাফা ৩৪% থেকে ৩১.২%-এ কমেছে",
      },
      {
        label: "ধীর বিক্রি মজুত",
        note: "উচ্চ ঝুঁকির সীমা",
        trendLabel: "গত ৮ মাসে ধীর বিক্রি মজুত ১৭% থেকে ২৮.৪%-এ বেড়েছে",
      },
      {
        label: "পূর্বাভাস নির্ভরযোগ্যতা",
        note: "১২ মাসের তথ্যের ভিত্তিতে",
        trendLabel: "গত ৮টি মডেল চালনে নির্ভরযোগ্যতা ৭২-এ পৌঁছেছে",
      },
    ],
    swot: [
      { title: "Strengths", items: ["গড় অর্ডারের মূল্য শক্ত (₹১,৪৫০)", "সপ্তাহান্তে বিশ্বস্ত ক্রেতা"] },
      { title: "Weaknesses", items: ["শীতের পোশাকের ২৮% ধীর বিক্রি", "সপ্তাহের মাঝের ভিড় ১৪% কম"] },
      { title: "Opportunities", items: ["নির্বাচিত ফ্ল্যাশ বান্ডেল ছাড়", "মধ্য-সপ্তাহ ভক্তি প্রচার"] },
      {
        title: "Threats",
        items: ["স্থানীয় প্রতিদ্বন্দ্বীর ডিজিটাল খরচ বাড়ছে", "প্রতিদ্বন্দ্বীর ছাড় প্রচার ১২% বেড়েছে"],
      },
    ],
    recommendations: [
      {
        title: "ধীর বিক্রি পোশাকে লক্ষ্যযুক্ত ছাড় ও বান্ডেল",
        summary: "আনুমানিক ₹১.২ লক্ষ নগদ মুক্ত; ক্লিয়ারেন্স লাইনে ৪% মুনাফা কমে।",
        levels: { Impact: "উচ্চ", Cost: "কম", Effort: "মধ্যম", Risk: "কম" },
      },
      {
        title: "আবণ্টিত বিজ্ঞাপন খরচ থেকে মধ্য-সপ্তাহ ভক্তি প্রচার",
        summary: "পুনরায় কেনা বাড়াতে সাপ্তাহিক বিজ্ঞাপনের ₹৩০,০০০ ভক্তি প্রচারে লাগান।",
        levels: { Impact: "মধ্যম-উচ্চ", Cost: "মধ্যম", Effort: "কম", Risk: "কম-মধ্যম" },
      },
      {
        title: "শীতের পোশাক পুনঃকেনা ও মজুত সীমা সাময়িকভাবে থামান",
        summary: "আনুমানিক ₹১.৪৫ লক্ষ সাশ্রয়; উৎসবের চাহিদা তাড়াতাড়ি এলে জনপ্রিয় পোশাক কমতে পারে।",
        levels: { Impact: "উচ্চ", Cost: "কম", Effort: "কম", Risk: "মধ্যম" },
      },
    ],
    actions: {
      markdown: "বিভাগ খ শীতের পোশাকের ১৮% ছাড় দিন",
      reorder: "বিভাগ খ ও গ-এর শীতের মজুত পুনঃকেনা থামান",
      adspend: "₹৩০,০০০ সাপ্তাহিক বিজ্ঞাপন বাজেট ভক্তি প্রচারে পুনর্বণ্টন করুন",
    },
    impactMetrics: {
      "Repeat Purchase Rate": "পুনঃক্রয় হার",
      "Gross Margin": "মোট মুনাফা",
      "Inventory Turnover": "মজুত ঘূর্ণন",
    },
    followUp: {
      title: "ফলো-আপ v2 - কাজের পর ফল",
      text: "পুনঃক্রয় হার ১৪% - ১৭%, মোট মুনাফা ৩১.২% - ৩২.১%, মজুত ঘূর্ণন ১.৮x - ২.১x।",
    },
  },
  mr: {
    badges: {
      verified: "सत्यापित",
      estimate: "अंदाज",
      assumption: "गृहीतक",
      sample: "नमुना / उदाहरण डेटा",
      userProvided: " वापरकर्त्याने दिलेले",
      low: "कमी",
      medium: "मध्यम",
      high: "उच्च",
      impact: "परिणाम",
      cost: "खर्च",
      effort: "प्रयास",
      risk: "जोखीम",
    },
    scenario: {
      best: "सर्वोत्तम स्थिती",
      expected: "अपेक्षित धोरण",
      downside: "प्रतिकूल धोका",
      expectedRange: "अपेक्षित पट्टा",
      day: "दिवस",
    },
    evidence: {
      retailIntake: "किरकोळ व्यवसाय विवरण",
      businessIntake: "व्यवसाय विवरण",
      conversational: "संवाद पद्धतीने नोंद",
      manualEntry: "स्वहस्ते नोंद",
      metrics: "निर्देशक",
      dataPoints: "माहिती बिंदू",
      sampleData: "नमुना डेटा",
      userInput: "वापरकर्त्याची नोंद",
      userProvided: "वापरकर्त्याने दिलेले",
      sampleIllustrative: "नमुना / उदाहरण डेटा",
      revenueSales: "उत्पन्न व विक्री",
      monthlySales: "मासिक विक्री",
      margin: "नफा मार्जिन",
      keyExpenses: "मुख्य खर्च",
      rent: "भाडे",
      salaries: "पगार",
      marketing: "जाहिरात",
      inventory: "साठा",
      inventoryStatus: "साठा स्थिती",
      value: "मूल्य",
      slowMoving: "हळूहळू विकले जाणारे",
      businessContext: "व्यवसाय संदर्भ",
      avgSpend: "सरासरी खर्च",
      retailFootnote: "फक्त पूर्वावलोकनासाठी नमुना किरकोळ डेटा.",
      missingField: "नसलेली माहिती",
      uploadedFiles:
        "अपलोड केलेल्या संचिका या ब्राउझर सत्रात जोडल्या आहेत; सर्व्हरने त्यांचे पातळीवार विश्लेषण केले नाही.",
      ownerProvided: "सर्व मुख्य मान तुम्हीच दिले आहेत; त्यांना मालक-स्रोत अंदाज मानले जाईल.",
    },
    quality: [
      {
        title: "नसलेली मूल्ये",
        text: "sales_2026.csv मध्ये १२ पंक्तींचा उत्पाद वर्ग नसलेला आहे",
        action: "'अवर्गीकृत वस्त्र' म्हणून चिन्हित केले जाईल",
      },
      {
        title: "दुबार नोंदी",
        text: "sales_2026.csv मध्ये ३ दुबार चलान क्रमांक आढळले",
        action: "एकूणात दुबार नोंदी काढल्या जातील",
      },
      {
        title: "तारीख वैधता",
        text: "वैध: १ जानेवारी 2026 - १५ डिसेंबर 2026 (११.५ महिन्यांचा डेटा)",
        action: "",
      },
      {
        title: "स्तंभ आणि स्वरूप मिलन",
        text: "आवश्यक स्तंभ यशस्वीपणे जुळले (उत्पन्न, खर्च, साठा, SKU)",
        action: "",
      },
    ],
    uploadAssumptions: [
      'नसलेला उत्पाद वर्ग "अवर्गीकृत वस्त्र" मानावा (उत्पन्नावर ~१.१% परिणाम)',
      "उत्पन्न व नफा गणनेतून ३ दुबार चलान क्रमांक काढा",
      "चौथ्या तिमाही अंदाजासाठी सामान्य किरकोळ हंगामी समायोजन लागू करा",
    ],
    kpis: [
      {
        label: "मासिक उत्पन्न",
        note: "मागील महिन्यापेक्षा -६.२%",
        trendLabel: "मागील ८ महिन्यात मासिक उत्पन्न ₹५.४ लाखातून ₹४.८२ लाखांपर्यंत घटले",
      },
      {
        label: "एकूण नफा मार्जिन",
        note: "-२.१% कल",
        trendLabel: "मागील ८ महिन्यात नफा मार्जिन ३४% वरून ३१.२% झाला",
      },
      {
        label: "हळूहळू विकला जाणारा साठा",
        note: "उच्च धोका सीमा",
        trendLabel: "मागील ८ महिन्यात हळू साठा १७% वरून २८.४% झाला",
      },
      {
        label: "अंदाज विश्वासार्हता",
        note: "१२ महिन्यांच्या डेटा वर आधारित",
        trendLabel: "मागील ८ मॉडेल रनमध्ये विश्वासार्हता ७२ पर्यंत वाढली",
      },
    ],
    swot: [
      {
        title: "Strengths",
        items: ["सरासरी ऑर्डर मूल्य मजबूत (सरासरी ₹१,४५०)", "शनिवार-रविवारी नियमित ग्राहक"],
      },
      {
        title: "Weaknesses",
        items: ["हिवाळी साठ्याचा २८% हळू विकला जातो", "मध्य-साप्ताहिक आवागमन १४% कमी"],
      },
      { title: "Opportunities", items: ["निवडक फ्लॅश बंडल सवलत", "मध्य-साप्ताहिक लॉयल्टी प्रचार"] },
      {
        title: "Threats",
        items: ["स्थानिक प्रतिस्पर्ध्यांचा डिजिटल खर्च वाढतो", "प्रतिस्पर्धी सवलत प्रचार १२% वाढले"],
      },
    ],
    recommendations: [
      {
        title: "हळू विकल्या जाणाऱ्या वस्त्रांवर लक्ष्यित सवलत आणि बंडल",
        summary: "अंदाजे ₹१.२ लाख रोख सांडले; क्लियरन्सवर ४% नफा मार्जिन कमी.",
        levels: { Impact: "उच्च", Cost: "कमी", Effort: "मध्यम", Risk: "कमी" },
      },
      {
        title: "पुनर्वाटप केलेल्या जाहिरात खर्चातून मध्य-साप्ताहिक लॉयल्टी प्रचार",
        summary: "पुनरावृत्ती विक्री वाढवण्यासाठी सोमवार-सकाळी जाहिरात खर्च ₹३०,००० पुनर्लक्षण करता येईल.",
        levels: { Impact: "मध्यम-उच्च", Cost: "मध्यम", Effort: "कमी", Risk: "कमी-मध्यम" },
      },
      {
        title: "हिवाळी वस्त्र पुन्हा न मागवणे आणि पुनर्भरण मर्यादा बदलणे",
        summary: "अंदाजे ₹१.४५ लाख बचत; सणासुदीची मागणी लवकर आली तर लोकप्रिय वस्त्रे कमी पडू शकतात.",
        levels: { Impact: "उच्च", Cost: "कमी", Effort: "कमी", Risk: "मध्यम" },
      },
    ],
    actions: {
      markdown: "श्रेणी B हिवाळी वस्त्रावर १८% सवलत लागू करा",
      reorder: "श्रेणी B व C हिवाळी मालाची पुन्हा खरेदी थांबवा",
      adspend: "₹३०,००० मध्य-साप्ताहिक जाहिरात खर्च लॉयल्टी ऑफरमध्ये वापरा",
    },
    impactMetrics: {
      "Repeat Purchase Rate": "पुनर्खरेदी दर",
      "Gross Margin": "एकूण नफा मार्जिन",
      "Inventory Turnover": "साठा आवर्तन",
    },
    followUp: {
      title: "फॉलो-अप v2 - कृतीनंतरचे परिणाम",
      text: "पुनर्खरेदी दर १४% - १७%, एकूण नफा मार्जिन ३१.२% - ३२.१%, साठा आवर्तन १.८x - २.१x.",
    },
  },
  ta: {
    badges: {
      verified: "சரிபார்க்கப்பட்டது",
      estimate: "மதிப்பீடு",
      assumption: "அனுமானம்",
      sample: "மாதிரி / எடுத்துக்காட்டு தரவு",
      userProvided: "பயனர் வழங்கியது",
      low: "குறைவு",
      medium: "நடுத்தர",
      high: "உயர்",
      impact: "தாக்கம்",
      cost: "செலவு",
      effort: "உழைப்பு",
      risk: "இடர்",
    },
    scenario: {
      best: "சிறந்த நிலை",
      expected: "எதிர்பார்க்கப்படும் உத்தி",
      downside: "எதிர்மறை இடர்",
      expectedRange: "எதிர்பார்க்கும் வரம்பு",
      day: "நாள்",
    },
    evidence: {
      retailIntake: "சில்லறை வணிக விவரம்",
      businessIntake: "வணிக விவரம்",
      conversational: "உரையாடல் மூலம் உள்ளீடு",
      manualEntry: "கைமுறை உள்ளீடு",
      metrics: "குறியீடுகள்",
      dataPoints: "தரவு புள்ளிகள்",
      sampleData: "மாதிரி தரவு",
      userInput: "பயனர் உள்ளீடு",
      userProvided: "பயனர் வழங்கியது",
      sampleIllustrative: "மாதிரி / எடுத்துக்காட்டு தரவு",
      revenueSales: "வருவாய் & விற்பனை",
      monthlySales: "மாத விற்பனை",
      margin: "இலாபம்",
      keyExpenses: "முக்கிய செலவுகள்",
      rent: "வாடகை",
      salaries: "சம்பளம்",
      marketing: "விளம்பரம்",
      inventory: "பங்கு",
      inventoryStatus: "பங்கு நிலை",
      value: "மதிப்பு",
      slowMoving: "மெதுவாக விற்கும்",
      businessContext: "வணிகச் சூழல்",
      avgSpend: "சராசரி செலவு",
      retailFootnote: "மாதிரி சில்லறை தரவு முன்னோட்டத்திற்காக மட்டும்.",
      missingField: "விடுபட்ட தகவல்",
      uploadedFiles:
        "பதிவேற்றிய கோப்புகள் இந்த உலாவி அமர்வில் இணைக்கப்பட்டுள்ளன; சேவையகத்தில் வரிசை ஆய்வு செய்யப்படவில்லை.",
      ownerProvided:
        "அனைத்து முக்கிய அளவுகளும் நேரடியாக நீங்கள் வழங்கியவை; உரிமையாளர் அளிப்புகள் எனக் கருதப்படும்.",
    },
    quality: [
      {
        title: "விடுபட்ட மதிப்புகள்",
        text: "sales_2026.csv இல் 12 வரிசைகளில் வகை இல்லை",
        action: "'வகைப்படுத்தாத ஆடை' என குறிக்கப்படும்",
      },
      {
        title: "நகல் பதிவுகள்",
        text: "sales_2026.csv இல் 3 நகல் விலைப்பட்டியல் எண்ண்கள் கண்டறியப்பட்டன",
        action: "மொத்தத்திலிருந்து நகல் நீக்கப்படும்",
      },
      {
        title: "தேதி வரம்பு சரிபார்ப்பு",
        text: "செல்லுபடி: Jan 1, 2026 - Dec 15, 2026 (11.5 மாத தரவு)",
        action: "",
      },
      {
        title: "நெடுவரிசை & வடிவம் பொருத்தம்",
        text: "அனைத்து தேவையான நெடுவரிசைகளும் சரியாகப் பொருந்தின (வருவாய், செலவு, இருப்பு, SKU)",
        action: "",
      },
    ],
    uploadAssumptions: [
      'விடுபட்ட வகையை "வகைப்படுத்தாத ஆடை" எனக் கருதுங்கள் (வருவாயில் ~1.1% தாக்கம்)',
      "வருவாய் மற்றும் இலாப கணக்கிலிருந்து 3 நகல் விலைப்பட்டியல்களைத் தவிர்க்கவும்",
      "காலாண்டு முன்னறிவிப்புக்கு சில்லறை பருவநிலை மாற்றத்தைப் பயன்படுத்துங்கள்",
    ],
    kpis: [
      {
        label: "மாத வருவாய்",
        note: "கடந்த மாதத்திலிருந்து -6.2%",
        trendLabel: "கடைசி 8 மாதங்களில் மாத வருவாய் ₹5.4L முதல் ₹4.82L வரை குறைந்தது",
      },
      {
        label: "மொத்த இலாபம்",
        note: "-2.1% போக்கு",
        trendLabel: "கடைசி 8 மாதங்களில் மொத்த இலாபம் 34%-ல் இருந்து 31.2%-க்கு குறைந்தது",
      },
      {
        label: "மெதுவாக விற்கும் பங்கு",
        note: "உயர் இடர் வரம்பு",
        trendLabel: "கடைசி 8 மாதங்களில் மெதுவாக விற்கும் பங்கு 17%-ல் இருந்து 28.4%-க்கு உயர்ந்தது",
      },
      {
        label: "முன்னறிவிப்பு நம்பகத்தன்மை",
        note: "12 மாத தரவின் அடிப்படையில்",
        trendLabel: "கடைசி 8 மாதிரி ஓட்டங்களில் நம்பகத்தன்மை 72-க்கு உயர்ந்தது",
      },
    ],
    swot: [
      {
        title: "Strengths",
        items: ["சராசரி ஆர்டர் மதிப்பு வலுவானது (₹1,450)", "வார இறுதி வாடிக்கையாளர்கள் நம்பகமானவர்கள்"],
      },
      {
        title: "Weaknesses",
        items: ["28% குளிர்கால பங்கு மெதுவாக விற்கிறது", "வாரநாள் வருகை 14% குறைந்தது"],
      },
      { title: "Opportunities", items: ["குறிப்பிட்ட பண்டல் தள்ளுபடி", "வாரநடு விசுவாச சலுகைகள்"] },
      { title: "Threats", items: ["உள்ளூர் போட்டி டிஜிட்டல் செலவு உயரும்", "போட்டி தள்ளுபடி 12% உயர்ந்தது"] },
    ],
    recommendations: [
      {
        title: "மெதுவாக விற்கும் ஆடைகளுக்கு தள்ளுபடி & பண்டல்",
        summary: "மதிப்பீடு ₹1.2L பணப்புழக்கம் கிடைக்கும்; தள்ளுபடி வரியில் 4% இலாபம் குறையும்.",
        levels: { Impact: "உயர்", Cost: "குறைவு", Effort: "நடுத்தர", Risk: "குறைவு" },
      },
      {
        title: "மாற்றிய விளம்பர தொகையால் வாரநடு விசுவாச சலுகைகள்",
        summary: "மீண்டும் வாங்குவதை அதிகரிக்க வாரநாள் விளம்பர ₹30,000-ஐ தக்கவைப்பு சலுகைக்கு மாற்றவும்.",
        levels: { Impact: "நடுத்தர-உயர்", Cost: "நடுத்தர", Effort: "குறைவு", Risk: "குறைவு-நடுத்தர" },
      },
      {
        title: "குளிர்கால ஆடை மறு ஆர்டர்களை நிறுத்துங்கள்",
        summary: "மதிப்பீடு ₹1.45L சேமிக்கப்படும்; பண்டிகை தேவை முன்பே வந்தால் பிரபல பொருட்கள் குறையலாம்.",
        levels: { Impact: "உயர்", Cost: "குறைவு", Effort: "குறைவு", Risk: "நடுத்தர" },
      },
    ],
    actions: {
      markdown: "வகை B குளிர்கால ஆடைகளில் 18% தள்ளுபடி",
      reorder: "வகை B & C குளிர்கால பங்கு மறு ஆர்டரை நிறுத்துங்கள்",
      adspend: "₹30,000 வாரநாள் விளம்பரத்தை விசுவாச சலுகைக்கு மாற்றுங்கள்",
    },
    impactMetrics: {
      "Repeat Purchase Rate": "மீண்டும்கொள்வதின் விகிதம்",
      "Gross Margin": "மொத்த இலாபம்",
      "Inventory Turnover": "பங்கு சுழற்சி",
    },
    followUp: {
      title: "தொடர் பதிவு v2 - நடவடிக்கைக்குப் பின்",
      text: "மீண்டும் வாங்கும் விகிதம் 14% - 17%, மொத்த இலாபம் 31.2% - 32.1%, பங்கு சுழற்சி 1.8x - 2.1x.",
    },
  },
  te: {
    badges: {
      verified: "ధృవీకరించబడింది",
      estimate: "అంచనా",
      assumption: "ఊహ",
      sample: "మాదిరి / ఉదాహరణ సమాచారం",
      userProvided: "వినియోగదారు అందించినది",
      low: "తక్కువ",
      medium: "మధ్యస్థ",
      high: "అధిక",
      impact: "ప్రభావం",
      cost: "ఖర్చు",
      effort: "శ్రమ",
      risk: "ప్రమాదం",
    },
    scenario: {
      best: "మంచి పరిస్థితి",
      expected: "అంచనా వ్యూహం",
      downside: "ప్రతికూల ప్రమాదం",
      expectedRange: "అంచనా పరిధి",
      day: "రోజు",
    },
    evidence: {
      retailIntake: "రిటైల్ వ్యాపార సమాచారం",
      businessIntake: "వ్యాపార సమాచారం",
      conversational: "సంభాషణ ఆధారిత నమోదు",
      manualEntry: "మాన్యువల్ నమోదు",
      metrics: "సూచికలు",
      dataPoints: "సమాచార బిందువులు",
      sampleData: "మాదిరి సమాచారం",
      userInput: "వినియోగదారు సమాచారం",
      userProvided: "వినియోగదారు అందించినది",
      sampleIllustrative: "మాదిరి / ఉదాహరణ సమాచారం",
      revenueSales: "ఆదాయం & అమ్మకాలు",
      monthlySales: "నెలవారీ అమ్మకాలు",
      margin: "మార్జిన్",
      keyExpenses: "ప్రధాన ఖర్చులు",
      rent: "అద్దె",
      salaries: "జీతాలు",
      marketing: "ప్రచారం",
      inventory: "సరుకు",
      inventoryStatus: "సరుకు స్థితి",
      value: "విలువ",
      slowMoving: "నెమ్మదిగా విక్రయం",
      businessContext: "వ్యాపార నేపథ్యం",
      avgSpend: "సగటు ఖర్చు",
      retailFootnote: "ప్రివ్యూకు మాత్రమే రిటైల్ మాదిరి వివరాలు.",
      missingField: "లేని సమాచారం",
      uploadedFiles: "అప్‌లోడ్ చేసిన ఫైల్లు ఈ బ్రౌజర్ సెషన్లో ఉన్నాయి; సర్వర్ వరుస-స్థాయి పరీక్ష చేయలేదు.",
      ownerProvided: "ముఖ్య గణాంకాలు నేరుగా మీరు ఇచ్చారు; యజమాని అందించిన అంచనాలుగా పరిగణిస్తాము.",
    },
    quality: [
      {
        title: "తప్పిపోయిన విలువలు",
        text: "sales_2026.csvలో 12 పంక్తులకు ఉత్పత్తి వర్గం లేదు",
        action: "'వర్గీకరించని వస్త్రాలు'గా గుర్తిస్తాము",
      },
      {
        title: "నకలి నమోదులు",
        text: "sales_2026.csvలో 3 నకలి ఇన్వాయిస్ IDలు కనుగొనబడ్డాయి",
        action: "మొత్తాల నుండి నకలు తొలగిస్తాము",
      },
      {
        title: "తేదీ వర్తింపు",
        text: "చెల్లుబాటు: Jan 1, 2026 - Dec 15, 2026 (11.5 నెలల సమాచారం)",
        action: "",
      },
      {
        title: "కాలమ్ & ఫార్మాట్ సరిపోలిక",
        text: "అవసర కాలమ్‌లు సరిపోయాయి (ఆదాయం, ఖర్చులు, సరుకు, SKU)",
        action: "",
      },
    ],
    uploadAssumptions: [
      'తప్పిపోయిన ఉత్పత్తి వర్గాన్ని "వర్గీకరించని వస్త్రాలు"గా భావించండి (ఆదాయంలో ~1.1% ప్రభావం)',
      "ఆదాయం మరియు లాభం లెక్కల నుండి 3 నకలి ఇన్వాయిస్ IDలను తీసివేయండి",
      "నాలుగో త్రైమాసిక అంచనాకు సాధారణ రిటైల్ సీజనల్ సర్దుబాటు వర్తించండి",
    ],
    kpis: [
      {
        label: "నెలవారీ ఆదాయం",
        note: "గత నెలతో -6.2%",
        trendLabel: "గత 8 నెలల్లో నెలవారీ ఆదాయం ₹5.4L నుండి ₹4.82Lకు తగ్గింది",
      },
      {
        label: "మొత్తం మార్జిన్",
        note: "-2.1% ప్రవాహం",
        trendLabel: "గత 8 నెలల్లో మొత్తం మార్జిన్ 34% నుండి 31.2%కు తగ్గింది",
      },
      {
        label: "నెమ్మదిగా విక్రయమయ్యే సరుకు",
        note: "అధిక ప్రమాద పరిమితి",
        trendLabel: "గత 8 నెలల్లో నెమ్మది సరుకు 17% నుండి 28.4%కు పెరిగింది",
      },
      {
        label: "అంచనా విశ్వసనీయత",
        note: "12 నెలల డేటా ఆధారంగా",
        trendLabel: "గత 8 మోడల్ పరుగుల్లో విశ్వసనీయత 72కి పెరిగింది",
      },
    ],
    swot: [
      { title: "Strengths", items: ["సగటు ఆర్డర్ విలువ బలంగా ఉంది (₹1,450)", "వారాంతపు నమ్మకమైన కస్టమర్లు"] },
      { title: "Weaknesses", items: ["28% శీతాకాల సరుకు నెమ్మదిగా విక్రయమవుతోంది", "వారమధ్య ట్రాఫిక్ 14% తగ్గింది"] },
      { title: "Opportunities", items: ["లక్ష్యిత ఫ్లాష్ బండిల్ తగ్గింపు", "వారమధ్య లాయల్టీ ప్రోత్సాహాలు"] },
      {
        title: "Threats",
        items: ["స్థానిక పోటీదారుల డిజిటల్ ఖర్చు పెరుగుతోంది", "పోటీదారుల తగ్గింపు ప్రచారాలు 12% పెరిగాయి"],
      },
    ],
    recommendations: [
      {
        title: "నెమ్మదిగా విక్రయమయ్యే వస్త్రాలకు తగ్గింపు & బండిలింగ్",
        summary: "అంచనా ₹1.2L నగదు విడుదల; క్లియరెన్స్ పై 4% మార్జిన్ తగ్గుతుంది.",
        levels: { Impact: "అధిక", Cost: "తక్కువ", Effort: "మధ్యస్థ", Risk: "తక్కువ" },
      },
      {
        title: "పునర్విభజిత ప్రకటన ఖర్చుతో వారమధ్య లాయల్టీ ప్రోత్సాహాలు",
        summary: "పునరావృత కొనుగోళ్లు పెంచడానికి వారమధ్య ప్రకటనలో ₹30,000ను లాయల్టీ ఆఫర్లకు మార్చండి.",
        levels: { Impact: "మధ్యస్థ-అధిక", Cost: "మధ్యస్థ", Effort: "తక్కువ", Risk: "తక్కువ-మధ్యస్థ" },
      },
      {
        title: "శీతాకాల వస్త్రాల తిరిగి కొనుగోలు & పునఃస్థాపన పరిమితులు ఆపండి",
        summary: "అంచనా ₹1.45L ఆదా; పండుగ డిమాండ్ త్వరగా వచ్చినా ముఖ్య వస్తువులు అయిపోవచ్చు.",
        levels: { Impact: "అధిక", Cost: "తక్కువ", Effort: "తక్కువ", Risk: "మధ్యస్థ" },
      },
    ],
    actions: {
      markdown: "వర్గం B శీతాకాల వస్త్రాలకు 18% తగ్గింపు వర్తించండి",
      reorder: "వర్గం B & C శీతాకాల సరుకు తిరిగి కొనుగోలు ఆపండి",
      adspend: "₹30,000 వారమధ్య ప్రకటనను లాయల్టీ ఆఫర్లకు మార్చండి",
    },
    impactMetrics: {
      "Repeat Purchase Rate": "పునరావృత కొనుగోలు రేటు",
      "Gross Margin": "మొత్తం మార్జిన్",
      "Inventory Turnover": "సరుకు చక్రం",
    },
    followUp: {
      title: "ఫాలో-అప్ v2 - చర్య తర్వాత ఫలితం",
      text: "పునరావృత కొనుగోలు రేటు 14% - 17%, మొత్తం మార్జిన్ 31.2% - 32.1%, సరుకు చక్రం 1.8x - 2.1x.",
    },
  },
};

export type ChatAdvisoryCopy = {
  prompts: [string, string, string, string, string];
  diagnosis: [string, string, string];
  actions: [string, string, string];
  specialists: [
    { title: string; text: string },
    { title: string; text: string },
    { title: string; text: string },
  ];
  recommendedAction: string;
  estimate: string;
  followUpPrompt: string;
};

export const CHAT_ADVISORY_COPY: Record<LangCode, ChatAdvisoryCopy> = {
  en: {
    prompts: [
      "Why are weekday sales falling?",
      "Where is my money going?",
      "What should I sell next?",
      "Simulate worst-case scenario",
      "Log Post-Action Results",
    ],
    diagnosis: [
      "High stock of slow-moving items (28% of winter inventory tying up ₹1.45L in capital)",
      "Footfall decline on weekdays (-14% mid-week drop)",
      "Ad spending increased +18% without proportional sales lift",
    ],
    actions: [
      "Targeted Clearance Markdown & Bundling on Slow-Moving Stock (Unlocks Est. ₹1.2L cash flow in 30 days)",
      "Reallocate Weekday Ad Spend to Customer Loyalty Retention Offers",
      "Pause Winter Apparel Reorders & Adjust Stock Replenishment Thresholds",
    ],
    specialists: [
      {
        title: "Market Research",
        text: "Competitor markdown campaigns up 12% locally in apparel.",
      },
      {
        title: "Business Analysis",
        text: "Gross margin down to 31.2% from 34%. Inventory turnover down to 1.8x.",
      },
      {
        title: "Prediction",
        text: "90-day cash flow forecast: +14% recovery with markdown; -6% margin drag if held.",
      },
    ],
    recommendedAction: "Recommended Action",
    estimate: "Estimate",
    followUpPrompt: "Log Post-Action Results",
  },
  hi: {
    prompts: [
      "सप्ताह के मध्य बिक्री क्यों घट रही है?",
      "मेरा पैसा कहां जा रहा है?",
      "अब मुझे क्या बेचना चाहिए?",
      "सबसे खराब स्थिति का अनुमान लगाएं",
      "कार्रवाई के बाद परिणाम दर्ज करें",
    ],
    diagnosis: [
      "धीमी बिकने वाली वस्तुओं का अधिक स्टॉक (28% सर्दी माल में ₹1.45 लाख फंसा)",
      "सप्ताह के मध्य ग्राहक यातायात में -14% कमी",
      "बिक्री वृद्धि के अनुपात में विज्ञापन खर्च +18% बढ़ा",
    ],
    actions: [
      "धीमी बिकने वाले माल पर लक्षित छूट और बंडल (30 दिनों में अनुमानित ₹1.2 लाख नकदी)",
      "सप्ताह के मध्य विज्ञापन खर्च को ग्राहक वफादारी पर लगाएं",
      "सर्दी वस्त्रों की पुनर्खरीद रोकें और भंडार सीमा बदलें",
    ],
    specialists: [
      { title: "बाजार अध्ययन", text: "स्थानीय वस्त्र व्यापार में प्रतिस्पर्धी छूट 12% बढ़ी।" },
      { title: "व्यवसाय विश्लेषण", text: "सकल लाभांश 34% से 31.2% हुआ। माल आवर्तन 1.8x हुआ।" },
      { title: "पूर्वानुमान", text: "90-दिन नकदी प्रवाह: छूट से +14% सुधार; माल रोकने पर -6% लाभांश दबाव।" },
    ],
    recommendedAction: "सुझाई गई कार्रवाई",
    estimate: "अनुमान",
    followUpPrompt: "कार्रवाई के बाद परिणाम दर्ज करें",
  },
  bn: {
    prompts: [
      "সপ্তাহের মধ্যের বিক্রি কমছে কেন?",
      "আমার টাকা কোথায় যাচ্ছে?",
      "এবার কী বিক্রি করা উচিত?",
      "সবচেয়ে খারাপ পরিস্থিতি দেখুন",
      "কাজের পর ফলাফল লিখুন",
    ],
    diagnosis: [
      "ধীর বিক্রি পণ্যের মজুত বেশি (শীতের 28% মজুত ₹১.৪৫ লক্ষ আটকে)",
      "সপ্তাহের মাঝামাঝি ক্রেতা ১৪% কম",
      "বিক্রির সাথে অনুপাতে বিজ্ঞাপন খরচ ১৮% বেড়েছে",
    ],
    actions: [
      "ধীর বিক্রি মজুতের লক্ষ্য ছাড় ও বান্ডেল (৩০ দিনে আনুমানিক ₹১.২ লক্ষ)",
      "সাপ্তাহিক বিজ্ঞাপন খরচ ক্রেতা ভক্তিতে ব্যবহার করুন",
      "শীতের পোশাক পুনঃকেনা থামান ও মজুত সীমা বদলান",
    ],
    specialists: [
      { title: "বাজার অনুসন্ধান", text: "স্থানীয় পোশাক বাজারে প্রতিদ্বন্দ্বীর ছাড় ১২% বেড়েছে।" },
      { title: "ব্যবসা বিশ्लेषণ", text: "মোট মুনাফা ৩৪% থেকে ৩১.২%; মজুত ঘূর্ণন ১.৮x।" },
      { title: "পূর্বাভাস", text: "৯০ দিনের নগদ প্রবাহ ছাড়ে +১৪%; মজুত রাখলে -৬% মুনাফা চাপ।" },
    ],
    recommendedAction: "প্রস্তাবিত পদক্ষেপ",
    estimate: "আনুমানিক",
    followUpPrompt: "কাজের পর ফলাফল লিখুন",
  },
  mr: {
    prompts: [
      "मध्य-साप्ताहिक विक्री कमी होत आहे का?",
      "माझे पैसे कुठे जात आहेत?",
      "पुढे काय विकावे?",
      "सर्वात वाईट परिस्थिती तपासा",
      "कृतीनंतरचे परिणाम नोंदवा",
    ],
    diagnosis: [
      "हळू विकणाऱ्या वस्तूंचा जास्त साठा (हिवाळी साठ्याचा 28% ₹1.45 लाख)",
      "मध्य-साप्ताहिक ग्राहक आवक 14% कमी",
      "विक्रय वाढीस न अनुसरून जाहिरात खर्च 18% वाढला",
    ],
    actions: [
      "हळू साठ्यावर लक्ष्यित सवलत आणि बंडल (30 दिवसांत अंदाजे ₹1.2 लाख)",
      "मध्य-साप्ताहिक जाहिरात खर्च ग्राहक निष्ठेला द्या",
      "हिवाळी वस्त्रांची पुन्हा खरेदी थांबवा आणि साठा मर्यादा बदला",
    ],
    specialists: [
      { title: "बाजार अभ्यास", text: "स्थानिक वस्त्र बाजारातील प्रतिस्पर्धी सवलत 12% वाढली." },
      { title: "व्यवसाय विश्लेषण", text: "एकूण नफा मार्जिन 34% वरून 31.2%; साठा आवर्तन 1.8x." },
      { title: "अंदाज", text: "90-दिवस रोख प्रवाह सवलतीने +14%; साठा धरल्यास -6% नफा घट." },
    ],
    recommendedAction: "सुचवलेली कृती",
    estimate: "अंदाज",
    followUpPrompt: "कृतीनंतरचे परिणाम नोंदवा",
  },
  ta: {
    prompts: [
      "வாரநாள் விற்பனை ஏன் குறைகிறது?",
      "என் பணம் எங்கே செல்கிறது?",
      "அடுத்து என்ன விற்க வேண்டும்?",
      "மிக மோசமான நிலையை ஒப்பிடுங்கள்",
      "நடவடிக்கைக்குப் பின் முடிவைப் பதிவுசெய்யுங்கள்",
    ],
    diagnosis: [
      "மெதுவாக விற்கும் பொருட்களின் அதிக பங்கு (குளிர்கால பங்கின் 28% - ₹1.45L)",
      "வாரநாள் வருகை 14% குறைந்தது",
      "விற்பனை உயர்வுக்கு சமமின்றி விளம்பர செலவு 18% உயர்ந்தது",
    ],
    actions: [
      "மெதுவாக விற்கும் பங்குக்கு தள்ளுபடி மற்றும் பண்டல் (30 நாட்களில் மதிப்பீடு ₹1.2L)",
      "வாரநாள் விளம்பர செலவை வாடிக்கையாளர் விருந்துக்கு மாற்றுங்கள்",
      "குளிர்கால ஆடை மறு ஆர்டரை நிறுத்தி பங்கு நிலையை மாற்றுங்கள்",
    ],
    specialists: [
      { title: "சந்தை ஆய்வு", text: "உள்ளூர் ஆடை வணிகத்தில் போட்டியாளர் தள்ளுபடி 12% உயர்ந்தது." },
      { title: "வணிகப் பகுப்பாய்வு", text: "மொத்த இலாபம் 34%-ல் இருந்து 31.2%; பங்கு சுழற்சி 1.8x." },
      {
        title: "முன்னறிவிப்பு",
        text: "90 நாள் பணப்புழக்கம் தள்ளுபடியில் +14%; பங்கு வைத்தால் -6% இலாப அழுத்தம்.",
      },
    ],
    recommendedAction: "பரிந்துரைக்கப்பட்ட செயல்",
    estimate: "மதிப்பீடு",
    followUpPrompt: "நடவடிக்கைக்குப் பின் முடிவைப் பதிவுசெய்யுங்கள்",
  },
  te: {
    prompts: [
      "వార మధ్య అమ్మకాలు ఎందుకు తగ్గుతున్నాయి?",
      "నా డబ్బు ఎక్కడికి వెళ్తోంది?",
      "తర్వాత ఏం అమ్మాలి?",
      "చెత్త పరిస్థితిని అంచనా వేయండి",
      "చర్య తర్వాత ఫలితాలు నమోదు చేయండి",
    ],
    diagnosis: [
      "నెమ్మదిగా విక్రయమయ్యే సరుకు ఎక్కువ (శీతాకాల సరుకులో 28% - ₹1.45L)",
      "వారమధ్య కస్టమర్ సంఖ్య 14% తగ్గింది",
      "అమ్మకాల పెరుగుదల లేని ప్రకటన ఖర్చు 18% పెరిగింది",
    ],
    actions: [
      "నెమ్మదిగా విక్రయమయ్యే సరుకుపై తగ్గింపు & బండిల్ (30 రోజుల్లో అంచనా ₹1.2L)",
      "వారమధ్య ప్రకటన ఖర్చును కస్టమర్ లాయల్టీకి మార్చండి",
      "శీతాకాల వస్త్రాల తిరిగి కొనుగోలు ఆపి సరుకు పరిమితి మార్చండి",
    ],
    specialists: [
      { title: "మార్కెట్ పరిశోధన", text: "స్థానిక వస్త్ర మార్కెట్లో పోటీదారుల తగ్గింపు 12% పెరిగింది." },
      { title: "వ్యాపార విశ్లేషణ", text: "మొత్తం మార్జిన్ 34% నుంచి 31.2%; సరుకు చక్రం 1.8x." },
      { title: "అంచనా", text: "90 రోజుల నగదు ప్రవాహం తగ్గింపుతో +14%; నిలిపితే -6% మార్జిన్ ప్రభావం." },
    ],
    recommendedAction: "సిఫార్సు చేసిన చర్య",
    estimate: "అంచనా",
    followUpPrompt: "చర్య తర్వాత ఫలితాలు నమోదు చేయండి",
  },
};
