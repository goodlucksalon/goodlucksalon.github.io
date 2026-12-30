/* =========================================================
   Good Luck The Salon - Updated Services from Price List Photo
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

const DEFAULT_SERVICES = [
  { id: 1, name: "✂️ હેર કટીંગ (Hair Cutting Only)", category: "Haircut", price: 120, desc: "લેટેસ્ટ ફેડ, અંડરકટ, ક્લાસિક અને ટ્રેન્ડી હેર કટ." },
  { id: 2, name: "🪒 સેવિંગ (Shaving Only)", category: "Shaving", price: 60, desc: "પ્રોપર શેપ, ફોમ શેવ અને આફ્ટર શેવ કેર." },
  { id: 3, name: "✂️🪒 હેર કટીંગ અને સેવિંગ (Combo)", category: "Combo", price: 180, desc: "સૌથી વધુ પસંદ કરાતો હેરકટ અને સેવિંગ કોમ્બો." },
  { id: 4, name: "🎨 હેર કલર નિશા (Hair Colour Nisha)", category: "Hair Colour", price: 150, desc: "નેચરલ બ્લેક અને શાઇની નિશા હેર કલર." },
  { id: 5, name: "🎨 ગાર્નીયર કલર (Garnier Colour)", category: "Hair Colour", price: 250, desc: "લાંબા સમય સુધી ટકતો બ્રાન્ડેડ ગાર્નીયર હેર કલર." },
  { id: 6, name: "🍊 ફ્રુટ કલર (Fruit Colour)", category: "Hair Colour", price: 200, desc: "એમોનિયા ફ્રી સોફ્ટ ફ્રુટ હેર કલર." },
  { id: 7, name: "✨ પ્રોફેશનલ કલર (Professional Colour)", category: "Hair Colour", price: 350, desc: "સલૂન ગ્રેડ પ્રીમિયમ પ્રોફેશનલ હેર કલર." },
  { id: 8, name: "💎 લોરીએલ કલર (Loreal Colour)", category: "Hair Colour", price: 400, desc: "ઓરિજિનલ L'Oréal પ્રીમિયમ હેર કલર ટ્રીટમેન્ટ." },
  { id: 9, name: "🧔 સેવિંગ હેર કલર (Shaving Hair Colour)", category: "Hair Colour", price: 150, desc: "દાઢી અને મૂછ માટે ખાસ નેચરલ કલર." },
  { id: 10, name: "💆 હેડ મસાજ (Head Massage)", category: "Massage", price: 150, desc: "થાક અને તણાવ દૂર કરતો રિલેક્સિંગ ઓઈલ મસાજ." },
  { id: 11, name: "☀️ ડેટીંગ / ડી-ટેન (Detanning)", category: "Skin Care", price: 350, desc: "તડકાથી પડેલી કાળાશ દૂર કરી ચહેરો ફ્રેશ બનાવે." },
  { id: 12, name: "🧴 ક્લીનઅપ (Cleanup)", category: "Skin Care", price: 700, desc: "ડીપ ક્લીનિંગ અને નેચરલ ગ્લો માટે." },
  { id: 13, name: "✨ ફેશીયલ (Facial - ₹1000 થી ચાલુ)", category: "Facial", price: 1000, desc: "લગ્ન અને ખાસ પ્રસંગ માટે પ્રીમિયમ ફેશિયલ પેકેજ." },
  { id: 14, name: "🌿 હેર સ્પા (Hair Spa - ₹500 થી ₹700)", category: "Hair Spa", price: 500, desc: "વાળને મજબૂત, સોફ્ટ અને શાઇની બનાવવા માટે હેર સ્પા." }
];

const DEFAULT_OFFERS = [
  { id: 1, title: "હેર કટીંગ + સેવિંગ કોમ્બો", desc: "પ્રોપર હેરકટ અને ક્લીન સેવિંગ / દાઢી સેટિંગ", price: "₹180", tag: "બેસ્ટ કોમ્બો" },
  { id: 2, title: "હેર કટીંગ + હેડ મસાજ", desc: "લેટેસ્ટ હેરકટ સાથે રિલેક્સિંગ ઓઈલ મસાજ", price: "₹270", tag: "લોકપ્રિય" }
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
