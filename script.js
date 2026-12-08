/* ==========================================================================
   Swachh Jabalpur – Smart Waste Management JavaScript
   Beginner-friendly script using localStorage and simulated demo data.
   ========================================================================== */

// --------------------- 1. STORAGE KEYS ---------------------
const STORAGE_KEYS = {
  complaints: "swachh_jbp_complaints",
  points: "swachh_jbp_points",
  recycled: "swachh_jbp_recycled",
  lang: "swachh_jbp_lang",
  pledged: "swachh_jbp_pledged",
  nextId: "swachh_jbp_next_id",
  awardedIds: "swachh_jbp_awarded_complaint_ids",
};

// --------------------- 2. SIMULATED DEFAULT DATA ---------------------
const DEFAULT_COMPLAINTS = [
  {
    id: "JBP-1001",
    name: "Ananya Verma",
    area: "Sadar Bazaar",
    problem: "Overflowing Dustbin",
    description: "Main market corner bin is full since morning.",
    status: "Pending",
    date: "08 Dec 2026, 09:15 AM",
    pointsAwarded: true,
  },
  {
    id: "JBP-1002",
    name: "Rohan Tiwari",
    area: "Wright Town",
    problem: "Plastic Waste Pile",
    description: "Plastic bottles near stadium gate need collection.",
    status: "Resolved",
    date: "07 Dec 2026, 04:30 PM",
    pointsAwarded: true,
  },
  {
    id: "JBP-1003",
    name: "Anonymous",
    area: "Garha",
    problem: "Blocked Drain",
    description: "Roadside drain clogged with wrappers near Tripuri Chowk.",
    status: "In Progress",
    date: "08 Dec 2026, 08:40 AM",
    pointsAwarded: true,
  },
  {
    id: "JBP-1004",
    name: "Meera Patel",
    area: "Vijay Nagar",
    problem: "Missed Garbage Pickup",
    description: "Morning collection van missed Sector 3 lane.",
    status: "Resolved",
    date: "06 Dec 2026, 11:10 AM",
    pointsAwarded: true,
  },
  {
    id: "JBP-1005",
    name: "Kabir Dubey",
    area: "Gwarighat",
    problem: "Roadside Littering",
    description: "Food plates left near ghat parking area.",
    status: "Resolved",
    date: "06 Dec 2026, 06:05 PM",
    pointsAwarded: true,
  },
];

const DEFAULT_RECYCLED = {
  plastic: 420,
  paper: 380,
  food: 340,
  glass: 180,
  metal: 130,
};

// Simulated Jabalpur Hotspot Data (Explicitly labeled as simulated in UI)
const HOTSPOTS = [
  {
    area: "Sadar Bazaar",
    severity: "high",
    issues: 14,
    enDesc: "Busy market zone with frequent evening dustbin overflow.",
    hiDesc: "व्यस्त बाजार क्षेत्र जहाँ शाम को अक्सर कूड़ेदान भर जाते हैं।",
  },
  {
    area: "Garha",
    severity: "high",
    issues: 11,
    enDesc: "Plastic packaging accumulation near market chowk & drains.",
    hiDesc: "बाजार चौक और नालियों के पास प्लास्टिक कचरे का जमाव।",
  },
  {
    area: "Vijay Nagar",
    severity: "med",
    issues: 7,
    enDesc: "Occasional dry-waste dumping beside empty plots.",
    hiDesc: "खाली भूखंडों के पास कभी-कभी सूखे कचरे का ढेर।",
  },
  {
    area: "Wright Town",
    severity: "med",
    issues: 6,
    enDesc: "Stadium & coaching area needs extra blue recycling bins.",
    hiDesc: "स्टेडियम और कोचिंग क्षेत्र में अतिरिक्त नीले रीसाइक्लिंग डिब्बों की जरूरत।",
  },
  {
    area: "Adhartal",
    severity: "med",
    issues: 8,
    enDesc: "Mixed household waste reported along main road.",
    hiDesc: "मुख्य सड़क के किनारे मिश्रित घरेलू कचरे की शिकायतें।",
  },
  {
    area: "Gwarighat",
    severity: "low",
    issues: 2,
    enDesc: "Regular student & citizen cleanup drives keeping ghats clean.",
    hiDesc: "छात्रों और नागरिकों के नियमित अभियान से घाट स्वच्छ हैं।",
  },
];

// Simulated Leaderboard Citizens
const SAMPLE_LEADERBOARD = [
  { name: "Aarav Mishra", area: "Napier Town", points: 310 },
  { name: "Priya Joshi", area: "Civil Lines", points: 265 },
  { name: "Devansh Patel", area: "Vijay Nagar", points: 215 },
  { name: "Sneha Thakur", area: "Wright Town", points: 170 },
  { name: "Ritik Soni", area: "Adhartal", points: 95 },
];

// Smart Waste Classifier Knowledge Base (English + Hindi)
const WASTE_GUIDE = {
  plastic: {
    icon: "🧴",
    binType: "blue",
    en: {
      name: "Plastic (Bottles, Wrappers, Containers)",
      category: "Dry Recyclable Waste",
      bin: "🔵 Blue Dustbin (Dry Waste)",
      suggestion: "Rinse bottles, crush them to save space, and drop them into the Blue Dry-Waste bin or hand over to a kabadiwala/recycler.",
      impact: "Recycling 1 plastic bottle saves enough energy to power a 60W bulb for 3 hours and keeps Narmada plastic-free.",
    },
    hi: {
      name: "प्लास्टिक (बोतलें, रैपर, डिब्बे)",
      category: "सूखा रीसाइकिलेबल कचरा",
      bin: "🔵 नीला कूड़ेदान (सूखा कचरा)",
      suggestion: "बोतलों को धोकर और दबाकर नीले कूड़ेदान में डालें या स्थानीय रीसाइक्लर / कबाड़ी वाले को दें।",
      impact: "1 प्लास्टिक बोतल रीसाइकिल करने से 3 घंटे बल्ब जलाने जितनी ऊर्जा बचती है और नर्मदा नदी स्वच्छ रहती है।",
    },
  },
  paper: {
    icon: "📄",
    binType: "blue",
    en: {
      name: "Paper & Cardboard (Newspapers, Boxes)",
      category: "Dry Recyclable Waste",
      bin: "🔵 Blue Dustbin (Dry Waste)",
      suggestion: "Keep paper dry and clean. Flatten cardboard boxes and place them in the Blue bin for paper pulping & recycling.",
      impact: "Recycling 1 ton of paper saves roughly 17 trees and reduces landfill waste in Jabalpur.",
    },
    hi: {
      name: "कागज और गत्ता (अखबार, डिब्बे)",
      category: "सूखा रीसाइकिलेबल कचरा",
      bin: "🔵 नीला कूड़ेदान (सूखा कचरा)",
      suggestion: "कागज को सूखा और साफ रखें। गत्ते के डिब्बों को मोड़कर नीले कूड़ेदान में डालें ताकि उनकी रीसाइक्लिंग हो सके।",
      impact: "1 टन कागज रीसाइकिल करने से लगभग 17 पेड़ बचते हैं और लैंडफिल का कचरा कम होता है।",
    },
  },
  glass: {
    icon: "🍾",
    binType: "blue",
    en: {
      name: "Glass (Jars, Bottles)",
      category: "Reusable & Recyclable Dry Waste",
      bin: "🔵 Blue Dustbin (Wrapped Safely)",
      suggestion: "Wash glass jars to reuse at home. If broken, wrap safely in newspaper before placing in the Blue dry-waste bin.",
      impact: "Glass is 100% recyclable endlessly without losing quality, saving sand and energy.",
    },
    hi: {
      name: "कांच (जार, बोतलें)",
      category: "पुनः उपयोगी और रीसाइकिलेबल कचरा",
      bin: "🔵 नीला कूड़ेदान (सुरक्षित लपेटकर)",
      suggestion: "कांच के जार धोकर घर में दोबारा उपयोग करें। टूटा कांच अखबार में लपेटकर नीले कूड़ेदान में रखें।",
      impact: "कांच 100% रीसाइकिल किया जा सकता है और इसकी गुणवत्ता कभी कम नहीं होती।",
    },
  },
  food: {
    icon: "🍎",
    binType: "green",
    en: {
      name: "Food Waste (Fruit Peels, Leftovers)",
      category: "Wet Biodegradable Waste",
      bin: "🟢 Green Dustbin (Wet Waste)",
      suggestion: "Put kitchen scraps and peels in the Green Wet-Waste bin or use a home compost pit to turn them into garden fertilizer.",
      impact: "Composting wet waste cuts smelly methane gas and creates nutrient-rich manure for Jabalpur parks.",
    },
    hi: {
      name: "खाद्य अपशिष्ट (छिलके, बचा खाना)",
      category: "गीला जैविक कचरा",
      bin: "🟢 हरा कूड़ेदान (गीला कचरा)",
      suggestion: "रसोई के कचरे और छिलकों को हरे कूड़ेदान में डालें या घर पर खाद (कम्पोस्ट) बनाकर पौधों में उपयोग करें।",
      impact: "गीले कचरे से खाद बनाने पर बदबू और मीथेन गैस कम होती है और पौधों को प्राकृतिक खाद मिलती है।",
    },
  },
  metal: {
    icon: "🥫",
    binType: "blue",
    en: {
      name: "Metal (Tin Cans, Foil, Aluminium)",
      category: "High-Value Recyclable Metal",
      bin: "🔵 Blue Dustbin (Dry Waste)",
      suggestion: "Empty and rinse food/soda cans, flatten cleanly, and place them in the Blue bin or sell to metal recyclers.",
      impact: "Recycling aluminium uses 95% less energy than making new metal from ore.",
    },
    hi: {
      name: "धातु (टिन के डिब्बे, एल्युमीनियम)",
      category: "मूल्यवान रीसाइकिलेबल धातु",
      bin: "🔵 नीला कूड़ेदान (सूखा कचरा)",
      suggestion: "टिन या कोल्ड ड्रिंक के डिब्बों को खाली और साफ करके नीले कूड़ेदान में डालें या धातु रीसाइक्लर को दें।",
      impact: "एल्युमीनियम को रीसाइकिल करने में नई धातु बनाने से 95% कम ऊर्जा लगती है।",
    },
  },
};

