import type { LangCode } from "@/i18n/translations";

export type UploadCopy = {
  // Top bar & mode controls
  activeSessionBadge: string;
  sampleDataBadge: string;
  sampleDataBtn: string;
  workspaceBtn: string;
  sampleBannerText: string;
  clearForm: string;

  // Quick Manual Entry
  enterNumbersTitle: string;
  secRevenue: string;
  secCosts: string;
  secStock: string;
  lblMonthlySales: string;
  hintMonthlySales: string;
  lblGrossMargin: string;
  hintGrossMargin: string;
  infoGrossMargin: string;
  lblRent: string;
  lblStaff: string;
  lblMarketing: string;
  infoMarketing: string;
  lblInventoryCost: string;
  infoInventoryCost: string;
  lblStockValue: string;
  lblSlowStock: string;
  hintSlowStock: string;
  infoSlowStock: string;
  lblTopPriority: string;
  infoTopPriority: string;
  selectOption: string;
  priorityOptions: Record<string, string>;

  // Quick Business Context
  contextTitle: string;
  lblBusinessType: string;
  phBusinessType: string;
  lblAvgSpend: string;
  infoAvgSpend: string;
  lblPaymentMode: string;
  paymentOptions: Record<string, string>;
  lblCurrentGoal: string;
  infoCurrentGoal: string;
  goalOptions: Record<string, string>;

  // Conversational Intake
  convTitle: string;
  convSubtitle: string;
  convCounter: (current: number, total: number) => string;
  convAllAnswered: string;
  convDoneTitle: string;
  convDoneDesc: string;
  convRestart: string;
  convSaveNext: string;
  convQuestions: [string, string, string, string, string];

  // File upload tab
  uploadBoxTitle: string;
  uploadBoxSubtitle: string;
  loadSampleDataset: string;
  pending: string;
  chooseFile: string;
  replace: string;
  uploaded: string;
  remove: string;
  addFileTitle: string;
  addFileHint: string;
  slotTitles: Record<"sales" | "expenses" | "inventory", string>;
  slotHints: Record<"sales" | "expenses" | "inventory", string>;
  qualityTitle: string;
  qualityEmpty: string;
  qualityOwnOnly: string;

  // Step 03 validation footer
  step03Title: string;
  completenessLine: (pct: number, filled: number, total: number) => string;
  consistencyEmpty: string;
  consistencyOk: string;
  consistencyWarn: string;
  assumptionsLine: string;
};

