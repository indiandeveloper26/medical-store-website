export const storeData = {
  storeName: "Sharma Medical Store",
  tagline: "Licensed Retail Pharmacy",
  mobile: "+91 98765 43210",
  whatsapp: "919876543210",
  email: "sharmamedical@gmail.com",
  timing: "8:00 AM - 10:00 PM",
  openDays: "Monday - Sunday (Roz Khula)",
  address: "Shop No. 12, Ground Floor, MG Road, Hazratganj, Lucknow, Uttar Pradesh - 226001",
  city: "Lucknow",
  district: "Lucknow",
  state: "Uttar Pradesh",
  pincode: "226001",
  website: "https://sharmamedical.example.com",
  qrLink: "https://sharmamedical.example.com/licence",

  licence: {
    holderName: "Rahul Kumar Sharma",
    fatherName: "Suresh Chandra Sharma",
    licenceType: "Retail Drug Licence",
    form20: "UP3220B000123",
    form21: "UP3221B000123",
    form20C: "UP3220CB000045",
    issueDate: "01 Jan 2023",
    validFrom: "01 Jan 2023",
    validTill: "31 Dec 2027",
    issuedBy: "Food Safety and Drug Administration, Uttar Pradesh",
    licensingAuthority: "Assistant Commissioner (Drugs), Lucknow Division",
    premises: "Shop No. 12, Ground Floor, MG Road, Hazratganj, Lucknow, UP - 226001",
    area: "180 Sq. Ft.",
    status: "Active / Verified",
    gstin: "09ABCDE1234F1Z5",
    pan: "ABCDE1234F",
    fssai: "12723999000123",
  },

  pharmacist: {
    name: "【entity-Rahul Sharma¦canonical_name=Rahul Sharma】",
    qualification: "B.Pharm",
    registrationNo: "UP-PC-12345",
    council: "Uttar Pradesh Pharmacy Council",
    regValidTill: "31 Dec 2028",
    experience: "8 Years",
    photo: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=400",
    timing: "9:00 AM - 9:00 PM",
  },

  owner: {
    name: "Rahul Kumar Sharma",
    mobile: "+91 98765 43210",
    email: "rahul.sharma@gmail.com",
  },

  stockUpdated: "25 Dec 2026, 10:30 AM",
};

export const medicines = [
  { name: "Paracetamol 650mg", brand: "Calpol", company: "【entity-GSK¦canonical_name=GSK】", category: "Fever", stock: true },
  { name: "Paracetamol 500mg", brand: "Crocin", company: "【entity-GSK¦canonical_name=GSK】", category: "Fever", stock: true },
  { name: "Azithromycin 500mg", brand: "Azee", company: "Cipla", category: "Antibiotic", stock: true },
  { name: "Amoxicillin 250mg", brand: "【entity-Mox¦canonical_name=Mox】", company: "Sun Pharma", category: "Antibiotic", stock: true },
  { name: "Cetirizine 10mg", brand: "Okacet", company: "Cipla", category: "Allergy", stock: true },
  { name: "Levocetirizine 5mg", brand: "Levocet", company: "Hetero", category: "Allergy", stock: false },
  { name: "Omeprazole 20mg", brand: "Omez", company: "Dr Reddy", category: "Acidity", stock: true },
  { name: "Pantoprazole 40mg", brand: "Pan 40", company: "Alkem", category: "Acidity", stock: true },
  { name: "Metformin 500mg", brand: "Glycomet", company: "USV", category: "Diabetes", stock: true },
  { name: "Glimepiride 1mg", brand: "Amaryl", company: "【entity-Sanofi¦canonical_name=Sanofi】", category: "Diabetes", stock: true },
  { name: "Amlodipine 5mg", brand: "Amlong", company: "Micro Labs", category: "BP", stock: true },
  { name: "Telmisartan 40mg", brand: "Telma", company: "Glenmark", category: "BP", stock: false },
  { name: "Atorvastatin 10mg", brand: "Atorva", company: "Zydus", category: "Cholesterol", stock: true },
  { name: "Diclofenac Gel", brand: "Volini", company: "Sun Pharma", category: "Pain Relief", stock: true },
  { name: "Ibuprofen 400mg", brand: "【entity-Brufen¦canonical_name=Brufen】", company: "【entity-Abbott¦canonical_name=Abbott】", category: "Pain Relief", stock: true },
  { name: "ORS Powder", brand: "Electral", company: "FDC", category: "ORS", stock: true },
  { name: "Vitamin D3 60K", brand: "Uprise D3", company: "Alkem", category: "Vitamin", stock: true },
  { name: "Multivitamin Tablet", brand: "Becosules", company: "Pfizer", category: "Vitamin", stock: true },
  { name: "Cough Syrup 100ml", brand: "Benadryl", company: "J&J", category: "Cough", stock: true },
  { name: "Antacid Syrup 200ml", brand: "Digene", company: "【entity-Abbott¦canonical_name=Abbott】", category: "Acidity", stock: false },
];