// --------------------- 3. BILINGUAL TEXT DICTIONARY ---------------------
const TRANSLATIONS = {
  en: {
    brandTitle: "Swachh Jabalpur",
    brandSub: "Smart Waste Management",
    navDashboard: "Dashboard",
    navTrack: "Track",
    navReport: "Report",
    navAdmin: "Admin",
    navHotspots: "Hotspots",
    navClassifier: "Classifier",
    navEcoPoints: "Eco Points",
    ptsShort: "pts",
    heroBadge: "🏆 Interschool AI Hackathon Prototype • Simulated Data",
    heroTitle: "Swachh Jabalpur",
    heroTagline: '"Clean Jabalpur, Green Jabalpur"',
    heroDesc: "A smart civic-tech platform empowering citizens and students of Jabalpur to report waste hotspots, sort recyclable materials, and earn Eco Points for a greener Sanskardhani.",
    btnReportNow: "📢 Report Garbage",
    btnTryClassifier: "♻️ Try Waste Classifier",
    snapshotTitle: "Jabalpur Cleanliness Pulse",
    simLabel: "Simulated",
    cleanIndex: "Clean Index",
    snapshotAreas: "12 Active Localities",
    snapshotVolunteers: "Student Eco-Club Ready",
    snapshotNote: "* Metrics update live when you submit a complaint or classify waste.",
    dashTag: "Live Overview • Simulated Demo",
    dashTitle: "City Cleanliness Dashboard",
    dashSubtitle: "Track reported waste issues, resolution progress, and recycled waste across Jabalpur.",
    btnResetDemo: "🔄 Reset Demo Data",
    statTotal: "Total Complaints",
    statTotalSub: "Saved in localStorage",
    statResolved: "Resolved Complaints",
    statPending: "Pending Complaints",
    statPendingSub: "Awaiting pickup",
    statRecycled: "Recycled Waste",
    statRecycledSub: "Simulated city total",
    recycleStatsTitle: "Recycled Waste Statistics (kg)",
    catPlastic: "🧴 Plastic",
    catPaper: "📄 Paper & Cardboard",
    catFood: "🍎 Food / Organic Compost",
    catGlass: "🍾 Glass",
    catMetal: "🥫 Metal",
    recentComplaintsTitle: "Recent Citizen Reports",
    trackTag: "Live Status Checker",
    trackTitle: "🔍 Track Your Complaint",
    trackSubtitle: "Enter your unique Complaint ID (for example, JBP-1001) to view its current status and details.",
    trackSavedNote: "Saved in localStorage",
    phTrackId: "Enter Complaint ID (e.g., JBP-1001)",
    btnTrack: "🔍 Track Status",
    trackQuickLabel: "Quick test IDs:",
    trackPromptMsg: "Enter a Complaint ID above or click any quick ID pill to inspect its full timeline.",
    reportTag: "Citizen Action • +20 Eco Points",
    reportTitle: "Report Garbage Problem",
    reportSubtitle: "Spot waste overflow or littering in Jabalpur? Submit a quick demo report below.",
    lblName: "Your Name (Optional)",
    phName: "e.g., Aarav Sharma",
    lblArea: "Area / Locality in Jabalpur *",
    optSelectArea: "-- Select Jabalpur Area --",
    lblProblem: "Garbage Problem *",
    optSelectProblem: "-- Select Problem --",
    probDustbin: "Overflowing Dustbin",
    probLitter: "Roadside Littering",
    probPlastic: "Plastic Waste Pile",
    probDrain: "Blocked Drain",
    probPickup: "Missed Garbage Pickup",
    probBurning: "Open Waste Burning",
    lblDesc: "Short Description *",
    phDesc: "Describe the landmark or issue briefly...",
    btnSubmitComplaint: "🚀 Submit Complaint (+20 Eco Points)",
    successTitle: "Complaint Submitted Successfully!",
    btnTrackNew: "🔍 Track This Complaint",
    howWorksTitle: "How Smart Reporting Works",
    step1: "Pick your Jabalpur locality and describe the waste problem.",
    step2: "Your demo report is saved locally in your browser (localStorage).",
    step3: "You get a unique Complaint ID and earn +20 Eco Points (awarded once per complaint)!",
    step4: "Track your ID in the Dashboard or update its status in the Demo Admin Dashboard.",
    demoNotice: "ℹ️ Note: This is an offline-friendly student hackathon prototype. No real government server is contacted.",
    adminTag: "Municipal Demo Panel • Simulated",
    adminTitle: "Demo Admin Dashboard",
    adminSubtitle: "Review all citizen complaints and update their status between Pending, In Progress, and Resolved.",
    adminDemoBadge: "🛠️ Demo Mode (No Login Required)",
    filterAll: "All Statuses",
    statusPending: "Pending",
    statusInProgress: "In Progress",
    statusResolved: "Resolved",
    phAdminSearch: "Search by ID or locality...",
    hotspotTag: "Simulated Geo-Visual • Jabalpur",
    hotspotTitle: "Garbage Hotspot Map",
    hotspotSubtitle: "Interactive visual map & locality cards showing sample waste hotspots (Simulated Demo Data).",
    simBanner: "⚠️ Sample Data is Simulated",
    sevHigh: "High Priority",
    sevMed: "Medium",
    sevLow: "Low / Clean",
    mapClickHint: "👆 Click any pin on the Jabalpur map or a card to inspect simulated hotspot details.",
    classTag: "AI-Inspired Sorting Guide • +5 Eco Points",
    classTitle: "Smart Waste Classifier",
    classSubtitle: "Select a waste item below to see its category, dustbin color, and eco-friendly disposal tip.",
    wPlastic: "Plastic",
    wPaper: "Paper",
    wGlass: "Glass",
    wFood: "Food Waste",
    wMetal: "Metal",
    classPrompt: "Click any waste type above (Plastic, Paper, Glass, Food Waste, or Metal) to classify it!",
    lblDisposal: "Disposal Suggestion",
    lblImpact: "Why It Matters",
    ecoTag: "Gamified Green Rewards • Simulated",
    ecoTitle: "Eco Points & Jabalpur Leaderboard",
    ecoSubtitle: "Earn simulated Eco Points by reporting garbage problems and using the Waste Classifier.",
    yourEcoScore: "Your Simulated Eco Points",
    nextLevel: "Next Milestone: 250 pts (Eco Champion)",
    howToEarn: "How to Earn Simulated Eco Points:",
    earn1: "📢 Report a garbage issue: <strong>+20 pts</strong> (once per complaint)",
    earn2: "♻️ Classify a waste item: <strong>+5 pts</strong>",
    earn3: "🤝 Take the Clean Jabalpur Pledge: <strong>+10 pts</strong>",
    btnPledge: "🤝 Take Clean Jabalpur Pledge (+10 pts)",
    leaderboardTitle: "Top Eco Champions (Simulated)",
    footerBrand: "🌿 Swachh Jabalpur – Smart Waste Management",
    footerSub: "Built for Interschool AI Hackathon • Clean Jabalpur, Green Jabalpur",
    footerNote: "Simulated Data • Stored locally with localStorage",
    backToTop: "↑ Back to Top",
  },
  hi: {
    brandTitle: "स्वच्छ जबलपुर",
    brandSub: "स्मार्ट कचरा प्रबंधन",
    navDashboard: "डैशबोर्ड",
    navTrack: "ट्रैक करें",
    navReport: "रिपोर्ट",
    navAdmin: "एडमिन",
    navHotspots: "हॉटस्पॉट",
    navClassifier: "वर्गीकरण",
    navEcoPoints: "इको पॉइंट्स",
    ptsShort: "अंक",
    heroBadge: "🏆 इंटरस्कूल AI हैकथॉन प्रोटोटाइप • सिम्युलेटेड डेटा",
    heroTitle: "स्वच्छ जबलपुर",
    heroTagline: '"स्वच्छ जबलपुर, हरा-भरा जबलपुर"',
    heroDesc: "जबलपुर के नागरिकों और छात्रों को कचरे की समस्या रिपोर्ट करने, रीसाइक्लिंग सीखने और हरित संस्कारधानी के लिए इको पॉइंट्स कमाने का स्मार्ट मंच।",
    btnReportNow: "📢 कचरा रिपोर्ट करें",
    btnTryClassifier: "♻️ कचरा वर्गीकरण देखें",
    snapshotTitle: "जबलपुर स्वच्छता स्थिति",
    simLabel: "सिम्युलेटेड",
    cleanIndex: "स्वच्छता स्कोर",
    snapshotAreas: "12 सक्रिय क्षेत्र",
    snapshotVolunteers: "छात्र इको-क्लब तैयार",
    snapshotNote: "* शिकायत दर्ज करने या कचरा वर्गीकृत करने पर आंकड़े तुरंत अपडेट होते हैं।",
    dashTag: "लाइव अवलोकन • सिम्युलेटेड डेमो",
    dashTitle: "शहर स्वच्छता डैशबोर्ड",
    dashSubtitle: "जबलपुर में दर्ज शिकायतों, समाधान की स्थिति और रीसाइकिल किए गए कचरे के आंकड़े देखें।",
    btnResetDemo: "🔄 डेमो डेटा रीसेट करें",
    statTotal: "कुल शिकायतें",
    statTotalSub: "localStorage में सुरक्षित",
    statResolved: "सुलझाई गई शिकायतें",
    statPending: "लंबित शिकायतें",
    statPendingSub: "सफाई की प्रतीक्षा में",
    statRecycled: "रीसाइकिल कचरा",
    statRecycledSub: "सिम्युलेटेड शहर कुल",
    recycleStatsTitle: "रीसाइकिल कचरा आंकड़े (किग्रा)",
    catPlastic: "🧴 प्लास्टिक",
    catPaper: "📄 कागज और गत्ता",
    catFood: "🍎 खाद्य / जैविक खाद",
    catGlass: "🍾 कांच",
    catMetal: "🥫 धातु",
    recentComplaintsTitle: "ताजा नागरिक शिकायतें",
    trackTag: "लाइव स्थिति जांच",
    trackTitle: "🔍 अपनी शिकायत ट्रैक करें",
    trackSubtitle: "वर्तमान स्थिति और विवरण देखने के लिए अपनी यूनिक शिकायत आईडी (जैसे JBP-1001) दर्ज करें।",
    trackSavedNote: "localStorage में सुरक्षित",
    phTrackId: "शिकायत आईडी दर्ज करें (जैसे JBP-1001)",
    btnTrack: "🔍 स्थिति देखें",
    trackQuickLabel: "त्वरित परीक्षण आईडी:",
    trackPromptMsg: "पूरी जानकारी देखने के लिए ऊपर शिकायत आईडी दर्ज करें या किसी त्वरित आईडी पर क्लिक करें।",
    reportTag: "नागरिक पहल • +20 इको पॉइंट्स",
    reportTitle: "कचरे की समस्या रिपोर्ट करें",
    reportSubtitle: "जबलपुर में कहीं कचरा या गंदगी दिखी? नीचे एक त्वरित डेमो रिपोर्ट दर्ज करें।",
    lblName: "आपका नाम (वैकल्पिक)",
    phName: "उदा. आरव शर्मा",
    lblArea: "जबलपुर का क्षेत्र चुनें *",
    optSelectArea: "-- जबलपुर क्षेत्र चुनें --",
    lblProblem: "कचरे की समस्या *",
    optSelectProblem: "-- समस्या चुनें --",
    probDustbin: "ओवरफ्लो कूड़ेदान",
    probLitter: "सड़क किनारे कचरा",
    probPlastic: "प्लास्टिक कचरे का ढेर",
    probDrain: "नाली जाम होना",
    probPickup: "कचरा गाड़ी न आना",
    probBurning: "खुले में कचरा जलाना",
    lblDesc: "संक्षिप्त विवरण *",
    phDesc: "आसपास के स्थान या समस्या के बारे में संक्षेप में लिखें...",
    btnSubmitComplaint: "🚀 शिकायत दर्ज करें (+20 इको पॉइंट्स)",
    successTitle: "शिकायत सफलतापूर्वक दर्ज हो गई!",
    btnTrackNew: "🔍 इस शिकायत को ट्रैक करें",
    howWorksTitle: "स्मार्ट रिपोर्टिंग कैसे काम करती है",
    step1: "अपना जबलपुर क्षेत्र चुनें और कचरे की समस्या बताएं।",
    step2: "आपकी डेमो रिपोर्ट ब्राउज़र के localStorage में सुरक्षित हो जाती है।",
    step3: "आपको एक यूनिक शिकायत आईडी और +20 इको पॉइंट्स (प्रति शिकायत एक बार) मिलते हैं!",
    step4: "डैशबोर्ड में अपनी आईडी ट्रैक करें या डेमो एडमिन डैशबोर्ड से स्थिति बदलें।",
    demoNotice: "ℹ️ नोट: यह एक छात्र हैकथॉन प्रोटोटाइप है। इसमें कोई वास्तविक सरकारी सर्वर नहीं जुड़ा है।",
    adminTag: "नगर निगम डेमो पैनल • सिम्युलेटेड",
    adminTitle: "डेमो एडमिन डैशबोर्ड",
    adminSubtitle: "सभी नागरिक शिकायतों की समीक्षा करें और उनकी स्थिति Pending, In Progress या Resolved में बदलें।",
    adminDemoBadge: "🛠️ डेमो मोड (लॉगिन आवश्यक नहीं)",
    filterAll: "सभी स्थितियां",
    statusPending: "लंबित (Pending)",
    statusInProgress: "प्रगति पर (In Progress)",
    statusResolved: "सुलझाया गया (Resolved)",
    phAdminSearch: "आईडी या क्षेत्र से खोजें...",
    hotspotTag: "सिम्युलेटेड मानचित्र • जबलपुर",
    hotspotTitle: "कचरा हॉटस्पॉट मानचित्र",
    hotspotSubtitle: "जबलपुर के प्रमुख नमूना कचरा हॉटस्पॉट दिखाने वाला इंटरैक्टिव मानचित्र (सिम्युलेटेड डेटा)।",
    simBanner: "⚠️ नमूना डेटा सिम्युलेटेड है",
    sevHigh: "उच्च प्राथमिकता",
    sevMed: "मध्यम",
    sevLow: "कम / स्वच्छ",
    mapClickHint: "👆 हॉटस्पॉट की जानकारी देखने के लिए मानचित्र के किसी भी पिन या कार्ड पर क्लिक करें।",
    classTag: "AI-प्रेरित छँटाई गाइड • +5 इको पॉइंट्स",
    classTitle: "स्मार्ट कचरा वर्गीकरण",
    classSubtitle: "सही श्रेणी, कूड़ेदान का रंग और निपटान सुझाव देखने के लिए नीचे एक कचरा प्रकार चुनें।",
    wPlastic: "प्लास्टिक",
    wPaper: "कागज",
    wGlass: "कांच",
    wFood: "खाद्य कचरा",
    wMetal: "धातु",
    classPrompt: "वर्गीकृत करने के लिए ऊपर किसी भी कचरे (प्लास्टिक, कागज, कांच, खाद्य कचरा या धातु) पर क्लिक करें!",
    lblDisposal: "निपटान सुझाव",
    lblImpact: "यह क्यों महत्वपूर्ण है",
    ecoTag: "हरित पुरस्कार • सिम्युलेटेड",
    ecoTitle: "इको पॉइंट्स और जबलपुर लीडरबोर्ड",
    ecoSubtitle: "कचरा रिपोर्ट करके और कचरा वर्गीकरण का उपयोग करके सिम्युलेटेड इको पॉइंट्स कमाएं।",
    yourEcoScore: "आपके सिम्युलेटेड इको पॉइंट्स",
    nextLevel: "अगला लक्ष्य: 250 अंक (इको चैंपियन)",
    howToEarn: "इको पॉइंट्स कैसे कमाएं:",
    earn1: "📢 कचरे की शिकायत दर्ज करें: <strong>+20 अंक</strong> (प्रति शिकायत एक बार)",
    earn2: "♻️ कचरा वर्गीकृत करें: <strong>+5 अंक</strong>",
    earn3: "🤝 स्वच्छ जबलपुर संकल्प लें: <strong>+10 अंक</strong>",
    btnPledge: "🤝 स्वच्छ जबलपुर संकल्प लें (+10 अंक)",
    leaderboardTitle: "शीर्ष इको चैंपियंस (सिम्युलेटेड)",
    footerBrand: "🌿 स्वच्छ जबलपुर – स्मार्ट कचरा प्रबंधन",
    footerSub: "इंटरस्कूल AI हैकथॉन के लिए निर्मित • स्वच्छ जबलपुर, हरा-भरा जबलपुर",
    footerNote: "सिम्युलेटेड डेटा • localStorage में सुरक्षित",
    backToTop: "↑ ऊपर जाएं",
  },
};

