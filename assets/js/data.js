
/* =========================================================
   Good Luck The Salon - Default Data Configuration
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
  { id: 1, name: "સ્ટાઇલિશ હેર કટ (Men's Haircut)", category: "Haircut", price: 80, desc: "લેટેસ્ટ ફેડ, અંડરકટ, ક્લાસિક અને ટ્રેન્ડી હેર કટ." },
  { id: 2, name: "દાઢી સેટિંગ / શેવિંગ (Beard Styling)", category: "Beard", price: 50, desc: "પ્રોપર શેપ, ફોમ શેવ અને આફ્ટર શેવ કેર." },
  { id: 3, name: "હેર કટ + દાઢી કોમ્બો (Combo)", category: "Combo", price: 120, desc: "સૌથી વધુ પસંદ કરાતો કોમ્બો પેક." },
  { id: 4, name: "હેડ મસાજ (Relaxing Head Massage)", category: "Massage", price: 100, desc: "થાક દૂર કરતો ઠંડો/ગરમ ઓઈલ મસાજ." },
  { id: 5, name: "ફેસ ક્લીનઅપ (De-Tan Cleanup)", category: "Facial", price: 250, desc: "ધૂળ અને ટેનિંગ દૂર કરી ચહેરા પર નેચરલ ગ્લો." },
  { id: 6, name: "ગોલ્ડ / ચારકોલ ફેશિયલ (Facial)", category: "Facial", price: 500, desc: "લગ્ન કે ખાસ પ્રસંગ માટે પ્રીમિયમ ફેશિયલ." },
  { id: 7, name: "હેર કલર / હાઇલાઇટ્સ (Hair Colour)", category: "Hair Colour", price: 300, desc: "બ્રાન્ડેડ કલર અને સ્ટાઇલિશ હાઇલાઇટ્સ." },
  { id: 8, name: "હેર સ્પા (Nourishing Hair Spa)", category: "Hair Spa", price: 400, desc: "વાળને મજબૂત, સોફ્ટ અને શાઇની બનાવવા માટે." }
];

const DEFAULT_OFFERS = [
  { id: 1, title: "સરગાસણ સ્પેશિયલ કોમ્બો", desc: "હેર કટ + દાઢી + હેડ મસાજ", price: "₹199", tag: "બેસ્ટ ઓફર" },
  { id: 2, title: "ગ્લોઈંગ ફેસ પેક", desc: "હેર કટ + દાઢી + De-Tan ક્લીનઅપ", price: "₹349", tag: "લોકપ્રિય" }
];

const DEFAULT_GALLERY = [
  { id: 1, title: "Good Luck The Salon - Sargasan", url: "https://images.unsplash.com/photo-1585747860715-2ba37e788b70?w=700&q=80", type: "photo" },
  { id: 2, title: "ટ્રેન્ડી ફેડ હેરકટ", url: "https://images.unsplash.com/photo-1622286342621-4bd786c2447c?w=700&q=80", type: "photo" },
  { id: 3, title: "ક્લાસિક દાઢી સ્ટાઇલિંગ", url: "https://images.unsplash.com/photo-1621605815971-fbc98d665033?w=700&q=80", type: "photo" }
];

const DEFAULT_CUSTOMERS = [
  { id: 101, name: "રાહુલભાઈ પટેલ", phone: "9876543210", service: "હેર કટ + દાઢી", lastVisit: "2026-11-25" },
  { id: 102, name: "અમિતભાઈ શાહ", phone: "9898012345", service: "હેર કટ", lastVisit: "2026-12-20" }
];