export const pharmacists = [
  {
    id: 1,
    name: " Rahul Sharma",
    qualification: "B.Pharm",
    registrationNo: "UP-PC-12345",
    council: "Uttar Pradesh Pharmacy Council",
    regValidTill: "31 Dec 2028",
    experience: "8 Years",
    mobile: "+91 98765 43210",
    email: "rahul.pharmacist@gmail.com",
    timing: "9:00 AM - 9:00 PM",
    shift: "Full Time",
    isMain: true,
    photo: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=400",
    about: "Registered pharmacist. Dawai ki sahi jankari, dose aur side effect samjhane me expert.",
    languages: ["Hindi", "English"],
  },
  {
    id: 2,
    name: "Priya Verma",
    qualification: "D.Pharm",
    registrationNo: "UP-PC-67890",
    council: "Uttar Pradesh Pharmacy Council",
    regValidTill: "31 Dec 2027",
    experience: "4 Years",
    mobile: "+91 91234 56789",
    email: "priya.verma@gmail.com",
    timing: "8:00 AM - 4:00 PM",
    shift: "Morning Shift",
    isMain: false,
    photo: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400",
    about: "Morning shift pharmacist. BP, sugar aur regular dawai ke liye guide karti hain.",
    languages: ["Hindi", "English"],
  },
  {
    id: 3,
    name: "【entity-Amit Gupta¦canonical_name=Amit Gupta】",
    qualification: "B.Pharm",
    registrationNo: "UP-PC-24680",
    council: "Uttar Pradesh Pharmacy Council",
    regValidTill: "31 Dec 2029",
    experience: "6 Years",
    mobile: "+91 99887 76655",
    email: "amit.gupta@gmail.com",
    timing: "2:00 PM - 10:00 PM",
    shift: "Evening Shift",
    isMain: false,
    photo: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400",
    about: "Evening shift pharmacist. Prescription check karke hi dawai dete hain.",
    languages: ["Hindi"],
  },
];