// --------------------- 4. APPLICATION STATE & ANIMATION HELPERS ---------------------
let currentLang = localStorage.getItem(STORAGE_KEYS.lang) || "en";
let lastTrackedId = "";
let lastSubmittedId = "";
const counterValues = {};
const counterFrames = {};
let toastTimer = null;

function prefersReducedMotion() {
  return window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

// Smoothly animate numeric counters (complaints, cleanliness %, kg recycled, eco points)
function animateCounter(elementId, targetValue, options = {}) {
  const el = document.getElementById(elementId);
  if (!el) return;

  const { suffix = "", formatLocale = false, duration = 700 } = options;
  const startValue = counterValues[elementId] ?? 0;

  if (counterFrames[elementId]) {
    cancelAnimationFrame(counterFrames[elementId]);
  }

  if (prefersReducedMotion() || startValue === targetValue) {
    counterValues[elementId] = targetValue;
    el.textContent = (formatLocale ? targetValue.toLocaleString() : targetValue) + suffix;
    return;
  }

  const startTime = performance.now();
  function step(now) {
    const progress = Math.min(1, (now - startTime) / duration);
    // Ease-out cubic for natural deceleration
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = Math.round(startValue + (targetValue - startValue) * eased);
    el.textContent = (formatLocale ? current.toLocaleString() : current) + suffix;

    if (progress < 1) {
      counterFrames[elementId] = requestAnimationFrame(step);
    } else {
      counterValues[elementId] = targetValue;
      el.textContent = (formatLocale ? targetValue.toLocaleString() : targetValue) + suffix;
    }
  }
  counterFrames[elementId] = requestAnimationFrame(step);
}

// Celebratory feedback when earning Eco Points or reaching milestones (160 / 250 pts)
function triggerEcoCelebration(pointsAdded, prevPoints, newPoints) {
  const navPill = document.getElementById("navEcoPill");
  const ecoBanner = document.querySelector(".eco-score-banner");
  const toast = document.getElementById("ecoCelebrateToast");

  [navPill, ecoBanner].forEach((el) => {
    if (!el) return;
    el.classList.remove("eco-pop");
    void el.offsetWidth;
    el.classList.add("eco-pop");
  });

  // Detect milestone achievements
  let milestoneMsg = "";
  if (prevPoints < 250 && newPoints >= 250) {
    milestoneMsg = currentLang === "hi" ? " 🏆 नया स्तर: इको चैंपियन!" : " 🏆 Milestone: Eco Champion!";
  } else if (prevPoints < 160 && newPoints >= 160) {
    milestoneMsg = currentLang === "hi" ? " 🌿 नया स्तर: स्वच्छ रक्षक!" : " 🌿 Milestone: Green Guardian!";
  }

  if (toast) {
    toast.textContent =
      currentLang === "hi"
        ? `🌱 +${pointsAdded} इको पॉइंट्स मिले!${milestoneMsg}`
        : `🌱 +${pointsAdded} Eco Points earned!${milestoneMsg}`;
    toast.classList.remove("hidden");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.add("hidden");
    }, 3200);
  }

  // Lightweight CSS eco-sparkles burst around navbar pill
  if (!prefersReducedMotion() && navPill) {
    const rect = navPill.getBoundingClientRect();
    const icons = ["🌱", "🌿", "✨", "🍃"];
    for (let i = 0; i < 8; i++) {
      const spark = document.createElement("span");
      spark.className = "eco-sparkle";
      spark.textContent = icons[i % icons.length];
      spark.style.left = `${rect.left + rect.width / 2}px`;
      spark.style.top = `${rect.top + rect.height / 2}px`;
      const angle = (Math.PI * 2 * i) / 8;
      const dist = 34 + (i % 2) * 18;
      spark.style.setProperty("--tx", `${Math.round(Math.cos(angle) * dist)}px`);
      spark.style.setProperty("--ty", `${Math.round(Math.sin(angle) * dist)}px`);
      document.body.appendChild(spark);
      setTimeout(() => spark.remove(), 950);
    }
  }
}

