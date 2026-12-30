/* =========================================================
   Good Luck The Salon - EXACT Price List from Photo
   Owner: Kalpeshbhai Nai | Sargasan, Gandhinagar
   ========================================================= */

const SALON_INFO = {
  name: "Good Luck The Salon",
  owner: "કલ્પેશભાઈ નાઈ (Kalpeshbhai Nai)",
  phone: "919624581141",
  displayPhone: "+91 96245 81141",
  address: "Shop No. 5, Sahjanand Srushti, Near Shiv Sahjanand, Next to Radhe Prem ni Mithas, Sargasan, Gandhinagar, Gujarat 382421",
  hours: "સવારે 8:30 થી રાત્રે 10:00 સુધી (દરરોજ ખુલ્લું)",
  rating: "5.0",
  reviewUrl: "https://www.google.com/search?q=Good+Luck+The+Salon+Sargasan+Gandhinagar",
  instagramUrl: "https://www.instagram.com/goodluckthesalongandhinagar/",
  facebookUrl: "https://www.facebook.com/",
  youtubeUrl: "https://www.youtube.com/",
  adminPin: "1234"
};

// ફોટામાં લખેલા એક્ઝેક્ટ ભાવ (displayPrice = ફોટા મુજબનું લખાણ)
const DEFAULT_SERVICES = [
  { id: 1,  name: "✂️ હેર કટીંગ (Hair Cutting Only)",           category: "Haircut",     price: 120,  displayPrice: "₹120/-",           theme: "cat-hair",    desc: "લેટેસ્ટ ફેડ, અંડરકટ અને ક્લાસિક હેર કટીંગ." },
  { id: 2,  name: "🪒 સેવિંગ (Shaving Only)",                   category: "Shaving",     price: 60,   displayPrice: "₹60/-",            theme: "cat-hair",    desc: "પ્રોપર શેપ, ફોમ શેવ અને આફ્ટર શેવ કેર." },
  { id: 3,  name: "✂️🪒 હેર કટીંગ અને સેવિંગ",                 category: "Combo",       price: 180,  displayPrice: "₹180/-",           theme: "cat-hair",    desc: "હેર કટીંગ + સેવિંગ બંને સાથે (કોમ્બો)." },
  { id: 4,  name: "🎨 હેર કલર નિશા (Hair Colour Nisha)",       category: "Hair Colour", price: 150,  displayPrice: "₹150/-",           theme: "cat-colour",  desc: "નેચરલ બ્લેક અને શાઇની નિશા હેર કલર." },
  { id: 5,  name: "🎨 ગાર્નીયર કલર (Garnier Colour)",           category: "Hair Colour", price: 250,  displayPrice: "₹250/-",           theme: "cat-colour",  desc: "લાંબા સમય સુધી ટકતો ગાર્નીયર હેર કલર." },
  { id: 6,  name: "🍊 ફ્રુટ કલર (Fruit Colour)",                 category: "Hair Colour", price: 200,  displayPrice: "₹200/-",           theme: "cat-colour",  desc: "સોફ્ટ અને નેચરલ ફ્રુટ હેર કલર." },
  { id: 7,  name: "✨ પ્રોફેશનલ કલર (Professional Colour)",      category: "Hair Colour", price: 350,  displayPrice: "₹350/-",           theme: "cat-colour",  desc: "સલૂન ગ્રેડ પ્રીમિયમ પ્રોફેશનલ કલર." },
  { id: 8,  name: "💎 લોરીએલ કલર (Loreal Colour)",              category: "Hair Colour", price: 400,  displayPrice: "₹400/-",           theme: "cat-colour",  desc: "ઓરિજિનલ L'Oréal પ્રીમિયમ હેર કલર." },
  { id: 9,  name: "🧔 સેવિંગ હેર કલર (Shaving Hair Colour)",    category: "Hair Colour", price: 150,  displayPrice: "₹150/-",           theme: "cat-colour",  desc: "દાઢી અને મૂછ માટે ખાસ નેચરલ કલર." },
  { id: 10, name: "💆 હેડ મસાજ (Head Massage)",                 category: "Massage",     price: 150,  displayPrice: "₹150/-",           theme: "cat-massage", desc: "થાક દૂર કરતો રિલેક્સિંગ હેડ મસાજ." },
  { id: 11, name: "☀️ ડેટીંગ (Detanning)",                      category: "Skin Care",   price: 350,  displayPrice: "₹350/-",           theme: "cat-skin",    desc: "તડકાથી પડેલી કાળાશ દૂર કરી ચહેરો ફ્રેશ બનાવે." },
  { id: 12, name: "🧴 ક્લીનઅપ (Cleanup)",                       category: "Skin Care",   price: 700,  displayPrice: "₹700/-",           theme: "cat-skin",    desc: "ડીપ ક્લીનિંગ અને નેચરલ ગ્લો માટે." },
  { id: 13, name: "✨ ફેશીયલ (Facial)",                          category: "Facial",      price: 1000, displayPrice: "₹1000/- થી ચાલુ", theme: "cat-skin",    desc: "લગ્ન અને ખાસ પ્રસંગ માટે પ્રીમિયમ ફેશિયલ." },
  { id: 14, name: "🌿 હેર સ્પા (Hair Spa)",                      category: "Hair Spa",    price: 500,  displayPrice: "₹500/- થી ₹700/-", theme: "cat-spa",     desc: "વાળને મજબૂત, સોફ્ટ અને શાઇની બનાવવા માટે." }
];

