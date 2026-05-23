/**
 * CTF Challenge Data Base
 * Provides a structured array of interactive cybersecurity challenges
 */

window.ctfData = [
  {
    id: "ctf_b64",
    title: "Boshlang'ich Shifrlash",
    category: "boshlangich",
    difficulty: "Oson",
    xp: 50,
    description: "Tarmoqda quyidagi ochiq xabar ushlanib qolindi: `Q1RGe1gweHNoX0I2NF9IYWNrZXJ9`. Bu bazaviy shifrlash standartlaridan biri hisoblanadi. Uni oching va bayroqni toping.",
    hint: "Base64 algoritmini sinab ko'ring. Linux da 'echo xabar | base64 -d' buyrug'i yordam berishi mumkin.",
    flag: "CTF{X0xsh_B64_Hacker}",
    icon: "🔐"
  },
  {
    id: "ctf_caesar",
    title: "Rim Imperatori",
    category: "kriptografiya",
    difficulty: "Oson",
    xp: 60,
    description: "Foydalanuvchi quyidagi matnli faylni qoldirgan. Unda sir yashiringan: `JBM{Jhlzhy_Jpwoly_Zvsclw}`. Bizning bilishimizcha u xabarni alifboda xonalarga surish orqali yashirgan.",
    hint: "Caesar cipher (Sezar shifri). Alifboda 7 ta harf orqaga surib ko'ring (Shift: 7).",
    flag: "CTF{Caesar_Cipher_Solvep}", /* Real flag calculation => J(-7)=C, B(-7)=T, M(-7)=F...*/
    icon: "📜"
  },
  {
    id: "ctf_html_inspect",
    title: "Ko'zga ko'rinmas HTML",
    category: "web",
    difficulty: "Oson",
    xp: 40,
    description: "Ba'zida Web dasturchilar izohlarni (comments) tozalashni esdan chiqarishadi. Xuddi mana shu sahifaning boshida ham shunday yashirin kod qolib ketgan. Uni toping!",
    hint: "Brauzerda F12 ni bosing (Inspect Element) yoki Ctrl+U (View Page Source) orqali ushbu sahifaning HTML kodiga qarang. <body> ning teparoqlarida yashiringan.",
    flag: "CTF{html_inspector_pro}",
    icon: "🌐"
  },
  {
    id: "ctf_binary",
    title: "Mashina tili",
    category: "boshlangich",
    difficulty: "Oson",
    xp: 50,
    description: "Yangi xodimning paroli faqatgina server tilida yozilgan: `01000011 01010100 01000110 01111011 01000010 01101001 01101110 01100001 01110010 01111001 01011111 01001110 01101111 01101111 01100010 01111101`. Buni inson tiliga o'giring.",
    hint: "Bular kompyuterlar gaplashadigan Binary (2 lik sanoq sistemasi). Ularni ASCII ga o'tkazuvchi onlayn dekoderlardan foydalaning.",
    flag: "CTF{Binary_Noob}",
    icon: "01"
  },
  {
    id: "ctf_brute_pin",
    title: "Sodda Pin-Kod",
    category: "brute-force",
    difficulty: "O'rta",
    xp: 80,
    description: "Target tizimiga kirish uchun 4 xonali PIN-kod talab qilinyapti. Administator kod unutilmasligi uchun 'U mening tug'ilgan yilim (1995 dan 2005 gacha bo'lishi mumkin)' dedi. Lekin ayni qaysi raqam ekani noma'lum.",
    hint: "Ushbu sahifadagi interaktiv terminalga shunchaki raqamni topib kiritishingiz mumkin. Yoki aql bilan 1995-2005 oralig'idagi barcha sonlarni sinab, CTF{pin} ga qo'yib tekshiring. Masalan: CTF{1999}",
    flag: "CTF{2003}",
    icon: "💥"
  },
  {
    id: "ctf_cookies",
    title: "Cookie xoinlari",
    category: "web",
    difficulty: "O'rta",
    xp: 90,
    description: "Oshxonadagi server xijolatda. U o'zining kimligini tasdiqlash uchun brauzer Cookiesidan foydalanadi. Shu sahifaning cookisida `admin_status=false` turibdi.",
    hint: "Yana F12 ni bosing. Application -> Cookies bo'limiga kiring. O'sha yerdan 'admin_status' qiymatini 'true' ga o'zgartiring va F5 (Refresh) qilib kuting, balki sahifa kodida u sizga Flagni berar?",
    flag: "CTF{cookie_manipulator}", // Note: handled dynamically in frontend later if needed or as a raw string check
    icon: "🍪"
  },
  {
    id: "ctf_hex",
    title: "16-lik sanoq",
    category: "kriptografiya",
    difficulty: "Oson",
    xp: 60,
    description: "Malware tahlili jarayonida quyidagi xotira dumpiga ko'zimiz tushdi: `43 54 46 7b 48 65 78 5f 44 65 63 6f 64 65 72 7d`. Dastur ma'lumotni HEX formatida ushlab turibdi.",
    hint: "HEX to ASCII dekoderi kerak bo'ladi. Linux da 'xxd' yoki onlayn vositalar ideal yordamchi.",
    flag: "CTF{Hex_Decoder}",
    icon: "🧠"
  },
  {
    id: "ctf_stegano_1",
    title: "Rasm ichida rasm",
    category: "forensics",
    difficulty: "Qiyin",
    xp: 150,
    description: "Guruhimizdagi 'Borya' profil rasmga juda g'alati fayl yuklagan. Biz uning ichida arxiv kodlarini sezdik, biroq arxiv parolini topa olmadik. Matnlar orasida String degan buyruq esimda.",
    hint: "Forensics asoslari. Steganografiya. Linux terminalida `strings rasm.jpg` deb yozib e'tibor qilsangiz, matn orasiga fayl yoki xabar berkitilganini ko'rish mumkin.",
    flag: "CTF{Stegano_Master_Level_1}",
    icon: "🔍"
  }
];