// Normalize any legacy numeric IDs or missing fields in localStorage
function normalizeComplaints(list) {
  let changed = false;
  let counter = 1006;

  const normalized = list.map((item) => {
    const copy = { ...item };
    if (typeof copy.id !== "string" || !copy.id.startsWith("JBP-")) {
      copy.id = `JBP-${counter++}`;
      changed = true;
    }
    if (!["Pending", "In Progress", "Resolved"].includes(copy.status)) {
      copy.status = "Pending";
      changed = true;
    }
    if (copy.pointsAwarded === undefined) {
      copy.pointsAwarded = true;
      changed = true;
    }
    return copy;
  });

  if (changed) {
    saveComplaints(normalized);
  }
  return normalized;
}

function getComplaints() {
  const saved = localStorage.getItem(STORAGE_KEYS.complaints);
  if (!saved) {
    localStorage.setItem(STORAGE_KEYS.complaints, JSON.stringify(DEFAULT_COMPLAINTS));
    localStorage.setItem(STORAGE_KEYS.nextId, "1006");
    localStorage.setItem(
      STORAGE_KEYS.awardedIds,
      JSON.stringify(DEFAULT_COMPLAINTS.map((c) => c.id))
    );
    return DEFAULT_COMPLAINTS.map((c) => ({ ...c }));
  }
  return normalizeComplaints(JSON.parse(saved));
}

function saveComplaints(list) {
  localStorage.setItem(STORAGE_KEYS.complaints, JSON.stringify(list));
}

// Generate a guaranteed unique Complaint ID like JBP-1006, JBP-1007...
function generateUniqueComplaintId(existingList) {
  let nextNum = parseInt(localStorage.getItem(STORAGE_KEYS.nextId) || "1006", 10);

  existingList.forEach((item) => {
    const match = String(item.id).match(/^JBP-(\d+)$/);
    if (match) {
      const num = parseInt(match[1], 10);
      if (num >= nextNum) {
        nextNum = num + 1;
      }
    }
  });

  let candidate = `JBP-${nextNum}`;
  while (existingList.some((c) => c.id === candidate)) {
    nextNum += 1;
    candidate = `JBP-${nextNum}`;
  }

  localStorage.setItem(STORAGE_KEYS.nextId, String(nextNum + 1));
  return candidate;
}

