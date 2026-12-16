// Content shown on the site, in English and Hindi.
// Edit here to change services, use cases, sectors, scenarios and FAQ.
export type L = { en: string; hi: string };

export const ICON: Record<string, string> = {
  compass:'<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5z"/>',
  bot:'<rect x="4" y="8" width="16" height="12" rx="3"/><path d="M12 4v4M9 13h.01M15 13h.01M9 17h6"/>',
  plug:'<path d="M9 3v5M15 3v5M6 8h12v3a6 6 0 0 1-12 0zM12 17v4"/>',
  chart:'<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
  doc:'<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6M8 13h8M8 17h5"/>',
  chat:'<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/>',
  flow:'<circle cx="6" cy="6" r="3"/><circle cx="18" cy="18" r="3"/><path d="M9 6h5a4 4 0 0 1 4 4v5"/>',
  cloud:'<path d="M7 18a5 5 0 1 1 1-9.9A6 6 0 0 1 19.5 10 4 4 0 0 1 18 18z"/>',
  cap:'<path d="m2 9 10-5 10 5-10 5z"/><path d="M6 11v5c3 2 9 2 12 0v-5"/>',
  upload:'<path d="M12 16V4M7 9l5-5 5 5M4 20h16"/>',
  files:'<path d="M8 3h8l4 4v12a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z"/><path d="M4 7v14h12"/>',
  pen:'<path d="M4 20h4L19 9l-4-4L4 16z"/>',
  bank:'<path d="M3 10h18L12 4zM5 10v8M9 10v8M15 10v8M19 10v8M3 20h18"/>',
  gst:'<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h4"/>',
  shield:'<path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"/><path d="m9 12 2 2 4-4"/>',
  gauge:'<path d="M4 18a8 8 0 1 1 16 0"/><path d="m12 18 4-6"/>',
  pin:'<path d="M12 17v5M8 3h8l-1 6 3 4H6l3-4z"/>',
  bi:'<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 16v-4M12 16V8M16 16v-6"/>',
  bell:'<path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4z"/><path d="M10 21h4"/>',
  check:'<path d="M20 6 9 17l-5-5"/>',
  folder:'<path d="M3 6a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
  phone:'<rect x="7" y="2" width="10" height="20" rx="2"/><path d="M11 18h2"/>',
  spark:'<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6"/>'
};

export const MARQUEE = [
  {en:"Bill entry automation",hi:"बिल एंट्री ऑटोमेशन"},{en:"Bank reconciliation",hi:"बैंक रिकंसिलिएशन"},{en:"GST assistant",hi:"GST असिस्टेंट"},
  {en:"Chat with Tally",hi:"Tally से बात करें"},{en:"Cash-flow forecast",hi:"कैश-फ़्लो अनुमान"},{en:"WhatsApp reminders",hi:"WhatsApp रिमाइंडर"},
  {en:"Custom AI agents",hi:"कस्टम AI एजेंट"},{en:"Live dashboards",hi:"लाइव डैशबोर्ड"}
];