export const UPLOAD_COPY: Record<LangCode, UploadCopy> = {
  en: {
    activeSessionBadge: "Active Session · Retail",
    sampleDataBadge: "Sample / Illustrative Data",
    sampleDataBtn: "Sample Data",
    workspaceBtn: "Workspace",
    sampleBannerText:
      "Sample / Illustrative Data is loaded. Edit any figure directly or clear the form to enter your own numbers.",
    clearForm: "Clear form",

    enterNumbersTitle: "Enter Key Business Numbers",
    secRevenue: "Revenue & Sales",
    secCosts: "Key Costs & Expenses",
    secStock: "Current Stock & Inventory",
    lblMonthlySales: "Monthly Sales / Revenue (₹)",
    hintMonthlySales: "Average monthly turnover",
    lblGrossMargin: "Gross Margin (%)",
    hintGrossMargin: "Selling price minus cost of goods",
    infoGrossMargin:
      "Profit after product cost. E.g., if you sell an item for ₹100 and it costs you ₹60 to buy, your margin is 40%.",
    lblRent: "Rent & Utilities (₹)",
    lblStaff: "Staff / Salaries (₹)",
    lblMarketing: "Marketing & Advertising (₹)",
    infoMarketing:
      "Include all promotional costs: social media ads, local flyers, signs, promotions, and discounts.",
    lblInventoryCost: "Inventory / Purchase Cost (₹)",
    infoInventoryCost:
      "Money spent purchasing new inventory this month, distinct from stock already on shelves.",
    lblStockValue: "Estimated Stock Value (₹)",
    lblSlowStock: "Slow-Moving Inventory (₹)",
    hintSlowStock: "Items sitting for >60 days (e.g., winter stock)",
    infoSlowStock:
      "Value of items sitting on shelves for >60 days without selling. Important for finding dead cash.",
    lblTopPriority: "Top Priority / Concern",
    infoTopPriority: "The primary urgent issue you want AI to help you solve right now.",
    selectOption: "Select an option",
    priorityOptions: {
      "Falling footfall & slow inventory turnover": "Falling footfall & slow inventory turnover",
      "Thin gross margins & rising operating costs": "Thin gross margins & rising operating costs",
      "Working capital crunch from supplier terms": "Working capital crunch from supplier terms",
      "Seasonal demand swings & ad ROI uncertainty": "Seasonal demand swings & ad ROI uncertainty",
    },

    contextTitle: "Quick Business Context",
    lblBusinessType: "Business Type",
    phBusinessType: "e.g., Retail / Clothing Store",
    lblAvgSpend: "Average Customer Spend",
    infoAvgSpend: "Average bill/ticket size per customer visit.",
    lblPaymentMode: "Primary Payment Mode",
    paymentOptions: {
      "UPI / Cash (75%)": "UPI / Cash (75%)",
      "Mostly UPI & Cards (80%)": "Mostly UPI & Cards (80%)",
      "Cash-heavy (60%+)": "Cash-heavy (60%+)",
      "Mixed Online & Storefront": "Mixed Online & Storefront",
    },
    lblCurrentGoal: "Current Goal",
    infoCurrentGoal: "Your primary 30-90 day milestone for the business.",
    goalOptions: {
      "Improve Profit Margin & Clear Stock": "Improve Profit Margin & Clear Stock",
      "Recover Weekday Footfall & Sales": "Recover Weekday Footfall & Sales",
      "Stabilize 90-Day Cash Flow": "Stabilize 90-Day Cash Flow",
      "Prepare for Seasonal Expansion": "Prepare for Seasonal Expansion",
    },

    convTitle: "Conversational Intake",
    convSubtitle: "Answer 5 quick questions - answers sync directly with Quick Manual Entry.",
    convCounter: (c, t) => `Question ${c} of ${t}`,
    convAllAnswered: "5 of 5 answered",
    convDoneTitle: "All 5 intake questions captured.",
    convDoneDesc:
      "Review the Step 03 Data Quality & Validation Check below or switch to Option 1 to fine-tune any figure.",
    convRestart: "Restart questions",
    convSaveNext: "Save & Next",
    convQuestions: [
      "Roughly how much does your business sell in an average month (in ₹)?",
      "What is your typical gross margin percentage after product cost?",
      "What do rent and utilities cost you each month (in ₹)?",
      "About how much money is currently tied up in slow-moving stock (>60 days)?",
      "What feels like the single biggest challenge you want to solve first?",
    ],

    uploadBoxTitle: "Upload Business Datasets (Optional)",
    uploadBoxSubtitle:
      "Drop CSV, XLSX, PDF, or ZIP exports to supplement your manual intake figures.",
    loadSampleDataset: "Load Sample Clothing Store Dataset",
    pending: "Pending",
    chooseFile: "Choose File",
    replace: "Replace",
    uploaded: "Uploaded",
    remove: "Remove",
    addFileTitle: "+ Add File / Upload",
    addFileHint: "Drop CSV, XLSX, PDF or browse",
    slotTitles: {
      sales: "Sales Reports",
      expenses: "Expenses & Financials",
      inventory: "Stock & Inventory",
    },
    slotHints: {
      sales: "Invoices or daily sales",
      expenses: "Rent, salaries, ads, supplies",
      inventory: "Items, quantities, purchase dates",
    },
    qualityTitle: "Automated Data Quality Check · Data & Validation Agent",
    qualityEmpty: "Load the sample dataset or add your files to see the quality report.",
    qualityOwnOnly:
      "Your files are attached. The automated check currently runs on the sample dataset only - load it to see the report.",

    step03Title: "Step 03 Data Quality & Validation Check",
    completenessLine: (pct, filled, total) =>
      `Data completeness: ${pct}% (${filled}/${total} essential metrics entered)`,
    consistencyEmpty:
      "Consistency check: Enter your sales and cost figures (or click Sample Data) to validate margin.",
    consistencyOk:
      "Consistency check: Revenue exceeds operating costs; realistic retail margin detected.",
    consistencyWarn:
      "Consistency check: Operating costs exceed entered revenue; review figures before forecasting.",
    assumptionsLine: "Estimated assumptions labeled where exact figures are approximate.",
  },
  hi: {
    activeSessionBadge: "सक्रिय सत्र · खुदरा",
    sampleDataBadge: "नमूना / उदाहरणात्मक आंकड़े",
    sampleDataBtn: "नमूना आंकड़े",
    workspaceBtn: "कार्यक्षेत्र",
    sampleBannerText:
      "नमूना आंकड़े भरे हुए हैं। किसी भी संख्या को सीधे बदलें या अपने आंकड़े भरने के लिए प्रपत्र साफ करें।",
    clearForm: "प्रपत्र साफ करें",

    enterNumbersTitle: "मुख्य व्यावसायिक संख्याएं दर्ज करें",
    secRevenue: "राजस्व एवं बिक्री",
    secCosts: "मुख्य लागत एवं खर्च",
    secStock: "वर्तमान स्टॉक एवं भंडार",
    lblMonthlySales: "मासिक बिक्री / राजस्व (₹)",
    hintMonthlySales: "औसत मासिक कारोबार",
    lblGrossMargin: "सकल लाभ प्रतिशत (%)",
    hintGrossMargin: "विक्रय मूल्य घटा वस्तु लागत",
    infoGrossMargin: "वस्तु लागत के बाद का लाभ। जैसे 100 रुपये की बिक्री और 60 रुपये लागत पर 40%।",
    lblRent: "किराया एवं उपयोगिता (₹)",
    lblStaff: "कर्मचारी / वेतन (₹)",
    lblMarketing: "विपणन एवं विज्ञापन (₹)",
    infoMarketing: "सभी प्रचार खर्च शामिल करें: विज्ञापन, पर्चे, बोर्ड और छूट।",
    lblInventoryCost: "भंडार / खरीद लागत (₹)",
    infoInventoryCost: "इस माह नया माल खरीदने पर खर्च की गई राशि।",
    lblStockValue: "अनुमानित स्टॉक मूल्य (₹)",
    lblSlowStock: "धीमी बिक्री वाला भंडार (₹)",
    hintSlowStock: "60 दिन से अधिक रुका माल",
    infoSlowStock: "60 दिन से अधिक समय से न बिका हुआ माल।",
    lblTopPriority: "मुख्य प्राथमिकता / चिंता",
    infoTopPriority: "वह सबसे जरूरी समस्या जिसे आप अभी हल करना चाहते हैं।",
    selectOption: "एक विकल्प चुनें",
    priorityOptions: {
      "Falling footfall & slow inventory turnover": "घटती ग्राहक संख्या व धीमी स्टॉक बिक्री",
      "Thin gross margins & rising operating costs": "कम लाभ दर व बढ़ते संचालन खर्च",
      "Working capital crunch from supplier terms": "आपूर्तिकर्ता शर्तों से नकदी की तंगी",
      "Seasonal demand swings & ad ROI uncertainty": "मौसमी मांग में उतार-चढ़ाव व प्रचार अनिश्चितता",
    },

    contextTitle: "त्वरित व्यवसाय संदर्भ",
    lblBusinessType: "व्यवसाय का प्रकार",
    phBusinessType: "जैसे: खुदरा / वस्त्र दुकान",
    lblAvgSpend: "औसत ग्राहक खर्च",
    infoAvgSpend: "प्रति ग्राहक औसत बिल राशि।",
    lblPaymentMode: "मुख्य भुगतान माध्यम",
    paymentOptions: {
      "UPI / Cash (75%)": "डिजिटल भुगतान / नकद (75%)",
      "Mostly UPI & Cards (80%)": "अधिकतर डिजिटल व कार्ड (80%)",
      "Cash-heavy (60%+)": "अधिकतर नकद (60%+)",
      "Mixed Online & Storefront": "मिश्रित ऑनलाइन व दुकान",
    },
    lblCurrentGoal: "वर्तमान लक्ष्य",
    infoCurrentGoal: "अगले 30-90 दिनों का मुख्य लक्ष्य।",
    goalOptions: {
      "Improve Profit Margin & Clear Stock": "लाभ दर सुधारें व पुराना स्टॉक निकालें",
      "Recover Weekday Footfall & Sales": "कार्यदिवस ग्राहक संख्या व बिक्री बढ़ाएं",
      "Stabilize 90-Day Cash Flow": "90-दिन नकदी प्रवाह स्थिर करें",
      "Prepare for Seasonal Expansion": "मौसमी विस्तार की तैयारी करें",
    },

    convTitle: "संवाद द्वारा प्रविष्टि",
    convSubtitle: "5 आसान प्रश्नों के उत्तर दें - उत्तर तुरंत प्रपत्र से जुड़ जाते हैं।",
    convCounter: (c, t) => `प्रश्न ${c} / ${t}`,
    convAllAnswered: "5 में से 5 उत्तरित",
    convDoneTitle: "सभी 5 प्रश्न दर्ज हो गए हैं।",
    convDoneDesc: "नीचे चरण 03 गुणवत्ता जांच देखें या बदलाव के लिए विकल्प 1 पर जाएं।",
    convRestart: "प्रश्न पुनः शुरू करें",
    convSaveNext: "सहेजें व आगे बढ़ें",
    convQuestions: [
      "औसतन एक महीने में आपके व्यवसाय की लगभग कितनी बिक्री होती है (₹ में)?",
      "वस्तु लागत के बाद आपका सामान्य सकल लाभ प्रतिशत कितना है?",
      "हर महीने किराया और उपयोगिता पर कितना खर्च होता है (₹ में)?",
      "लगभग कितनी राशि 60 दिनों से अधिक रुके माल में फंसी है?",
      "सबसे बड़ी चुनौती कौन-सी है जिसे आप पहले हल करना चाहते हैं?",
    ],

    uploadBoxTitle: "व्यावसायिक संचिकाएं संलग्न करें (वैकल्पिक)",
    uploadBoxSubtitle: "अपनी संख्याओं को पूरा करने के लिए CSV, XLSX, PDF या ZIP संचिका जोड़ें।",
    loadSampleDataset: "नमूना वस्त्र भंडार आंकड़े भरें",
    pending: "प्रतीक्षारत",
    chooseFile: "संचिका चुनें",
    replace: "बदलें",
    uploaded: "संलग्न",
    remove: "हटाएं",
    addFileTitle: "+ संचिका जोड़ें",
    addFileHint: "CSV, XLSX, PDF छोड़ें या चुनें",
    slotTitles: {
      sales: "बिक्री विवरण",
      expenses: "खर्च एवं वित्तीय लेखे",
      inventory: "स्टॉक एवं भंडार",
    },
    slotHints: {
      sales: "बीजक या दैनिक बिक्री",
      expenses: "किराया, वेतन, विज्ञापन, सामग्री",
      inventory: "वस्तुएं, मात्रा, खरीद तिथियां",
    },
    qualityTitle: "स्वचालित गुणवत्ता जांच · आंकड़ा एवं जांच विभाग",
    qualityEmpty: "गुणवत्ता प्रतिवेदन देखने के लिए नमूना आंकड़े भरें या संचिका जोड़ें।",
    qualityOwnOnly: "आपकी संचिकाएं जुड़ गई हैं। स्वचालित जांच अभी केवल नमूना आंकड़ों पर चलती है।",

    step03Title: "चरण 03 आंकड़ा गुणवत्ता एवं सत्यापन जांच",
    completenessLine: (pct, filled, total) =>
      `आंकड़ा पूर्णता: ${pct}% (${filled}/${total} मुख्य मान दर्ज)`,
    consistencyEmpty: "संगतता जांच: मार्जिन जांचने के लिए बिक्री और लागत भरें या नमूना आंकड़े चुनें।",
    consistencyOk: "संगतता जांच: राजस्व संचालन खर्च से अधिक है; व्यावहारिक लाभ दर पाई गई।",
    consistencyWarn: "संगतता जांच: संचालन खर्च राजस्व से अधिक है; अनुमान से पहले जांचें।",
    assumptionsLine: "जहां सटीक मान अनुमानित हैं वहां मान्यताएं स्पष्ट रूप से चिह्नित हैं।",
  },
  bn: {
    activeSessionBadge: "সক্রিয় সেশন · খুচরা",
    sampleDataBadge: "নমুনা / উদাহরণ তথ্য",
    sampleDataBtn: "নমুনা তথ্য",
    workspaceBtn: "কর্মক্ষেত্র",
    sampleBannerText: "নমুনা তথ্য লোড করা আছে। যেকোনো সংখ্যা বদলান বা ফর্ম পরিষ্কার করুন।",
    clearForm: "ফর্ম পরিষ্কার",
    enterNumbersTitle: "মূল ব্যবসায়িক সংখ্যা লিখুন",
    secRevenue: "আয় ও বিক্রয়",
    secCosts: "মূল ব্যয় ও খরচ",
    secStock: "বর্তমান মজুদ",
    lblMonthlySales: "মাসিক বিক্রয় / আয় (₹)",
    hintMonthlySales: "গড় মাসিক লেনদেন",
    lblGrossMargin: "মোট মুনাফা (%)",
    hintGrossMargin: "বিক্রয়মূল্য বিয়োগ ক্রয়মূল্য",
    infoGrossMargin: "পণ্য ব্যয়ের পরে মুনাফা।",
    lblRent: "ভাড়া ও পরিষেবা (₹)",
    lblStaff: "কর্মী / বেতন (₹)",
    lblMarketing: "বিপণন ও বিজ্ঞাপন (₹)",
    infoMarketing: "সব প্রচারমূলক ব্যয় অন্তর্ভুক্ত করুন।",
    lblInventoryCost: "মজুদ / ক্রয় ব্যয় (₹)",
    infoInventoryCost: "এই মাসে নতুন পণ্য কেনার ব্যয়।",
    lblStockValue: "আনুমানিক মজুদের মূল্য (₹)",
    lblSlowStock: "ধীরগতির মজুদ (₹)",
    hintSlowStock: "৬০ দিনের বেশি পড়ে থাকা পণ্য",
    infoSlowStock: "৬০ দিনের বেশি অবিক্রীত মজুদের মূল্য।",
    lblTopPriority: "প্রধান অগ্রাধিকার / উদ্বেগ",
    infoTopPriority: "যে জরুরি সমস্যাটি এখন সমাধান করতে চান।",
    selectOption: "একটি নির্বাচন করুন",
    priorityOptions: {
      "Falling footfall & slow inventory turnover": "কম ক্রেতা ও ধীর মজুদ বিক্রি",
      "Thin gross margins & rising operating costs": "কম মুনাফা ও বাড়তি খরচ",
      "Working capital crunch from supplier terms": "সরবরাহকারী শর্তে নগদ সংকট",
      "Seasonal demand swings & ad ROI uncertainty": "মৌসুমি চাহিদার ওঠানামা",
    },
    contextTitle: "দ্রুত ব্যবসায়িক প্রসঙ্গ",
    lblBusinessType: "ব্যবসার ধরন",
    phBusinessType: "যেমন: খুচরা / পোশাক দোকান",
    lblAvgSpend: "গড় গ্রাহক ব্যয়",
    infoAvgSpend: "প্রতি গ্রাহকের গড় বিল।",
    lblPaymentMode: "প্রধান পরিশোধ পদ্ধতি",
    paymentOptions: {
      "UPI / Cash (75%)": "ডিজিটাল / নগদ (৭৫%)",
      "Mostly UPI & Cards (80%)": "মূলত ডিজিটাল ও কার্ড (৮০%)",
      "Cash-heavy (60%+)": "মূলত নগদ (৬০%+)",
      "Mixed Online & Storefront": "মিশ্র অনলাইন ও দোকান",
    },
    lblCurrentGoal: "বর্তমান লক্ষ্য",
    infoCurrentGoal: "পরবর্তী ৩০-৯০ দিনের মূল লক্ষ্য।",
    goalOptions: {
      "Improve Profit Margin & Clear Stock": "মুনাফা বাড়ানো ও মজুদ বিক্রি",
      "Recover Weekday Footfall & Sales": "সপ্তাহের দিনের বিক্রি বাড়ানো",
      "Stabilize 90-Day Cash Flow": "৯০ দিনের নগদ প্রবাহ স্থিতিশীল করা",
      "Prepare for Seasonal Expansion": "মৌসুমি সম্প্রসারণের প্রস্তুতি",
    },
    convTitle: "কথোপকথনে তথ্য দিন",
    convSubtitle: "৫টি সহজ প্রশ্নের উত্তর দিন - উত্তর স্বয়ংক্রিয়ভাবে ফর্মে যুক্ত হবে।",
    convCounter: (c, t) => `প্রশ্ন ${c} / ${t}`,
    convAllAnswered: "৫টির মধ্যে ৫টি উত্তরিত",
    convDoneTitle: "৫টি প্রশ্নের উত্তর সংরক্ষিত হয়েছে।",
    convDoneDesc: "নিচে ধাপ ০৩ মান যাচাই দেখুন বা বিকল্প ১-এ গিয়ে পরিবর্তন করুন।",
    convRestart: "আবার শুরু করুন",
    convSaveNext: "সংরক্ষণ ও পরবর্তী",
    convQuestions: [
      "গড়ে মাসে আপনার বিক্রয় কত (₹)?",
      "পণ্য ব্যয়ের পর আপনার মোট মুনাফা হার কত (%)?",
      "প্রতি মাসে ভাড়া ও পরিষেবা ব্যয় কত (₹)?",
      "৬০ দিনের বেশি অবিক্রীত মজুদে কত টাকা আটকে আছে?",
      "কোন সমস্যাটি আপনি সবার আগে সমাধান করতে চান?",
    ],
    uploadBoxTitle: "ব্যবসায়িক নথি যোগ করুন (ঐচ্ছিক)",
    uploadBoxSubtitle: "CSV, XLSX, PDF বা ZIP নথি যোগ করুন।",
    loadSampleDataset: "নমুনা পোশাক দোকানের তথ্য লোড করুন",
    pending: "অপেক্ষমান",
    chooseFile: "নথি বাছুন",
    replace: "বদলান",
    uploaded: "যুক্ত হয়েছে",
    remove: "মুছুন",
    addFileTitle: "+ নথি যোগ করুন",
    addFileHint: "CSV, XLSX, PDF দিন বা বাছুন",
    slotTitles: {
      sales: "বিক্রয় প্রতিবেদন",
      expenses: "ব্যয় ও আর্থিক হিসাব",
      inventory: "মজুদ তালিকা",
    },
    slotHints: {
      sales: "রসিদ বা দৈনিক বিক্রয়",
      expenses: "ভাড়া, বেতন, বিজ্ঞাপন",
      inventory: "পণ্য, পরিমাণ, তারিখ",
    },
    qualityTitle: "স্বয়ংক্রিয় মান যাচাই · তথ্য ও যাচাই বিভাগ",
    qualityEmpty: "প্রতিবেদন দেখতে নমুনা তথ্য লোড করুন বা নথি যোগ করুন।",
    qualityOwnOnly: "আপনার নথি যুক্ত হয়েছে। স্বয়ংক্রিয় যাচাই এখন নমুনা তথ্যে চলে।",
    step03Title: "ধাপ ০৩ তথ্যের মান ও যাচাইকরণ",
    completenessLine: (pct, filled, total) =>
      `তথ্যের সম্পূর্ণতা: ${pct}% (${filled}/${total} মূল মান দেওয়া হয়েছে)`,
    consistencyEmpty: "সঙ্গতি যাচাই: বিক্রয় ও ব্যয় লিখুন অথবা নমুনা তথ্য নির্বাচন করুন।",
    consistencyOk: "সঙ্গতি যাচাই: আয় পরিচালনা ব্যয়ের চেয়ে বেশি।",
    consistencyWarn: "সঙ্গতি যাচাই: ব্যয় আয়ের চেয়ে বেশি; পূর্বাভাসের আগে পরীক্ষা করুন।",
    assumptionsLine: "আনুমানিক মানের ক্ষেত্রে অনুমানগুলো স্পষ্টভাবে চিহ্নিত।",
  },
  mr: {
    activeSessionBadge: "सक्रिय सत्र · किरकोळ",
    sampleDataBadge: "नमुना माहिती",
    sampleDataBtn: "नमुना माहिती",
    workspaceBtn: "कार्यक्षेत्र",
    sampleBannerText: "नमुना माहिती भरली आहे. कोणतेही आकडे बदला किंवा अर्ज रिकामा करा.",
    clearForm: "अर्ज रिकामा करा",
    enterNumbersTitle: "मुख्य व्यावसायिक आकडे भरा",
    secRevenue: "महसूल व विक्री",
    secCosts: "मुख्य खर्च",
    secStock: "सध्याचा साठा",
    lblMonthlySales: "मासिक विक्री / महसूल (₹)",
    hintMonthlySales: "सरासरी मासिक उलाढाल",
    lblGrossMargin: "ढोबळ नफा (%)",
    hintGrossMargin: "विक्री किंमत वजा खरेदी किंमत",
    infoGrossMargin: "खर्च वजा जाता उरणारा नफा.",
    lblRent: "भाडे व सेवा (₹)",
    lblStaff: "कर्मचारी / पगार (₹)",
    lblMarketing: "जाहिरात व विपणन (₹)",
    infoMarketing: "सर्व जाहिरात खर्च समाविष्ट करा.",
    lblInventoryCost: "साठा / खरेदी खर्च (₹)",
    infoInventoryCost: "नवीन माल खरेदीसाठी केलेला खर्च.",
    lblStockValue: "अंदाजित साठा मूल्य (₹)",
    lblSlowStock: "कमी विक्रीचा साठा (₹)",
    hintSlowStock: "६० दिवसांहून अधिक पडून असलेला माल",
    infoSlowStock: "६० दिवसांहून अधिक काळ न विकलेला माल.",
    lblTopPriority: "मुख्य प्राधान्य / चिंता",
    infoTopPriority: "लवकर सोडवायची मुख्य अडचण.",
    selectOption: "पर्याय निवडा",
    priorityOptions: {
      "Falling footfall & slow inventory turnover": "कमी ग्राहक व धीमी विक्री",
      "Thin gross margins & rising operating costs": "कमी नफा व वाढता खर्च",
      "Working capital crunch from supplier terms": "पुरवठादार अटींमुळे रोकड टंचाई",
      "Seasonal demand swings & ad ROI uncertainty": "हंगामी मागणीतील चढ-उतार",
    },
    contextTitle: "त्वरित व्यवसाय संदर्भ",
    lblBusinessType: "व्यवसायाचा प्रकार",
    phBusinessType: "उदा. किरकोळ / कपड्यांचे दुकान",
    lblAvgSpend: "सरासरी ग्राहक खर्च",
    infoAvgSpend: "प्रति ग्राहक सरासरी बिल.",
    lblPaymentMode: "मुख्य देयक पद्धत",
    paymentOptions: {
      "UPI / Cash (75%)": "डिजिटल / रोख (७५%)",
      "Mostly UPI & Cards (80%)": "मुख्यतः डिजिटल व कार्ड (८०%)",
      "Cash-heavy (60%+)": "मुख्यतः रोख (६०%+)",
      "Mixed Online & Storefront": "मिश्र ऑनलाइन व दुकान",
    },
    lblCurrentGoal: "सध्याचे ध्येय",
    infoCurrentGoal: "पुढील ३०-९० दिवसांचे उद्दिष्ट.",
    goalOptions: {
      "Improve Profit Margin & Clear Stock": "नफा सुधारणे व साठा विक्री",
      "Recover Weekday Footfall & Sales": "कामकाजी दिवसांची विक्री वाढवणे",
      "Stabilize 90-Day Cash Flow": "९० दिवसांचा रोख प्रवाह स्थिर ठेवणे",
      "Prepare for Seasonal Expansion": "हंगामी विस्ताराची तयारी",
    },
    convTitle: "संवादातून माहिती",
    convSubtitle: "५ सोप्या प्रश्नांची उत्तरे द्या - उत्तरे अर्जात आपोआप जोडली जातात.",
    convCounter: (c, t) => `प्रश्न ${c} / ${t}`,
    convAllAnswered: "५ पैकी ५ उत्तरे पूर्ण",
    convDoneTitle: "सर्व ५ प्रश्न जतन झाले आहेत.",
    convDoneDesc: "खाली टप्पा ०३ दर्जा तपासणी पहा किंवा पर्याय १ मध्ये बदला.",
    convRestart: "पुन्हा सुरू करा",
    convSaveNext: "जतन करा व पुढे",
    convQuestions: [
      "तुमची सरासरी मासिक विक्री किती आहे (₹)?",
      "माल खर्चानंतर ढोबळ नफा किती टक्के आहे?",
      "भाडे व सेवांचा मासिक खर्च किती आहे (₹)?",
      "६० दिवसांहून अधिक पडून असलेल्या मालात किती रक्कम अडकली आहे?",
      "सगळ्यात आधी कोणती समस्या सोडवायची आहे?",
    ],
    uploadBoxTitle: "व्यावसायिक धारिका जोडा (ऐच्छिक)",
    uploadBoxSubtitle: "CSV, XLSX, PDF किंवा ZIP धारिका जोडा.",
    loadSampleDataset: "नमुना कपडे दुकान माहिती भरा",
    pending: "प्रलंबित",
    chooseFile: "धारिका निवडा",
    replace: "बदला",
    uploaded: "जोडली",
    remove: "काढा",
    addFileTitle: "+ धारिका जोडा",
    addFileHint: "CSV, XLSX, PDF सोडा किंवा निवडा",
    slotTitles: { sales: "विक्री अहवाल", expenses: "खर्च व हिशोब", inventory: "साठा तपशील" },
    slotHints: {
      sales: "बिले किंवा दैनंदिन विक्री",
      expenses: "भाडे, पगार, जाहिरात",
      inventory: "वस्तू, संख्या, तारीख",
    },
    qualityTitle: "स्वयंचलित दर्जा तपासणी · माहिती व तपासणी विभाग",
    qualityEmpty: "अहवाल पाहण्यासाठी नमुना माहिती भरा किंवा धारिका जोडा.",
    qualityOwnOnly: "तुमच्या धारिका जोडल्या आहेत. तपासणी सध्या नमुना माहितीवर चालते.",
    step03Title: "टप्पा ०३ माहिती दर्जा व पडताळणी तपासणी",
    completenessLine: (pct, filled, total) =>
      `माहिती पूर्णता: ${pct}% (${filled}/${total} मुख्य आकडे नोंदवले)`,
    consistencyEmpty: "सुसंगती तपासणी: विक्री व खर्च भरा किंवा नमुना माहिती निवडा.",
    consistencyOk: "सुसंगती तपासणी: महसूल खर्चापेक्षा जास्त आहे.",
    consistencyWarn: "सुसंगती तपासणी: खर्च महसुलापेक्षा जास्त आहे; अंदाजापूर्वी तपासा.",
    assumptionsLine: "अंदाजित मूल्यांसाठी गृहीतके स्पष्टपणे नमूद आहेत.",
  },
  ta: {
    activeSessionBadge: "செயல் அமர்வு · சில்லறை",
    sampleDataBadge: "மாதிரி தரவு",
    sampleDataBtn: "மாதிரி தரவு",
    workspaceBtn: "பணித்தளம்",
    sampleBannerText: "மாதிரி தரவு நிரப்பப்பட்டுள்ளது. மாற்றலாம் அல்லது படிவத்தை அழிக்கலாம்.",
    clearForm: "படிவம் அழி",
    enterNumbersTitle: "முக்கிய வணிக எண்களை உள்ளிடவும்",
    secRevenue: "வருவாய் & விற்பனை",
    secCosts: "முக்கிய செலவுகள்",
    secStock: "தற்போதைய இருப்பு",
    lblMonthlySales: "மாதாந்திர விற்பனை (₹)",
    hintMonthlySales: "சராசரி மாத விற்பனை",
    lblGrossMargin: "மொத்த லாபம் (%)",
    hintGrossMargin: "விற்பனை விலை கழித்தல் அடக்க விலை",
    infoGrossMargin: "அடக்க செலவுக்குப் பின் லாபம்.",
    lblRent: "வாடகை & சேவைகள் (₹)",
    lblStaff: "ஊழியர் / சம்பளம் (₹)",
    lblMarketing: "விளம்பரம் & சந்தைப்படுத்தல் (₹)",
    infoMarketing: "அனைத்து விளம்பர செலவுகளும்.",
    lblInventoryCost: "கொள்முதல் செலவு (₹)",
    infoInventoryCost: "புதிய சரக்கு வாங்க செலவிட்ட தொகை.",
    lblStockValue: "மதிப்பிடப்பட்ட இருப்பு மதிப்பு (₹)",
    lblSlowStock: "மெதுவாக விற்கும் இருப்பு (₹)",
    hintSlowStock: "60 நாட்களுக்கு மேல் உள்ளவை",
    infoSlowStock: "60 நாட்களுக்கு மேல் விற்காத இருப்பு மதிப்பு.",
    lblTopPriority: "முக்கிய முன்னுரிமை / சிக்கல்",
    infoTopPriority: "உடனடியாகத் தீர்க்க வேண்டிய சிக்கல்.",
    selectOption: "ஒன்றைத் தேர்ந்தெடுக்கவும்",
    priorityOptions: {
      "Falling footfall & slow inventory turnover": "குறையும் வாடிக்கையாளர் & மெதுவான விற்பனை",
      "Thin gross margins & rising operating costs": "குறைந்த லாபம் & அதிகரிக்கும் செலவு",
      "Working capital crunch from supplier terms": "பணப்புழக்க நெருக்கடி",
      "Seasonal demand swings & ad ROI uncertainty": "பருவகால தேவை மாற்றம்",
    },
    contextTitle: "விரைவு வணிக விவரம்",
    lblBusinessType: "வணிக வகை",
    phBusinessType: "எ.கா. சில்லறை / ஆடைக் கடை",
    lblAvgSpend: "சராசரி வாடிக்கையாளர் செலவு",
    infoAvgSpend: "ஒரு வருகைக்குச் சராசரி பில் தொகை.",
    lblPaymentMode: "முக்கிய கட்டண முறை",
    paymentOptions: {
      "UPI / Cash (75%)": "டிஜிட்டல் / ரொக்கம் (75%)",
      "Mostly UPI & Cards (80%)": "டிஜிட்டல் & அட்டை (80%)",
      "Cash-heavy (60%+)": "அதிக ரொக்கம் (60%+)",
      "Mixed Online & Storefront": "இணையம் & நேரடி கலப்பு",
    },
    lblCurrentGoal: "தற்போதைய இலக்கு",
    infoCurrentGoal: "அடுத்த 30-90 நாள் இலக்கு.",
    goalOptions: {
      "Improve Profit Margin & Clear Stock": "லாப உயர்வு & இருப்பு விற்பனை",
      "Recover Weekday Footfall & Sales": "விற்பனை மற்றும் வருகை உயர்வு",
      "Stabilize 90-Day Cash Flow": "90 நாள் பணப்புழக்க நிலைத்தன்மை",
      "Prepare for Seasonal Expansion": "பருவகால விரிவாக்கத் தயார்நிலை",
    },
    convTitle: "உரையாடல் பதிவு",
    convSubtitle: "5 எளிய கேள்விகளுக்கு பதிலளிக்கவும்.",
    convCounter: (c, t) => `கேள்வி ${c} / ${t}`,
    convAllAnswered: "5-ல் 5 பதில்",
    convDoneTitle: "அனைத்து 5 கேள்விகளும் சேமிக்கப்பட்டன.",
    convDoneDesc: "படி 03 சரிபார்ப்பைப் பார்க்கவும் அல்லது விருப்பம் 1-இல் திருத்தவும்.",
    convRestart: "மீண்டும் தொடங்கு",
    convSaveNext: "சேமி & அடுத்து",
    convQuestions: [
      "சராசரி மாத விற்பனை எவ்வளவு (₹)?",
      "பொருள் செலவுக்குப் பின் லாப சதவீதம் என்ன?",
      "மாத வாடகை & சேவை செலவு எவ்வளவு (₹)?",
      "60 நாட்களுக்கு மேல் விற்காத இருப்பில் எவ்வளவு தொகை உள்ளது?",
      "முதலில் தீர்க்க விரும்பும் முக்கிய சிக்கல் எது?",
    ],
    uploadBoxTitle: "வணிக கோப்புகள் சேர்க்க (விருப்பத்தேர்வு)",
    uploadBoxSubtitle: "CSV, XLSX, PDF அல்லது ZIP கோப்புகளை இணைக்கவும்.",
    loadSampleDataset: "மாதிரி ஆடைக் கடை தரவை ஏற்று",
    pending: "நிலுவையில்",
    chooseFile: "கோப்பைத் தேர்",
    replace: "மாற்று",
    uploaded: "இணைந்தது",
    remove: "நீக்கு",
    addFileTitle: "+ கோப்பு சேர்க்க",
    addFileHint: "CSV, XLSX, PDF அல்லது தேடு",
    slotTitles: { sales: "விற்பனை அறிக்கை", expenses: "செலவு கணக்கு", inventory: "இருப்பு பட்டியல்" },
    slotHints: {
      sales: "ரசீது அல்லது தினசரி விற்பனை",
      expenses: "வாடகை, சம்பளம், விளம்பரம்",
      inventory: "பொருள், அளவு, தேதி",
    },
    qualityTitle: "தானியங்கி தரச் சரிபார்ப்பு · தரவு மற்றும் சரிபார்ப்பு",
    qualityEmpty: "அறிக்கையைப் பார்க்க மாதிரி தரவை ஏற்றவும்.",
    qualityOwnOnly: "உங்கள் கோப்புகள் இணைக்கப்பட்டுள்ளன.",
    step03Title: "படி 03 தரவு தரம் & சரிபார்ப்பு",
    completenessLine: (pct, filled, total) => `தரவு முழுமை: ${pct}% (${filled}/${total} உள்ளீடு)`,
    consistencyEmpty: "ஒத்திசைவு: விற்பனை & செலவை உள்ளிடவும் அல்லது மாதிரி தரவைத் தேர்க.",
    consistencyOk: "ஒத்திசைவு: வருவாய் செலவை விட அதிகம்.",
    consistencyWarn: "ஒத்திசைவு: செலவு வருவாயை விட அதிகம்; சரிபார்க்கவும்.",
    assumptionsLine: "மதிப்பிடப்பட்ட எண்களுக்கு அனுமானங்கள் குறிக்கப்பட்டுள்ளன.",
  },
  te: {
    activeSessionBadge: "సక్రియ సెషన్ · రిటైల్",
    sampleDataBadge: "నమూనా సమాచారం",
    sampleDataBtn: "నమూనా సమాచారం",
    workspaceBtn: "కార్యక్షేత్రం",
    sampleBannerText: "నమూనా సమాచారం నింపబడింది. మార్చవచ్చు లేదా ఫారమ్ ఖాళీ చేయవచ్చు.",
    clearForm: "ఫారమ్ ఖాళీ చేయి",
    enterNumbersTitle: "ముఖ్య వ్యాపార అంకెలు నమోదు చేయండి",
    secRevenue: "ఆదాయం & అమ్మకాలు",
    secCosts: "ముఖ్య ఖర్చులు",
    secStock: "ప్రస్తుత నిల్వ",
    lblMonthlySales: "నెలవారీ అమ్మకాలు (₹)",
    hintMonthlySales: "సగటు నెలవారీ టర్నోవర్",
    lblGrossMargin: "స్థూల లాభం (%)",
    hintGrossMargin: "అమ్మకపు ధర మైనస్ వ్యయం",
    infoGrossMargin: "ఖర్చు తర్వాత వచ్చే లాభం.",
    lblRent: "అద్దె & సేవలు (₹)",
    lblStaff: "సిబ్బంది / జీతాలు (₹)",
    lblMarketing: "మార్కెటింగ్ & ప్రకటనలు (₹)",
    infoMarketing: "అన్ని ప్రచార ఖర్చులు చేర్చండి.",
    lblInventoryCost: "కొనుగోలు వ్యయం (₹)",
    infoInventoryCost: "కొత్త సరుకు కొనుగోలుకు చేసిన ఖర్చు.",
    lblStockValue: "అంచనా నిల్వ విలువ (₹)",
    lblSlowStock: "నెమ్మదిగా అమ్ముడయ్యే నిల్వ (₹)",
    hintSlowStock: "60 రోజులకు పైగా ఉన్న సరుకు",
    infoSlowStock: "60 రోజులకు పైగా అమ్ముడుపోని సరుకు విలువ.",
    lblTopPriority: "ప్రధాన ప్రాధాన్యత / సమస్య",
    infoTopPriority: "వెంటనే పరిష్కరించాల్సిన సమస్య.",
    selectOption: "ఒకటి ఎంచుకోండి",
    priorityOptions: {
      "Falling footfall & slow inventory turnover": "తగ్గుతున్న కస్టమర్లు & నెమ్మదైన అమ్మకాలు",
      "Thin gross margins & rising operating costs": "తక్కువ లాభం & పెరుగుతున్న ఖర్చులు",
      "Working capital crunch from supplier terms": "నగదు ప్రవాహ ఇబ్బంది",
      "Seasonal demand swings & ad ROI uncertainty": "సీజనల్ డిమాండ్ మార్పులు",
    },
    contextTitle: "త్వరిత వ్యాపార సందర్భం",
    lblBusinessType: "వ్యాపార రకం",
    phBusinessType: "ఉదా: రిటైల్ / వస్త్రాల దుకాణం",
    lblAvgSpend: "సగటు కస్టమర్ ఖర్చు",
    infoAvgSpend: "ఒక్కో కస్టమర్ సగటు బిల్లు.",
    lblPaymentMode: "ప్రధాన చెల్లింపు విధానం",
    paymentOptions: {
      "UPI / Cash (75%)": "డిజిటల్ / నగదు (75%)",
      "Mostly UPI & Cards (80%)": "డిజిటల్ & కార్డులు (80%)",
      "Cash-heavy (60%+)": "నగదు అధికం (60%+)",
      "Mixed Online & Storefront": "మిశ్రమ ఆన్‌లైన్ & దుకాణం",
    },
    lblCurrentGoal: "ప్రస్తుత లక్ష్యం",
    infoCurrentGoal: "తదుపరి 30-90 రోజుల ప్రధాన లక్ష్యం.",
    goalOptions: {
      "Improve Profit Margin & Clear Stock": "లాభం పెంపు & నిల్వ విక్రయం",
      "Recover Weekday Footfall & Sales": "అమ్మకాల పునరుద్ధరణ",
      "Stabilize 90-Day Cash Flow": "90 రోజుల నగదు స్థిరత్వం",
      "Prepare for Seasonal Expansion": "సీజనల్ విస్తరణకు సిద్ధత",
    },
    convTitle: "సంభాషణ ద్వారా నమోదు",
    convSubtitle: "5 సులభమైన ప్రశ్నలకు సమాధానం ఇవ్వండి.",
    convCounter: (c, t) => `ప్రశ్న ${c} / ${t}`,
    convAllAnswered: "5 లో 5 సమాధానాలు",
    convDoneTitle: "అన్ని 5 ప్రశ్నలు సేవ్ అయ్యాయి.",
    convDoneDesc: "కింద దశ 03 తనిఖీ చూడండి లేదా ఎంపిక 1 లో సవరించండి.",
    convRestart: "మళ్లీ ప్రారంభించు",
    convSaveNext: "సేవ్ & తదుపరి",
    convQuestions: [
      "సగటున నెలకు ఎంత అమ్మకం ఉంటుంది (₹)?",
      "ఉత్పత్తి వ్యయం తర్వాత లాభం ఎంత (%)?",
      "నెలకు అద్దె & సేవల ఖర్చు ఎంత (₹)?",
      "60 రోజులకు పైగా ఉన్న సరుకులో ఎంత డబ్బు నిలిచిపోయింది?",
      "ముందుగా పరిష్కరించాల్సిన పెద్ద సమస్య ఏమిటి?",
    ],
    uploadBoxTitle: "వ్యాపార పత్రాలు జోడించండి (ఐచ్ఛికం)",
    uploadBoxSubtitle: "CSV, XLSX, PDF లేదా ZIP ఫైళ్లను జోడించండి.",
    loadSampleDataset: "నమూనా వస్త్ర దుకాణ డేటా లోడ్ చేయి",
    pending: "పెండింగ్",
    chooseFile: "ఫైల్ ఎంచుకోండి",
    replace: "మార్చు",
    uploaded: "జోడించబడింది",
    remove: "తొలగించు",
    addFileTitle: "+ ఫైల్ జోడించు",
    addFileHint: "CSV, XLSX, PDF లేదా బ్రౌజ్",
    slotTitles: { sales: "అమ్మకాల నివేదిక", expenses: "ఖర్చుల లెక్కలు", inventory: "నిల్వ జాబితా" },
    slotHints: {
      sales: "రసీదులు లేదా రోజువారీ అమ్మకాలు",
      expenses: "అద్దె, జీతాలు, ప్రకటనలు",
      inventory: "వస్తువులు, సంఖ్య, తేదీ",
    },
    qualityTitle: "స్వయంచాలక నాణ్యత తనిఖీ · సమాచారం & తనిఖీ",
    qualityEmpty: "నివేదిక చూడటానికి నమూనా సమాచారం లోడ్ చేయండి.",
    qualityOwnOnly: "మీ ఫైళ్లు జోడించబడ్డాయి.",
    step03Title: "దశ 03 సమాచార నాణ్యత & ధృవీకరణ",
    completenessLine: (pct, filled, total) => `సమాచార పూర్తిత: ${pct}% (${filled}/${total} నమోదు)`,
    consistencyEmpty: "స్థిరత్వ తనిఖీ: అమ్మకాలు & ఖర్చులు నమోదు చేయండి.",
    consistencyOk: "స్థిరత్వ తనిఖీ: ఆదాయం ఖర్చుల కంటే ఎక్కువగా ఉంది.",
    consistencyWarn: "స్థిరత్వ తనిఖీ: ఖర్చులు ఆదాయం కంటే ఎక్కువగా ఉన్నాయి.",
    assumptionsLine: "అంచనా విలువలకు ఊహలు స్పష్టంగా గుర్తించబడ్డాయి.",
  },
};