function getAwardedComplaintIds() {
  const saved = localStorage.getItem(STORAGE_KEYS.awardedIds);
  if (!saved) {
    const defaults = DEFAULT_COMPLAINTS.map((c) => c.id);
    localStorage.setItem(STORAGE_KEYS.awardedIds, JSON.stringify(defaults));
    return defaults;
  }
  return JSON.parse(saved);
}

// Ensure Eco Points are awarded ONLY ONCE per unique complaint ID
function awardComplaintPointsOnce(complaintId, amount = 20) {
  const awardedIds = getAwardedComplaintIds();
  if (awardedIds.includes(complaintId)) {
    return { awarded: false, totalPts: getEcoPoints() };
  }
  awardedIds.push(complaintId);
  localStorage.setItem(STORAGE_KEYS.awardedIds, JSON.stringify(awardedIds));
  const totalPts = addEcoPoints(amount);
  return { awarded: true, totalPts };
}

function getEcoPoints() {
  const saved = localStorage.getItem(STORAGE_KEYS.points);
  if (saved === null) {
    localStorage.setItem(STORAGE_KEYS.points, "120");
    return 120;
  }
  return parseInt(saved, 10) || 0;
}

function addEcoPoints(amount) {
  const prev = getEcoPoints();
  const updated = prev + amount;
  localStorage.setItem(STORAGE_KEYS.points, String(updated));
  renderEcoPoints();
  if (amount > 0) {
    triggerEcoCelebration(amount, prev, updated);
  }
  return updated;
}

function getRecycledStats() {
  const saved = localStorage.getItem(STORAGE_KEYS.recycled);
  if (!saved) {
    localStorage.setItem(STORAGE_KEYS.recycled, JSON.stringify(DEFAULT_RECYCLED));
    return { ...DEFAULT_RECYCLED };
  }
  return JSON.parse(saved);
}

function incrementRecycledStat(type) {
  const stats = getRecycledStats();
  if (stats[type] !== undefined) {
    stats[type] += 2; // Simulate +2 kg recycled awareness impact
    localStorage.setItem(STORAGE_KEYS.recycled, JSON.stringify(stats));
    renderDashboard();
  }
}

function formatSubmissionDate(dateObj) {
  return dateObj.toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function getStatusMeta(status) {
  if (status === "Resolved") {
    return {
      cssClass: "status-resolved",
      label: currentLang === "hi" ? "सुलझाया गया" : "Resolved",
    };
  }
  if (status === "In Progress") {
    return {
      cssClass: "status-in-progress",
      label: currentLang === "hi" ? "प्रगति पर" : "In Progress",
    };
  }
  return {
    cssClass: "status-pending",
    label: currentLang === "hi" ? "लंबित" : "Pending",
  };
}

// --------------------- 5. LANGUAGE SWITCHING (EN / HI) ---------------------
function applyLanguage(lang) {
  currentLang = lang;
  localStorage.setItem(STORAGE_KEYS.lang, lang);
  document.documentElement.lang = lang;

  const dict = TRANSLATIONS[lang];

  // Update all elements with data-i18n attribute
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) {
      // Allow simple HTML tags like <strong> in earn rules
      if (dict[key].includes("<strong>")) {
        el.innerHTML = dict[key];
      } else {
        el.textContent = dict[key];
      }
    }
  });

  // Update placeholders
  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    const key = el.getAttribute("data-i18n-placeholder");
    if (dict[key]) {
      el.placeholder = dict[key];
    }
  });

  // Update toggle button label
  const langToggle = document.getElementById("langToggle");
  langToggle.textContent = lang === "en" ? "🌐 हिंदी" : "🌐 English";

  // Re-render dynamic sections in the selected language
  renderDashboard();
  renderAdminDashboard();
  renderHotspotCards();
  renderEcoPoints();

  if (lastTrackedId) {
    trackComplaintById(lastTrackedId, false);
  }

  // Re-render active classifier item if one is selected
  const activeWasteBtn = document.querySelector(".waste-btn.active");
  if (activeWasteBtn) {
    showWasteClassification(activeWasteBtn.dataset.waste, false);
  }
}

// --------------------- 6. DASHBOARD & TRACKING RENDERING ---------------------
function renderDashboard() {
  const complaints = getComplaints();
  const total = complaints.length;
  const resolved = complaints.filter((c) => c.status === "Resolved").length;
  const inProgress = complaints.filter((c) => c.status === "In Progress").length;
  const pendingOnly = complaints.filter((c) => c.status === "Pending").length;
  const pendingTotal = pendingOnly + inProgress;
  const rate = total > 0 ? Math.round((resolved / total) * 100) : 0;

  // Update top KPI cards with smooth counting animations
  animateCounter("totalComplaints", total);
  animateCounter("resolvedComplaints", resolved);
  animateCounter("pendingComplaints", pendingTotal);
  document.getElementById("recentCountBadge").textContent = total;

  document.getElementById("pendingSubText").textContent =
    currentLang === "hi"
      ? `${pendingOnly} लंबित • ${inProgress} प्रगति पर`
      : `${pendingOnly} pending • ${inProgress} in progress`;

  document.getElementById("resolvedRateText").textContent =
    currentLang === "hi" ? `${rate}% समाधान दर` : `${rate}% resolution rate`;

  // Update Hero Cleanliness Index circle
  const cleanScore = Math.min(98, Math.max(55, 65 + Math.round(rate * 0.3)));
  animateCounter("cleanlinessScore", cleanScore, { suffix: "%" });
  const scoreCircle = document.querySelector(".score-circle");
  scoreCircle.style.background = `conic-gradient(var(--green-600) 0% ${cleanScore}%, var(--green-100) ${cleanScore}% 100%)`;

  // Update Recycled Waste Stats
  const recycled = getRecycledStats();
  const totalKg = recycled.plastic + recycled.paper + recycled.food + recycled.glass + recycled.metal;
  animateCounter("recycledKg", totalKg, { formatLocale: true });
  document.getElementById("heroRecycledText").textContent =
    currentLang === "hi"
      ? `${totalKg.toLocaleString()} किग्रा रीसाइकिल`
      : `${totalKg.toLocaleString()} kg Recycled`;

  document.getElementById("statPlasticKg").textContent = `${recycled.plastic} kg`;
  document.getElementById("statPaperKg").textContent = `${recycled.paper} kg`;
  document.getElementById("statFoodKg").textContent = `${recycled.food} kg`;
  document.getElementById("statGlassKg").textContent = `${recycled.glass} kg`;
  document.getElementById("statMetalKg").textContent = `${recycled.metal} kg`;

  // Scale progress bars nicely relative to 600 kg max bar (store target for scroll-reveal)
  const barTargets = {
    barPlastic: `${Math.min(100, (recycled.plastic / 600) * 100)}%`,
    barPaper: `${Math.min(100, (recycled.paper / 600) * 100)}%`,
    barFood: `${Math.min(100, (recycled.food / 600) * 100)}%`,
    barGlass: `${Math.min(100, (recycled.glass / 600) * 100)}%`,
    barMetal: `${Math.min(100, (recycled.metal / 600) * 100)}%`,
  };

  Object.entries(barTargets).forEach(([barId, widthVal]) => {
    const barEl = document.getElementById(barId);
    if (barEl) {
      barEl.dataset.targetWidth = widthVal;
      barEl.style.width = widthVal;
    }
  });

  // Render Recent Complaints List (newest first)
  const listEl = document.getElementById("complaintsList");
  listEl.innerHTML = "";

  complaints.forEach((item) => {
    const statusInfo = getStatusMeta(item.status);
    const trackBtnText = currentLang === "hi" ? "🔍 ट्रैक करें" : "🔍 Track";

    const card = document.createElement("div");
    card.className = "complaint-item";
    card.innerHTML = `
      <div>
        <div style="display:flex;flex-wrap:wrap;align-items:center;gap:0.45rem;margin-bottom:0.2rem;">
          <span class="complaint-id-badge">${escapeHtml(item.id)}</span>
          <h4>${escapeHtml(item.area)} — ${escapeHtml(item.problem)}</h4>
        </div>
        <div class="complaint-meta">👤 ${escapeHtml(item.name || "Citizen")} • 🕒 ${escapeHtml(item.date)}</div>
        <p class="complaint-desc">${escapeHtml(item.description)}</p>
      </div>
      <div class="complaint-actions">
        <span class="status-pill ${statusInfo.cssClass}">${statusInfo.label}</span>
        <button class="resolve-btn" type="button" data-track-id="${escapeHtml(item.id)}">${trackBtnText}</button>
      </div>
    `;
    listEl.appendChild(card);
  });

  // Quick-track from any recent complaint card
  listEl.querySelectorAll("[data-track-id]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-track-id");
      document.getElementById("trackInput").value = id;
      trackComplaintById(id, true);
    });
  });

  renderTrackQuickIds(complaints);
}