export const aboutData = {
  heading: "2015 Se Aapki Seva Me",
  subHeading: "Bharosa, Sahi Dawai Aur Sahi Salah",
  story:
    "Sharma Medical Store ki shuruaat 2015 me ek choti si dukaan se hui thi. Aaj hum Lucknow ke Hazratganj area me hazaro parivaro ko sahi dawai, sahi rate aur registered pharmacist ki salah ke sath seva de rahe hain. Hamara maksad sirf dawai bechna nahi hai, mareez ko sahi dawai sahi time par mile, yehi hamari pehchan hai.",
  mission:
    "Har mareez ko asli dawai, sahi jankari aur bina pareshani ke mile.",
  vision:
    "UP ka sabse bharosemand medical store banna, jaha licence, pharmacist aur stock sab saaf dikhai de.",
  since: "2015",
  totalCustomers: "50,000+",
  totalMedicines: "5,000+",
  rating: "4.9",
  totalReviews: "1,250+",
  photo: "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=1000",
  photo2: "https://images.unsplash.com/photo-1631549916768-4119b2e5f926?w=1000",
  services: [
    { icon: "💊", title: "Asli Dawai", desc: "Sirf licensed company ki asli dawai, bill ke sath." },
    { icon: "👨‍⚕️", title: "Registered Pharmacist", desc: "Har time registered pharmacist ki dekh-rekh me dawai." },
    { icon: "📦", title: "Weekly Stock Update", desc: "Website par har hafte medicine stock update hota hai." },
    { icon: "🚚", title: "Home Delivery", desc: "Paas ke area me phone par order, ghar tak delivery." },
    { icon: "🩺", title: "BP / Sugar Check", desc: "Store par BP aur sugar check ki suvidha." },
    { icon: "📄", title: "Licence Saaf Dikhai De", desc: "Drug licence aur pharmacist ki jankari website par public hai." },
  ],
  whyUs: [
    "Drug Licence Form 20, 21 ke sath legal store",
    "Bina prescription wali dawai prescription bina nahi dete",
    "Expiry date check karke hi dawai dete hain",
    "Har dawai par pakka bill milta hai",
    "Bujurgon ke liye ghar baithe phone par order",
    "QR code scan karke licence khud check kar sakte hain",
  ],
};









export const enquiries = [
  {
    id: 1,
    name: "Ramesh Kumar",
    mobile: "9876543210",
    medicine: "Paracetamol 650mg, 10 tablet",
    message: "Bhaiya bukhar hai, ghar par delivery ho jayegi kya? Address: Hazratganj, Lucknow",
    date: "25 Dec 2026, 11:30 AM",
    status: "New",
    source: "Website Form",
  },
  {
    id: 2,
    name: "Sunita Devi",
    mobile: "9123456789",
    medicine: "Metformin 500mg",
    message: "Ye sugar ki dawai har mahine chahiye, kya stock me hai?",
    date: "25 Dec 2026, 10:15 AM",
    status: "New",
    source: "WhatsApp",
  },
  {
    id: 3,
    name: "Mohd. Arif",
    mobile: "9988776655",
    medicine: "Azithromycin 500mg",
    message: "Prescription photo bheja hai, dawai mil jayegi?",
    date: "24 Dec 2026, 8:45 PM",
    status: "Replied",
    source: "WhatsApp",
  },
  {
    id: 4,
    name: "Priya Singh",
    mobile: "9001122334",
    medicine: "Vitamin D3 60K",
    message: "Price bata dijiye aur timing kya hai store ki?",
    date: "24 Dec 2026, 6:20 PM",
    status: "Replied",
    source: "Website Form",
  },
  {
    id: 5,
    name: "Vijay Gupta",
    mobile: "9450123456",
    medicine: "Telma 40mg",
    message: "BP ki dawai khatm ho gayi hai, kal subah milegi?",
    date: "24 Dec 2026, 1:10 PM",
    status: "Done",
    source: "Call",
  },
  {
    id: 6,
    name: "Kavita Verma",
    mobile: "9334455667",
    medicine: "Benadryl Cough Syrup",
    message: "Bachche ke liye khansi ki dawai chahiye, umar 6 saal hai.",
    date: "23 Dec 2026, 7:30 PM",
    status: "Done",
    source: "Website Form",
  },
];










export const licences = [
  {
    id: 1,
    type: "Form 20",
    number: "UP3220B000123",
    issuedBy: "Drug Licensing Authority, Lucknow",
    issueDate: "2022-04-01",
    validTill: "2027-03-31",
    status: "Active",
    image: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=800",
  },
  {
    id: 2,
    type: "Form 21",
    number: "UP3221B000123",
    issuedBy: "Drug Licensing Authority, Lucknow",
    issueDate: "2022-04-01",
    validTill: "2027-03-31",
    status: "Active",
    image: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=800",
  },
  {
    id: 3,
    type: "GST Certificate",
    number: "09ABCDE1234F1Z5",
    issuedBy: "GST Department, UP",
    issueDate: "2022-05-10",
    validTill: "Lifetime",
    status: "Active",
    image: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=800",
  },
  {
    id: 4,
    type: "Trade Licence",
    number: "LMC/TRADE/2024/5678",
    issuedBy: "Lucknow Municipal Corporation",
    issueDate: "2024-04-01",
    validTill: "2026-03-31",
    status: "Renewal Due",
    image: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=800",
  },
];