export const SERVICES = [
  {c:"big", i:"compass", tag:{en:"Start here",hi:"यहाँ से शुरू करें"}, h:{en:"AI strategy & readiness",hi:"AI रणनीति और तैयारी"}, p:{en:"We map your processes, find where AI pays off first, and give you a roadmap with costs and expected returns.",hi:"हम आपकी प्रक्रियाएँ समझते हैं, देखते हैं कि AI से सबसे पहले फ़ायदा कहाँ है, और लागत व अनुमानित रिटर्न के साथ रोडमैप देते हैं।"}},
  {c:"", i:"bot", h:{en:"Custom AI agents",hi:"कस्टम AI एजेंट"}, p:{en:"Assistants that do real work inside your systems: follow-ups, approvals, reports.",hi:"ऐसे असिस्टेंट जो आपके सिस्टम में असली काम करें: फ़ॉलो-अप, मंज़ूरी, रिपोर्ट।"}},
  {c:"", i:"plug", h:{en:"ERP & Tally integration",hi:"ERP और Tally इंटीग्रेशन"}, p:{en:"Connect Tally, Busy, Zoho or SAP with your CRM, sheets and apps.",hi:"Tally, Busy, Zoho या SAP को अपने CRM, शीट और ऐप्स से जोड़ें।"}},
  {c:"", i:"chart", h:{en:"Analytics & dashboards",hi:"एनालिटिक्स और डैशबोर्ड"}, p:{en:"One trusted view of sales, stock, cash and receivables, updated live.",hi:"सेल्स, स्टॉक, कैश और बकाया की एक भरोसेमंद, लाइव तस्वीर।"}},
  {c:"", i:"doc", h:{en:"Document AI",hi:"डॉक्यूमेंट AI"}, p:{en:"Read invoices, POs, KYC forms and contracts automatically, with checks.",hi:"इनवॉइस, PO, KYC फ़ॉर्म और कॉन्ट्रैक्ट अपने-आप पढ़ें, जाँच के साथ।"}},
  {c:"alt", i:"chat", tag:{en:"Popular",hi:"लोकप्रिय"}, h:{en:"WhatsApp & website chatbots",hi:"WhatsApp और वेबसाइट चैटबॉट"}, p:{en:"Answer customers, qualify leads and take orders around the clock, in Hindi and English.",hi:"ग्राहकों को जवाब दें, लीड परखें और 24 घंटे ऑर्डर लें, हिंदी और English में।"}},
  {c:"", i:"flow", h:{en:"Process automation",hi:"प्रोसेस ऑटोमेशन"}, p:{en:"Remove copy-paste work between teams, emails and spreadsheets.",hi:"टीमों, ईमेल और स्प्रेडशीट के बीच कॉपी-पेस्ट का काम ख़त्म करें।"}},
  {c:"", i:"cloud", h:{en:"Data engineering & cloud",hi:"डेटा इंजीनियरिंग और क्लाउड"}, p:{en:"Clean data pipelines and secure hosting that AI can rely on.",hi:"साफ़ डेटा पाइपलाइन और सुरक्षित होस्टिंग, जिन पर AI भरोसा कर सके।"}},
  {c:"", i:"cap", h:{en:"AI training for teams",hi:"टीमों के लिए AI ट्रेनिंग"}, p:{en:"Hands-on workshops so your people use AI tools well and safely.",hi:"प्रैक्टिकल वर्कशॉप, ताकि आपकी टीम AI टूल्स सही और सुरक्षित तरीक़े से इस्तेमाल करे।"}}
];