function renderTrackQuickIds(complaints) {
  const quickWrap = document.getElementById("trackQuickIds");
  quickWrap.innerHTML = "";

  complaints.slice(0, 5).forEach((item) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "track-quick-pill";
    btn.textContent = item.id;
    btn.addEventListener("click", () => {
      document.getElementById("trackInput").value = item.id;
      trackComplaintById(item.id, false);
    });
    quickWrap.appendChild(btn);
  });
}

function trackComplaintById(rawId, scrollToSection = false) {
  const cleanId = String(rawId || "").trim().toUpperCase();
  const resultBox = document.getElementById("trackResultBox");
  if (!cleanId) return;

  lastTrackedId = cleanId;
  const complaints = getComplaints();
  const found = complaints.find((c) => String(c.id).toUpperCase() === cleanId);

  if (!found) {
    const notFoundText =
      currentLang === "hi"
        ? `❌ शिकायत आईडी "${escapeHtml(cleanId)}" नहीं मिली। कृपया आईडी जांचें (उदा. JBP-1001)।`
        : `❌ No complaint found with ID "${escapeHtml(cleanId)}". Please check the ID (e.g., JBP-1001).`;
    resultBox.innerHTML = `<div class="track-not-found">${notFoundText}</div>`;
  } else {
    const statusInfo = getStatusMeta(found.status);
    const isInProgress = found.status === "In Progress";
    const isResolved = found.status === "Resolved";

    const step1Class =
      found.status === "Pending" ? "active-pending" : "done";
    const step2Class = isInProgress
      ? "active-progress"
      : isResolved
      ? "done"
      : "";
    const step3Class = isResolved ? "done" : "";

    const labels =
      currentLang === "hi"
        ? {
            id: "शिकायत आईडी",
            area: "जबलपुर क्षेत्र",
            type: "कचरे का प्रकार",
            date: "दर्ज करने की तिथि",
            citizen: "नागरिक का नाम",
            desc: "विवरण",
            s1: "1. लंबित (Pending)",
            s2: "2. प्रगति पर (In Progress)",
            s3: "3. सुलझाया गया (Resolved)",
          }
        : {
            id: "Complaint ID",
            area: "Locality",
            type: "Garbage Type",
            date: "Submission Date",
            citizen: "Reported By",
            desc: "Description",
            s1: "1. Pending",
            s2: "2. In Progress",
            s3: "3. Resolved",
          };

    resultBox.innerHTML = `
      <div class="track-animate">
        <div class="track-result-header">
          <div>
            <span class="complaint-id-badge">${escapeHtml(found.id)}</span>
            <strong style="margin-left:0.45rem;color:var(--green-900);">${escapeHtml(found.area)}</strong>
          </div>
          <span class="status-pill ${statusInfo.cssClass}">${statusInfo.label}</span>
        </div>

        <div class="status-stepper">
          <div class="step-pill ${step1Class}">${labels.s1}</div>
          <div class="step-pill ${step2Class}">${labels.s2}</div>
          <div class="step-pill ${step3Class}">${labels.s3}</div>
        </div>

        <div class="track-details-grid">
          <div class="track-detail-item">
            <span class="track-detail-label">${labels.id}</span>
            <span class="track-detail-val">${escapeHtml(found.id)}</span>
          </div>
          <div class="track-detail-item">
            <span class="track-detail-label">${labels.area}</span>
            <span class="track-detail-val">${escapeHtml(found.area)}</span>
          </div>
          <div class="track-detail-item">
            <span class="track-detail-label">${labels.type}</span>
            <span class="track-detail-val">${escapeHtml(found.problem)}</span>
          </div>
          <div class="track-detail-item">
            <span class="track-detail-label">${labels.date}</span>
            <span class="track-detail-val">${escapeHtml(found.date)}</span>
          </div>
          <div class="track-detail-item">
            <span class="track-detail-label">${labels.citizen}</span>
            <span class="track-detail-val">${escapeHtml(found.name || "Citizen")}</span>
          </div>
          <div class="track-detail-item full-span">
            <span class="track-detail-label">${labels.desc}</span>
            <span class="track-detail-val">${escapeHtml(found.description)}</span>
          </div>
        </div>
      </div>
    `;
  }

  if (scrollToSection) {
    document.getElementById("track-complaint").scrollIntoView({ behavior: "smooth" });
  }
}

function setupTrackComplaint() {
  const form = document.getElementById("trackForm");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const idVal = document.getElementById("trackInput").value;
    trackComplaintById(idVal, false);
  });
}

// --------------------- 7. REPORT GARBAGE FORM ---------------------
function setupReportForm() {
  const form = document.getElementById("complaintForm");
  const successBox = document.getElementById("reportSuccess");
  const successDetails = document.getElementById("successDetails");
  const successIdBadge = document.getElementById("successComplaintId");
  const trackNewBtn = document.getElementById("trackNewBtn");
  let isSubmitting = false;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    const nameInput = document.getElementById("citizenName").value.trim();
    const area = document.getElementById("localitySelect").value;
    const problem = document.getElementById("problemSelect").value;
    const description = document.getElementById("problemDesc").value.trim();

    if (!area || !problem || !description) return;

    isSubmitting = true;
    const complaints = getComplaints();
    const uniqueId = generateUniqueComplaintId(complaints);

    const newComplaint = {
      id: uniqueId,
      name: nameInput || (currentLang === "hi" ? "अनाम नागरिक" : "Anonymous Citizen"),
      area,
      problem,
      description,
      status: "Pending",
      date: formatSubmissionDate(new Date()),
      pointsAwarded: true,
    };

    complaints.unshift(newComplaint); // Add to top of list
    saveComplaints(complaints);

    // Reward simulated Eco Points strictly ONCE for this unique complaint ID
    const reward = awardComplaintPointsOnce(uniqueId, 20);
    lastSubmittedId = uniqueId;

    renderDashboard();
    renderAdminDashboard();

    successIdBadge.textContent = uniqueId;
    successDetails.textContent =
      currentLang === "hi"
        ? `शिकायत आईडी ${uniqueId} (${area} - ${problem}) सुरक्षित हो गई है। ${
            reward.awarded ? "+20 इको पॉइंट्स मिले!" : ""
          } (कुल: ${reward.totalPts} अंक)`
        : `Complaint ID ${uniqueId} for ${area} (${problem}) has been saved! ${
            reward.awarded ? "You earned +20 Eco Points once for this complaint." : ""
          } (Total: ${reward.totalPts} pts)`;

    successBox.classList.remove("hidden");
    form.reset();

    setTimeout(() => {
      isSubmitting = false;
    }, 500);
  });

  trackNewBtn.addEventListener("click", () => {
    if (!lastSubmittedId) return;
    document.getElementById("trackInput").value = lastSubmittedId;
    trackComplaintById(lastSubmittedId, true);
  });
}

// --------------------- 7B. DEMO ADMIN DASHBOARD ---------------------
function updateComplaintStatus(complaintId, newStatus) {
  if (!["Pending", "In Progress", "Resolved"].includes(newStatus)) return;
  const complaints = getComplaints();
  const target = complaints.find((c) => c.id === complaintId);
  if (!target) return;

  target.status = newStatus;
  saveComplaints(complaints);

  // Refresh all synced views without awarding duplicate Eco Points
  renderDashboard();
  renderAdminDashboard();

  if (lastTrackedId === String(complaintId).toUpperCase()) {
    trackComplaintById(lastTrackedId, false);
  }

  const feedbackEl = document.getElementById("adminFeedback");
  const statusInfo = getStatusMeta(newStatus);
  feedbackEl.textContent =
    currentLang === "hi"
      ? `✅ शिकायत ${complaintId} की स्थिति अपडेट की गई: ${statusInfo.label}`
      : `✅ Updated ${complaintId} status to "${newStatus}". Saved in localStorage!`;
  feedbackEl.classList.remove("hidden");

  setTimeout(() => {
    feedbackEl.classList.add("hidden");
  }, 4000);
}