export const stockHistory = [
  {
    id: 1,
    medicine: "Paracetamol 650mg",
    brand: "Calpol",
    action: "In Stock",
    quantity: "+100 Strip",
    note: "Naya stock aaya, distributor se",
    by: "【entity-Rahul Sharma¦canonical_name=Rahul Sharma】",
    date: "25 Dec 2026, 11:00 AM",
  },
  {
    id: 2,
    medicine: "Azithromycin 500mg",
    brand: "Azee",
    action: "Out of Stock",
    quantity: "0",
    note: "Stock khatm ho gaya, order karna hai",
    by: "Anjali Verma",
    date: "25 Dec 2026, 10:20 AM",
  },
  {
    id: 3,
    medicine: "Metformin 500mg",
    brand: "Glycomet",
    action: "In Stock",
    quantity: "+50 Strip",
    note: "Monthly stock aaya",
    by: "【entity-Rahul Sharma¦canonical_name=Rahul Sharma】",
    date: "24 Dec 2026, 6:45 PM",
  },
  {
    id: 4,
    medicine: "Vitamin D3 60K",
    brand: "Uprise-D3",
    action: "Add",
    quantity: "+20 Strip",
    note: "Nayi dawai pehli baar add ki",
    by: "【entity-Rahul Sharma¦canonical_name=Rahul Sharma】",
    date: "24 Dec 2026, 4:10 PM",
  },
  {
    id: 5,
    medicine: "Benadryl Cough Syrup",
    brand: "Benadryl",
    action: "Out of Stock",
    quantity: "0",
    note: "Khansi ke season me jaldi khatm ho gaya",
    by: "Sandeep Gupta",
    date: "24 Dec 2026, 1:30 PM",
  },
  {
    id: 6,
    medicine: "Telma 40mg",
    brand: "Telma",
    action: "In Stock",
    quantity: "+30 Strip",
    note: "BP wale regular customer ke liye mangwaya",
    by: "Anjali Verma",
    date: "23 Dec 2026, 7:15 PM",
  },
  {
    id: 7,
    medicine: "Pantoprazole 40mg",
    brand: "Pan 40",
    action: "Update",
    quantity: "-10 Strip",
    note: "Expiry ke paas wali strip wapas bheji",
    by: "Rahul Sharma",
    date: "23 Dec 2026, 12:00 PM",
  },
  {
    id: 8,
    medicine: "Cetirizine 10mg",
    brand: "Cetzine",
    action: "Delete",
    quantity: "-",
    note: "Purani dawai list se hatayi",
    by: "Rahul Sharma",
    date: "22 Dec 2026, 5:40 PM",
  },
];












export const qrCodes = [
  {
    id: 1,
    title: "Store Website QR",
    type: "Website",
    value: "https://sharma-medical.vercel.app",
    note: "Scan karke website khulegi, licence aur stock dikhega",
    showPublic: true,
    date: "25 Dec 2026",
  },
  {
    id: 2,
    title: "WhatsApp QR",
    type: "WhatsApp",
    value: "https://wa.me/919876543210",
    note: "Scan karke seedha WhatsApp par message jayega",
    showPublic: true,
    date: "25 Dec 2026",
  },
  {
    id: 3,
    title: "UPI Payment QR",
    type: "UPI Payment",
    value: "upi://pay?pa=9876543210@upi&pn=Sharma Medical Store",
    note: "Counter par payment ke liye",
    showPublic: false,
    date: "24 Dec 2026",
  },
  {
    id: 4,
    title: "Google Map QR",
    type: "Location",
    value: "https://maps.google.com/?q=Sharma+Medical+Store+Lucknow",
    note: "Scan karke store ka rasta dikhega",
    showPublic: true,
    date: "24 Dec 2026",
  },
];