export const GROUPS = [
  {h:{en:"Automate entries",hi:"एंट्री ऑटोमेट करें"}, s:{en:"Stop typing vouchers by hand",hi:"हाथ से वाउचर टाइप करना बंद करें"}, items:[
    {i:"upload", h:{en:"Bulk bill import",hi:"बल्क बिल इम्पोर्ट"}, p:{en:"Upload a month of purchase or sales bills. Lens reads each one, matches party and items, splits GST and drafts vouchers for review.",hi:"महीने भर के ख़रीद या बिक्री बिल अपलोड करें। Lens हर बिल पढ़कर पार्टी और आइटम मैच करता है, GST अलग करता है और समीक्षा के लिए वाउचर ड्राफ़्ट करता है।"}},
    {i:"files", h:{en:"Any format intake",hi:"हर फ़ॉर्मेट स्वीकार"}, p:{en:"Phone photos, PDFs, scans, ZIP folders or forwarded emails. Lens reads them all.",hi:"फ़ोन फ़ोटो, PDF, स्कैन, ZIP फ़ोल्डर या फ़ॉरवर्ड किए ईमेल। Lens सब पढ़ लेता है।"}},
    {i:"pen", h:{en:"Entries in plain words",hi:"आम भाषा में एंट्री"}, p:{en:"Type “Paid ₹12,000 rent to Mehta Properties by NEFT” in English or Hindi. Lens drafts the voucher with ledgers and narration.",hi:"लिखें “Mehta Properties को NEFT से ₹12,000 किराया दिया”। Lens लेजर और नैरेशन के साथ वाउचर ड्राफ़्ट कर देता है।"}}
  ]},
  {h:{en:"Reconcile and comply",hi:"मिलान और अनुपालन"}, s:{en:"Close the month in hours",hi:"महीना घंटों में बंद करें"}, items:[
    {i:"bank", h:{en:"Bank reconciliation",hi:"बैंक रिकंसिलिएशन"}, p:{en:"Match statement lines to your books, see why the rest don't match, and post suggested entries such as bank charges.",hi:"स्टेटमेंट लाइनों को खातों से मिलाएँ, बाकी क्यों नहीं मिलीं यह देखें, और बैंक चार्ज जैसी सुझाई गई एंट्री पोस्ट करें।"}},
    {i:"gst", h:{en:"GST assistant",hi:"GST असिस्टेंट"}, p:{en:"Track GST payable, flag mismatches between your books and GSTR-2B, and get reminders before due dates.",hi:"देय GST ट्रैक करें, खातों और GSTR-2B के अंतर पकड़ें, और ड्यू डेट से पहले रिमाइंडर पाएँ।"}},
    {i:"shield", h:{en:"Human review & audit trail",hi:"मानवीय समीक्षा और ऑडिट ट्रेल"}, p:{en:"Nothing posts without approval. Every change is logged with who approved it and when.",hi:"बिना मंज़ूरी कुछ पोस्ट नहीं होता। हर बदलाव दर्ज होता है, किसने और कब मंज़ूर किया।"}}
  ]},
  {h:{en:"Ask and analyse",hi:"पूछें और विश्लेषण करें"}, s:{en:"Answers without waiting for reports",hi:"रिपोर्ट का इंतज़ार किए बिना जवाब"}, items:[
    {i:"chat", h:{en:"Chat with your books",hi:"अपने खातों से बात करें"}, p:{en:"Ask in English or Hindi. Lens answers from live Tally or ERP data and exports to Excel.",hi:"English या हिंदी में पूछें। Lens लाइव Tally या ERP डेटा से जवाब देता है और Excel में एक्सपोर्ट करता है।"}},
    {i:"gauge", h:{en:"AI insights dashboard",hi:"AI इनसाइट्स डैशबोर्ड"}, p:{en:"Business health score, cash position, cash-flow forecast, receivables risk, supplier concentration and GST liability in one view.",hi:"बिज़नेस हेल्थ स्कोर, कैश पोज़ीशन, कैश-फ़्लो अनुमान, बकाया जोखिम, सप्लायर निर्भरता और GST देनदारी, एक ही जगह।"}},
    {i:"pin", h:{en:"Pinned live dashboards",hi:"पिन किए लाइव डैशबोर्ड"}, p:{en:"Save any answer as a tile. It refreshes on your schedule.",hi:"किसी भी जवाब को टाइल की तरह सेव करें। वह आपके तय समय पर अपडेट होता है।"}},
    {i:"bi", h:{en:"BI agent",hi:"BI एजेंट"}, p:{en:"Ask questions over the Power BI, Tableau or Excel reports you already have.",hi:"अपनी मौजूदा Power BI, Tableau या Excel रिपोर्ट्स से सीधे सवाल पूछें।"}}
  ]},
  {h:{en:"Act and connect",hi:"काम करें और जोड़ें"}, s:{en:"From insight to action",hi:"जानकारी से कार्रवाई तक"}, items:[
    {i:"bell", h:{en:"Collections agent",hi:"कलेक्शन एजेंट"}, p:{en:"Finds overdue parties and sends polite WhatsApp and email reminders on your schedule.",hi:"बकाया पार्टियाँ ढूँढकर आपके तय समय पर विनम्र WhatsApp और ईमेल रिमाइंडर भेजता है।"}},
    {i:"check", h:{en:"Write-back actions",hi:"राइट-बैक एक्शन"}, p:{en:"Mark invoices paid, update CRM stages and schedule follow-ups from one place.",hi:"इनवॉइस पेड मार्क करें, CRM स्टेज बदलें और फ़ॉलो-अप तय करें, एक ही जगह से।"}},
    {i:"folder", h:{en:"Documents Q&A",hi:"डॉक्यूमेंट सवाल-जवाब"}, p:{en:"Ask about contracts, policies and price lists stored in Google Drive or SharePoint.",hi:"Google Drive या SharePoint में रखे कॉन्ट्रैक्ट, पॉलिसी और प्राइस लिस्ट के बारे में पूछें।"}},
    {i:"phone", h:{en:"Mobile access",hi:"मोबाइल पर उपलब्ध"}, p:{en:"The same answers and approvals on your phone, wherever you are.",hi:"वही जवाब और मंज़ूरियाँ आपके फ़ोन पर, कहीं भी।"}},
    {i:"spark", h:{en:"Custom agents",hi:"कस्टम एजेंट"}, p:{en:"Need something that isn't listed? We build agents for your own systems.",hi:"जो सूची में नहीं है, वह चाहिए? हम आपके सिस्टम के लिए एजेंट बनाते हैं।"}}
  ]}
];