function renderAdminDashboard() {
  const complaints = getComplaints();
  const statusFilter = document.getElementById("adminStatusFilter").value;
  const searchVal = document.getElementById("adminSearchInput").value.trim().toLowerCase();

  // Summary counts
  const pendingCount = complaints.filter((c) => c.status === "Pending").length;
  const progressCount = complaints.filter((c) => c.status === "In Progress").length;
  const resolvedCount = complaints.filter((c) => c.status === "Resolved").length;

  const pillsEl = document.getElementById("adminSummaryPills");
  pillsEl.innerHTML =
    currentLang === "hi"
      ? `
        <span class="status-pill status-pending">लंबित: ${pendingCount}</span>
        <span class="status-pill status-in-progress">प्रगति पर: ${progressCount}</span>
        <span class="status-pill status-resolved">सुलझाया गया: ${resolvedCount}</span>
      `
      : `
        <span class="status-pill status-pending">Pending: ${pendingCount}</span>
        <span class="status-pill status-in-progress">In Progress: ${progressCount}</span>
        <span class="status-pill status-resolved">Resolved: ${resolvedCount}</span>
      `;

  const filtered = complaints.filter((item) => {
    const matchesStatus = statusFilter === "All" || item.status === statusFilter;
    const matchesSearch =
      !searchVal ||
      String(item.id).toLowerCase().includes(searchVal) ||
      item.area.toLowerCase().includes(searchVal) ||
      item.problem.toLowerCase().includes(searchVal) ||
      (item.name || "").toLowerCase().includes(searchVal);
    return matchesStatus && matchesSearch;
  });

  const adminList = document.getElementById("adminComplaintsList");
  adminList.innerHTML = "";

  if (filtered.length === 0) {
    adminList.innerHTML = `<p class="track-empty-msg">${
      currentLang === "hi" ? "कोई मिलती-जुलती शिकायत नहीं मिली।" : "No matching complaints found."
    }</p>`;
    return;
  }

  filtered.forEach((item) => {
    const statusInfo = getStatusMeta(item.status);
    const row = document.createElement("div");
    row.className = "admin-row";
    row.innerHTML = `
      <div>
        <div class="admin-row-head">
          <span class="complaint-id-badge">${escapeHtml(item.id)}</span>
          <h4>${escapeHtml(item.area)} — ${escapeHtml(item.problem)}</h4>
        </div>
        <div class="admin-row-meta">👤 ${escapeHtml(item.name || "Citizen")} • 🕒 ${escapeHtml(item.date)}</div>
        <p class="admin-row-desc">${escapeHtml(item.description)}</p>
      </div>
      <div>
        <span class="status-pill ${statusInfo.cssClass}">${statusInfo.label}</span>
      </div>
      <div class="admin-controls">
        <select class="admin-status-select" data-admin-id="${escapeHtml(item.id)}" aria-label="Update status for ${escapeHtml(item.id)}">
          <option value="Pending" ${item.status === "Pending" ? "selected" : ""}>${
            currentLang === "hi" ? "लंबित (Pending)" : "Pending"
          }</option>
          <option value="In Progress" ${item.status === "In Progress" ? "selected" : ""}>${
            currentLang === "hi" ? "प्रगति पर (In Progress)" : "In Progress"
          }</option>
          <option value="Resolved" ${item.status === "Resolved" ? "selected" : ""}>${
            currentLang === "hi" ? "सुलझाया गया (Resolved)" : "Resolved"
          }</option>
        </select>
      </div>
    `;
    adminList.appendChild(row);
  });

  adminList.querySelectorAll(".admin-status-select").forEach((sel) => {
    sel.addEventListener("change", () => {
      updateComplaintStatus(sel.getAttribute("data-admin-id"), sel.value);
    });
  });
}

function setupAdminDashboard() {
  document.getElementById("adminStatusFilter").addEventListener("change", renderAdminDashboard);
  document.getElementById("adminSearchInput").addEventListener("input", renderAdminDashboard);
}

// --------------------- 8. GARBAGE HOTSPOT MAP & CARDS ---------------------
function renderHotspotCards() {
  const grid = document.getElementById("hotspotCardsGrid");
  grid.innerHTML = "";

  HOTSPOTS.forEach((spot) => {
    const sevClass =
      spot.severity === "high" ? "sev-high" : spot.severity === "med" ? "sev-med" : "sev-low";

    const sevLabel =
      currentLang === "hi"
        ? spot.severity === "high"
          ? "उच्च"
          : spot.severity === "med"
          ? "मध्यम"
          : "स्वच्छ"
        : spot.severity === "high"
        ? "High"
        : spot.severity === "med"
        ? "Medium"
        : "Clean";

    const issuesLabel =
      currentLang === "hi" ? `${spot.issues} सिम्युलेटेड रिपोर्ट` : `${spot.issues} simulated reports`;

    const reportLinkText = currentLang === "hi" ? "यहाँ रिपोर्ट करें →" : "Report Here →";

    const card = document.createElement("article");
    card.className = "hotspot-card";
    card.innerHTML = `
      <div class="hotspot-card-top">
        <h4>📍 ${spot.area}</h4>
        <span class="sev-badge ${sevClass}">${sevLabel}</span>
      </div>
      <p>${currentLang === "hi" ? spot.hiDesc : spot.enDesc}</p>
      <div class="hotspot-card-footer">
        <span>📊 ${issuesLabel}</span>
        <button class="quick-report-link" type="button" data-area="${spot.area}">${reportLinkText}</button>
      </div>
    `;

    // Clicking card also updates map inspection box
    card.addEventListener("click", (e) => {
      if (!e.target.classList.contains("quick-report-link")) {
        selectHotspot(spot.area);
      }
    });

    grid.appendChild(card);
  });

  // Quick-fill report form when clicking "Report Here ->"
  grid.querySelectorAll(".quick-report-link").forEach((btn) => {
    btn.addEventListener("click", () => {
      const area = btn.dataset.area;
      const select = document.getElementById("localitySelect");
      select.value = area;
      document.getElementById("report").scrollIntoView({ behavior: "smooth" });
      document.getElementById("problemSelect").focus();
    });
  });
}

function selectHotspot(areaName) {
  const spot = HOTSPOTS.find((h) => h.area === areaName);
  if (!spot) return;

  const box = document.getElementById("mapSelectedBox");
  const desc = currentLang === "hi" ? spot.hiDesc : spot.enDesc;
  const label = currentLang === "hi" ? "सिम्युलेटेड हॉटस्पॉट विवरण" : "Simulated Hotspot Details";
  const countText = currentLang === "hi" ? `${spot.issues} नमूना शिकायतें` : `${spot.issues} sample reports`;

  box.innerHTML = `
    <strong>📍 ${spot.area} (${label}):</strong> ${desc}
    <span style="display:inline-block;margin-left:6px;font-weight:700;color:#15803d;">[${countText}]</span>
  `;
}

function setupHotspotPins() {
  document.querySelectorAll(".map-pin").forEach((pin) => {
    pin.addEventListener("click", () => {
      selectHotspot(pin.dataset.hotspot);
    });
  });
}

