// HunterEdu.uz — Quiz Questions Database
const QUIZ_DATA = {
  python: {
    title: "Python Dasturlash",
    icon: "🐍",
    color: "#37c871",
    questions: [
      { q: "Python'da ro'yxat (list) yaratish uchun qaysi qavslar ishlatiladi?", opts: ["()", "[]", "{}", "<>"], ans: 1 },
      { q: "Python'da 'print()' funksiyasi nima qiladi?", opts: ["Ma'lumot kiritadi", "Ekranga chiqaradi", "O'zgaruvchi yaratadi", "Dasturni to'xtatadi"], ans: 1 },
      { q: "Python'da '#' belgisi nima uchun ishlatiladi?", opts: ["Ko'paytirish", "Izoh (comment) yozish", "String boshlanishi", "Import qilish"], ans: 1 },
      { q: "Quyidagilardan qaysi biri Python ma'lumot turi emas?", opts: ["int", "str", "varchar", "float"], ans: 2 },
      { q: "Python'da 'len()' funksiyasi nima qaytaradi?", opts: ["Eng katta elementni", "Elementlar sonini", "Eng kichik elementni", "O'rtacha qiymatni"], ans: 1 },
      { q: "'for i in range(5)' necha marta takrorlanadi?", opts: ["4 marta", "5 marta", "6 marta", "Cheksiz"], ans: 1 },
      { q: "Python'da lug'at (dictionary) qaysi qavslar bilan yaratiladi?", opts: ["[]", "()", "{}", "<>"], ans: 2 },
      { q: "'def' kalit so'zi nima uchun ishlatiladi?", opts: ["O'zgaruvchi yaratish", "Funksiya aniqlash", "Sinfni import qilish", "Tsiklni boshlash"], ans: 1 },
      { q: "Python'da 10 / 3 natijasi nima?", opts: ["3", "3.33", "3.3333...", "10"], ans: 2 },
      { q: "Python'da 'True' va 'False' qaysi turga mansub?", opts: ["int", "str", "bool", "float"], ans: 2 }
    ]
  },
  kiberxavfsizlik: {
    title: "Kiberxavfsizlik",
    icon: "🔐",
    color: "#00b4ff",
    questions: [
      { q: "Phishing hujumi nima?", opts: ["Virus tarqatish", "Firibgarlik orqali ma'lumot o'g'irlash", "DDoS hujum", "Tarmoqni skanerlash"], ans: 1 },
      { q: "SSL sertifikati nima uchun kerak?", opts: ["Saytni tezlashtirish", "Ma'lumotlarni shifrlash", "Viruslardan himoya", "SEO yaxshilash"], ans: 1 },
      { q: "VPN nima?", opts: ["Antivirus dastur", "Virtual shaxsiy tarmoq", "Operatsion tizim", "Dasturlash tili"], ans: 1 },
      { q: "Brute force hujumi nima?", opts: ["Parolni taxmin qilish usuli", "Tarmoqni buzish", "Virus yuborish", "Email o'g'irlash"], ans: 0 },
      { q: "Firewall (xavfsizlik devori) nima qiladi?", opts: ["Viruslarni o'chiradi", "Tarmoq trafikini filtrlaydi", "Parollarni saqlaydi", "Email yuboradi"], ans: 1 },
      { q: "Ransomware nima?", opts: ["Bepul dastur", "Ma'lumotlarni shifrlab pul talab qiladigan virus", "Xavfsizlik vositasi", "Tarmoq protokoli"], ans: 1 },
      { q: "Two-Factor Authentication (2FA) nima?", opts: ["Ikki parol kiritish", "Ikki bosqichli tekshiruv", "Ikki kompyuterda kirish", "Ikki email manzil"], ans: 1 },
      { q: "Social engineering nima?", opts: ["Ijtimoiy tarmoq yaratish", "Odamlarni aldab ma'lumot olish", "Dastur yaratish", "Server sozlash"], ans: 1 },
      { q: "Hash funksiyasi nima uchun ishlatiladi?", opts: ["Fayllarni siqish", "Ma'lumotni bir tomonlama shifrlash", "Rasmlarni tahrirlash", "Tarmoqni tezlashtirish"], ans: 1 },
      { q: "CVE nima?", opts: ["Dasturlash tili", "Zaifliklar ro'yxati", "Antivirus dastur", "Operatsion tizim"], ans: 1 }
    ]
  },
  linux: {
    title: "Linux & Terminal",
    icon: "🐧",
    color: "#8b5cf6",
    questions: [
      { q: "Linux'da joriy katalogni ko'rsatadigan buyruq qaysi?", opts: ["cd", "pwd", "ls", "dir"], ans: 1 },
      { q: "'chmod 755' buyrug'ida '7' nima anglatadi?", opts: ["Faqat o'qish", "O'qish, yozish, bajarish", "Faqat bajarish", "Hech qanday ruxsat yo'q"], ans: 1 },
      { q: "Linux'da root foydalanuvchi nima?", opts: ["Oddiy foydalanuvchi", "Super administrator", "Mehmon", "Tizim xizmati"], ans: 1 },
      { q: "'grep' buyrug'i nima qiladi?", opts: ["Faylni nusxalaydi", "Matn qidiradi", "Katalog yaratadi", "Faylni o'chiradi"], ans: 1 },
      { q: "Linux'da ishlovchi jarayonlarni ko'rsatadigan buyruq qaysi?", opts: ["ls", "ps", "cd", "mv"], ans: 1 },
      { q: "'sudo' nima anglatadi?", opts: ["Super User Do", "System Update", "Secure Upload", "Switch User Directory"], ans: 0 },
      { q: "Linux'da '.bashrc' fayli nima uchun ishlatiladi?", opts: ["Tizimni yuklash", "Terminal sozlamalari", "Tarmoq konfiguratsiyasi", "Foydalanuvchi paroli"], ans: 1 },
      { q: "'apt' yoki 'yum' nima?", opts: ["Matn muharriri", "Paket menejeri", "Tarmoq vositasi", "Fayl arxivatori"], ans: 1 },
      { q: "'/etc/passwd' fayli nimani saqlaydi?", opts: ["Parollarni", "Foydalanuvchi ma'lumotlarini", "Tarmoq sozlamalarini", "Log fayllarni"], ans: 1 },
      { q: "Linux'da '|' (pipe) belgisi nima qiladi?", opts: ["Faylni o'chiradi", "Bir buyruq natijasini ikkinchisiga beradi", "Katalog yaratadi", "Ruxsat beradi"], ans: 1 }
    ]
  },
  tarmoq: {
    title: "Tarmoq Asoslari",
    icon: "🌐",
    color: "#00e5ff",
    questions: [
      { q: "IP manzil nima?", opts: ["Veb sayt nomi", "Qurilma identifikatori", "Dastur nomi", "Parol turi"], ans: 1 },
      { q: "DNS nima qiladi?", opts: ["Viruslardan himoya qiladi", "Domen nomini IP manzilga aylantiradi", "Ma'lumotlarni shifrlaydi", "Fayllarni yuklaydi"], ans: 1 },
      { q: "HTTP'ning to'liq nomi nima?", opts: ["HyperText Transfer Protocol", "High Technical Transfer Process", "Hyper Terminal Text Program", "High Transfer Text Protocol"], ans: 0 },
      { q: "Port 80 qaysi xizmat uchun ishlatiladi?", opts: ["FTP", "SSH", "HTTP", "SMTP"], ans: 2 },
      { q: "MAC manzil nima?", opts: ["IP manzil turi", "Tarmoq kartasi identifikatori", "Veb sayt manzili", "Email manzili"], ans: 1 },
      { q: "TCP va UDP'ning asosiy farqi nima?", opts: ["Tezlik vs xavfsizlik", "Ishonchlilik vs tezlik", "Katta vs kichik", "Yangi vs eski"], ans: 1 },
      { q: "Subnet mask nima uchun kerak?", opts: ["Tarmoqni bo'laklarga ajratish", "Viruslardan himoya", "Tezlikni oshirish", "Paroll himoyasi"], ans: 0 },
      { q: "DHCP nima qiladi?", opts: ["Domen nomini hal qiladi", "Avtomatik IP manzil beradi", "Ma'lumotni shifrlaydi", "Fayllarni uzatadi"], ans: 1 },
      { q: "Ping buyrug'i nima tekshiradi?", opts: ["Veb sayt dizaynini", "Tarmoq ulanishini", "Parol kuchliligini", "Fayl hajmini"], ans: 1 },
      { q: "OSI modelida nechta qatlam bor?", opts: ["4", "5", "7", "10"], ans: 2 }
    ]
  },
  web: {
    title: "Web Dasturlash",
    icon: "💻",
    color: "#ff6b9d",
    questions: [
      { q: "HTML nima?", opts: ["Dasturlash tili", "Belgilash tili", "Operatsion tizim", "Ma'lumotlar bazasi"], ans: 1 },
      { q: "CSS nima uchun ishlatiladi?", opts: ["Ma'lumotlarni saqlash", "Sahifani bezash/stilizatsiya qilish", "Server dasturlash", "Ma'lumotlar bazasi"], ans: 1 },
      { q: "JavaScript qayerda ishlaydi?", opts: ["Faqat serverda", "Faqat brauzerda", "Brauzer va serverda", "Faqat mobileda"], ans: 2 },
      { q: "<div> tegi nima uchun ishlatiladi?", opts: ["Rasm qo'yish", "Konteyner/bo'lim yaratish", "Havola qo'yish", "Sarlavha yozish"], ans: 1 },
      { q: "Responsive dizayn nima?", opts: ["Tez yuklanadigan sayt", "Turli ekranlarga moslashadigan dizayn", "3D dizayn", "Animatsiyali sayt"], ans: 1 },
      { q: "API nima?", opts: ["Dasturlash tili", "Dasturlar orasidagi aloqa interfeysi", "Operatsion tizim", "Brauzer turi"], ans: 1 },
      { q: "JSON formatida ma'lumot qanday ko'rinishda bo'ladi?", opts: ["XML teglari bilan", "Kalit-qiymat juftliklari", "Faqat raqamlar", "HTML kodlar"], ans: 1 },
      { q: "localStorage nima?", opts: ["Serverda saqlash", "Brauzerda mahalliy saqlash", "Bulutli saqlash", "Fayllar tizimi"], ans: 1 },
      { q: "Git nima uchun kerak?", opts: ["Saytni bezash", "Versiya boshqaruvi", "Server sozlash", "Ma'lumotlar bazasi"], ans: 1 },
      { q: "CORS xatosi nima sabab bo'ladi?", opts: ["Noto'g'ri CSS", "Boshqa domendan so'rov ruxsatsiz", "JavaScript xatosi", "HTML noto'g'ri"], ans: 1 }
    ]
  }
};