export const ASKS = [
  {q:{en:"Who owes me more than ₹50,000 for over 60 days?",hi:"किन पर ₹50,000 से ज़्यादा, 60 दिन से अधिक बाकी है?"},
   a:{en:"3 parties owe ₹5.4 lakh in total. Mehta Traders has been overdue the longest.",hi:"3 पार्टियों पर कुल ₹5.4 लाख बाकी है। Mehta Traders का भुगतान सबसे लंबे समय से रुका है।"},
   cols:[{en:"Party",hi:"पार्टी"},{en:"Due ₹",hi:"बाकी ₹"},{en:"Days",hi:"दिन"}],
   rows:[["Mehta Traders","2,48,000","94"],["Kulkarni Steels","1,62,500","71"],["Joshi Agencies","1,29,700","63"]]},
  {q:{en:"How much GST do I need to pay this month?",hi:"इस महीने कितना GST देना है?"},
   a:{en:"Estimated net GST payable for October is ₹1,84,250 after input credit. 2 supplier invoices are missing in GSTR-2B.",hi:"इनपुट क्रेडिट के बाद अक्टूबर का अनुमानित GST ₹1,84,250 है। 2 सप्लायर इनवॉइस GSTR-2B में नहीं दिख रहे।"},
   cols:[{en:"Item",hi:"मद"},{en:"Amount ₹",hi:"राशि ₹"}],
   rows:[["Output GST","4,96,800"],["Input credit","3,12,550"],["Net payable","1,84,250"]]},
  {q:{en:"Top suppliers by purchase this quarter",hi:"इस तिमाही में ख़रीद के हिसाब से टॉप सप्लायर"},
   a:{en:"Your top supplier accounts for 38% of purchases. That is high concentration; consider a second source.",hi:"आपकी 38% ख़रीद एक ही सप्लायर से है। यह ज़्यादा निर्भरता है, दूसरा विकल्प रखने पर विचार करें।"},
   cols:[{en:"Supplier",hi:"सप्लायर"},{en:"Purchase ₹",hi:"ख़रीद ₹"},{en:"Share",hi:"हिस्सा"}],
   rows:[["Om Sai Packaging","18,40,000","38%"],["Patil Hardware","9,10,000","19%"],["Deshmukh Chemicals","6,25,000","13%"]]}
];

export const LOGOS = ["Tally Prime","Busy","Zoho Books","SAP Business One","QuickBooks","Marg ERP","Odoo","Excel & Google Sheets","Power BI","Tableau","Google Drive","WhatsApp"];