// --------------------- 9. SMART WASTE CLASSIFIER ---------------------
function showWasteClassification(wasteKey, rewardPoints = true) {
  const data = WASTE_GUIDE[wasteKey];
  if (!data) return;

  // Highlight selected button
  document.querySelectorAll(".waste-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.waste === wasteKey);
  });

  const info = data[currentLang];
  document.getElementById("classifierPlaceholder").classList.add("hidden");
  const detailsEl = document.getElementById("classifierDetails");
  detailsEl.classList.remove("hidden", "classifier-animate");
  void detailsEl.offsetWidth; // Replay smooth transition on every waste switch
  detailsEl.classList.add("classifier-animate");

  document.getElementById("resIcon").textContent = data.icon;
  document.getElementById("resItemName").textContent = info.name;
  document.getElementById("resCategory").textContent = info.category;

  const binBadge = document.getElementById("resBinBadge");
  binBadge.textContent = info.bin;
  binBadge.classList.toggle("green-bin", data.binType === "green");

  document.getElementById("resSuggestion").textContent = info.suggestion;
  document.getElementById("resImpact").textContent = info.impact;

  const bonusNote = document.getElementById("classifierBonusNote");
  if (rewardPoints) {
    const pts = addEcoPoints(5);
    incrementRecycledStat(wasteKey);
    bonusNote.textContent =
      currentLang === "hi"
        ? `🌱 सही कचरा वर्गीकरण सीखने के लिए +5 इको पॉइंट्स मिले! (कुल: ${pts} अंक)`
        : `🌱 +5 Eco Points earned for learning proper waste segregation! (Total: ${pts} pts)`;
  } else {
    bonusNote.textContent =
      currentLang === "hi"
        ? "🌱 सही छँटाई स्वच्छ जबलपुर की शुरुआत है!"
        : "🌱 Proper waste segregation starts with one smart choice!";
  }
}

function setupClassifier() {
  document.querySelectorAll(".waste-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      showWasteClassification(btn.dataset.waste, true);
    });
  });
}

// --------------------- 10. ECO POINTS & LEADERBOARD ---------------------
function renderEcoPoints() {
  const points = getEcoPoints();
  animateCounter("navPointsCount", points);
  animateCounter("userEcoPoints", points);

  // Badge tier based on simulated points
  let badge = "🌱 Green Starter";
  if (currentLang === "hi") {
    badge = points >= 250 ? "🏆 इको चैंपियन" : points >= 160 ? "🌿 स्वच्छ रक्षक" : "🌱 हरित शुरुआत";
  } else {
    badge = points >= 250 ? "🏆 Eco Champion" : points >= 160 ? "🌿 Green Guardian" : "🌱 Green Starter";
  }
  document.getElementById("userBadgeTitle").textContent = badge;

  // Progress bar towards 250 pts milestone
  const pct = Math.min(100, Math.round((points / 250) * 100));
  document.getElementById("ecoProgressPct").textContent = `${pct}%`;
  document.getElementById("ecoProgressBar").style.width = `${pct}%`;

  // Merge user with sample leaderboard and sort descending
  const userEntry = {
    name: currentLang === "hi" ? "आप (जबलपुर नागरिक)" : "You (Jabalpur Citizen)",
    area: currentLang === "hi" ? "सक्रिय प्रतिभागी" : "Active Participant",
    points,
    isUser: true,
  };

  const combined = [...SAMPLE_LEADERBOARD, userEntry].sort((a, b) => b.points - a.points);

  const boardEl = document.getElementById("leaderboardList");
  boardEl.innerHTML = "";

  combined.forEach((person, index) => {
    const row = document.createElement("div");
    row.className = `leader-row ${person.isUser ? "is-user" : ""}`;
    const medal = index === 0 ? "🥇" : index === 1 ? "🥈" : index === 2 ? "🥉" : `#${index + 1}`;
    row.innerHTML = `
      <div class="leader-left">
        <span class="rank-num">${medal}</span>
        <div>
          <strong>${escapeHtml(person.name)}</strong>
          <div class="leader-area">📍 ${escapeHtml(person.area)}</div>
        </div>
      </div>
      <div class="leader-pts">${person.points} ${currentLang === "hi" ? "अंक" : "pts"}</div>
    `;
    boardEl.appendChild(row);
  });
}

function setupPledgeAndReset() {
  const pledgeBtn = document.getElementById("pledgeBtn");
  pledgeBtn.addEventListener("click", () => {
    const already = localStorage.getItem(STORAGE_KEYS.pledged) === "true";
    if (already) {
      alert(
        currentLang === "hi"
          ? "आप पहले ही स्वच्छ जबलपुर संकल्प ले चुके हैं! धन्यवाद 🌿"
          : "You already took the Clean Jabalpur Pledge! Thank you 🌿"
      );
      return;
    }
    localStorage.setItem(STORAGE_KEYS.pledged, "true");
    const newPts = addEcoPoints(10);
    alert(
      currentLang === "hi"
        ? `संकल्प लेने के लिए धन्यवाद! आपको +10 इको पॉइंट्स मिले (कुल: ${newPts} अंक)।`
        : `Thank you for taking the Clean Jabalpur Pledge! +10 Eco Points added (Total: ${newPts} pts).`
    );
  });

  // Reset Demo Data button (handy between hackathon judge demos)
  document.getElementById("resetDemoBtn").addEventListener("click", () => {
    localStorage.setItem(STORAGE_KEYS.complaints, JSON.stringify(DEFAULT_COMPLAINTS));
    localStorage.setItem(STORAGE_KEYS.points, "120");
    localStorage.setItem(STORAGE_KEYS.recycled, JSON.stringify(DEFAULT_RECYCLED));
    localStorage.setItem(STORAGE_KEYS.nextId, "1006");
    localStorage.setItem(
      STORAGE_KEYS.awardedIds,
      JSON.stringify(DEFAULT_COMPLAINTS.map((c) => c.id))
    );
    localStorage.removeItem(STORAGE_KEYS.pledged);

    lastTrackedId = "";
    lastSubmittedId = "";
    document.getElementById("trackInput").value = "";
    document.getElementById("adminStatusFilter").value = "All";
    document.getElementById("adminSearchInput").value = "";
    document.getElementById("adminFeedback").classList.add("hidden");
    document.getElementById("reportSuccess").classList.add("hidden");
    document.getElementById("trackResultBox").innerHTML = `<p class="track-empty-msg">${
      TRANSLATIONS[currentLang].trackPromptMsg
    }</p>`;

    renderDashboard();
    renderAdminDashboard();
    renderEcoPoints();
  });
}

// --------------------- 11. MOBILE NAVIGATION & SECURITY HELPER ---------------------
function setupNavigation() {
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");

  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  // Close mobile menu when a nav link is clicked
  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });

  // Language switch button
  document.getElementById("langToggle").addEventListener("click", () => {
    applyLanguage(currentLang === "en" ? "hi" : "en");
  });
}

// Prevent HTML injection in user-entered complaint fields
function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

// --------------------- 11B. SCROLL REVEAL & ACTIVE NAV HIGHLIGHT ---------------------
function replaySectionAnimations(sectionId) {
  if (prefersReducedMotion()) return;

  if (sectionId === "dashboard") {
    ["totalComplaints", "resolvedComplaints", "pendingComplaints", "recycledKg"].forEach((id) => {
      counterValues[id] = 0;
    });
    ["barPlastic", "barPaper", "barFood", "barGlass", "barMetal"].forEach((barId) => {
      const bar = document.getElementById(barId);
      if (bar) {
        bar.style.width = "0%";
        void bar.offsetWidth;
      }
    });
    requestAnimationFrame(() => renderDashboard());
  }

  if (sectionId === "ecopoints") {
    counterValues["userEcoPoints"] = 0;
    const ecoBar = document.getElementById("ecoProgressBar");
    if (ecoBar) {
      ecoBar.style.width = "0%";
      void ecoBar.offsetWidth;
    }
    requestAnimationFrame(() => renderEcoPoints());
  }
}

function setupScrollAnimations() {
  const sections = document.querySelectorAll(".reveal-section");
  const navLinks = document.querySelectorAll(".nav-links a[href^='#']");

  if (prefersReducedMotion() || !("IntersectionObserver" in window)) {
    sections.forEach((sec) => sec.classList.add("is-visible"));
    return;
  }

  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          replaySectionAnimations(entry.target.id);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: "0px 0px -40px 0px" }
  );

  sections.forEach((sec) => revealObserver.observe(sec));

  // Highlight active section link in navbar while scrolling
  const navObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute("id");
          navLinks.forEach((link) => {
            link.classList.toggle("active-nav", link.getAttribute("href") === `#${id}`);
          });
        }
      });
    },
    { threshold: 0.25 }
  );

  document.querySelectorAll("section[id]").forEach((sec) => navObserver.observe(sec));
}

// --------------------- 12. INITIALIZE APP ON PAGE LOAD ---------------------
document.addEventListener("DOMContentLoaded", () => {
  setupNavigation();
  setupScrollAnimations();
  setupTrackComplaint();
  setupReportForm();
  setupAdminDashboard();
  setupHotspotPins();
  setupClassifier();
  setupPledgeAndReset();
  applyLanguage(currentLang);
});
