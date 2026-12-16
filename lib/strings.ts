// Extra UI strings used by the chatbot, forms and the Sahaj Lens page.
import type { L } from "./content";

export const S = {
  // form + validation
  errName: { en: "Please enter your name.", hi: "कृपया अपना नाम लिखें।" },
  errPhone: { en: "Please enter a valid 10-digit phone number.", hi: "कृपया 10 अंकों का सही फ़ोन नंबर लिखें।" },
  errEmail: { en: "That email address doesn't look right.", hi: "ईमेल का फ़ॉर्मेट सही नहीं है।" },
  errSend: { en: "We couldn't send that. Please try again, or message us on WhatsApp.", hi: "मैसेज नहीं जा सका। कृपया दोबारा कोशिश करें या WhatsApp पर मैसेज करें।" },
  errCheck: { en: "Please wait a moment for the quick security check (tick the box if one appears), then send again.", hi: "कृपया छोटी सुरक्षा जाँच पूरी होने दें (बॉक्स दिखे तो उस पर टिक करें), फिर दोबारा भेजें।" },
  sending: { en: "Sending…", hi: "भेज रहे हैं…" },
  thanks: { en: "Thanks, {name}.", hi: "धन्यवाद, {name}!" },
  thanksBody: { en: "We'll reply within one working day on WhatsApp or email.", hi: "हम एक कामकाजी दिन में WhatsApp या ईमेल पर जवाब देंगे।" },
  copied: { en: "Copied", hi: "कॉपी हुआ" },
  sample: { en: "Sample data", hi: "सैंपल डेटा" },
  situation: { en: "Situation", hi: "स्थिति" },
  approach: { en: "Approach", hi: "हमारा तरीक़ा" },
  changes: { en: "What changes", hi: "क्या बदलता है" },
  menuOpen: { en: "Open menu", hi: "मेन्यू खोलें" },
  learnMore: { en: "See everything Lens does", hi: "Lens की सभी सुविधाएँ देखें" },

  // chat
  greet: { en: "Hi! I'm the Sahaj assistant. I can set up a call with our team in under a minute.\nWhat are you interested in?", hi: "नमस्ते! मैं Sahaj असिस्टेंट हूँ। एक मिनट में आपकी हमारी टीम से कॉल तय कर सकता हूँ।\nआपकी रुचि किसमें है?" },
  askName: { en: "Great. What's your name?", hi: "बढ़िया। आपका नाम क्या है?" },
  askPhone: { en: "Thanks, {name}. Your WhatsApp or phone number?", hi: "धन्यवाद, {name}। आपका WhatsApp या फ़ोन नंबर?" },
  phoneBad: { en: "That doesn't look like a 10-digit number. Could you check it?", hi: "यह 10 अंकों का नंबर नहीं लग रहा। कृपया दोबारा देखें।" },
  askEmail: { en: "Your email? (You can skip this.)", hi: "आपका ईमेल? (चाहें तो छोड़ सकते हैं।)" },
  emailBad: { en: "That email doesn't look right. Try again or tap Skip.", hi: "ईमेल सही नहीं लग रहा। दोबारा लिखें या “छोड़ें” दबाएँ।" },
  askCompany: { en: "Which company are you with? (Optional)", hi: "आपकी कंपनी का नाम? (वैकल्पिक)" },
  askMeet: { en: "Would you like to book a 30-minute call now?", hi: "क्या आप अभी 30 मिनट की कॉल बुक करना चाहेंगे?" },
  meetYes: { en: "Yes, book a call", hi: "हाँ, कॉल बुक करें" },
  meetNo: { en: "No, just call me back", hi: "नहीं, बस कॉल बैक करें" },
  loadingSlots: { en: "Checking free times…", hi: "ख़ाली समय देख रहे हैं…" },
  noSlots: { en: "No free slots in the next few days. Our team will call you to fix a time.", hi: "अगले कुछ दिनों में कोई ख़ाली समय नहीं है। हमारी टीम समय तय करने के लिए आपको कॉल करेगी।" },
  pickDay: { en: "Pick a day:", hi: "दिन चुनें:" },
  pickSlot: { en: "Pick a time (IST):", hi: "समय चुनें (IST):" },
  saving: { en: "Saving your details…", hi: "आपकी जानकारी सेव कर रहे हैं…" },
  checking: { en: "Running a quick security check. If a box appears below, please tick it.", hi: "एक छोटी सुरक्षा जाँच हो रही है। नीचे बॉक्स दिखे तो कृपया उस पर टिक करें।" },
  doneMeet: { en: "Booked! {name}, your call is on {when}. You'll get a confirmation by email and WhatsApp.", hi: "बुक हो गया! {name}, आपकी कॉल {when} को है। आपको ईमेल और WhatsApp पर पुष्टि मिलेगी।" },
  doneCall: { en: "Done, {name}. Our team will call you within one working day.", hi: "हो गया, {name}। हमारी टीम एक कामकाजी दिन में आपको कॉल करेगी।" },
  chatErr: { en: "Something went wrong while saving. Please message us on WhatsApp at +91 99222 36488.", hi: "सेव करते समय दिक़्क़त आई। कृपया WhatsApp पर +91 99222 36488 पर मैसेज करें।" },
  skip: { en: "Skip", hi: "छोड़ें" },
  restart: { en: "Start over", hi: "फिर से शुरू करें" },
  typeAnswer: { en: "Type your answer", hi: "अपना जवाब लिखें" },
  send: { en: "Send", hi: "भेजें" },
  closeChat: { en: "Close chat", hi: "चैट बंद करें" },

  // Lens page
  lp_eyebrow: { en: "Sahaj Lens · Now in beta", hi: "Sahaj Lens · अभी बीटा में" },
  lp_h1: { en: "Tally automation with AI", hi: "AI के साथ Tally ऑटोमेशन" },
  lp_h2: { en: "Bills, bank reco, entries and answers, in one place.", hi: "बिल, बैंक मिलान, एंट्री और जवाब, एक ही जगह।" },
  lp_sub: { en: "Upload a month of bills, reconcile your bank in minutes, type entries in plain English or Hindi, and ask your books anything. Your team approves before anything is posted.", hi: "महीने भर के बिल अपलोड करें, मिनटों में बैंक मिलान करें, आम English या हिंदी में एंट्री लिखें, और अपने खातों से कुछ भी पूछें। कुछ भी पोस्ट होने से पहले आपकी टीम मंज़ूरी देती है।" },
  lp_pillars_h: { en: "Four jobs Lens takes off your desk", hi: "चार काम जो Lens आपकी टेबल से हटा देता है" },
  lp_p1: { en: "Import", hi: "इम्पोर्ट" }, lp_p1d: { en: "Bills in any format become draft vouchers.", hi: "किसी भी फ़ॉर्मेट के बिल ड्राफ़्ट वाउचर बनते हैं।" },
  lp_p2: { en: "Reconcile", hi: "मिलान" }, lp_p2d: { en: "Bank lines matched, gaps explained.", hi: "बैंक लाइनें मैच, अंतर की वजह साफ़।" },
  lp_p3: { en: "Enter", hi: "एंट्री" }, lp_p3d: { en: "Type a transaction in plain words.", hi: "लेन-देन आम भाषा में लिखें।" },
  lp_p4: { en: "Ask", hi: "पूछें" }, lp_p4d: { en: "Answers from live data, in Hindi or English.", hi: "लाइव डेटा से जवाब, हिंदी या English में।" },
  lp_why_h: { en: "Built for how Indian businesses actually run", hi: "भारतीय बिज़नेस जिस तरह असल में चलते हैं, उसी के लिए बना" },
  lp_w1: { en: "Works on your existing Tally Prime", hi: "आपके मौजूदा Tally Prime पर काम करता है" }, lp_w1d: { en: "No migration and no new accounting software to learn.", hi: "न माइग्रेशन, न नया अकाउंटिंग सॉफ़्टवेयर सीखना।" },
  lp_w2: { en: "Human review before posting", hi: "पोस्ट करने से पहले मानवीय समीक्षा" }, lp_w2d: { en: "Lens drafts. Your accountant approves. Every step is logged.", hi: "Lens ड्राफ़्ट करता है। आपका अकाउंटेंट मंज़ूरी देता है। हर क़दम दर्ज होता है।" },
  lp_w3: { en: "Hindi and English", hi: "हिंदी और English" }, lp_w3d: { en: "Ask and enter in the language your team uses.", hi: "उसी भाषा में पूछें और एंट्री करें जो आपकी टीम बोलती है।" },
  lp_w4: { en: "Founder-led support on WhatsApp", hi: "WhatsApp पर फ़ाउंडर का सीधा सपोर्ट" }, lp_w4d: { en: "Beta users get hands-on onboarding and a direct line to the team.", hi: "बीटा यूज़र्स को व्यक्तिगत ऑनबोर्डिंग और टीम से सीधा संपर्क मिलता है।" },
  lp_cta_h: { en: "Join the Sahaj Lens beta", hi: "Sahaj Lens बीटा से जुड़ें" },
  lp_cta_p: { en: "Beta places are limited so we can onboard each business properly. Tell us about yours.", hi: "बीटा में सीमित जगहें हैं ताकि हम हर बिज़नेस को ठीक से जोड़ सकें। अपने बिज़नेस के बारे में बताइए।" },
  lp_back: { en: "Back to Sahaj FinGrow", hi: "Sahaj FinGrow पर वापस" },
} satisfies Record<string, L>;

export function fmt(s: string, vars: Record<string, string | undefined>) {
  return s.replace(/\{(\w+)\}/g, (_, k) => vars[k] ?? "");
}