export const SECTORS = [
  {h:{en:"Retail & distribution",hi:"रिटेल और डिस्ट्रीब्यूशन"}, p:{en:"Know what sells, where and when, before stock runs out.",hi:"स्टॉक ख़त्म होने से पहले जानें कि क्या, कहाँ और कब बिकता है।"}, l:[{en:"Demand forecasting",hi:"डिमांड अनुमान"},{en:"Dealer collections",hi:"डीलर कलेक्शन"},{en:"WhatsApp ordering",hi:"WhatsApp ऑर्डरिंग"}]},
  {h:{en:"Manufacturing",hi:"मैन्युफ़ैक्चरिंग"}, p:{en:"Tie production, purchase and cash together in one view.",hi:"उत्पादन, ख़रीद और कैश को एक नज़र में जोड़ें।"}, l:[{en:"Purchase automation",hi:"ख़रीद ऑटोमेशन"},{en:"Costing insights",hi:"कॉस्टिंग इनसाइट्स"},{en:"Quality reports",hi:"क्वालिटी रिपोर्ट"}]},
  {h:{en:"Trading & wholesale",hi:"ट्रेडिंग और होलसेल"}, p:{en:"High volumes of bills and payments, handled without extra staff.",hi:"भारी संख्या में बिल और भुगतान, बिना अतिरिक्त स्टाफ़ के।"}, l:[{en:"Bulk bill entry",hi:"बल्क बिल एंट्री"},{en:"Bank reconciliation",hi:"बैंक रिकंसिलिएशन"},{en:"Credit risk alerts",hi:"क्रेडिट जोखिम अलर्ट"}]},
  {h:{en:"Real estate & construction",hi:"रियल एस्टेट और कंस्ट्रक्शन"}, p:{en:"Track project costs, bookings and payment schedules.",hi:"प्रोजेक्ट लागत, बुकिंग और भुगतान शेड्यूल ट्रैक करें।"}, l:[{en:"Project cost tracking",hi:"प्रोजेक्ट लागत"},{en:"Buyer follow-ups",hi:"ख़रीदार फ़ॉलो-अप"},{en:"Document Q&A",hi:"डॉक्यूमेंट सवाल-जवाब"}]},
  {h:{en:"Healthcare & pharma",hi:"हेल्थकेयर और फ़ार्मा"}, p:{en:"Less paperwork for clinics, labs and pharma distributors.",hi:"क्लिनिक, लैब और फ़ार्मा डिस्ट्रीब्यूटर के लिए कम काग़ज़ी काम।"}, l:[{en:"Appointment chatbots",hi:"अपॉइंटमेंट चैटबॉट"},{en:"Batch & expiry alerts",hi:"बैच और एक्सपायरी अलर्ट"},{en:"Claims documents",hi:"क्लेम डॉक्यूमेंट"}]},
  {h:{en:"CA & accounting firms",hi:"CA और अकाउंटिंग फ़र्म"}, p:{en:"Serve more clients with the same team.",hi:"उसी टीम से ज़्यादा क्लाइंट्स संभालें।"}, l:[{en:"Multi-client bill entry",hi:"मल्टी-क्लाइंट बिल एंट्री"},{en:"GST reconciliation",hi:"GST रिकंसिलिएशन"},{en:"Client query bot",hi:"क्लाइंट सवाल बॉट"}]},
  {h:{en:"Education",hi:"शिक्षा"}, p:{en:"Fees, admissions and parent communication on autopilot.",hi:"फ़ीस, एडमिशन और अभिभावकों से संवाद, अपने-आप।"}, l:[{en:"Fee reminders",hi:"फ़ीस रिमाइंडर"},{en:"Admission chatbot",hi:"एडमिशन चैटबॉट"},{en:"Results analytics",hi:"रिज़ल्ट एनालिटिक्स"}]},
  {h:{en:"Logistics",hi:"लॉजिस्टिक्स"}, p:{en:"Read PODs and invoices, and spot delays early.",hi:"POD और इनवॉइस पढ़ें, देरी जल्दी पकड़ें।"}, l:[{en:"POD reading",hi:"POD रीडिंग"},{en:"Freight reconciliation",hi:"फ़्रेट रिकंसिलिएशन"},{en:"Delay alerts",hi:"देरी अलर्ट"}]},
  {h:{en:"Banking & financial services",hi:"बैंकिंग और वित्तीय सेवाएँ"}, p:{en:"Built by people who know core banking systems.",hi:"कोर बैंकिंग सिस्टम जानने वालों द्वारा बनाया गया।"}, l:[{en:"KYC document AI",hi:"KYC डॉक्यूमेंट AI"},{en:"Collections analytics",hi:"कलेक्शन एनालिटिक्स"},{en:"Customer service bots",hi:"ग्राहक सेवा बॉट"}]},
  {h:{en:"Government & public services",hi:"सरकारी और सार्वजनिक सेवाएँ"}, p:{en:"Faster answers for citizens and less load on staff.",hi:"नागरिकों को तेज़ जवाब, स्टाफ़ पर कम बोझ।"}, l:[{en:"Citizen helpdesk agent",hi:"नागरिक हेल्पडेस्क एजेंट"},{en:"Permits & schemes guidance",hi:"परमिट और योजना मार्गदर्शन"},{en:"Records search",hi:"रिकॉर्ड खोज"}]}
];