// ફોટાના ભાવ મુજબ જ ઓફર્સ (₹120 + ₹60 = ₹180 | ₹120 + ₹150 = ₹270)
const DEFAULT_OFFERS = [
  { id: 1, title: "હેર કટીંગ અને સેવિંગ", desc: "હેર કટીંગ (₹120/-) + સેવિંગ (₹60/-)", price: "₹180/-", tag: "બેસ્ટ કોમ્બો" },
  { id: 2, title: "હેર કટીંગ અને હેડ મસાજ", desc: "હેર કટીંગ (₹120/-) + હેડ મસાજ (₹150/-)", price: "₹270/-", tag: "રિલેક્સ પેક" }
];

const DEFAULT_GALLERY = [
  { id: 1, title: "✂️ સ્ટાઇલિશ મેન્સ હેરકટ", url: "https://images.unsplash.com/photo-1599351431202-1e0f0137899a?w=900&q=85", type: "photo" },
  { id: 2, title: "🪒 પ્રોફેશનલ સેવિંગ & બિયર્ડ", url: "https://images.unsplash.com/photo-1621605815971-fbc98d665033?w=900&q=85", type: "photo" },
  { id: 3, title: "💆 રિલેક્સિંગ હેડ મસાજ & સ્પા", url: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=900&q=85", type: "photo" },
  { id: 4, title: "✨ ફેશિયલ & સ્કિન કેર", url: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=900&q=85", type: "photo" },
  { id: 5, title: "🎨 હેર કલર & સ્ટાઇલિંગ", url: "https://images.unsplash.com/photo-1585747860715-2ba37e788b70?w=900&q=85", type: "photo" },
  { id: 6, title: "💈 ટ્રેન્ડી ફેડ લુક", url: "https://images.unsplash.com/photo-1622286342621-4bd786c2447c?w=900&q=85", type: "photo" }
];

const DEFAULT_CUSTOMERS = [
  { id: 101, name: "રાહુલભાઈ પટેલ", phone: "9876543210", service: "હેર કટીંગ અને સેવિંગ", lastVisit: "2026-11-25" },
  { id: 102, name: "અમિતભાઈ શાહ", phone: "9898012345", service: "હેર કટીંગ", lastVisit: "2026-12-20" }
];