export const SCEN = [
  {who:{en:"Distributor · Pune",hi:"डिस्ट्रीब्यूटर · पुणे"}, h:{en:"Month-end bank reconciliation across 3 accounts",hi:"3 बैंक खातों का महीने के अंत का मिलान"},
   s:{en:"The accounts team spends most of the first week of every month matching bank lines to Tally by hand.",hi:"अकाउंट्स टीम हर महीने का पहला हफ़्ता हाथ से बैंक लाइनें Tally से मिलाने में लगाती है।"},
   a:{en:"Lens reads the statements, auto-matches lines and suggests entries for charges and interest.",hi:"Lens स्टेटमेंट पढ़कर लाइनें अपने-आप मिलाता है और चार्ज व ब्याज की एंट्री सुझाता है।"},
   c:{en:"The team reviews only the exceptions, and books close days earlier.",hi:"टीम सिर्फ़ अपवाद देखती है, और खाते कई दिन पहले बंद होते हैं।"}},
  {who:{en:"Manufacturer · Nagpur",hi:"मैन्युफ़ैक्चरर · नागपुर"}, h:{en:"Receivables slipping past 90 days",hi:"बकाया 90 दिन पार जा रहा है"},
   s:{en:"The owner finds out about overdue customers only when cash gets tight.",hi:"मालिक को बकाया ग्राहकों का पता तभी चलता है जब कैश की कमी होती है।"},
   a:{en:"An insights dashboard flags risky accounts daily, and the collections agent sends WhatsApp reminders.",hi:"इनसाइट्स डैशबोर्ड रोज़ जोखिम वाले खाते दिखाता है, और कलेक्शन एजेंट WhatsApp रिमाइंडर भेजता है।"},
   c:{en:"Follow-ups happen on schedule, and the owner sees cash risk before it hits.",hi:"फ़ॉलो-अप समय पर होते हैं, और मालिक कैश जोखिम पहले ही देख लेता है।"}},
  {who:{en:"CA firm · 40 clients",hi:"CA फ़र्म · 40 क्लाइंट"}, h:{en:"Bills arriving on WhatsApp from every client",hi:"हर क्लाइंट से WhatsApp पर आते बिल"},
   s:{en:"Staff download photos and PDFs from chats and type each voucher into the right company in Tally.",hi:"स्टाफ़ चैट से फ़ोटो और PDF डाउनलोड करके हर वाउचर सही कंपनी में Tally में टाइप करता है।"},
   a:{en:"Lens collects bills from one inbox, sorts them by client and drafts vouchers for approval.",hi:"Lens एक इनबॉक्स से बिल लेकर क्लाइंट के हिसाब से छाँटता है और मंज़ूरी के लिए वाउचर ड्राफ़्ट करता है।"},
   c:{en:"The same team handles more clients without late nights at filing time.",hi:"वही टीम फ़ाइलिंग के समय देर रात तक काम किए बिना ज़्यादा क्लाइंट संभालती है।"}}
];

export const FAQ = [
  {q:{en:"Do I have to change my accounting software?",hi:"क्या मुझे अपना अकाउंटिंग सॉफ़्टवेयर बदलना होगा?"}, a:{en:"No. Lens works on top of Tally Prime and other ERPs you already use. Your team keeps its current workflow.",hi:"नहीं। Lens आपके मौजूदा Tally Prime और दूसरे ERP के ऊपर काम करता है। आपकी टीम का तरीक़ा वही रहता है।"}},
  {q:{en:"Is my data safe?",hi:"क्या मेरा डेटा सुरक्षित है?"}, a:{en:"Access is role-based, nothing is posted without approval, and every action is logged. We sign an NDA before we see your data.",hi:"एक्सेस रोल के हिसाब से मिलता है, बिना मंज़ूरी कुछ पोस्ट नहीं होता, और हर कार्रवाई दर्ज होती है। डेटा देखने से पहले हम NDA साइन करते हैं।"}},
  {q:{en:"What does “beta” mean for Sahaj Lens?",hi:"Sahaj Lens के लिए “बीटा” का क्या मतलब है?"}, a:{en:"Lens is working with early users now. Beta users get hands-on onboarding and shape what we build next.",hi:"Lens अभी शुरुआती यूज़र्स के साथ काम कर रहा है। बीटा यूज़र्स को व्यक्तिगत ऑनबोर्डिंग मिलती है और वे आगे के फ़ीचर तय करने में मदद करते हैं।"}},
  {q:{en:"Do you build custom AI solutions too?",hi:"क्या आप कस्टम AI सॉल्यूशन भी बनाते हैं?"}, a:{en:"Yes. Consultancy and custom builds are half of what we do: chatbots, document AI, agents, dashboards and integrations.",hi:"हाँ। कंसल्टेंसी और कस्टम सॉल्यूशन हमारे काम का आधा हिस्सा हैं: चैटबॉट, डॉक्यूमेंट AI, एजेंट, डैशबोर्ड और इंटीग्रेशन।"}},
  {q:{en:"Can I use it in Hindi?",hi:"क्या मैं इसे हिंदी में इस्तेमाल कर सकता हूँ?"}, a:{en:"Yes. You can ask questions and enter transactions in Hindi or English.",hi:"हाँ। आप हिंदी या English में सवाल पूछ सकते हैं और एंट्री कर सकते हैं।"}}
];

