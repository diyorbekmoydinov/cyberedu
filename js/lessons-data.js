const lessonData = {
  python: {
    title: "Python 10x: Noldan Mutaxassisgacha",
    description: "Xakerlik sirlari va 35 bosqichdan iborat eng mukammal Python yo'riqnomasi.",
    chapters: [
      { id: "ch1", title: "1-dars: Tizimga Kirish (Hello World) va Python Tarixi", duration: "15 min", xp: 15, content: `<h2>Python — Sizning kiber-qurolingiz va uning kelib chiqishi</h2>
<p>Python o'qish va yozish uchun eng oson tildir, ammo uning ortida qiziqarli tarix yotadi. Python 1980-yillarning oxirida Niderlandiyalik dasturchi <strong>Guido van Rossum</strong> tomonidan yaratilgan va birinchi marta 1991-yilda ommaga e'lon qilingan. Guido bu tilni ABC deb nomlangan boshqa bir tilning kamchiliklarini to'g'rilash va dasturlashni inson tiliga imkon qadar yaqinlashtirish maqsadi bilan yozib chiqqan.</p>

<h3>Nega aynan "Python"?</h3>
<p>Ko'pchilik o'ylaganidek, tilning nomi ilon (Piton) nomidan olinmagan. Guido van Rossum o'sha paytda mashhur bo'lgan Britaniyaning komedik teleko'rsatuvi — <em>"Monty Python's Flying Circus"</em> muxlisi edi va dasturlash tilini aynan shu ko'rsatuv sharafiga shunday atagan.</p>

<h3>Nima uchun Python'ni o'rganishimiz kerak?</h3>
<ul>
  <li><strong>Soddalik va O'qishga qulaylik:</strong> Python kodi deyarli oddiy ingliz tiliga o'xshaydi. Bu esa dasturni yozishdan ko'ra, uning mantig'iga ko'proq e'tibor qaratish imkonini beradi.</li>
  <li><strong>Kiberxavfsizlikdagi o'rni:</strong> Xavfsizlik mutaxassislari, Pentesterlar va xakerlar turli tarmoq skriptlari, exploitlar va avtomatlashtirilgan vositalarni yozishda Python'dan keng foydalanadilar.</li>
  <li><strong>Boy kutubxonalar:</strong> Python'da deyarli barcha narsa uchun tayyor kod (kutubxona) mavjud. Tarmoqqa ulanish, sun'iy intellekt yaratish yoki ma'lumotlarni tahlil qilish uchun noldan kod yozishingiz shart emas.</li>
</ul>

<h3>Kelajakda bizga nimaga kerak bo'ladi?</h3>
<p>Python nafaqat bugungi kunning, balki kelajakning ham asosiy tilidir. <strong>Sun'iy Intellekt (AI)</strong>, Data Science, Machine Learning va avtomatlashtirish kabi eng tez rivojlanayotgan sohalar to'g'ridan-to'g'ri Python'ga bog'langan. Agar siz kompyuterlarni o'z izmingizga bo'ysundirib, katta tizimlarni himoya qilishni yoki ulardagi zaifliklarni topishni (Hacking) maqsad qilgan bo'lsangiz, Python sizning birinchi va eng ishonchli qurolingizga aylanadi.</p>

<p>Keling, ilk qadamingizni tashlaymiz. O'ng tarafdagi Qora oynada xakerning ilk vazifasi - ekranga matn chiqarishni sinang!</p>

<pre><code class="language-python"># Ilk kod! \nprint("Hello, HunterEdu!")\nprint("Terminal faol...")\nprint("Python orqali tizimga muvaffaqiyatli ulandik.")</code></pre>
<blockquote class="info-quote">💡 Kodni yozib <b>▶ Ishga tushirish</b> tugmasini bosing.</blockquote>
<div class="mini-test" style="margin-top: 30px; padding: 20px; background: rgba(0,255,136,0.05); border: 1px solid rgba(0,255,136,0.2); border-radius: 12px;">
  <h3 style="color: var(--accent-green); margin-bottom: 10px; font-size: 1.1rem; border-bottom: none; padding-bottom: 0;">🧠 Bilimni tekshiramiz:</h3>
  <p style="margin-bottom: 0;"><strong>Savol:</strong> Python dasturlash tili kim tomonidan yaratilgan va u nima uchun 'Python' deb nomlangan?</p>
  <details style="margin-top: 15px; cursor: pointer;">
    <summary style="font-weight: bold; color: var(--accent-blue); outline: none;">Javobni ko'rish</summary>
    <div style="margin-top: 10px; padding: 10px; background: rgba(255,255,255,0.05); border-left: 3px solid var(--accent-blue); border-radius: 4px;">
      <strong>To'g'ri javob:</strong> Guido van Rossum tomonidan yaratilgan. Nomi 'Monty Python' komedik ko'rsatuvidan olingan, ilon nomidan emas.
    </div>
  </details>
</div>` },
      { id: "ch2", title: "2-dars: Xotira Qutilari (O'zgaruvchilar)", duration: "15 min", xp: 20, content: `<h2>O'zgaruvchilar (Variables) - Ma'lumotlarni Saqlash</h2>
<p>Dasturlashda ma'lumotlarni kompyuter xotirasida saqlash va ularni keyinroq ishlatish uchun bizga <strong>o'zgaruvchilar</strong> kerak bo'ladi. Ularni ustiga ism yozilgan yopiq qutilarga o'xshatish mumkin. Siz qutining ichiga istalgan narsani (sonlar, matnlar) solib qo'yasiz va qachon kerak bo'lsa, quti nomini aytib ichidagi narsani olasiz.</p>
<h3>Kiberxavfsizlikda nima uchun kerak?</h3>
<p>Tasavvur qiling, siz serverdan minglab IP manzillarni yoki parollarni o'g'irlab oldingiz. Ularni havoda saqlay olmaysiz. Barcha IP manzillar va nishonlar o'zgaruvchilar ichida saqlanadi va tahlil qilinadi.</p>
<h3>Python Data Tiplari (Kutubxona kerak emas)</h3>
<ul>
  <li><code>String (str)</code> - Matnlar. Qo'shtirnoq ichida yoziladi: <code>"Mr.Robot"</code></li>
  <li><code>Integer (int)</code> - Butun sonlar: <code>99</code></li>
  <li><code>Float (float)</code> - O'nlik (nuqtali) sonlar: <code>3.14</code></li>
  <li><code>Boolean (bool)</code> - Mantiqiy rost (<code>True</code>) yoki yolg'on (<code>False</code>) qiymatlar.</li>
</ul>
<pre><code class="language-python"># O'zgaruvchilarni e'lon qilamiz:
hacker_ismi = "Mr.Robot"      # Matn turi (String)
daraja = 99                   # Butun son (Integer)
aniqlik_foizi = 99.9          # O'nlik son (Float)
admin_huquqi_bormi = True     # Mantiqiy (Boolean)

# Ularni ekranga (terminalga) chiqaramiz
print("Xaker ismi:", hacker_ismi)
print("Hujum kuchi:", daraja)
print("Tizimga kirish mumkinmi?", admin_huquqi_bormi)</code></pre>
<blockquote class="info-quote">💡 Kodni yozib <b>▶ Ishga tushirish</b> tugmasini bosing va har xil o'zgaruvchilar terminalga qanday chiqishini ko'ring!</blockquote>
<div class="mini-test" style="margin-top: 30px; padding: 20px; background: rgba(0,255,136,0.05); border: 1px solid rgba(0,255,136,0.2); border-radius: 12px;">
  <h3 style="color: var(--accent-green); margin-bottom: 10px; font-size: 1.1rem; border-bottom: none; padding-bottom: 0;">🧠 Bilimni tekshiramiz:</h3>
  <p style="margin-bottom: 0;"><strong>Savol:</strong> Dasturlashda o'zgaruvchi (variable) nima vazifani bajaradi?</p>
  <details style="margin-top: 15px; cursor: pointer;">
    <summary style="font-weight: bold; color: var(--accent-blue); outline: none;">Javobni ko'rish</summary>
    <div style="margin-top: 10px; padding: 10px; background: rgba(255,255,255,0.05); border-left: 3px solid var(--accent-blue); border-radius: 4px;">
      <strong>To'g'ri javob:</strong> U ma'lumotlarni (matn, son va hokazo) kompyuter xotirasida saqlab turadigan 'quti' vazifasini bajaradi.
    </div>
  </details>
</div>` },
      { id: "ch3", title: "3-dars: Himoya devori (If/Elif/Else)", duration: "20 min", xp: 25, content: `<h2>Shartlar va Mantiq - Qaror Qabul Qilish</h2>
<p>Kompyuter shunchaki buyruqlarni bajaradigan kar mašina emas. Biz unga <strong>"Agar falon ish bo'lsa, buni qil, aks holda buni qil"</strong> deb o'rgatishimiz mumkin. Buni <code>if</code>, <code>elif</code> va <code>else</code> yordamida amalga oshiramiz.</p>
<h3>Kiberxavfsizlikda qanday ishlatiladi?</h3>
<p>Himoya devori (Firewall) qanday ishlaydi deb o'ylaysiz? U ham huddi shu shartlardan iborat: "AGAR IP manzil qora ro'yxatda bo'lsa (if) -> BLOKLA, AKS HOLDA (else) -> RUXSAT BER". Ushbu mantiq barcha kiber-hujum va himoya tizimlarining yuragi hisoblanadi.</p>
<h3>Muhim Sintaksis</h3>
<p>Python'da <code>if</code> sharti yozilgach, uning ichidagi qatorlar doim **4 ta probel (bo'sh joy)** tashlab yozilishi shart. Bu kod qayerdan boshlanib qayerda tugashini bildiradi.</p>
<pre><code class="language-python">parol = "root123"

# Parolni tekshiramiz:
if parol == "root123":
    # Agar parol to'g'ri bo'lsa:
    print("✅ Tizimga ruxsat berildi. Xush kelibsiz, Admin!")
elif parol == "guest":
    # Agar parol mehmon paroli bo'lsa:
    print("⚠️ Ruxsat cheklangan. Mehmon rejimi.")
else:
    # Agar umuman xato bo'lsa:
    print("❌ XATO: Parol noto'g'ri. Hujum aniqlandi!")</code></pre>
<blockquote class="warning-quote">⚠️ Diqqat qiling: <code>==</code> belgisi "tengmi?" deb tekshirish uchun ishlatiladi. Bitta <code>=</code> belgisi esa qiymat berish (o'zgaruvchi yaratish) uchun ishlatiladi.</blockquote>
<div class="mini-test" style="margin-top: 30px; padding: 20px; background: rgba(0,255,136,0.05); border: 1px solid rgba(0,255,136,0.2); border-radius: 12px;">
  <h3 style="color: var(--accent-green); margin-bottom: 10px; font-size: 1.1rem; border-bottom: none; padding-bottom: 0;">🧠 Bilimni tekshiramiz:</h3>
  <p style="margin-bottom: 0;"><strong>Savol:</strong> If va Else qanday hollarda ishlatiladi?</p>
  <details style="margin-top: 15px; cursor: pointer;">
    <summary style="font-weight: bold; color: var(--accent-blue); outline: none;">Javobni ko'rish</summary>
    <div style="margin-top: 10px; padding: 10px; background: rgba(255,255,255,0.05); border-left: 3px solid var(--accent-blue); border-radius: 4px;">
      <strong>To'g'ri javob:</strong> Dastur qaror qabul qilishi kerak bo'lganda. Masalan, parol to'g'ri bo'lsa (if) tizimga kiritadi, noto'g'ri bo'lsa (else) bloklaydi.
    </div>
  </details>
</div>` },
      { id: "ch4", title: "4-dars: Mantiqiy Qopqonlar (and, or, not)", duration: "20 min", xp: 30, content: `<h2>Mantiqiy Operatorlar (Logical Operators)</h2>
<p>Ba'zida bitta emas, bir nechta shart bir vaqtda bajarilishi kerak bo'ladi. Masalan, "Foydalanuvchi Admin BO'LSA **VA** uning IP manzili O'zbekistondan BO'LSA". Buni ulash uchun mantiqiy operatorlardan foydalanamiz.</p>
<h3>Operatorlar izohi</h3>
<ul>
  <li><code>and</code> (VA) - Barcha shartlar rost (True) bo'lsagina ishlaydi.</li>
  <li><code>or</code> (YOKI) - Shartlardan kamida bittasi rost bo'lsa ham ishlaydi.</li>
  <li><code>not</code> (EMAS) - Shartning teskarisini oladi (rostni yolg'on qiladi).</li>
</ul>
<h3>Real Vaziyat</h3>
<p>Tasavvur qiling, siz bank tizimi xavfsizligini tekshiryapsiz. Tranzaksiyani o'tkazish uchun foydalanuvchida ham parol to'g'ri bo'lishi kerak, ham maxfiy SMS kod to'g'ri kiritilishi kerak.</p>
<pre><code class="language-python">ip_manzil = "192.168.1.1"
admin_mi = True
xavfli_hudud = False

# AND ishlashi (Ikkalasi ham rost bo'lishi kerak):
if ip_manzil == "192.168.1.1" and admin_mi == True:
    print("🔓 Root serverga ulanish muvaffaqiyatli.")

# OR ishlashi (Bittasi rost bo'lsa yetarli):
if ip_manzil == "10.0.0.5" or admin_mi == True:
    print("⚡ Zaxira serveriga ruxsat berildi.")

# NOT ishlashi (Teskari mantiq):
if not xavfli_hudud:
    print("✅ Tizim xavfsiz, xakerlik izlari yo'q.")</code></pre>
<div class="mini-test" style="margin-top: 30px; padding: 20px; background: rgba(0,255,136,0.05); border: 1px solid rgba(0,255,136,0.2); border-radius: 12px;">
  <h3 style="color: var(--accent-green); margin-bottom: 10px; font-size: 1.1rem; border-bottom: none; padding-bottom: 0;">🧠 Bilimni tekshiramiz:</h3>
  <p style="margin-bottom: 0;"><strong>Savol:</strong> 'and' (VA) operatori ishlashi uchun nechta shart rost bo'lishi kerak?</p>
  <details style="margin-top: 15px; cursor: pointer;">
    <summary style="font-weight: bold; color: var(--accent-blue); outline: none;">Javobni ko'rish</summary>
    <div style="margin-top: 10px; padding: 10px; background: rgba(255,255,255,0.05); border-left: 3px solid var(--accent-blue); border-radius: 4px;">
      <strong>To'g'ri javob:</strong> Barcha ulangan shartlar rost (True) bo'lishi shart. Biri xato bo'lsa ham ishlamaydi.
    </div>
  </details>
</div>` },
      { id: "ch5", title: "5-dars: Cheksiz Hujum (For va While)", duration: "25 min", xp: 35, content: `<h2>Sikllar (Loops) - Tinimsiz Takrorlash</h2>
<p>Kompyuterlarning eng zo'r xususiyati — ular zerikmaydi! Agar kompyuterga bitta ishni 1,000,000 marta takrorlashni buyursangiz, uni bir necha soniyada bajaradi. Buning uchun bizga <code>for</code> va <code>while</code> sikllari yordam beradi.</p>
<h3>Kiberxavfsizlikdagi o'rni</h3>
<p><strong>Brute-Force (Qo'pol kuch)</strong> hujumlari qanday ishlaydi? Xaker dastur yozadi va minglab parollarni ro'yxatdan olib, birma-bir tizimga kiritib tekshiraveradi. Yoki DDoS hujumlari serverga tinimsiz, millionlab so'rovlar jo'natadi. Bularning barchasi sikllar orqali qilinadi.</p>
<h3>For va While farqi</h3>
<ul>
  <li><code>for</code> - Aniq bir chegaragacha yoki ro'yxatning oxirigacha ishlaydi.</li>
  <li><code>while</code> - Shart to'g'ri (True) bo'lib turgunicha CHEKSIZ ishlayveradi.</li>
</ul>
<pre><code class="language-python"># 1. FOR sikli bilan hujum to'lqinlarini yasaymiz:
print("--- DDoS Hujum Simulyatsiyasi ---")
for i in range(1, 6): # 1 dan 5 gacha sanaydi
    print(f"Hujum paketlari yuborilmoqda... To'lqin {i}")

# 2. WHILE sikli yordamida ortga sanash:
print("
--- O'z-o'zini yo'q qilish protokoli ---")
soniya = 5
while soniya > 0:
    print(f"Portlashga {soniya} soniya qoldi!")
    soniya = soniya - 1 # Har safar 1 ga kamayadi
    
print("BOOM! Tizim vayron bo'ldi.")</code></pre>
<blockquote class="info-quote">💡 Kodni yozayotganda sikllar qanday qilib bir nechta qatorni ekranga chop etayotganiga e'tibor bering.</blockquote>
<div class="mini-test" style="margin-top: 30px; padding: 20px; background: rgba(0,255,136,0.05); border: 1px solid rgba(0,255,136,0.2); border-radius: 12px;">
  <h3 style="color: var(--accent-green); margin-bottom: 10px; font-size: 1.1rem; border-bottom: none; padding-bottom: 0;">🧠 Bilimni tekshiramiz:</h3>
  <p style="margin-bottom: 0;"><strong>Savol:</strong> For va While sikllarining asosiy farqi nimada?</p>
  <details style="margin-top: 15px; cursor: pointer;">
    <summary style="font-weight: bold; color: var(--accent-blue); outline: none;">Javobni ko'rish</summary>
    <div style="margin-top: 10px; padding: 10px; background: rgba(255,255,255,0.05); border-left: 3px solid var(--accent-blue); border-radius: 4px;">
      <strong>To'g'ri javob:</strong> For aniq bir chegaragacha sanaydi, While esa shart to'g'ri bo'lib turguncha cheksiz davom etadi.
    </div>
  </details>
</div>` },
      { id: "ch6", title: "6-dars: Qurollar Zanjiri (List va Tuple)", duration: "25 min", xp: 40, content: `<h2>Ro'yxatlar (Lists) - Ma'lumotlar Ombori</h2>
<p>Shu paytgacha biz bitta o'zgaruvchida faqat bitta ma'lumot saqladik. Ammo sizda 100 ta IP manzil yoki 50 xil qurol bo'lsa nima qilasiz? Har biri uchun alohida o'zgaruvchi ochmaysiz-ku! Buning uchun bizga to'plamlar, ya'ni **Ro'yxatlar (List)** kerak.</p>
<h3>Xakerlik uchun ahamiyati</h3>
<p>Ro'yxatlar yordamida siz o'g'irlangan parollar ro'yxatini, ochiq portlarni yoki port skanerlash natijalarini bitta joyda saqlaysiz. Keyin <code>for</code> sikli yordamida butun ro'yxatni tekshirib chiqishingiz mumkin.</p>
<h3>List operatsiyalari</h3>
<p>Ro'yxatlar <code>[ ]</code> kvadrat qavslar ichida yoziladi. Ularni o'zgartirish, yangi element qo'shish yoki o'chirish juda oson.</p>
<pre><code class="language-python"># Xakerning qurollar bazasi
arsenal = ["Nmap", "Wireshark", "Burp Suite"]

# 1. Yangi qurol qo'shish (append):
arsenal.append("Metasploit")
print("Barcha qurollar:", arsenal)

# 2. Ro'yxatdan keraklisini olish (Index orqali):
# Dasturlashda sanoq 1 dan emas, 0 dan boshlanadi!
eng_muhim_qurol = arsenal[0] 
print("Eng birinchi qurol:", eng_muhim_qurol) # Nmap

# 3. Ro'yxat uzunligini o'lchash (len):
qurollar_soni = len(arsenal)
print("Sizning omboringizda jami", qurollar_soni, "ta asbob bor.")

# 4. For sikli bilan ro'yxatni aylanib chiqish:
print("
Qurollarni tekshirmoqdamiz:")
for qurol in arsenal:
    print("[+] Yuklanmoqda:", qurol)</code></pre>
<div class="mini-test" style="margin-top: 30px; padding: 20px; background: rgba(0,255,136,0.05); border: 1px solid rgba(0,255,136,0.2); border-radius: 12px;">
  <h3 style="color: var(--accent-green); margin-bottom: 10px; font-size: 1.1rem; border-bottom: none; padding-bottom: 0;">🧠 Bilimni tekshiramiz:</h3>
  <p style="margin-bottom: 0;"><strong>Savol:</strong> Ro'yxatga (List) yangi ma'lumot qo'shish uchun qaysi buyruq ishlatiladi?</p>
  <details style="margin-top: 15px; cursor: pointer;">
    <summary style="font-weight: bold; color: var(--accent-blue); outline: none;">Javobni ko'rish</summary>
    <div style="margin-top: 10px; padding: 10px; background: rgba(255,255,255,0.05); border-left: 3px solid var(--accent-blue); border-radius: 4px;">
      <strong>To'g'ri javob:</strong> append() buyrug'i orqali ro'yxatning eng oxiriga yangi element qo'shiladi.
    </div>
  </details>
</div>` },
      { id: "ch7", title: "7-dars: Baza Asosi (Dictionaries)", duration: "30 min", xp: 40, content: `<h2>Lug'atlar (Dictionaries) - Kalit va Qiymat</h2>
<p>Ro'yxatlar (List) ma'lumotlarni ketma-ket saqlaydi, lekin qaysi ma'lumot nimaga tegishli ekanligini ko'rsatmaydi. Agar siz har bir foydalanuvchining ismini, yoshini va IP manzilini birga saqlamoqchi bo'lsangiz, sizga <strong>Lug'atlar (Dictionary)</strong> kerak bo'ladi.</p>
<h3>Lug'at qanday ishlaydi?</h3>
<p>Lug'atlar <code>{ }</code> jingalak qavslar ichida yoziladi va ular <strong>Kalit : Qiymat (Key : Value)</strong> juftligida ishlaydi. Haqiqiy kitob-lug'atdek: so'zni (kalitni) izlaysiz va uning tarjimasini (qiymatini) topasiz.</p>
<h3>Kiberxavfsizlikda nega kerak?</h3>
<p>JSON formatidagi ma'lumotlar, server API javoblari, foydalanuvchilarning bazadagi ma'lumotlari aynan Python lug'atlari shaklida olinadi. O'ljangiz haqidagi profilni yaratishda lug'at eng zo'r vositadir!</p>
<pre><code class="language-python"># Hujum qilinayotgan nishonning profili
nishon = {
    "ism": "John Doe",
    "ip_manzil": "192.168.0.105",
    "os_tizim": "Windows 11",
    "ochiq_portlar": [80, 443, 3389]
}

# 1. Lug'atdan ma'lumotni o'qish (kalit orqali):
print("Nishonning IP manzili:", nishon["ip_manzil"])
print("Foydalanayotgan operatsion tizimi:", nishon["os_tizim"])

# 2. Lug'atga yangi ma'lumot qo'shish:
nishon["admin_mi"] = False
print("Admin huquqiga egami?", nishon["admin_mi"])

# 3. Ichidagi ochiq portlarni chiqarish:
print("
Agar shu portlar ochiq bo'lsa hujum qiling:")
for port in nishon["ochiq_portlar"]:
    print("Port", port, "- OCHIQ 🟢")</code></pre>
<div class="mini-test" style="margin-top: 30px; padding: 20px; background: rgba(0,255,136,0.05); border: 1px solid rgba(0,255,136,0.2); border-radius: 12px;">
  <h3 style="color: var(--accent-green); margin-bottom: 10px; font-size: 1.1rem; border-bottom: none; padding-bottom: 0;">🧠 Bilimni tekshiramiz:</h3>
  <p style="margin-bottom: 0;"><strong>Savol:</strong> Lug'atlar (Dictionaries) qanday juftlik asosida ishlaydi?</p>
  <details style="margin-top: 15px; cursor: pointer;">
    <summary style="font-weight: bold; color: var(--accent-blue); outline: none;">Javobni ko'rish</summary>
    <div style="margin-top: 10px; padding: 10px; background: rgba(255,255,255,0.05); border-left: 3px solid var(--accent-blue); border-radius: 4px;">
      <strong>To'g'ri javob:</strong> Kalit va Qiymat (Key : Value) juftligida. Masalan: {'ism': 'Ali'}
    </div>
  </details>
</div>` },
      { id: "ch8", title: "8-dars: Shablon yaratish (Funksiyalar)", duration: "30 min", xp: 45, content: `<h2>Funksiyalar (Functions) - Kodni Qayta Ishlatish</h2>
<p>Katta dastur yozayotganda bitta mantiqni o'nlab joylarda takrorlashga to'g'ri keladi. Qayta-qayta bir xil kodni yozish — dasturchining eng katta dushmani. Buni oldini olish uchun kodlar blokini bitta nom ostiga birlashtiramiz va bu <strong>Funksiya</strong> deb ataladi.</p>
<h3>Nima uchun muhim?</h3>
<p>Xakerlik vositalarida (masalan, port skaner), siz IP manzilni kiritib skanerlaysiz. Kod bir xil, faqat IP o'zgaradi xolos. Funksiyalar sizga shunday qulay shablonlarni tayyorlash imkonini beradi.</p>
<h3>Sintaksis va Qoidalar</h3>
<p>Python'da funksiya ochish uchun <code>def</code> so'zidan foydalaniladi. Funksiya ichiga <code>return</code> orqali javobni qaytarishimiz mumkin.</p>
<pre><code class="language-python"># 1. Oddiy funksiya yaratish
def salomlash(ism):
    # Bu funksiya ism qabul qilib, unga salom beradi
    print(f"Assalomu alaykum, kiber-jangchi {ism}!")

# Funksiyani chaqirish (ishga tushirish)
salomlash("Shadow")
salomlash("Neo")

# 2. Hisoblovchi va qiymat qaytaruvchi funksiya
def port_tekshirish(port_raqami):
    if port_raqami == 80 or port_raqami == 443:
        return "Web server ishlayapti 🌐"
    elif port_raqami == 22:
        return "SSH port ochiq, parolni buzish mumkin 🔓"
    else:
        return "Noma'lum port 🛡️"

# Funksiyani chaqirib, natijani o'zgaruvchiga saqlaymiz:
natija1 = port_tekshirish(22)
natija2 = port_tekshirish(80)

print("
--- Skaner natijalari ---")
print("Port 22:", natija1)
print("Port 80:", natija2)</code></pre>
<div class="mini-test" style="margin-top: 30px; padding: 20px; background: rgba(0,255,136,0.05); border: 1px solid rgba(0,255,136,0.2); border-radius: 12px;">
  <h3 style="color: var(--accent-green); margin-bottom: 10px; font-size: 1.1rem; border-bottom: none; padding-bottom: 0;">🧠 Bilimni tekshiramiz:</h3>
  <p style="margin-bottom: 0;"><strong>Savol:</strong> Python'da yangi funksiya yaratish uchun qaysi so'z ishlatiladi?</p>
  <details style="margin-top: 15px; cursor: pointer;">
    <summary style="font-weight: bold; color: var(--accent-blue); outline: none;">Javobni ko'rish</summary>
    <div style="margin-top: 10px; padding: 10px; background: rgba(255,255,255,0.05); border-left: 3px solid var(--accent-blue); border-radius: 4px;">
      <strong>To'g'ri javob:</strong> def so'zi orqali funksiya yaratiladi.
    </div>
  </details>
</div>` },
      { id: "ch9", title: "9-dars: Matn bilan sirlashish (String Methods)", duration: "30 min", xp: 45, content: `<h2>Matnlarni burish, kesish, qo'shish</h2>
<p>Kiber-olamda deyarli barcha narsa matn (String) shaklida yuradi: parollar, xabarlar, shifrlangan kodlar. Shuning uchun matnlar bilan erkin ishlash eng muhim ko'nikmalardan biridir. Python matnlar ustida amal bajarish uchun juda ko'p tayyor qurollarga ega.</p>
<h3>Kiberxavfsizlikda qanday ishlatiladi?</h3>
<p>Deylik siz tizimdan parollarni o'g'irladingiz, lekin ularning yonida ortiqcha bo'sh joylar yoki belgilar bor. Ularni <code>strip()</code> orqali tozalaysiz. Yoki xabarni qismlarga ajratish uchun <code>split()</code> dan foydalanasiz.</p>
<pre><code class="language-python"># 1. Matnni tozalash
sirli_soz = "   Kiber-Hujum-001   "
toza = sirli_soz.strip()  # Ikki yondagi bo'shliqlarni olib tashlaydi
print("Toza parol:", toza)

# 2. Harflarni kichraytirish va kattalashtirish
print("Kichik:", toza.lower())
print("KATTA:", toza.upper())

# 3. Matnni qismlarga bo'lish
url = "https://www.hunteredu.uz/admin_panel"
qismlar = url.split("/")
print("Yashirin papka:", qismlar[-1]) # admin_panel ni ajratib oladi

# 4. Matnning malum qismini o'zgartirish (Replace)
yolg_on_url = url.replace("admin_panel", "login")
print("Soxta URL:", yolg_on_url)</code></pre>
<div class="mini-test" style="margin-top: 30px; padding: 20px; background: rgba(0,255,136,0.05); border: 1px solid rgba(0,255,136,0.2); border-radius: 12px;">
  <h3 style="color: var(--accent-green); margin-bottom: 10px; font-size: 1.1rem; border-bottom: none; padding-bottom: 0;">🧠 Bilimni tekshiramiz:</h3>
  <p style="margin-bottom: 0;"><strong>Savol:</strong> Matnning ikki yondagi ortiqcha bo'sh joylarini tozalash uchun qaysi funksiya ishlatiladi?</p>
  <details style="margin-top: 15px; cursor: pointer;">
    <summary style="font-weight: bold; color: var(--accent-blue); outline: none;">Javobni ko'rish</summary>
    <div style="margin-top: 10px; padding: 10px; background: rgba(255,255,255,0.05); border-left: 3px solid var(--accent-blue); border-radius: 4px;">
      <strong>To'g'ri javob:</strong> strip() funksiyasi.
    </div>
  </details>
</div>` },
      { id: "ch10", title: "10-dars: Try / Except - Qulashdan himoya", duration: "25 min", xp: 40, content: `<h2>Xatoliklarni boshqarish (Exception Handling)</h2>
<p>Dasturlar mukammal emas. Ba'zida kod ishlayotgan paytda xatolik yuz beradi. Masalan, server ishlamay qoladi, fayl topilmaydi yoki nolga bo'lish xatoligi chiqadi. Oddiy holatda bu dasturning "qulashiga" olib keladi. Ammo biz <code>try</code> va <code>except</code> yordamida dasturni qutqarib qolishimiz mumkin.</p>
<h3>Hakerlar uchun nega kerak?</h3>
<p>Siz IP manzilni skaner qilyapsiz. Agar internet uzilib qolsa, dastu qulab tushmasligi kerak. U xatolikni ushlab qolib, "Internet uzildi, qaytadan ulanmoqda..." deb ishlashda davom etishi shart.</p>
<pre><code class="language-python"># Xavfli operatsiyani 'try' blokiga yozamiz
try:
    print("Serverga ulanmoqdamiz...")
    # Nolga bo'lish - bu matematik xato, dasturni qulatadi
    xavfli_amal = 100 / 0
    print("Ulandik!") # Bu qator ishlamaydi
    
except ZeroDivisionError:
    # Agar nolga bo'lish xatosi chiqsa, dastur shu yerdan davom etadi
    print("⚠️ XATO: Nolga bo'lish mumkin emas!")
    
except Exception as e:
    # Boshqa har qanday noma'lum xatoni ushlash uchun
    print("⚠️ Noma'lum xatolik yuz berdi:", str(e))

print("Dastur qulamadi! Ishlashda davom etmoqda... ✅")</code></pre>
<div class="mini-test" style="margin-top: 30px; padding: 20px; background: rgba(0,255,136,0.05); border: 1px solid rgba(0,255,136,0.2); border-radius: 12px;">
  <h3 style="color: var(--accent-green); margin-bottom: 10px; font-size: 1.1rem; border-bottom: none; padding-bottom: 0;">🧠 Bilimni tekshiramiz:</h3>
  <p style="margin-bottom: 0;"><strong>Savol:</strong> Nolga bo'lish kabi xatoliklarda dastur qulab tushmasligi uchun nima ishlatamiz?</p>
  <details style="margin-top: 15px; cursor: pointer;">
    <summary style="font-weight: bold; color: var(--accent-blue); outline: none;">Javobni ko'rish</summary>
    <div style="margin-top: 10px; padding: 10px; background: rgba(255,255,255,0.05); border-left: 3px solid var(--accent-blue); border-radius: 4px;">
      <strong>To'g'ri javob:</strong> try va except bloklaridan foydalanamiz.
    </div>
  </details>
</div>` },
      { id: "ch11", title: "11-dars: OOP (Classlar va Obyektlar)", duration: "40 min", xp: 60, content: `<h2>Obyektga Yo'naltirilgan Dasturlash (OOP)</h2>
<p>Biz shu paytgacha kodlarni tepadan pastga qarab yozdik. Lekin dastur juda kattalashib ketsa nima bo'ladi? Uni boshqarish imkonsiz bo'lib qoladi. <strong>OOP (Object-Oriented Programming)</strong> — bu kodlarni xuddi hayotdagi obyektlar (mashina, odam, bino) kabi qoliplarga solishdir.</p>
<h3>OOP ning ma'nosi nima?</h3>
<ul>
  <li><code>Class</code> (Sinf) — Bu qolip. Masalan: Mashina chizmasi.</li>
  <li><code>Object</code> (Obyekt) — Qolipdan yasalgan tayyor mahsulot. Masalan: Tayyor zavoddan chiqqan Matiz.</li>
</ul>
<h3>Xakerlikdagi roli</h3>
<p>Malware yoki Virus yaratishda har bir virus mustaqil "obyekt" sifatida harakat qilishi uchun u Class qilib yoziladi.</p>
<pre><code class="language-python"># 1. Qolip yaratamiz (Class)
class KiberHujum:
    # __init__ bu obyekt yaratilayotganda birinchi ishlaydigan tayyorgarlik funksiyasi
    def __init__(self, ip, port):
        self.ip = ip
        self.port = port
        print(f"[{self.ip}:{self.port}] Nishon qulflab olindi!")
        
    # Obyekt bajara oladigan amal (Method)
    def hujum_qilish(self):
        print(f"Hujum boshlandi: {self.ip} port {self.port} ga paketlar yuborilmoqda...")

# 2. Qolipdan aniq Obyektlarni yaratamiz
server_A = KiberHujum("192.168.1.5", 80)
server_B = KiberHujum("10.0.0.99", 443)

# 3. Ularni ishga tushiramiz
server_A.hujum_qilish()
server_B.hujum_qilish()</code></pre>
<div class="mini-test" style="margin-top: 30px; padding: 20px; background: rgba(0,255,136,0.05); border: 1px solid rgba(0,255,136,0.2); border-radius: 12px;">
  <h3 style="color: var(--accent-green); margin-bottom: 10px; font-size: 1.1rem; border-bottom: none; padding-bottom: 0;">🧠 Bilimni tekshiramiz:</h3>
  <p style="margin-bottom: 0;"><strong>Savol:</strong> OOP da Class va Object ning farqi nima?</p>
  <details style="margin-top: 15px; cursor: pointer;">
    <summary style="font-weight: bold; color: var(--accent-blue); outline: none;">Javobni ko'rish</summary>
    <div style="margin-top: 10px; padding: 10px; background: rgba(255,255,255,0.05); border-left: 3px solid var(--accent-blue); border-radius: 4px;">
      <strong>To'g'ri javob:</strong> Class - bu qolip (chizma), Object - shu qolipdan yasalgan tayyor narsa.
    </div>
  </details>
</div>` },
      { id: "ch12", title: "12-dars: OOP (Merosxo'rlik)", duration: "35 min", xp: 55, content: `<h2>Merosxo'rlik (Inheritance) - Tayyor kodni o'zlashtirish</h2>
<p>Agar sizda tayyor bitta <code>Class</code> bo'lsa va siz yana shunga o'xshash, lekin bir oz kuchliroq class yaratmoqchi bo'lsangiz, noldan kod yozmaysiz. Siz avvalgi qolipning barcha kuchlarini **meros qilib olasiz** (Inheritance).</p>
<h3>Amaliy misol</h3>
<p>Oddiyfoydalanuvchi va Admin kompyuterda bir xil ishlarni qila oladi, lekin Admin qo'shimcha huquqlarga ega. Demak, Admin classi Oddiyfoydalanuvchi classidan meros olishi mumkin.</p>
<pre><code class="language-python"># Asosiy Class (Ota class)
class Foydalanuvchi:
    def __init__(self, ism):
        self.ism = ism
        self.huquq = "Mehmon"
        
    def info(self):
        print(f"Foydalanuvchi: {self.ism} | Huquqi: {self.huquq}")

# Merosxo'r Class (Bola class)
class Admin(Foydalanuvchi):
    # Admin barcha Foydalanuvchi kodini o'ziga oladi
    # Biz unga qo'shimcha kuch (metod) qo'shamiz:
    def ban_qilish(self, kimni):
        print(f"⚠️ {self.ism} nomli admin {kimni} ni bloklab qo'ydi!")

# Obyektlar yaratamiz
oddiy_user = Foydalanuvchi("Ali")
hacker_admin = Admin("Shadow")
hacker_admin.huquq = "ROOT"

# Ikkalasi ham info() ni ishlata oladi (chunki meros olingan)
oddiy_user.info()
hacker_admin.info()

# Lekin faqat Admin bloklay oladi
hacker_admin.ban_qilish("Ali")</code></pre>
<div class="mini-test" style="margin-top: 30px; padding: 20px; background: rgba(0,255,136,0.05); border: 1px solid rgba(0,255,136,0.2); border-radius: 12px;">
  <h3 style="color: var(--accent-green); margin-bottom: 10px; font-size: 1.1rem; border-bottom: none; padding-bottom: 0;">🧠 Bilimni tekshiramiz:</h3>
  <p style="margin-bottom: 0;"><strong>Savol:</strong> Merosxo'rlik (Inheritance) dasturlashda nima uchun kerak?</p>
  <details style="margin-top: 15px; cursor: pointer;">
    <summary style="font-weight: bold; color: var(--accent-blue); outline: none;">Javobni ko'rish</summary>
    <div style="margin-top: 10px; padding: 10px; background: rgba(255,255,255,0.05); border-left: 3px solid var(--accent-blue); border-radius: 4px;">
      <strong>To'g'ri javob:</strong> Avval yozilgan tayyor kodlarni (Classni) boshqa yangi Classga osonlik bilan o'zlashtirib olish uchun.
    </div>
  </details>
</div>` },
      { id: "ch13", title: "13-dars: Modullar (Math, Random)", duration: "30 min", xp: 50, content: `<h2>Modullar - Boshqalarning qurollaridan foydalanish</h2>
<p>Python'ning eng kuchli tomoni shundaki, millionlab dasturchilar turli xil asboblar (funksiyalar to'plami) yozib, ularni hamma uchun ochiq qilib qo'yishgan. Ularni <strong>Modul</strong> deb ataymiz. Biz o'zimiz noldan kod yozish o'rniga, tayyor modullarni <code>import</code> orqali loyihamizga chaqiramiz.</p>
<h3>Modul nima va qanday ishlatiladi?</h3>
<p>Masalan, tasodifiy raqam yaratmoqchisiz. Buning algoritmini o'zingiz yozmaysiz. Python'ning o'zida tayyor <code>random</code> moduli bor.</p>
<pre><code class="language-python"># 1. Modulni chaqirib olish
import random
import math

# 2. Random modulidan foydalanamiz
tasodifiy_parol = random.randint(1000, 9999) # 1000 dan 9999 gacha tasodifiy son
print("🔑 Sizning OTP parolingiz:", tasodifiy_parol)

ruyhat = ["Admin", "User", "Hacker", "Guest"]
tasodifiy_odam = random.choice(ruyhat) # Ro'yxatdan tasodifiy tanlab oladi
print("🎲 Qurbon tanlandi:", tasodifiy_odam)

# 3. Math (Matematika) moduli
kvadrat_ildiz = math.sqrt(64) # 64 ning ildizi
print("🧮 64 ning ildizi:", kvadrat_ildiz)</code></pre>
<div class="mini-test" style="margin-top: 30px; padding: 20px; background: rgba(0,255,136,0.05); border: 1px solid rgba(0,255,136,0.2); border-radius: 12px;">
  <h3 style="color: var(--accent-green); margin-bottom: 10px; font-size: 1.1rem; border-bottom: none; padding-bottom: 0;">🧠 Bilimni tekshiramiz:</h3>
  <p style="margin-bottom: 0;"><strong>Savol:</strong> Python'da boshqa fayl yoki tayyor qutini (modulni) o'z dasturimizga qo'shish uchun qaysi so'z yoziladi?</p>
  <details style="margin-top: 15px; cursor: pointer;">
    <summary style="font-weight: bold; color: var(--accent-blue); outline: none;">Javobni ko'rish</summary>
    <div style="margin-top: 10px; padding: 10px; background: rgba(255,255,255,0.05); border-left: 3px solid var(--accent-blue); border-radius: 4px;">
      <strong>To'g'ri javob:</strong> import so'zi orqali modullar chaqiriladi.
    </div>
  </details>
</div>` },
      { id: "ch14", title: "14-dars: Qisqa yo'l (List Comprehensions)", duration: "30 min", xp: 50, content: `<h2>List Comprehensions - 1 Qatorlik Mo'jiza</h2>
<p>Kiberxavfsizlikda ba'zida soniyalarning o'ndan bir ulushi ham hal qiluvchi rol o'ynaydi. Uzoq yozilgan kodlar sekinroq ishlaydi. Python'da ro'yxatlar ustida amallar bajarish uchun bir necha qator <code>for</code> sikli o'rniga faqat bitta qator kod yozish mumkin. Bunga <strong>List Comprehension</strong> deyiladi.</p>
<h3>Sintaksis tuzilishi</h3>
<p><code>[yangi_qiymat for element in ruyhat if shart]</code></p>
<pre><code class="language-python"># Odatdagi (uzoq) usul: 1 dan 5 gacha sonlarning kvadratini olish
eski_usul = []
for s in range(1, 6):
    eski_usul.append(s * s)
print("Eski usul:", eski_usul)

# Kiber-tezlik usuli (List Comprehension):
kiber_usul = [s * s for s in range(1, 6)]
print("Tezkor usul:", kiber_usul)

# Yana bir misol: Faqat .exe fayllarni ajratib olish
fayllar = ["virus.exe", "rasm.png", "trojan.exe", "musiqa.mp3"]
xavfli_fayllar = [f for f in fayllar if f.endswith(".exe")]

print("Xavfli fayllar topildi:", xavfli_fayllar)</code></pre>
<blockquote class="info-quote">💡 Professional dasturchilar va xakerlar doimo shu usuldan foydalanishadi, chunki u ham tezroq ishlaydi, ham chiroyli ko'rinadi.</blockquote>
<div class="mini-test" style="margin-top: 30px; padding: 20px; background: rgba(0,255,136,0.05); border: 1px solid rgba(0,255,136,0.2); border-radius: 12px;">
  <h3 style="color: var(--accent-green); margin-bottom: 10px; font-size: 1.1rem; border-bottom: none; padding-bottom: 0;">🧠 Bilimni tekshiramiz:</h3>
  <p style="margin-bottom: 0;"><strong>Savol:</strong> List Comprehension nima maqsadda ishlatiladi?</p>
  <details style="margin-top: 15px; cursor: pointer;">
    <summary style="font-weight: bold; color: var(--accent-blue); outline: none;">Javobni ko'rish</summary>
    <div style="margin-top: 10px; padding: 10px; background: rgba(255,255,255,0.05); border-left: 3px solid var(--accent-blue); border-radius: 4px;">
      <strong>To'g'ri javob:</strong> Bir necha qator for sikli o'rniga bitta qatorda qisqa, tez va chiroyli kod yozish uchun.
    </div>
  </details>
</div>` },
      { id: "ch15", title: "15-dars: Murakkab Lug'atlar (Nested Dicts)", duration: "35 min", xp: 55, content: `<h2>Ichma-ich Lug'atlar (Katta JSON formati)</h2>
<p>Haqiqiy loyihalarda (masalan, API bilan ishlashda yoki serverni buzib kirganda) ma'lumotlar oddiy bo'lmaydi. Ular juda ko'p qavatli qutilarga o'xshaydi: Lug'at ichida Ro'yxat, uning ichida yana Lug'at bo'ladi. Bularni <strong>Nested Dictionaries</strong> deymiz.</p>
<h3>Qanday ishlaydi?</h3>
<p>Ma'lumotni olish uchun kalitlarni ketma-ket yozish kifoya: <code>obyekt["kalit1"]["kalit2"]</code>.</p>
<pre><code class="language-python"># Yirik server arxitekturasi haqida maxfiy ma'lumot
markaziy_server = {
    "nomi": "Cyber-Core-99",
    "status": "Online",
    "tizim": {
        "os": "Ubuntu Linux",
        "versiya": "22.04 LTS",
        "admin": "John Doe"
    },
    "portlar": [
        {"port": 80, "holati": "Ochiq", "xizmat": "HTTP"},
        {"port": 22, "holati": "Ochiq", "xizmat": "SSH"},
        {"port": 3306, "holati": "Yopiq", "xizmat": "MySQL"}
    ]
}

# Keling, u yerdan eng kerakli sirlarni ajratib olamiz:
print("🖥️ Server Opeatsion tizimi:", markaziy_server["tizim"]["os"])

print("
🔍 Skaner qilingan ochiq portlar:")
for port_info in markaziy_server["portlar"]:
    if port_info["holati"] == "Ochiq":
        print(f"[+] {port_info['port']} ({port_info['xizmat']}) - Hujum qilish mumkin!")</code></pre>
<div class="mini-test" style="margin-top: 30px; padding: 20px; background: rgba(0,255,136,0.05); border: 1px solid rgba(0,255,136,0.2); border-radius: 12px;">
  <h3 style="color: var(--accent-green); margin-bottom: 10px; font-size: 1.1rem; border-bottom: none; padding-bottom: 0;">🧠 Bilimni tekshiramiz:</h3>
  <p style="margin-bottom: 0;"><strong>Savol:</strong> Ichma-ich lug'atlardan (Nested Dicts) malumotni olish uchun nima qilinadi?</p>
  <details style="margin-top: 15px; cursor: pointer;">
    <summary style="font-weight: bold; color: var(--accent-blue); outline: none;">Javobni ko'rish</summary>
    <div style="margin-top: 10px; padding: 10px; background: rgba(255,255,255,0.05); border-left: 3px solid var(--accent-blue); border-radius: 4px;">
      <strong>To'g'ri javob:</strong> Kalitlarni ketma-ket kvadrat qavslarda yozamiz: server['tizim']['ip']
    </div>
  </details>
</div>` },
      { id: "ch16", title: "Masala #1: Tub sonlar (Prime Numbers)", duration: "35 min", xp: 60, content: `<h2>Mantiqiy Mashq: Tub sonlarni aniqlash</h2>
<p>Kriptografiya (Ma'lumotlarni shifrlash) fanining butunlay zamini <strong>Tub sonlarga</strong> asoslangan! Parollarni shifrlaydigan RSA algoritmlari juda katta tub sonlarni ko'paytirish orqali ishlaydi. Keling, algoritmlar ustasida ishlashni o'rganamiz.</p>
<h3>Tub son o'zi nima?</h3>
<p>O'ziga va 1 ga qoldiqsiz bo'linadigan son. (Masalan: 2, 3, 5, 7, 11). 9 soni tub emas, chunki u 3 ga bo'linadi.</p>
<pre><code class="language-python">def is_prime(n):
    # 2 dan kichik sonlar tub bo'lmaydi
    if n < 2: return False
    
    # 2 dan boshlab n ning ildizigacha bo'lgan barcha sonlarga bo'lib ko'ramiz
    # Matematik sir: Agar son o'zining ildizigacha bo'lgan songa bo'linmasa, umuman bo'linmaydi.
    for i in range(2, int(n**0.5) + 1):
        if n % i == 0:  # Agar qoldiqsiz bo'linsa
            return False # Tub emas!
            
    return True # Barcha to'siqlardan o'tsa - Tub son!

# Test qilib ko'ramiz
sonlar = [10, 13, 17, 21, 97]
for s in sonlar:
    holat = "TUB SON 🟢" if is_prime(s) else "Oddiy son 🔴"
    print(f"{s} -> {holat}")</code></pre>
<div class="mini-test" style="margin-top: 30px; padding: 20px; background: rgba(0,255,136,0.05); border: 1px solid rgba(0,255,136,0.2); border-radius: 12px;">
  <h3 style="color: var(--accent-green); margin-bottom: 10px; font-size: 1.1rem; border-bottom: none; padding-bottom: 0;">🧠 Bilimni tekshiramiz:</h3>
  <p style="margin-bottom: 0;"><strong>Savol:</strong> Tub son deb qanday songa aytiladi?</p>
  <details style="margin-top: 15px; cursor: pointer;">
    <summary style="font-weight: bold; color: var(--accent-blue); outline: none;">Javobni ko'rish</summary>
    <div style="margin-top: 10px; padding: 10px; background: rgba(255,255,255,0.05); border-left: 3px solid var(--accent-blue); border-radius: 4px;">
      <strong>To'g'ri javob:</strong> Faqat o'ziga va 1 ga qoldiqsiz bo'linadigan songa tub son deyiladi.
    </div>
  </details>
</div>` },
      { id: "ch17", title: "Masala #2: Polindrom va So'z o'yinlari", duration: "25 min", xp: 50, content: `<h2>Polindrom (Palindromes) - Oynadagi so'zlar</h2>
<p>Polindrom - bu orqasidan o'qiganda ham, oldidan o'qiganda ham bir xil ma'noni beradigan so'z yoki gap. Masalan: <strong>kiyik</strong>, <strong>radar</strong>, <strong>level</strong>.</p>
<h3>Dasturlashdagi foydasi</h3>
<p>Bu oddiygina stringlar (matnlar) ustida amal bajarish va mantiqiy fikrlashni kuchaytirish uchun ideal mashq.</p>
<pre><code class="language-python">def is_palindrome(word):
    # Matnni tozalab, hammasini kichik harfga o'tkazamiz
    t_word = word.replace(" ", "").lower()
    
    # Python'ning maxsus kodi [::-1] matnni orqasidan o'girib beradi!
    reverse_word = t_word[::-1]
    
    # Asl matn o'girilgan matnga tengmi?
    if t_word == reverse_word:
        return True
    else:
        return False

# Sinab ko'ramiz
test1 = "kiyik"
test2 = "Salom dunyo"
test3 = "Aziza"

print(f"'{test1}' polindrommi? {is_palindrome(test1)}")
print(f"'{test2}' polindrommi? {is_palindrome(test2)}")
print(f"'{test3}' polindrommi? {is_palindrome(test3)}")</code></pre>
<div class="mini-test" style="margin-top: 30px; padding: 20px; background: rgba(0,255,136,0.05); border: 1px solid rgba(0,255,136,0.2); border-radius: 12px;">
  <h3 style="color: var(--accent-green); margin-bottom: 10px; font-size: 1.1rem; border-bottom: none; padding-bottom: 0;">🧠 Bilimni tekshiramiz:</h3>
  <p style="margin-bottom: 0;"><strong>Savol:</strong> Polindrom so'zga bitta misol keltiring.</p>
  <details style="margin-top: 15px; cursor: pointer;">
    <summary style="font-weight: bold; color: var(--accent-blue); outline: none;">Javobni ko'rish</summary>
    <div style="margin-top: 10px; padding: 10px; background: rgba(255,255,255,0.05); border-left: 3px solid var(--accent-blue); border-radius: 4px;">
      <strong>To'g'ri javob:</strong> kiyik, radar, level (orqasidan o'qiganda ham bir xil).
    </div>
  </details>
</div>` },
      { id: "ch18", title: "Masala #3: Fibonachchi Ketma-Ketligi", duration: "30 min", xp: 60, content: `<h2>Fibonacci - Tabiat Matematikasi</h2>
<p>Fibonachchi ketma-ketligida har bir son o'zidan oldingi ikkita sonning yig'indisiga teng bo'ladi: 0, 1, 1, 2, 3, 5, 8, 13, 21...</p>
<h3>Nima uchun o'rganamiz?</h3>
<p>Bu ketma-ketlik nafaqat tabiatda (gullar yaprog'i, chig'anoqlar shakli), balki savdo tizimlarida (Treyderlik), shuningdek, Algoritmlarning eng yaxshi testlarida ishlatiladi. Kompyuterning hisoblash quvvatini va algoritmingiz tezligini tekshirish uchun mukammal vazifa.</p>
<pre><code class="language-python">def fibonacci_generator(miqdor):
    # Birinchi ikkita asosiy son
    a = 0
    b = 1
    
    # Barcha sonlarni saqlash uchun ro'yxat
    natija = []
    
    # For sikli orqali kerakli miqdorda aylantiramiz
    for _ in range(miqdor):
        natija.append(a)
        # Sehrli qator: a ga b ning qiymati beriladi, b ga esa a va b ning yig'indisi.
        # Bu bir vaqtning o'zida almashish deyiladi.
        a, b = b, a + b
        
    return natija

# Dastlabki 10 ta Fibonachchi sonini hisoblaymiz:
fibo_10 = fibonacci_generator(10)
print("Dastlabki 10 ta Fibonachchi sonlari:")
print(fibo_10)</code></pre>
<div class="mini-test" style="margin-top: 30px; padding: 20px; background: rgba(0,255,136,0.05); border: 1px solid rgba(0,255,136,0.2); border-radius: 12px;">
  <h3 style="color: var(--accent-green); margin-bottom: 10px; font-size: 1.1rem; border-bottom: none; padding-bottom: 0;">🧠 Bilimni tekshiramiz:</h3>
  <p style="margin-bottom: 0;"><strong>Savol:</strong> Fibonachchi ketma-ketligida keyingi son qanday topiladi?</p>
  <details style="margin-top: 15px; cursor: pointer;">
    <summary style="font-weight: bold; color: var(--accent-blue); outline: none;">Javobni ko'rish</summary>
    <div style="margin-top: 10px; padding: 10px; background: rgba(255,255,255,0.05); border-left: 3px solid var(--accent-blue); border-radius: 4px;">
      <strong>To'g'ri javob:</strong> O'zidan oldingi ikkita sonni qo'shish orqali.
    </div>
  </details>
</div>` },
      { id: "ch19", title: "Masala #4: Saralash (Bubble Sort)", duration: "40 min", xp: 70, content: `<h2>Kodni qo'lda tartiblash - Bubble Sort</h2>
<p>Python'da ro'yxatni tartibga solish uchun tayyor <code>sort()</code> komandasi mavjud. Ammo o'zingizni haqiqiy dasturchi deb hisoblasangiz, kompyuter buni qanday bajarishini ichidan tushunishingiz kerak.</p>
<h3>Pufakcha saralash (Bubble Sort) qanday ishlaydi?</h3>
<p>U ro'yxatdagi qo'shni ikkita sonni bir-biri bilan solishtiradi. Agar birinchi son ikkinchisidan katta bo'lsa, ularning o'rnini almashtiradi. Xuddi suv ostidagi havo pufakchasi yuqoriga suzib chiqqani kabi, eng katta sonlar ro'yxat oxiriga "suzib" boradi.</p>
<pre><code class="language-python">def bubble_sort(arr):
    n = len(arr)
    # Butun ro'yxatni aylanib chiqish uchun sikl
    for i in range(n):
        # Ichki sikl orqali yonma-yon sonlarni tekshiramiz
        for j in range(0, n - i - 1):
            # Agar chapdagi o'ngdagidan katta bo'lsa:
            if arr[j] > arr[j + 1]:
                # Ularning o'rnini almashtiramiz!
                arr[j], arr[j + 1] = arr[j + 1], arr[j]
    return arr

tartibsiz_ruyhat = [64, 34, 25, 12, 22, 11, 90]
print("Tartibsiz:", tartibsiz_ruyhat)

tartiblangan = bubble_sort(tartibsiz_ruyhat)
print("Tartiblangan (Bubble Sort):", tartiblangan)</code></pre>
<div class="mini-test" style="margin-top: 30px; padding: 20px; background: rgba(0,255,136,0.05); border: 1px solid rgba(0,255,136,0.2); border-radius: 12px;">
  <h3 style="color: var(--accent-green); margin-bottom: 10px; font-size: 1.1rem; border-bottom: none; padding-bottom: 0;">🧠 Bilimni tekshiramiz:</h3>
  <p style="margin-bottom: 0;"><strong>Savol:</strong> Pufakchali saralash (Bubble Sort) qanday ishlaydi?</p>
  <details style="margin-top: 15px; cursor: pointer;">
    <summary style="font-weight: bold; color: var(--accent-blue); outline: none;">Javobni ko'rish</summary>
    <div style="margin-top: 10px; padding: 10px; background: rgba(255,255,255,0.05); border-left: 3px solid var(--accent-blue); border-radius: 4px;">
      <strong>To'g'ri javob:</strong> Yonma-yon turgan ikkita sonni solishtiradi va katta bo'lsa o'rnini almashtirib boradi.
    </div>
  </details>
</div>` },
      { id: "ch20", title: "Masala #5: Rekursiya Falsafasi", duration: "30 min", xp: 70, content: `<h2>Rekursiya - O'zini-o'zi chaqiruvchi algoritm</h2>
<p>Dasturlashdagi eng murakkab va ayni paytda eng sehrli tushunchalardan biri — bu <strong>Rekursiya</strong>. Bu shunday funksiyaki, o'z ishini tugatish uchun qadam-baqadam yana O'ZINI ishga tushiradi.</p>
<h3>Hayotiy o'xshatish</h3>
<p>Ikki qavat oyna oldida turgansiz va oynaning ichida yana oyna, uning ichida yana oyna cheksiz davom etadi. Dasturlashda ham xuddi shunday, ammo biz cheksizlikning oldini olish uchun "to'xtash sharti" (base case) qo'yamiz.</p>
<pre><code class="language-python"># Faktoriyal hisoblash (Masalan: 5! = 5 * 4 * 3 * 2 * 1)
def factorial(n):
    # To'xtash sharti: Agar n 1 ga teng bo'lsa, 1 qaytarib orqaga qaytishni boshlaydi
    if n == 1:
        return 1
    
    # Asosiy sehr: n sonini yana o'zidan bitta kam funksiyaga ko'paytiradi
    return n * factorial(n - 1)

son = 5
javob = factorial(son)
print(f"{son} ning faktoriyali: {javob}")

# Qanday ishladi?
# 5 * factorial(4)
# 5 * (4 * factorial(3))
# 5 * 4 * (3 * factorial(2))
# 5 * 4 * 3 * (2 * factorial(1))
# 5 * 4 * 3 * 2 * 1 = 120</code></pre>
<div class="mini-test" style="margin-top: 30px; padding: 20px; background: rgba(0,255,136,0.05); border: 1px solid rgba(0,255,136,0.2); border-radius: 12px;">
  <h3 style="color: var(--accent-green); margin-bottom: 10px; font-size: 1.1rem; border-bottom: none; padding-bottom: 0;">🧠 Bilimni tekshiramiz:</h3>
  <p style="margin-bottom: 0;"><strong>Savol:</strong> Rekursiya nima?</p>
  <details style="margin-top: 15px; cursor: pointer;">
    <summary style="font-weight: bold; color: var(--accent-blue); outline: none;">Javobni ko'rish</summary>
    <div style="margin-top: 10px; padding: 10px; background: rgba(255,255,255,0.05); border-left: 3px solid var(--accent-blue); border-radius: 4px;">
      <strong>To'g'ri javob:</strong> Funksiyaning o'z ishini bajarish uchun ichkarida yana o'zini-o'zi ishga tushirishiga aytiladi.
    </div>
  </details>
</div>` },
      { id: "ch21", title: "21-dars: Map va Filter funksiyalari", duration: "35 min", xp: 60, content: `<h2>Funksional Dasturlash (Map & Filter)</h2>
<p>Odatda biz ro'yxatdagi elementlarni o'zgartirish uchun uzun <code>for</code> siklini ishlatamiz. Ammo katta loyihalarda <strong>Funksional yondashuv</strong> deb ataladigan, juda toza kod yozish usuli bor. Bunda <code>map()</code> va <code>filter()</code> muhim rol o'ynaydi.</p>
<h3>Nima vazifani bajaradi?</h3>
<ul>
  <li><code>map(funksiya, ruyhat)</code> - Ro'yxatdagi HAR BIR elementga ko'rsatilgan funksiyani bajarib chiqadi.</li>
  <li><code>filter(shart, ruyhat)</code> - Ro'yxatdagi elementlarni filtrlash uchun (faqat to'g'ri keladiganlarni olib qolish uchun) ishlatiladi.</li>
</ul>
<pre><code class="language-python"># Tayyor ro'yxat
sonlar = [1, 2, 3, 4, 5, 6, 7, 8]

# 1. MAP - barcha sonlarni kvadratga oshiramiz.
# (lambda - bu nomsiz, bir martalik qisqa funksiya)
kvadratlar = list(map(lambda x: x * x, sonlar))
print("Asl sonlar:", sonlar)
print("Map (Kvadratlar):", kvadratlar)

# 2. FILTER - faqat juft sonlarni ajratib olamiz
# Agar x % 2 == 0 bo'lsa juft bo'ladi
juft_sonlar = list(filter(lambda x: x % 2 == 0, sonlar))
print("Filter (Faqat juft):", juft_sonlar)</code></pre>
<blockquote class="info-quote">💡 Map va Filter odatda "lambda" nomli nomsiz qisqa funksiyalar bilan birga ajralmas do'st sifatida ishlatiladi.</blockquote>
<div class="mini-test" style="margin-top: 30px; padding: 20px; background: rgba(0,255,136,0.05); border: 1px solid rgba(0,255,136,0.2); border-radius: 12px;">
  <h3 style="color: var(--accent-green); margin-bottom: 10px; font-size: 1.1rem; border-bottom: none; padding-bottom: 0;">🧠 Bilimni tekshiramiz:</h3>
  <p style="margin-bottom: 0;"><strong>Savol:</strong> Map funksiyasi qanday ishlaydi?</p>
  <details style="margin-top: 15px; cursor: pointer;">
    <summary style="font-weight: bold; color: var(--accent-blue); outline: none;">Javobni ko'rish</summary>
    <div style="margin-top: 10px; padding: 10px; background: rgba(255,255,255,0.05); border-left: 3px solid var(--accent-blue); border-radius: 4px;">
      <strong>To'g'ri javob:</strong> Ro'yxatdagi har bir element ustida ko'rsatilgan funksiyani (masalan kvadratga oshirish) bajarib chiqadi.
    </div>
  </details>
</div>` },
      { id: "ch22", title: "22-dars: Dunder (Magic) Methods yoxud Klass sehri", duration: "40 min", xp: 80, content: `<h2>Dunder Methods (Magic Methods)</h2>
<p>Nima uchun biz ikkita matnni (<code>"A" + "B"</code>) qo'shganimizda ular birlashib ketadi, ikkita sonni (<code>5 + 5</code>) qo'shganda esa matematik yig'iladi? Sababi, Python ichidagi barcha tiplarning "Sehrli metodlari" bor.</p>
<p>Bunday metodlar ikkita pastki chiziq (double underscore) bilan yoziladi: <code>__init__</code>, <code>__str__</code>, <code>__add__</code> kabi. Shuning uchun ularni qisqartirib <strong>Dunder</strong> deyishadi.</p>
<h3>Ularning qudrati</h3>
<p>Siz o'zingiz yozgan Klassga Dunder metodlarni qo'shish orqali unga maxsus harakatlarni o'rgatishingiz mumkin. Masalan, ikkita xaker obyektini <code>+</code> bilan qo'shganda ularning kuchlari qo'shilib ketadigan qilish.</p>
<pre><code class="language-python">class Qurol:
    def __init__(self, nom, zarar):
        self.nom = nom
        self.zarar = zarar
        
    # __str__ metodi obyekt terminalga qanday chiqishini belgilaydi
    def __str__(self):
        return f"⚔️ Qurol: {self.nom} (Zarari: {self.zarar})"
        
    # __add__ metodi + (qo'shish) amalini qanday tushunishni belgilaydi
    def __add__(self, boshqa_qurol):
        return self.zarar + boshqa_qurol.zarar

# Obyektlarni yaratamiz
qilich = Qurol("Samuray qilichi", 50)
taponcha = Qurol("Glock-19", 80)

# __str__ ni ishlatib ko'ramiz (print qilish orqali)
print(qilich)
print(taponcha)

# __add__ ni ishlatib ko'ramiz (ikkitasini qo'shib)
umumiy_kuch = qilich + taponcha
print("Ikki qurolning umumiy kuchi:", umumiy_kuch)</code></pre>
<div class="mini-test" style="margin-top: 30px; padding: 20px; background: rgba(0,255,136,0.05); border: 1px solid rgba(0,255,136,0.2); border-radius: 12px;">
  <h3 style="color: var(--accent-green); margin-bottom: 10px; font-size: 1.1rem; border-bottom: none; padding-bottom: 0;">🧠 Bilimni tekshiramiz:</h3>
  <p style="margin-bottom: 0;"><strong>Savol:</strong> Dunder metodlarga bitta misol ayting.</p>
  <details style="margin-top: 15px; cursor: pointer;">
    <summary style="font-weight: bold; color: var(--accent-blue); outline: none;">Javobni ko'rish</summary>
    <div style="margin-top: 10px; padding: 10px; background: rgba(255,255,255,0.05); border-left: 3px solid var(--accent-blue); border-radius: 4px;">
      <strong>To'g'ri javob:</strong> __init__, __str__, __add__ (ular 2 ta pastki chiziq bilan yoziladi).
    </div>
  </details>
</div>` },
      { id: "ch23", title: "23-dars: Generator va Yield (Cheksiz energiya)", duration: "35 min", xp: 80, content: `<h2>Return vs Yield: Xotirani portlatmasdan ishlash</h2>
<p>Odatda funksiyalar <code>return</code> orqali qiymat qaytaradi. Ammo <code>return</code> ishlagan zahoti funksiya to'xtaydi va barcha ma'lumotlarni birdaniga xotiraga (RAM) yuklaydi. Agar siz 1 milliardta parolni buzmoqchi bo'lsangiz, barchasini <code>return</code> qilsangiz, kompyuteringiz qotib qoladi.</p>
<h3>Kiberxavfsizlikda qanday ishlatiladi?</h3>
<p>Katta hajmdagi lug'atlar (Wordlists - masalan 10 GB) bilan ishlaganda ularni bittadan o'qib, tekshirib, keyingisiga o'tish kerak. <code>yield</code> aynan shu ishni bajaradi. U qiymatni qaytaradi va qayerda to'xtaganini eslab qoladi.</p>
<pre><code class="language-python"># Oddiy funksiya (Hammasini birdaniga beradi)
def oddiy_sanoq():
    return [1, 2, 3]

# Generator (Bittadan, so'ralganda beradi)
def generator_sanoq():
    yield 1
    yield 2
    yield 3

# Keling, cheksiz parol yaratuvchi generator yozamiz:
def cheksiz_parol_generator():
    i = 0
    while True: # Cheksiz sikl
        yield f"pass_{i}"
        i += 1

gen = cheksiz_parol_generator()
print("Birinchi urunish:", next(gen)) # pass_0
print("Ikkinchi urunish:", next(gen)) # pass_1
print("Uchinchi urunish:", next(gen)) # pass_2
# Xotira to'lib qolmaydi, chunki faqat bitta parol xotirada turadi!</code></pre>
<div class="mini-test" style="margin-top: 30px; padding: 20px; background: rgba(0,255,136,0.05); border: 1px solid rgba(0,255,136,0.2); border-radius: 12px;">
  <h3 style="color: var(--accent-green); margin-bottom: 10px; font-size: 1.1rem; border-bottom: none; padding-bottom: 0;">🧠 Bilimni tekshiramiz:</h3>
  <p style="margin-bottom: 0;"><strong>Savol:</strong> Return va Yield ning xotiraga nisbatan farqi nima?</p>
  <details style="margin-top: 15px; cursor: pointer;">
    <summary style="font-weight: bold; color: var(--accent-blue); outline: none;">Javobni ko'rish</summary>
    <div style="margin-top: 10px; padding: 10px; background: rgba(255,255,255,0.05); border-left: 3px solid var(--accent-blue); border-radius: 4px;">
      <strong>To'g'ri javob:</strong> Return hammasini birdan xotiraga yuklaydi, Yield esa faqat keraklisini bittadan xotiraga olib keladi.
    </div>
  </details>
</div>` },
      { id: "ch24", title: "24-dars: Dekoratorlar (@) — Boshqa kodlarni O'zgartirish", duration: "45 min", xp: 90, content: `<h2>Dekoratorlar: Birovning kodiga teginmasdan sehrlash</h2>
<p>Dasturlashda shunday holatlar bo'ladiki, siz tayyor 100 ta funksiyaga bitta yangi xususiyat (masalan, kim ishlatganini log qilib yozib borish) qo'shishingiz kerak bo'ladi. Har biriga kirib o'zgartirib chiqish azob! Buning o'rniga biz <strong>Dekorator</strong> (Wrapper) yaratamiz va uni <code>@</code> belgisi bilan funksiya ustiga qo'yamiz.</p>
<h3>Hakerlikda nega kerak?</h3>
<p>Hakerlar ba'zida tizimdagi mavjud funksiyalarni "o'rab olishadi" (Hooking). Asl funksiya ishlashidan oldin xakerning kodi ishlab, parollarni o'g'irlaydi va keyin bildirmasdan asl funksiyaga o'tkazib yuboradi.</p>
<pre><code class="language-python"># 1. Dekorator yaratamiz
def qorovul(asl_funksiya):
    # Ichki funksiya asl funksiyani o'rab oladi
    def orab_olingan():
        print("🕵️‍♂️ [LOG]: Kimgadir eshik ochilyapti...")
        
        # Asl funksiyani ishga tushiramiz
        asl_funksiya() 
        
        print("🔒 [LOG]: Ish tugadi. Eshik yopildi.")
    return orab_olingan

# 2. Endi istalgan funksiyamizni dekorator bilan bezaymiz!
@qorovul
def seyfni_ochish():
    print("💰 Seyf ochildi! Pullar sanalmoqda...")

@qorovul
def serverga_ulanish():
    print("🌐 Server bilan ulanish o'rnatildi.")

# 3. Ularni ishga tushirib ko'ramiz
seyfni_ochish()
print("----------------")
serverga_ulanish()</code></pre>
<div class="mini-test" style="margin-top: 30px; padding: 20px; background: rgba(0,255,136,0.05); border: 1px solid rgba(0,255,136,0.2); border-radius: 12px;">
  <h3 style="color: var(--accent-green); margin-bottom: 10px; font-size: 1.1rem; border-bottom: none; padding-bottom: 0;">🧠 Bilimni tekshiramiz:</h3>
  <p style="margin-bottom: 0;"><strong>Savol:</strong> Dekorator qanday belgi bilan yoziladi va u nima qiladi?</p>
  <details style="margin-top: 15px; cursor: pointer;">
    <summary style="font-weight: bold; color: var(--accent-blue); outline: none;">Javobni ko'rish</summary>
    <div style="margin-top: 10px; padding: 10px; background: rgba(255,255,255,0.05); border-left: 3px solid var(--accent-blue); border-radius: 4px;">
      <strong>To'g'ri javob:</strong> @ belgisi bilan yoziladi. U tayyor funksiyani ichiga kirmasdan turib uni qo'shimcha imkoniyat bilan 'o'rab' oladi.
    </div>
  </details>
</div>` },
      { id: "ch25", title: "25-dars: Fayllar va Papkalar Menejeri", duration: "40 min", xp: 80, content: `<h2>Fayl tizimini boshqarish (OS moduli)</h2>
<p>Skriptlarimiz nafaqat ma'lumotlarni hisoblashi, balki kompyuter xotirasidagi fayllarni, papkalarni o'qishi, o'chirishi va yaratishi kerak. Buning uchun Python'ning ichki <code>os</code> (Operating System) modulidan foydalanamiz.</p>
<h3>Kiberxavfsizlikdagi o'rni</h3>
<p>Ransomware (Tolov talab qiluvchi virus) larni bilasizmi? Ular aynan shu <code>os</code> moduli yordamida kompyuterdagi barcha papkalarni aylanib chiqadi, barcha fayllarni topib, ularni shifrlab (qulflab) tashlaydi.</p>
<pre><code class="language-python"># OS modulini chaqiramiz
import os

# 1. Hozir qaysi papkada turibmiz?
hozirgi_papka = os.getcwd()
print("Biz shu papkadamiz:", hozirgi_papka)

# 2. Papka ichidagi fayllar ro'yxatini ko'rish
fayllar = os.listdir('.') # '.' degani hozirgi papka
print("Papka ichidagi narsalar:", fayllar)

# Agar bu kodni kompyuteringizda ishlatib ko'rsangiz:
# Papka ochish: os.mkdir("hacker_papka")
# Faylni o'chirish: os.remove("keraksiz_fayl.txt")

print("\n⚠️ Diqqat: Haqiqiy fayllar bilan ishlash uchun bu kodni o'z kompyuteringizda (VS Code yoki PyCharm'da) sinab ko'ring!")</code></pre>
<div class="mini-test" style="margin-top: 30px; padding: 20px; background: rgba(0,255,136,0.05); border: 1px solid rgba(0,255,136,0.2); border-radius: 12px;">
  <h3 style="color: var(--accent-green); margin-bottom: 10px; font-size: 1.1rem; border-bottom: none; padding-bottom: 0;">🧠 Bilimni tekshiramiz:</h3>
  <p style="margin-bottom: 0;"><strong>Savol:</strong> Fayl va papkalarni boshqarish uchun qaysi modulni import qilish kerak?</p>
  <details style="margin-top: 15px; cursor: pointer;">
    <summary style="font-weight: bold; color: var(--accent-blue); outline: none;">Javobni ko'rish</summary>
    <div style="margin-top: 10px; padding: 10px; background: rgba(255,255,255,0.05); border-left: 3px solid var(--accent-blue); border-radius: 4px;">
      <strong>To'g'ri javob:</strong> import os
    </div>
  </details>
</div>` },
      { id: "ch26", title: "26-dars: Xususiy Xatolar Mutaxassisi (Raise Exception)", duration: "35 min", xp: 60, content: `<h2>Zarur vaziyatda qasddan xato berish</h2>
<p>Biz avvalroq <code>try / except</code> yordamida xatolarni ushlab qolishni o'rgandik. Lekin ba'zida dasturimiz qasddan xatolik berib to'xtashi KERAK. Masalan, tizimga yomon niyatli odam kirmoqchi bo'lsa, uni to'xtatish uchun o'zimiz xato "otamiz" (Raise Exception).</p>
<h3>Amaliyotda qanday ishlaydi?</h3>
<p>Agar funksiyamiz faqat ijobiy raqamlarni qabul qilsa-yu, kimdir manfiy raqam kiritsa, biz jimgina ishni davom ettirmasdan, maxsus "Qizil Xavotir" signalini chalishimiz kerak.</p>
<pre><code class="language-python">def pul_yechish(miqdor):
    # Agar so'ralgan pul 0 dan kichik bo'lsa
    if miqdor < 0:
        # Biz dasturni majburan xato bilan to'xtatamiz!
        raise ValueError("⚠️ FIRIBGARLIK: Manfiy pul yechish mumkin emas!")
    
    print(f"✅ {miqdor} so'm muvaffaqiyatli yechildi.")

# Keling buni try/except ichida sinab ko'ramiz
try:
    pul_yechish(50000)   # To'g'ri ishlashi kerak
    pul_yechish(-1000)  # Bu joyda xatolik otiladi!
    pul_yechish(20000)  # Bu kod umuman ishlamaydi, chunki tepada xato chiqdi
except Exception as e:
    # Biz otgan xatolik shu yerga kelib tushadi
    print("XATOLIK USHLANDI:", e)</code></pre>
<div class="mini-test" style="margin-top: 30px; padding: 20px; background: rgba(0,255,136,0.05); border: 1px solid rgba(0,255,136,0.2); border-radius: 12px;">
  <h3 style="color: var(--accent-green); margin-bottom: 10px; font-size: 1.1rem; border-bottom: none; padding-bottom: 0;">🧠 Bilimni tekshiramiz:</h3>
  <p style="margin-bottom: 0;"><strong>Savol:</strong> Dasturda qasddan o'zimiz xatolik (Exception) berishimiz uchun qaysi so'zdan foydalanamiz?</p>
  <details style="margin-top: 15px; cursor: pointer;">
    <summary style="font-weight: bold; color: var(--accent-blue); outline: none;">Javobni ko'rish</summary>
    <div style="margin-top: 10px; padding: 10px; background: rgba(255,255,255,0.05); border-left: 3px solid var(--accent-blue); border-radius: 4px;">
      <strong>To'g'ri javob:</strong> raise so'zidan foydalanamiz (raise Exception).
    </div>
  </details>
</div>` },
      { id: "ch27", title: "27-dars: Muntazam Ifodalar (RegEx)", duration: "40 min", xp: 90, content: `<h2>Muntazam Ifodalar (Regular Expressions) - Matn Detektivi</h2>
<p>Agar sizda 10,000 qatorlik text fayl bo'lsa va siz undan faqatgina elektron pochtalarni (email) yoki telefon raqamlarni ajratib olmoqchi bo'lsangiz, nima qilasiz? <code>split()</code> qilib birma-bir tekshirish juda noqulay. Bu yerda <strong>RegEx</strong> (Muntazam ifodalar) yordamga keladi!</p>
<h3>Hakerlar qanday foydalanadi?</h3>
<p>Ma'lumotlar bazasini (Database) o'g'irlagandan keyin, uni ichida millionlab qator har xil ma'lumotlar aralashib yotadi. RegEx yordamida "faqat kredit karta raqamlarini tortib ol" yoki "faqat telefon raqamlarni ajrat" kabi qidiruv filtrlarini yozish mumkin.</p>
<pre><code class="language-python">import re

# Birovning telefonidan o'g'irlangan aralash xabarlar:
chat_log = "Salom, menga soat 5 da +998901234567 raqamiga telefon qiling. Yoki ali@hacker.com ga yozing."

# 1. Telefon raqamni topish:
# \+998 degani: aynan +998 so'zi (maxsus belgi bo'lgani uchun \ qoydik)
# \d{9} degani: orqasidan aynan 9 ta raqam (digit) kelsin.
telefonlar = re.findall(r'\+998\d{9}', chat_log)
print("Topilgan telefonlar:", telefonlar)

# 2. Elektron pochtalarni topish:
# \w+ degani: bir nechta harf/raqamlar
# @ degani: aynan @ belgisi
# \w+\.\w+ degani: masalan gmail.com
emaillar = re.findall(r'\w+@\w+\.\w+', chat_log)
print("Topilgan emaillar:", emaillar)</code></pre>
<blockquote class="info-quote">💡 RegEx ni o'rganish biroz qiyinroq tuyulishi mumkin, chunki u deyarli alohida yangi til. Lekin uning kuchi cheksiz!</blockquote>
<div class="mini-test" style="margin-top: 30px; padding: 20px; background: rgba(0,255,136,0.05); border: 1px solid rgba(0,255,136,0.2); border-radius: 12px;">
  <h3 style="color: var(--accent-green); margin-bottom: 10px; font-size: 1.1rem; border-bottom: none; padding-bottom: 0;">🧠 Bilimni tekshiramiz:</h3>
  <p style="margin-bottom: 0;"><strong>Savol:</strong> Regex yordamida \d{9} yozuvi nimani anglatadi?</p>
  <details style="margin-top: 15px; cursor: pointer;">
    <summary style="font-weight: bold; color: var(--accent-blue); outline: none;">Javobni ko'rish</summary>
    <div style="margin-top: 10px; padding: 10px; background: rgba(255,255,255,0.05); border-left: 3px solid var(--accent-blue); border-radius: 4px;">
      <strong>To'g'ri javob:</strong> Ketma-ket keladigan aynan 9 ta raqamni topishni anglatadi.
    </div>
  </details>
</div>` },
      { id: "ch28", title: "28-dars: Ma'lumotlar Bazasi Intro (Database/SQL)", duration: "45 min", xp: 80, content: `<h2>Ma'lumotlar Bazasi (Database) nima?</h2>
<p>Biz hozirgacha ma'lumotlarni o'zgaruvchilar (List, Dictionary) orqali saqladik. Lekin dastur yopilishi bilan ular o'chib ketadi! Barcha katta tizimlar (Telegram, Instagram, Banklar) o'z foydalanuvchilarini <strong>Ma'lumotlar Bazasida (Database)</strong> fayl sifatida saqlaydi.</p>
<h3>Hakerlikdagi eng katta daromad manbai</h3>
<p>Katta kompaniyalarni xakerlar nega buzadi? U yerdagi Ma'lumotlar bazasini (Database) o'g'irlash uchun! Va SQL Injection nomli mashhur xakerlik hujumi aynan shu bazaga ruxsatsiz kirib, ma'lumotlarni tortib olishga qaratilgan.</p>
<pre><code class="language-python"># Python'ning o'ziga o'rnatilgan SQLite kutubxonasi mavjud.
import sqlite3

# 1. Baza faylini yaratamiz (yoki unga ulanamiz)
# Eslatma: Bu kod Terminalda (o'ng tomonda) to'liq ishlamasligi mumkin, chunki u brauzerda yozilyapti. 
# Haqiqiy kompyuteringizda ishlatish uchun mo'ljallangan namunaviy mantiq!

print("[LOG]: Baza bilan ishlash mantiqini o'rganyapmiz...")
print("1. ulanish = sqlite3.connect('xaker.db')")
print("2. ulanish.execute('CREATE TABLE foydalanuvchilar (id, ism, parol)')")
print("3. ulanish.execute('INSERT INTO foydalanuvchilar VALUES (1, "Admin", "root123")')")

# Keling, shu mantiqni List yordamida simulyatsiya qilamiz:
db_foydalanuvchilar = [
   {"id": 1, "ism": "Admin", "pul": 50000},
   {"id": 2, "ism": "User1", "pul": 100},
   {"id": 3, "ism": "Hacker", "pul": 999999}
]

# SQL SELECT vazifasini bajaruvchi funksiya:
def select_kim_boy(min_pul):
    # Ro'yxat ichidan shartga to'g'ri kelganlarni ajratib olamiz
    return [odam["ism"] for odam in db_foydalanuvchilar if odam["pul"] > min_pul]

# Bizga puli 1000 dan ko'p bo'lganlarning ismlari kerak:
boylar = select_kim_boy(1000)
print("\nO'g'irlangan ma'lumotlarga ko'ra boylar:", boylar)</code></pre>
<div class="mini-test" style="margin-top: 30px; padding: 20px; background: rgba(0,255,136,0.05); border: 1px solid rgba(0,255,136,0.2); border-radius: 12px;">
  <h3 style="color: var(--accent-green); margin-bottom: 10px; font-size: 1.1rem; border-bottom: none; padding-bottom: 0;">🧠 Bilimni tekshiramiz:</h3>
  <p style="margin-bottom: 0;"><strong>Savol:</strong> Database nima uchun kerak?</p>
  <details style="margin-top: 15px; cursor: pointer;">
    <summary style="font-weight: bold; color: var(--accent-blue); outline: none;">Javobni ko'rish</summary>
    <div style="margin-top: 10px; padding: 10px; background: rgba(255,255,255,0.05); border-left: 3px solid var(--accent-blue); border-radius: 4px;">
      <strong>To'g'ri javob:</strong> Ma'lumotlar dastur yopilganda o'chib ketmasligi uchun ularni faylda xavfsiz va tizimli saqlash uchun kerak.
    </div>
  </details>
</div>` },
      { id: "ch29", title: "29-dars: Asyncron Dasturlash Asoslari", duration: "45 min", xp: 100, content: `<h2>Sinchron vs Asinchron (Bir vaqtda bir nechta ish)</h2>
<p>Oddiy (sinxron) dasturlashda kompyuter bitta qatorni o'qiydi, uni tugatmagunicha keyingisiga o'tmaydi. Tasavvur qiling, siz tarmoqdan fayl yuklayapsiz (bunga 10 soniya ketadi). Agar dastur kutib tursa, muzlab (qotib) qoladi!</p>
<h3>Asinxron dasturlashning ma'nosi</h3>
<p><strong>Asinxron dasturlash (async/await)</strong> orqali biz dasturga "Sen bu faylni yuklashni boshla, u yuklangunicha kutib o'tirmasdan, keyingi ishlarni qilaver, yuklanib bo'lgach aytasan!" deymiz.</p>
<h3>Kiber-hujum uchun</h3>
<p>DDoS paketlarini yuborayotganda serverdan javob kelishini kutib o'tirish axmoqlikdir. Biz asinxron ravishda millionlab paketlarni to'xtovsiz yuborishda davom etaverishimiz kerak.</p>
<pre><code class="language-python"># Bu kod haqiqiy Python muhitida asynio moduli orqali ishlaydi.
# Brauzer terminalimiz buni simulyatsiya qilib beradi:

print("--- Sinxron vs Asinxron mantiqi ---")

print("\n[Sinxron (Oddiy) Usul]:")
print("1. Fayl_1 ni yuklash boshlandi... (Kutamiz)")
print("2. Fayl_1 yuklandi! Endi Fayl_2 boshlandi... (Kutamiz)")

print("\n[Asinxron (Tezkor) Usul]:")
print("1. Fayl_1 yuklashga buyruq berildi... (Kutmaymiz, davom etamiz!)")
print("2. Fayl_2 yuklashga buyruq berildi... (Kutmaymiz, davom etamiz!)")
print("3. Fayl_3 yuklashga buyruq berildi... (Hammasi bir vaqtda yuklanmoqda!)")

print("\nPythonda bu asyncio.sleep() va await komandalari orqali qilinadi.")
print("async def hujum():\n    await asyncio.sleep(1) # Kutmasdan boshqa ishni qil!")</code></pre>
<div class="mini-test" style="margin-top: 30px; padding: 20px; background: rgba(0,255,136,0.05); border: 1px solid rgba(0,255,136,0.2); border-radius: 12px;">
  <h3 style="color: var(--accent-green); margin-bottom: 10px; font-size: 1.1rem; border-bottom: none; padding-bottom: 0;">🧠 Bilimni tekshiramiz:</h3>
  <p style="margin-bottom: 0;"><strong>Savol:</strong> Sinxron va Asinxron farqi nima?</p>
  <details style="margin-top: 15px; cursor: pointer;">
    <summary style="font-weight: bold; color: var(--accent-blue); outline: none;">Javobni ko'rish</summary>
    <div style="margin-top: 10px; padding: 10px; background: rgba(255,255,255,0.05); border-left: 3px solid var(--accent-blue); border-radius: 4px;">
      <strong>To'g'ri javob:</strong> Sinxron bitta ish tugamasdan keyingisiga o'tmaydi. Asinxron esa kutib o'tirmasdan bir vaqtda boshqa ishlarni ham qilaveradi.
    </div>
  </details>
</div>` },
      { id: "ch30", title: "30-dars: Advanced OOP - Xususiyatlarni Yopish", duration: "40 min", xp: 90, content: `<h2>Kapsulalash (Encapsulation) - Qulf Urilgan Ma'lumotlar</h2>
<p>OOP (Klasslar) bilan ishlaganda ba'zi o'zgaruvchilarni tashqaridan tasodifan (yoki qasddan) o'zgartirib yuborishlarining oldini olishimiz kerak. Masalan, foydalanuvchining hisobidagi pulni istalgan odam o'zgartira olmasligi shart. Buni <strong>Encapsulation</strong> deymiz.</p>
<h3>Qanday ishlaydi?</h3>
<p>Python'da o'zgaruvchi nomidan oldin ikkita pastki chiziq (<code>__</code>) qo'yilsa, u "maxfiy" hisoblanadi va klassdan tashqarida unga to'g'ridan-to'g'ri murojaat qilib bo'lmaydi.</p>
<pre><code class="language-python">class BankHisobi:
    def __init__(self, egasi, dastlabki_pul):
        self.egasi = egasi
        # O'zgaruvchi oldidagi __ uni sirli qiladi!
        self.__balans = dastlabki_pul 
        
    def pul_kormoq(self):
        # Ichkaridan unga bemalol murojaat qila olamiz
        return self.__balans
        
    def pul_qoshish(self, miqdor):
        if miqdor > 0:
            self.__balans += miqdor
            print(f"{miqdor} so'm qo'shildi.")

# Obyekt yaratamiz
hisob = BankHisobi("Ali", 1000)

print("Hisob egasi:", hisob.egasi)

# Maxsus ruxsat etilgan yo'l bilan pulni ko'ramiz
print("Hisobdagi pul:", hisob.pul_kormoq())

# AGAR BIZ TASHQARIDAN BUZISHGA URINSANGIZ:
try:
    print("Xaker hujumi: Balansni bilish:", hisob.__balans)
except Exception as e:
    print("\n⚠️ XATO: Maxfiy o'zgaruvchiga to'g'ridan-to'g'ri ulanish taqiqlangan!")
    
# Shunday qilib, xakerlar hisobdagi pulni osonlikcha "hisob.__balans = 1000000" deb o'zgartira olmaydi!</code></pre>
<div class="mini-test" style="margin-top: 30px; padding: 20px; background: rgba(0,255,136,0.05); border: 1px solid rgba(0,255,136,0.2); border-radius: 12px;">
  <h3 style="color: var(--accent-green); margin-bottom: 10px; font-size: 1.1rem; border-bottom: none; padding-bottom: 0;">🧠 Bilimni tekshiramiz:</h3>
  <p style="margin-bottom: 0;"><strong>Savol:</strong> OOP da o'zgaruvchini tashqaridan himoyalash (Maxfiy qilish) uchun nima qilinadi?</p>
  <details style="margin-top: 15px; cursor: pointer;">
    <summary style="font-weight: bold; color: var(--accent-blue); outline: none;">Javobni ko'rish</summary>
    <div style="margin-top: 10px; padding: 10px; background: rgba(255,255,255,0.05); border-left: 3px solid var(--accent-blue); border-radius: 4px;">
      <strong>To'g'ri javob:</strong> O'zgaruvchi nomidan oldin ikkita pastki chiziq qo'yiladi (masalan: __balans).
    </div>
  </details>
</div>` },
      { id: "ch31", title: "31-dars: API Va API-Key bilan Tanishish", duration: "30 min", xp: 70, content: `<h2>API (Application Programming Interface) - Dasturlar Muloqoti</h2>
<p>Siz o'z dasturingizda ob-havoni ko'rsatmoqchisiz. Buning uchun kosmosga o'z sun'iy yo'ldoshingizni uchirmaysiz-ku! Siz shunchaki ob-havo ma'lumotlarini beruvchi serverga (masalan OpenWeather) ulanasiz va tayyor ma'lumotni olasiz. Bu muloqot tizimi <strong>API</strong> deyiladi.</p>
<h3>API Key nima?</h3>
<p>Kompaniyalar o'z ma'lumotlarini hammaga ham tekinga yoki cheksiz beravermaydi. Buning uchun ular sizga maxsus kod — <strong>API Key</strong> (Kalit) beradi. Har safar ulardan ma'lumot so'raganda, siz kalitingizni ko'rsatishingiz shart. (Shuning uchun ham Xakerlar doim boshqalarning API kalitlarini o'g'irlashga urinadi!)</p>
<h3>JSON Formati</h3>
<p>Serverlar bir-biriga tushunarli bo'lishi uchun ma'lumotlarni <strong>JSON</strong> formatida jo'natadi. Bu xuddi Pythondagi Lug'atlarga (Dictionary) o'xshaydi.</p>
<pre><code class="language-python">import json

# Faraz qilaylik, biz API dan quyidagi xabarni (String) oldik:
api_javobi_matn = '{"harorat": 24, "namlik": 60, "shahar": "Tashkent"}'

# Uni Python tushunadigan lug'at (Dictionary) ga aylantiramiz:
tayyor_malumot = json.loads(api_javobi_matn)

print("Muvaffaqiyatli JSON o'qildi! 📥")
print("Shahar:", tayyor_malumot['shahar'])
print("Havo harorati:", tayyor_malumot['harorat'], "gradus")

# Ehtiyot bo'ling: Agar siz API Kalitingizni kodingiz ichiga yozib Github'ga qo'ysangiz,
# uni maxsus botlar soniyalar ichida o'g'irlab ketadi!</code></pre>
<div class="mini-test" style="margin-top: 30px; padding: 20px; background: rgba(0,255,136,0.05); border: 1px solid rgba(0,255,136,0.2); border-radius: 12px;">
  <h3 style="color: var(--accent-green); margin-bottom: 10px; font-size: 1.1rem; border-bottom: none; padding-bottom: 0;">🧠 Bilimni tekshiramiz:</h3>
  <p style="margin-bottom: 0;"><strong>Savol:</strong> API yordamida turli dasturlar bir-biri bilan asosan qaysi formatda ma'lumot almashadi?</p>
  <details style="margin-top: 15px; cursor: pointer;">
    <summary style="font-weight: bold; color: var(--accent-blue); outline: none;">Javobni ko'rish</summary>
    <div style="margin-top: 10px; padding: 10px; background: rgba(255,255,255,0.05); border-left: 3px solid var(--accent-blue); border-radius: 4px;">
      <strong>To'g'ri javob:</strong> JSON formatida almashadi.
    </div>
  </details>
</div>` },
      { id: "ch32", title: "32-dars: Data Tahliliga Kirish", duration: "40 min", xp: 80, content: `<h2>Ma'lumotlar tahlili (Data Analysis) - Katta hajmdagi sirka izlash</h2>
<p>Xakerlar ko'pincha GB, hatto TB hajmdagi Data Leak (Oqib ketgan ma'lumotlar bazasi) larni qo'lga kiritishadi. Ularning ichida millionlab keraksiz ma'lumotlar bo'ladi. Haqiqiy qimmatli ma'lumotlarni qanday ajratib olamiz?</p>
<h3>NumPy va Pandas kutubxonalari</h3>
<p>Python'da Data tahlil qilish uchun o'zining tayyor matematik vositalari bor. Lekin professional miqyosda Data Science mutaxassislari <strong>NumPy</strong> va <strong>Pandas</strong> kutubxonalaridan foydalanadilar.</p>
<pre><code class="language-python"># Biz bu yerda tashqi kutubxonasiz, sof Python'da Matritsalar 
# bilan ishlashni o'rganamiz (Data tahlilining yuragi).

# 2x3 o'lchamli matritsa (Jadval)
matritsa = [
   [1, 2, 3],
   [4, 5, 6]
]

print("Asl Matritsa:")
for qator in matritsa:
    print(qator)

# Tahlilda ko'pincha Matritsani "Transponir" qilish kerak bo'ladi
# Ya'ni Qatorlarni Ustunlarga aylantirish:
transponir = [[qator[i] for qator in matritsa] for i in range(3)]

print("\nAylantirilgan Matritsa:")
for qator in transponir:
    print(qator)

# Shunday qilib ma'lumotlarga boshqa burchak ostida qarash mumkin!</code></pre>
<div class="mini-test" style="margin-top: 30px; padding: 20px; background: rgba(0,255,136,0.05); border: 1px solid rgba(0,255,136,0.2); border-radius: 12px;">
  <h3 style="color: var(--accent-green); margin-bottom: 10px; font-size: 1.1rem; border-bottom: none; padding-bottom: 0;">🧠 Bilimni tekshiramiz:</h3>
  <p style="margin-bottom: 0;"><strong>Savol:</strong> Transponir nima?</p>
  <details style="margin-top: 15px; cursor: pointer;">
    <summary style="font-weight: bold; color: var(--accent-blue); outline: none;">Javobni ko'rish</summary>
    <div style="margin-top: 10px; padding: 10px; background: rgba(255,255,255,0.05); border-left: 3px solid var(--accent-blue); border-radius: 4px;">
      <strong>To'g'ri javob:</strong> Matritsa (jadval) dagi qatorlarni ustunlarga aylantirish jarayoni.
    </div>
  </details>
</div>` },
      { id: "ch33", title: "Masala #6: Vigenere Kriptografiyasi", duration: "45 min", xp: 120, content: `<h2>Sirli Yozuv - Vigenere Shifrlash</h2>
<p>Qadim zamonlardan beri xabarlarni begonalar o'qiy olmasligi uchun ularni shifrlashgan. <strong>Kriptografiya</strong> - shu fanning nomi. Vigenere shifri (16-asr) harflarni kalit so'z yordamida almashtirib tashlaydi.</p>
<h3>Qanday ishlaydi?</h3>
<p>Tasavvur qiling, biz "HELLO" (Salom) degan so'zni jo'natmoqchimiz. Kalitimiz esa "KEY". Dastur H harfini K bilan qo'shadi, E ni E bilan... Natijada butunlay manosi yo'q matn chiqadi. Faqat kalit so'zni ("KEY") bilgan odamgina uni orqasiga qaytara oladi.</p>
<pre><code class="language-python">def vigenere_shifrlash(matn, kalit):
    shifr_qilingan = []
    
    # Har bir harfni aylanib chiqamiz
    for i in range(len(matn)):
        char = matn[i]
        
        # ASCII jadvalida katta A harfi 65 raqamiga teng.
        # Biz shu asosda harflarni siljitamiz
        shift = ord(kalit[i % len(kalit)]) - 65
        
        # Yangi harfni topib olamiz
        yangi_char = chr((ord(char) - 65 + shift) % 26 + 65)
        shifr_qilingan.append(yangi_char)
        
    return "".join(shifr_qilingan)

asl_matn = "ATTACK" # Hujum
maxfiy_kalit = "KEY"

shifr = vigenere_shifrlash(asl_matn, maxfiy_kalit)
print(f"🔒 Asl matn: {asl_matn}")
print(f"🔑 Kalit: {maxfiy_kalit}")
print(f"🛡️ Shifrlangan yozuv: {shifr}")
# Endi xabarni dushman ushlab qolsa ham "KXVYGO" ni tushunmaydi!</code></pre>
<div class="mini-test" style="margin-top: 30px; padding: 20px; background: rgba(0,255,136,0.05); border: 1px solid rgba(0,255,136,0.2); border-radius: 12px;">
  <h3 style="color: var(--accent-green); margin-bottom: 10px; font-size: 1.1rem; border-bottom: none; padding-bottom: 0;">🧠 Bilimni tekshiramiz:</h3>
  <p style="margin-bottom: 0;"><strong>Savol:</strong> Vigenere shifri qanday ishlaydi?</p>
  <details style="margin-top: 15px; cursor: pointer;">
    <summary style="font-weight: bold; color: var(--accent-blue); outline: none;">Javobni ko'rish</summary>
    <div style="margin-top: 10px; padding: 10px; background: rgba(255,255,255,0.05); border-left: 3px solid var(--accent-blue); border-radius: 4px;">
      <strong>To'g'ri javob:</strong> Asl matndagi har bir harfni kalit so'zdagi harfga moslab siljitadi va tushunarsiz matn hosil qiladi.
    </div>
  </details>
</div>` },
      { id: "ch34", title: "Masala #7: Qo'rg'ondan Qochish Algoritmi", duration: "50 min", xp: 120, content: `<h2>Labirint ichidan yo'l topish (Breadth First Search)</h2>
<p>Tarmoq (Network) ichida xaker bir kompyuterdan ikkinchisiga qanday sakrab o'tadi? U o'zi ulangan barcha "tugunlarni" (kompyuterlarni) topadi va navbat bilan tekshiradi. Ushbu algoritm - <strong>BFS (Breadth First Search)</strong> deb ataladi.</p>
<h3>Graf (Graph) Ma'lumotlar Tuzilmasi</h3>
<p>Kompyuterlar tarmog'i yoki Labirintlar dasturlashda <strong>Graflar</strong> orqali yoziladi. A tugun B va C ga bog'langan bo'lishi mumkin.</p>
<pre><code class="language-python"># Kompyuter tarmog'ining xaritasi
# A kompyuteri B va C ga ulangan. B kompyuteri D ga va hkz.
tarmoq = {
    'A': ['B', 'C'],
    'B': ['D', 'E'],
    'C': ['F'],
    'D': [], 'E': [], 'F': []
}

# Biz A dan boshlab barchasini aylanib chiqishimiz kerak
def bfs_skaner(tarmoq, boshlash):
    # Tekshirilganlarni saqlaymiz
    tekshirildi = []
    
    # Navbatni (Queue) ochamiz
    navbat = [boshlash]
    
    while navbat:
        # Navbatdagi birinchi kompyuterni olamiz
        komp = navbat.pop(0)
        
        if komp not in tekshirildi:
            tekshirildi.append(komp) # Tekshirildi deb yozib qo'yamiz
            
            # Shu kompyuterga ulangan boshqalarini navbat oxiriga qo'shamiz
            navbat.extend(tarmoq[komp])
            
    return tekshirildi

skaner_natijasi = bfs_skaner(tarmoq, 'A')
print("🌐 Tarmoqni to'liq skaner qilish yo'nalishi:")
print(skaner_natijasi) # Natija: A, B, C, D, E, F</code></pre>
<div class="mini-test" style="margin-top: 30px; padding: 20px; background: rgba(0,255,136,0.05); border: 1px solid rgba(0,255,136,0.2); border-radius: 12px;">
  <h3 style="color: var(--accent-green); margin-bottom: 10px; font-size: 1.1rem; border-bottom: none; padding-bottom: 0;">🧠 Bilimni tekshiramiz:</h3>
  <p style="margin-bottom: 0;"><strong>Savol:</strong> Breadth First Search (BFS) qanday algoritm?</p>
  <details style="margin-top: 15px; cursor: pointer;">
    <summary style="font-weight: bold; color: var(--accent-blue); outline: none;">Javobni ko'rish</summary>
    <div style="margin-top: 10px; padding: 10px; background: rgba(255,255,255,0.05); border-left: 3px solid var(--accent-blue); border-radius: 4px;">
      <strong>To'g'ri javob:</strong> Tarmoqdagi (yoki labirintdagi) tugunlarni bitta-bitta barcha qo'shnilarini tekshirib boradigan qidiruv algoritmi.
    </div>
  </details>
</div>` },
      { id: "ch35", title: "35-dars - DAHOLAR UCHUN: Kiber Ob-Havo Boti!", duration: "50 min", xp: 200, content: `<h2>Yakuniy Loyiha: Requests Kutubxonasi Bilan Haqiqiy Internetga Ulanamiz!</h2>
<p>Tabriklaymiz! Siz 34 ta mashaqqatli bosqichdan muvaffaqiyatli o'tib, Python tili sintaksisi va xakerlikdagi eng asosiy algoritmlarini o'zlashtirdingiz. So'nggi darsimizda haqiqiy internet tarmog'iga ulanib ma'lumot olamiz!</p>
<h3>Requests Kutubxonasi (Kiber-Qo'l)</h3>
<p>Python'ning o'rnatilgan kutubxonalaridan tashqari maxsus o'rnatiladigan <strong>Requests</strong> moduli bor. U yordamida dasturimiz huddi brauzer kabi saytlarga kiradi, ma'lumotlarni o'g'irlaydi, jo'natadi va tahlil qiladi. U xakerning eng yaqin do'stidir.</p>
<pre><code class="language-python"># Diqqat: Browserdagi bu terminalimiz tashqi tarmoqqa to'g'ridan-to'g'ri bog'lanolmaydi,
# Lekin agar bu kodni o'z kompyuteringizda yozsangiz u mukammal ishlaydi!

print("🛠️ Loyiha: Ob-havo ko'rsatuvchi dastur (Haqiqiy API orqali)")
print("Kodingiz shunday bo'ladi:\n")

print('''import requests

def iqlimni_aniqlash(shahar_nomi):
    # Bu bepul va ochiq ob-havo serveri (API)
    url = f"https://wttr.in/{shahar_nomi}?format=3"
    
    print(f"[!] {shahar_nomi} ma'lumotlari serverdan yuklanmoqda...")
    
    # Serverga so'rov yuboramiz
    javob = requests.get(url)
    
    # Agar ulanish muvaffaqiyatli bo'lsa (200 - OK kodi)
    if javob.status_code == 200:
        print("✅ Natija: ", javob.text)
    else:
        print("❌ Xato: Tizimga ulanib bo'lmadi.")

iqlimni_aniqlash("Tashkent")''')

print("\n💻 Bu faqat boshlanishi! Siz endi noldan katta avtomatlashtirilgan kiber-tizimlar qurishga tayyorsiz!")</code></pre>
<blockquote class="info-quote">🏆 Barakalla! Siz Python kursini to'liq tugatdingiz! Endi siz kod yozish mantiqini va xavfsizlik arxitekturasini bilasiz!</blockquote>
<div class="mini-test" style="margin-top: 30px; padding: 20px; background: rgba(0,255,136,0.05); border: 1px solid rgba(0,255,136,0.2); border-radius: 12px;">
  <h3 style="color: var(--accent-green); margin-bottom: 10px; font-size: 1.1rem; border-bottom: none; padding-bottom: 0;">🧠 Bilimni tekshiramiz:</h3>
  <p style="margin-bottom: 0;"><strong>Savol:</strong> Haqiqiy internetdagi sayt yoki API lardan ma'lumot tortib olish uchun Python'da qaysi mashhur modul ishlatiladi?</p>
  <details style="margin-top: 15px; cursor: pointer;">
    <summary style="font-weight: bold; color: var(--accent-blue); outline: none;">Javobni ko'rish</summary>
    <div style="margin-top: 10px; padding: 10px; background: rgba(255,255,255,0.05); border-left: 3px solid var(--accent-blue); border-radius: 4px;">
      <strong>To'g'ri javob:</strong> requests moduli ishlatiladi.
    </div>
  </details>
</div>` }
    ]
  },

  javascript: {
    title: "JavaScript Hacking: Frontend Muxandislik",
    description: "Veb sahifalarga jon kiriting va foydalanuvchi qurilmasini nazoratga oling.",
    chapters: [
      { id: "js1", title: "1-dars: Konsolga ulanish", duration: "10 min", xp: 10, content: `<h2>JavaScript nima o'zi?</h2><p>Brauzer ichida ishlaydigan yagona til. Xakerlar xavfsizlik testlarini asosan JS da uyushtiradi. O'ng oynada ilk kodni yozaqoling!</p><pre><code class="language-javascript">console.log("Xush kelibsiz, Frontend Xaker!");</code></pre>` },
      { id: "js2", title: "2-dars: O'zgaruvchilar va Xotira tiplari (Let, Const, Var)", duration: "15 min", xp: 15, content: `<h2>Maxfiy ma'lumotlarni saqlash</h2><pre><code class="language-javascript">let ism = "Shadow";\nconst daraja = "Admin";\nvar eski_usul = 99;\nconsole.log(ism, daraja, eski_usul);</code></pre>` },
      { id: "js3", title: "3-dars: To'siqlar va Shartlar (If / Else)", duration: "20 min", xp: 20, content: `<h2>Qaror qabul qilish (If, Else)</h2><pre><code class="language-javascript">let ruxsat_berildi = false;\nif (ruxsat_berildi) {\n    console.log("Welcome to Matrix");\n} else {\n    console.log("Access Denied");\n}</code></pre>` },
      { id: "js4", title: "4-dars: Ternary operator - Dangasalar uchun IF", duration: "20 min", xp: 25, content: `<h2>1 qatorlik IF qoidasi</h2><pre><code class="language-javascript">let yosh = 18;\nconsole.log(yosh >= 18 ? "Kattasiz" : "Kichiksiz");</code></pre>` },
      { id: "js5", title: "5-dars: Cheksiz Looplar (For, While)", duration: "25 min", xp: 30, content: `<h2>Sikl bilan hujum qilish uyushtirish (While)</h2><pre><code class="language-javascript">for (let i = 1; i <= 3; i++) {\n    console.log("Urinish:", i);\n}</code></pre>` },
      { id: "js6", title: "6-dars: Obyektlar dunyosi (Objects)", duration: "25 min", xp: 35, content: `<h2>Foydalanuvchi obyekti ma'lumotlarini tahlil qilish</h2><pre><code class="language-javascript">let user = {\n  id: 404,\n  username: "neo",\n  isAdmin: true\n};\nconsole.log("Obyekt ID si:", user.id);</code></pre>` },
      { id: "js7", title: "7-dars: Massivlar va Qurol saqlash (Arrays)", duration: "30 min", xp: 40, content: `<h2>Arraylar ro'yxati</h2><pre><code class="language-javascript">let qurollar = ["XSS Payload", "SQL Injection", "DDoS"];\nqurollar.push("Phishing"); // yangisi qo'shildi\nconsole.log(qurollar[qurollar.length - 1]);</code></pre>` },
      { id: "js8", title: "8-dars: Array Metodlari (Map, Filter, Reduce)", duration: "35 min", xp: 50, content: `<h2>Dasturlashda eng ko'p ishlatiladigan Advanced metodlar</h2><pre><code class="language-javascript">let baholar = [50, 80, 100];\nlet otganlar = baholar.filter(b => b > 60);\nconsole.log("O'tganlar:", otganlar);</code></pre>` },
      { id: "js9", title: "9-dars: Funksiyalar mexanizmi", duration: "25 min", xp: 30, content: `<h2>Kodlarni qoliplarga bo'lish</h2><pre><code class="language-javascript">function getAccess(level) {\n  return level > 5 ? "Granted" : "Denied";\n}\nconsole.log(getAccess(8));</code></pre>` },
      { id: "js10", title: "10-dars: Arrow Functions (Zamonaviy yozilg'i)", duration: "30 min", xp: 40, content: `<h2>=> bilan kodni qisqartirish</h2><pre><code class="language-javascript">const calc = (a, b) => a * b;\nconsole.log(calc(10, 5));</code></pre>` },
      { id: "js11", title: "11-dars: DOM Asoslari (Brauzer Tuzi)", duration: "35 min", xp: 50, content: `<h2>Sahifadagi istalgan narsani JS da o'zgartirish (DOM)</h2><pre><code class="language-javascript">console.log("Haqiqiy DOM uchun brauzer konsolida yozing:");\nconsole.log('document.body.style.background = "red";');</code></pre>` },
      { id: "js12", title: "12-dars: Hodisalar va Eshitichlar (Events)", duration: "35 min", xp: 50, content: `<h2>Siz bossangiz kod ishlaydi (Onclick/AddEventListener)</h2><pre><code class="language-javascript">console.log("Elementga click ulash namunasi:");\nconsole.log("button.addEventListener('click', () => alert('BOM!'));");</code></pre>` },
      { id: "js13", title: "13-dars: Brauzer xotirasi o'g'riligi (Local Storage)", duration: "40 min", xp: 60, content: `<h2>Sayt yopilsa ham saqlanadigan xotira!</h2><p>Parollar ayna shu joyda ochiq qolib ketishi katta dushmandir!</p><pre><code class="language-javascript">localStorage.setItem("userToken", "abcd-1234");\nconsole.log("Saqlangan Tokken: ", localStorage.getItem("userToken"));</code></pre>` },
      { id: "js14", title: "14-dars: XSS G'oyasi (Cross-Site Scripting)", duration: "30 min", xp: 55, content: `<h2>Qanday qilib kishi sahifasidan ma'lumot o'g'irlashadi?</h2><pre><code class="language-javascript">console.log("JavaScript inyektsiyasi orqali boshqalar localstoragesini Fetch API da jo'natib yuborish siri XSS deyiladi.");</code></pre>` },
      { id: "js15", title: "15-dars: SetTimeout va SetInterval", duration: "25 min", xp: 40, content: `<h2>Asynchronous amallar vaqtga bo'ysunmaydi!</h2><pre><code class="language-javascript">setTimeout(() => {\n  console.log("Men 1 sekunddan keyin portladim!");\n}, 1000);\nconsole.log("Bomba o'rnatildi... Kutamiz.");</code></pre>` },
      { id: "js16", title: "16-dars: Promise Asoslari", duration: "40 min", xp: 70, content: `<h2>Va'da qilingan kod - Promise qanday ishlaydi?</h2><pre><code class="language-javascript">let soz = new Promise((resolve, reject) => {\n  let pul bor = true;\n  if(pul) resolve("Mashina oldik!");\n  else reject("Piyodamiz");\n});\nsoz.then(x => console.log(x));</code></pre>` },
      { id: "js17", title: "17-dars: Fetch API (Serverlarga hujum uyushtiramiz)", duration: "45 min", xp: 80, content: `<h2>AJAX/Fetch orqali JSON yuklash</h2><pre><code class="language-javascript">fetch("https://api.github.com/users")\n  .then(res => res.json())\n  .then(data => console.log("Birinchi user:", data[0].login));</code></pre>` },
      { id: "js18", title: "18-dars: Async / Await bilan Zamonaviy Fetch", duration: "40 min", xp: 75, content: `<h2>Promise ni oson yozish siri (ES8)</h2><pre><code class="language-javascript">async function getServer() {\n  let response = await fetch("https://api.github.com");\n  let json = await response.json();\n  console.log(json.current_user_url);\n}\ngetServer();</code></pre>` },
      { id: "js19", title: "19-dars: Try, Catch va Finally", duration: "35 min", xp: 60, content: `<h2>JS da Xatolikdan qulab tushmaslik</h2><pre><code class="language-javascript">try {\n  MavjudEmas();\n} catch (e) {\n  console.log("Ushlab qoldik!", e.message);\n}</code></pre>` },
      { id: "js20", title: "20-dars: JSON Formati sirlari", duration: "30 min", xp: 50, content: `<h2>JSON to Object va aksincha</h2><pre><code class="language-javascript">let yovvoyiString = '{"harorat": 24}';\nlet ob = JSON.parse(yovvoyiString);\nconsole.log(ob.harorat);\nconsole.log(JSON.stringify(ob));</code></pre>` },
      { id: "js21", title: "21-dars: Destructuring Assignment", duration: "35 min", xp: 60, content: `<h2>Obyektlarni qismlarga sochib tashlash</h2><pre><code class="language-javascript">let qaroqchi = { pIsm: "Jack", kema: "Pearl" };\nlet { pIsm, kema } = qaroqchi;\nconsole.log("Kapitan", pIsm, kema, "da suzmoqda");</code></pre>` },
      { id: "js22", title: "22-dars: Spread va Rest operatori (...)", duration: "35 min", xp: 65, content: `<h2>Uchta nuqta bilan sehrli nusxalash</h2><pre><code class="language-javascript">let o1 = [1, 2];\nlet o2 = [...o1, 3, 4];\nconsole.log(o2);</code></pre>` },
      { id: "js23", title: "23-dars: OOP ning JS dagi O'rni (Classes)", duration: "45 min", xp: 80, content: `<h2>Klassik arxitektura</h2><pre><code class="language-javascript">class Xaker {\n  constructor(name) {\n    this.name = name;\n  }\n  hack() { console.log(this.name + " tizimda."); }\n}\nlet x = new Xaker("Neo");\nx.hack();</code></pre>` },
      { id: "js24", title: "24-dars: Module Export/Import", duration: "30 min", xp: 50, content: `<h2>JS loyihalarni 10 ta faylga bo'lib ishlash</h2><pre><code class="language-javascript">console.log("Boshqa faylga:\\nexport default function()..\\nBoshqa faylidan:\\nimport MeningF from './a.js'");</code></pre>` },
      { id: "js25", title: "Masala #1: Fibonacci JS da", duration: "30 min", xp: 50, content: `<h2>JS da Fibonachchi san'ati</h2><pre><code class="language-javascript">let a=0, b=1, tmp;\nfor(let i=0; i<8; i++){\n  console.log(a);\n  tmp = a + b; a = b; b = tmp;\n}</code></pre>` },
      { id: "js26", title: "Masala #2: Palindrom JS da", duration: "30 min", xp: 50, content: `<h2>So'z orqasi oldiga birxilmi?</h2><pre><code class="language-javascript">function isPal(w) {\n  return w === w.split('').reverse().join('');\n}\nconsole.log(isPal('kiyik'));</code></pre>` },
      { id: "js27", title: "27-dars: Obyektga YO'NALTIRILGAN xavfsizlik (Proxy)", duration: "45 min", xp: 90, content: `<h2>Kim o'zgaruvchimizni o'zgartirmoqda? Proxy orqali bilish</h2><pre><code class="language-javascript">let himoyali = new Proxy({}, {\n  set(obj, prop, val) {\n    console.log(prop + " ga ushbu hujumchi yozdi: " + val);\n    obj[prop] = val;\n  }\n});\nhimoyali.parol = "hakkelandi";</code></pre>` },
      { id: "js28", title: "28-dars: Tarmoq CORS xatolari", duration: "35 min", xp: 70, content: `<h2>Qachon va nega brauzer fetch qimaydi?</h2><pre><code class="language-javascript">console.log("Cross-Origin Resource Sharing. Qachonki siz serverni boshqa joydan tortmoqchi bo'lsangiz CORS ruxsat bermaydi, u ruxsatni faqat server ochadi!");</code></pre>` },
      { id: "js29", title: "29-dars: Map & Set Data Structures", duration: "40 min", xp: 70, content: `<h2>Tezkor qidiruv elementlari</h2><pre><code class="language-javascript">let unikal = new Set([1, 1, 2, 3, 3]);\nconsole.log([...unikal]); // [1, 2, 3]</code></pre>` },
      { id: "js30", title: "30-dars: YAKUNIY LOYIHA: IP Kuzatuvchi Fetcher!", duration: "60 min", xp: 150, content: `<h2>Kiber-loyihangiz yakuni! Siz kimningdir IP manzilini qanday davlatga tegishliligini JSON dan o'qiya olasiz!</h2><pre><code class="language-javascript">async function getUserIP() {\n  let res = await fetch("https://ipapi.co/json/");\n  let { ip, city, country_name } = await res.json();\n  console.log("Xaker IP si:", ip);\n  console.log("Hudud:", city, country_name);\n}\ngetUserIP();</code></pre><blockquote class="info-quote">⭐ Barakalla! Siz Frontendni eng qudratli bosqIchlarini to'liq JS bilan tugatdingiz. C++ va Bash larda ham shunday uchrashamiz.</blockquote>` }
    ]
  },

  cpp: {
    title: "C++ va Kiber-Memoriya Asoslari",
    description: "Eng pastki xotira manzillarigacha bevosita gaplashish sirlari va kuchli Algoritmlar majmuasi.",
    chapters: [
      { id: "c1", title: "1-dars: Dasturlash Onasi (C++) ga xush kelibsiz", duration: "20 min", xp: 20, content: `<h2>Yengil emas, lekin Juda kuchli tildasiz!</h2><p>C++ dunyosiga kirishni doimiy #include larsiz boslab bo'lmaydi. Biz bu terminalda C++ ni shunchaki simulyatorsiz yurgizamiz.</p><pre><code class="language-cpp">#include &lt;iostream&gt;\nusing namespace std;\n\nint main() {\n    cout << "Salom C++ Dunyosi!" << endl;\n    return 0;\n}</code></pre>` },
      { id: "c2", title: "2-dars: O'zgaruvchilar arxitekturasi va Bytes", duration: "20 min", xp: 25, content: `<h2>O'zgaruvchida Xotira hajmi necha ekanligi katta muammo!</h2><pre><code class="language-cpp">int yosh = 25; // 4 byte\ndouble boy_uzunligi = 1.85; // 8 byte\nchar belgi = 'X'; // 1 byte\ncout << "Ma'lumotlar ombori tayyor!";</code></pre>` },
      { id: "c3", title: "3-dars: Math operatorlari va C-mantiqi", duration: "25 min", xp: 30, content: `<h2>Kalkulyatsiyalar osmonda</h2><pre><code class="language-cpp">int hp = 100;\nhp -= 15;\nhp++;\ncout << "Qolgan jon miqdori:" << hp;</code></pre>` },
      { id: "c4", title: "4-dars: Shartlar Devori (if, else if, switch)", duration: "25 min", xp: 35, content: `<h2>Maxfiy parollar devori</h2><pre><code class="language-cpp">int code = 1234;\nif(code == 1234) {\n    cout << "Kirish ruxsati berildi";\n} else {\n    cout << "Bloklandi";\n}</code></pre>` },
      { id: "c5", title: "5-dars: Sikllar qirolligi (For, While, Do-while)", duration: "30 min", xp: 40, content: `<h2>Brute Force C++ da</h2><pre><code class="language-cpp">for(int i = 0; i < 3; i++) {\n    cout << "Hujum " << i << " amalga oshdi!\\n";\n}</code></pre>` },
      { id: "c6", title: "6-dars: Array (Massiv) Dastlabki izlar", duration: "30 min", xp: 40, content: `<h2>To'plam C++ da mutlaqo qattiq</h2><pre><code class="language-cpp">int oylar[3] = {1, 2, 3};\ncout << "Birinchi oy: " << oylar[0];</code></pre>` },
      { id: "c7", title: "7-dars: Xavfli Xotira Zonalari (Buffer Overflow Asosi)", duration: "35 min", xp: 50, content: `<h2>Massivdan tashqariga chiqish OS ni qulatishi mumkin!</h2><pre><code class="language-cpp">int pass[2] = {1, 2};\n// Agar pass[5000] ga chaqirib nimadir bossangiz -\n// Kompyuter C++ da yona boshlaydi (Seg-Fault)!</code></pre>` },
      { id: "c8", title: "8-dars: Funksiyalar va Return", duration: "35 min", xp: 45, content: `<h2>Bloklarga ajratish</h2><pre><code class="language-cpp">int add(int a, int b) {\n   return a + b;\n}\nint main() {\n   cout << "Natija: " << add(5, 5);\n}</code></pre>` },
      { id: "c9", title: "9-dars: Pointers (Ko'rsatkichlar) nima? DIL QUVVATI!", duration: "45 min", xp: 60, content: `<h2>Boshqalar qo'rqadigan Pointer nima o'zi?</h2><p>U ma'lumot emas, axborot joylashgan Xotira manzilini (* va &) sanab turadi!</p><pre><code class="language-cpp">int pul = 500;\nint* hamyon = &pul;\ncout << "Pul manzili: " << hamyon;</code></pre>` },
      { id: "c10", title: "10-dars: Pointer orqali Manzilga Bevosita ta'sir (Dereferencing)", duration: "40 min", xp: 65, content: `<h2>Manzil ichidagini yirtib olish</h2><pre><code class="language-cpp">int jon = 5;\nint* addr = &jon;\n*addr = 10; // manzil orqali 10 qildik!\ncout << "Yangi jon:" << jon;</code></pre>` },
      { id: "c11", title: "11-dars: Reference (Ssilka) vs Pointer", duration: "40 min", xp: 55, content: `<h2>Xavfsizroq ulanish (&)</h2><pre><code class="language-cpp">int haqiqiy = 99;\nint& taxallus = haqiqiy;\ntaxallus = 0;\ncout << "Haqiqiy ham 0 bo'ldi chunki bu ssilka!";</code></pre>` },
      { id: "c12", title: "12-dars: Dinamik Xotira Ajratish (new va delete)", duration: "45 min", xp: 75, content: `<h2>Memory Leak yuzaga kelishi - Eng katta dushman!</h2><pre><code class="language-cpp">int* p = new int;\n*p = 50;\ndelete p; // O'chirmasangiz kompyuter qotib o'ladi (Memory Leak)</code></pre>` },
      { id: "c13", title: "13-dars: String (std::string)", duration: "35 min", xp: 45, content: `<h2>C string vs C++ string</h2><pre><code class="language-cpp">#include <string>\nstd::string soz = "Xaker";\ncout << "Soz uzuznligi:" << soz.length();</code></pre>` },
      { id: "c14", title: "14-dars: Strukturalar (Structs)", duration: "40 min", xp: 50, content: `<h2>Bir nechta property bir joyda</h2><pre><code class="language-cpp">struct Player {\n   int id;\n   float jon;\n};\nPlayer p1 = {1, 99.5};\ncout << "Akaunt yig'ildi";</code></pre>` },
      { id: "c15", title: "15-dars: Class va Obyekt (OOP asosi)", duration: "45 min", xp: 60, content: `<h2>O'yin obyektlarini yozish</h2><pre><code class="language-cpp">class Car {\npublic:\n   int tezlik;\n   void gaz() { cout << "Vruuum"; }\n};\nCar bm;\nbm.gaz();</code></pre>` },
      { id: "c16", title: "16-dars: Constructors & Destructors", duration: "40 min", xp: 65, content: `<h2>Tug'ilish va O'lish darsligi (Memory safety)</h2><pre><code class="language-cpp">class Box {\npublic:\n   Box() { cout << "Yaratildi"; }\n   ~Box() { cout << "Mina portladi / Destructor!"; }\n};</code></pre>` },
      { id: "c17", title: "17-dars: Private va Public Sirlari (Encapsulation)", duration: "40 min", xp: 60, content: `<h2>Data Hiding</h2><pre><code class="language-cpp">class Sirli {\nprivate:\n   int password;\npublic:\n   void log() { cout << "Ruxsat etilmagan zona lekin metod ishlaydi"; }\n};</code></pre>` },
      { id: "c18", title: "18-dars: Merosxo'r Class (Inheritance)", duration: "45 min", xp: 70, content: `<h2>Meros olish</h2><pre><code class="language-cpp">class Animal { public: void ovqat() { cout << "Ovqatlanyabti"; } };\nclass Dog : public Animal {};\nDog d;\nd.ovqat();</code></pre>` },
      { id: "c19", title: "19-dars: Polimorfizm (Overriding va Virtual)", duration: "50 min", xp: 85, content: `<h2>Virtual funksiyalar - Murakkab algoritm!</h2><pre><code class="language-cpp">class Base { public: virtual void show() { cout << "Base"; } };\nclass Derived: public Base { public: void show() { cout << "Derived"; } };\nBase* b = new Derived();\nb->show(); // Derived ni chiqaradi!</code></pre>` },
      { id: "c20", title: "Masala #1: Pointers Swap", duration: "40 min", xp: 75, content: `<h2>Ikki raqamni uchinchi idishsiz swap qilish (Pointerlar orqli)</h2><pre><code class="language-cpp">void swapStr(int* a, int* b) {\n   int t = *a;\n   *a = *b;\n   *b = t;\n}</code></pre>` },
      { id: "c21", title: "21-dars: Vector klassi va C++ Kutubxonasi (STL)", duration: "35 min", xp: 60, content: `<h2>Asl dynamic o'lcham - Vector</h2><pre><code class="language-cpp">#include <vector>\nvector<int> numbers;\nnumbers.push_back(10);\ncout << "Vector sizeni: " << numbers.size();</code></pre>` },
      { id: "c22", title: "22-dars: Iteratorlar dunyosi", duration: "40 min", xp: 70, content: `<h2>Array bo'ylab xavfsiz sayohat</h2><pre><code class="language-cpp">vector<int>::iterator it;\nfor(it = v.begin(); it != v.end(); it++) {\n   cout << *it;\n}</code></pre>` },
      { id: "c23", title: "23-dars: Maps va Dictionaries C++ da", duration: "40 min", xp: 65, content: `<h2>Assosiativ qidiruv tizimi</h2><pre><code class="language-cpp">#include <map>\nmap<string, int> baholar;\nbaholar["Ali"] = 99;\ncout << baholar["Ali"];</code></pre>` },
      { id: "c24", title: "24-dars: Fayllarga ta'sir - fstream", duration: "45 min", xp: 80, content: `<h2>Operatsion Tizim ichidagi txt yoki sys fayllarni ochish va yirtish!</h2><pre><code class="language-cpp">#include <fstream>\nofstream xat("viruschik.txt");\nxat << "Ushbu kompyuter nazoratga olindi.";\nxat.close();</code></pre>` },
      { id: "c25", title: "25-dars: Exception Handling (try/catch in C++)", duration: "35 min", xp: 60, content: `<h2>Xatosiz ishlovchi mustahkam dvijok</h2><pre><code class="language-cpp">try {\n  throw 505;\n} catch (int e) {\n  cout << "Xatolik raqami: " << e;\n}</code></pre>` },
      { id: "c26", title: "26-dars: Templates (Shablon Funksiyalar)", duration: "45 min", xp: 85, content: `<h2>Generic dasturlash - Yagona qolip</h2><pre><code class="language-cpp">template <typename T>\nT sum(T a, T b) { return a + b; }</code></pre>` },
      { id: "c27", title: "Masala #2: Factorial Recursion C++ da", duration: "35 min", xp: 70, content: `<h2>Rekursiya tezligi C++ C dagi kabi ajoyibdir</h2><pre><code class="language-cpp">int f(int n) {\n  if(n<=1) return 1;\n  return n*f(n-1);\n}</code></pre>` },
      { id: "c28", title: "28-dars: Namespace mantig'i", duration: "30 min", xp: 50, content: `<h2>Katta loyihalarda ismlar urushi</h2><pre><code class="language-cpp">namespace HackerZone { int p = 9; }\ncout << HackerZone::p;</code></pre>` },
      { id: "c29", title: "29-dars: Ikkilik Sanoq va Bitwise Operatorlar (&, |, ^, <<)", duration: "50 min", xp: 100, content: `<h2>Hardware ni boshqarish!</h2><p>Bitlarni qo'lda surish shifrlashning eng arzon va asosiy tezkor yechimidir.</p><pre><code class="language-cpp">int a = 5; // 0101\nint b = a << 1; // 1010 (10)\ncout << "Bitwise siljish natijasi " << b;</code></pre>` },
      { id: "c30", title: "30-dars: YAKUNIY LOYIHA: Oddiy Socketga xat!", duration: "50 min", xp: 150, content: `<h2>Socket.h bilan bo'lmasa qanday ulanamiz? Algoritm va Yakun</h2><p>Aslida C++ da internetga ulanish o'nlab socket nastroykalarini talab etganligi sababli, biz bu kurs yakunini C++ ning betakror xotira nazorati munosabati bilan shunga bag'ishladik. Endilikda siz Pointer orqali butun xotira RAM dagi qonuniyatlarni bilasiz!</p><pre><code class="language-cpp">int main() {\n   cout << "Tabriklaymiz siz Hardcore C++ qoidalari va Pointers dunyosidan mantiqan o'ta oldingiz!" << endl;\n   return 0;\n}</code></pre>` }
    ]
  },

  kiberxavfsizlik: {
    title: "Kiberxavfsizlik Asoslari",
    description: "Xaker turlari, zaifliklar va fundamental himoya asoslari.",
    chapters: [
      { id: "cy1", title: "1-dars: Kiber-hududga kirish", duration: "10 min", xp: 10, content: `<h2>Xavfsizlik nima o'zi?</h2><p>Siz bugun birinchi xakerlik darsingizni boshlayapsiz. O'ng tarafdagi terminalni oching va <b>whoami</b> (men kimman) deb yozib ishlating! Bu sizning qaysi akkountda turganingizni aniqlaydi.</p><br><br><h3>💻 Amaliyot: Terminal</h3><p>Quyidagi buyruqni terminalga yozib ko'ring (yoki 'Ishga tushirish' ni bosing):</p><pre><code class="language-bash">nmap -sV 192.168.1.100

# Natija shunday ko'rinishi mumkin:
PORT   STATE SERVICE
22/tcp open  ssh
80/tcp open  http</code></pre>` },
      { id: "cy2", title: "2-dars: White Hat vs Black Hat", duration: "15 min", xp: 15, content: `<h2>Qaysi tarafga o'tasiz?</h2><p>Oq qalpoqlilar - himoya qiladi. Oq qalpoqli kabi tarmoqda qanday kompyuterlar borligini bilishni xohlaysizmi? Terminalga <b>ping</b> deb yozib ko'rmang, balki <b>nmap</b> buyrug'ini tering!</p><br><br><h3>💻 Amaliyot: Terminal</h3><p>Quyidagi buyruqni terminalga yozib ko'ring (yoki 'Ishga tushirish' ni bosing):</p><pre><code class="language-bash">nmap -sV 192.168.1.100

# Natija shunday ko'rinishi mumkin:
PORT   STATE SERVICE
22/tcp open  ssh
80/tcp open  http</code></pre>` },
      { id: "cy3", title: "3-dars: Phishing (O'lja tashlash)", duration: "20 min", xp: 20, content: `<h2>Ijtimoiy Muhandislik</h2><p>Foydalanuvchilarni aldamchi saytlarga kiritish bu Phishing. Odamlarni aldash kompyuterni aldashdan osonroq!</p><br><br><h3>💻 Amaliyot: Terminal</h3><p>Quyidagi buyruqni terminalga yozib ko'ring (yoki 'Ishga tushirish' ni bosing):</p><pre><code class="language-bash">nmap -sV 192.168.1.100

# Natija shunday ko'rinishi mumkin:
PORT   STATE SERVICE
22/tcp open  ssh
80/tcp open  http</code></pre>` },
      { id: "cy4", title: "4-dars: Malware (Zararli fayllar)", duration: "20 min", xp: 20, content: `<h2>Troyalik ot va Viruslar</h2><p>Terminalda papkani ko'rish uchun <b>ls</b> yozamiz. Qani hozirgi hududda qanday shubhali fayllar bor ekan ko'ringchi!</p><br><br><h3>💻 Amaliyot: Terminal</h3><p>Quyidagi buyruqni terminalga yozib ko'ring (yoki 'Ishga tushirish' ni bosing):</p><pre><code class="language-bash">nmap -sV 192.168.1.100

# Natija shunday ko'rinishi mumkin:
PORT   STATE SERVICE
22/tcp open  ssh
80/tcp open  http</code></pre>` },
      { id: "cy5", title: "5-dars: Ransomware haqiqatlari", duration: "25 min", xp: 30, content: `<h2>Tizimni qulflash va pul orqali shantaj</h2><p>Agar siz noto'g'ri havolani bossangiz kompyuter shifrlanadi. Bu hujumdan himoyalanishning yagona yo'li - Backuplardir.</p><br><br><h3>💻 Amaliyot: Terminal</h3><p>Quyidagi buyruqni terminalga yozib ko'ring (yoki 'Ishga tushirish' ni bosing):</p><pre><code class="language-bash">nmap -sV 192.168.1.100

# Natija shunday ko'rinishi mumkin:
PORT   STATE SERVICE
22/tcp open  ssh
80/tcp open  http</code></pre>` },
      { id: "cy6", title: "6-dars: Parollar Psixologiyasi", duration: "25 min", xp: 30, content: `<h2>Sizning parolingiz qanchalik oddiy?</h2><p>Sizda nima parollar borligiga qiziqyapman. Terminalga <b>cat passwords.txt</b> deb yozingchi!</p><br><br><h3>💻 Amaliyot: Terminal</h3><p>Quyidagi buyruqni terminalga yozib ko'ring (yoki 'Ishga tushirish' ni bosing):</p><pre><code class="language-bash">nmap -sV 192.168.1.100

# Natija shunday ko'rinishi mumkin:
PORT   STATE SERVICE
22/tcp open  ssh
80/tcp open  http</code></pre>` },
      { id: "cy7", title: "7-dars: Brute Force (Kuch ishlash)", duration: "30 min", xp: 40, content: `<h2>Lug'at tizimi</h2><p>Katta bazalardan millionlab parollarni serverga 1 sekundda 1000 martalab yuborish orqali haqiqiy parolni topish Brute Force sanaladi.</p><br><br><h3>💻 Amaliyot: Terminal</h3><p>Quyidagi buyruqni terminalga yozib ko'ring (yoki 'Ishga tushirish' ni bosing):</p><pre><code class="language-bash">nmap -sV 192.168.1.100

# Natija shunday ko'rinishi mumkin:
PORT   STATE SERVICE
22/tcp open  ssh
80/tcp open  http</code></pre>` },
      { id: "cy8", title: "8-dars: DoS va DDoS nima?", duration: "30 min", xp: 40, content: `<h2>Serverni qulatish</h2><p>Bir yo'la 100 mingta kompyuterdan saytga maktub yuborish saytni 'o'chirib' qo'yadi. Agar uni botnet orqali qilsa bu DDOS deyiladi.</p><br><br><h3>💻 Amaliyot: Terminal</h3><p>Quyidagi buyruqni terminalga yozib ko'ring (yoki 'Ishga tushirish' ni bosing):</p><pre><code class="language-bash">nmap -sV 192.168.1.100

# Natija shunday ko'rinishi mumkin:
PORT   STATE SERVICE
22/tcp open  ssh
80/tcp open  http</code></pre>` },
      { id: "cy9", title: "9-dars: Network Sniffing", duration: "35 min", xp: 45, content: `<h2>Eshik orqasidan quloq solish</h2><p>Wireshark dasturi orqali tasmada o'tayotgan parollarni tutib olish. Esda tuting, Ochiq Wi-Fi da hech qachon bank ilovalariga kirmang!</p><br><br><h3>💻 Amaliyot: Terminal</h3><p>Quyidagi buyruqni terminalga yozib ko'ring (yoki 'Ishga tushirish' ni bosing):</p><pre><code class="language-bash">nmap -sV 192.168.1.100

# Natija shunday ko'rinishi mumkin:
PORT   STATE SERVICE
22/tcp open  ssh
80/tcp open  http</code></pre>` },
      { id: "cy10", title: "10-dars: Man In The Middle (MITM)", duration: "30 min", xp: 45, content: `<h2>O'rtadagi Odam</h2><p>Foydalanuvchi va Server o'rtasidagi ma'lumotni kimdir ushlab qolib manipulyatsiya qilishi haqida o'rganamiz.</p><br><br><h3>💻 Amaliyot: Terminal</h3><p>Quyidagi buyruqni terminalga yozib ko'ring (yoki 'Ishga tushirish' ni bosing):</p><pre><code class="language-bash">nmap -sV 192.168.1.100

# Natija shunday ko'rinishi mumkin:
PORT   STATE SERVICE
22/tcp open  ssh
80/tcp open  http</code></pre>` },
      { id: "cy11", title: "11-dars: SQL Injection (SQLi)", duration: "30 min", xp: 50, content: `<h2>Baza Hukmdori</h2><p>Input maydonlariga <code>' OR 1=1 --</code> deb yozish orqali ma'lumotlar bazasini aldab kirish san'ati.</p><br><br><h3>💻 Amaliyot: Terminal</h3><p>Quyidagi buyruqni terminalga yozib ko'ring (yoki 'Ishga tushirish' ni bosing):</p><pre><code class="language-bash">nmap -sV 192.168.1.100

# Natija shunday ko'rinishi mumkin:
PORT   STATE SERVICE
22/tcp open  ssh
80/tcp open  http</code></pre>` },
      { id: "cy12", title: "12-dars: XSS (Cross Site Scripting)", duration: "30 min", xp: 50, content: `<h2>Veb sahifalarga yashirin kod qadash</h2><p>Boshqalar sizning kommentingizni o'qiyotib siz yozgan JavaScript uning brauzerida ishlab ketadi va sessiyasi sizga uchib keladi.</p><br><br><h3>💻 Amaliyot: Terminal</h3><p>Quyidagi buyruqni terminalga yozib ko'ring (yoki 'Ishga tushirish' ni bosing):</p><pre><code class="language-bash">nmap -sV 192.168.1.100

# Natija shunday ko'rinishi mumkin:
PORT   STATE SERVICE
22/tcp open  ssh
80/tcp open  http</code></pre>` },
      { id: "cy13", title: "13-dars: CSRF (Cross-Site Request Forgery)", duration: "35 min", xp: 55, content: `<h2>Tasdiqsiz so'rovlar</h2><p>Jabrlanuvchi o'zi bilmagan holda rasm ustiga bosganda bankidan sizga pul o'tkazishi. Buni Token orqali himoyalanadi.</p><br><br><h3>💻 Amaliyot: Terminal</h3><p>Quyidagi buyruqni terminalga yozib ko'ring (yoki 'Ishga tushirish' ni bosing):</p><pre><code class="language-bash">nmap -sV 192.168.1.100

# Natija shunday ko'rinishi mumkin:
PORT   STATE SERVICE
22/tcp open  ssh
80/tcp open  http</code></pre>` },
      { id: "cy14", title: "14-dars: Zero-Day Zaifligi", duration: "35 min", xp: 60, content: `<h2>Hech kim bilmaydigan teshik</h2><p>Ilovalar endi chiqgan vaqtdagi noma'lum teshiklar (Zero day) millionlab dollarda baholanadi.</p><br><br><h3>💻 Amaliyot: Terminal</h3><p>Quyidagi buyruqni terminalga yozib ko'ring (yoki 'Ishga tushirish' ni bosing):</p><pre><code class="language-bash">nmap -sV 192.168.1.100

# Natija shunday ko'rinishi mumkin:
PORT   STATE SERVICE
22/tcp open  ssh
80/tcp open  http</code></pre>` },
      { id: "cy15", title: "15-dars: Open Source vs Closed Source", duration: "30 min", xp: 50, content: `<h2>Kodni yashirish xavfsizlikmi?</h2><p>Aslida ochiq kodli tizimlar xavfsizroq hisoblanadi. Chunki butun dunyo xato qidiradi. Terminalda <b>echo OpenSource zo'r</b> yozing!</p><br><br><h3>💻 Amaliyot: Terminal</h3><p>Quyidagi buyruqni terminalga yozib ko'ring (yoki 'Ishga tushirish' ni bosing):</p><pre><code class="language-bash">nmap -sV 192.168.1.100

# Natija shunday ko'rinishi mumkin:
PORT   STATE SERVICE
22/tcp open  ssh
80/tcp open  http</code></pre>` },
      { id: "cy16", title: "Masala #1: Social Engineering amaliyoti", duration: "40 min", xp: 70, content: `<h2>Ovozni o'zgartirish vositalari</h2><p>Xavfsizlik eng yomon himoyalangan qatlamidan - Odamdan boshlanadi. Aldamchi yondoshish tahlili mantiqiy sili.</p><br><br><h3>💻 Amaliyot: Terminal</h3><p>Quyidagi buyruqni terminalga yozib ko'ring (yoki 'Ishga tushirish' ni bosing):</p><pre><code class="language-bash">nmap -sV 192.168.1.100

# Natija shunday ko'rinishi mumkin:
PORT   STATE SERVICE
22/tcp open  ssh
80/tcp open  http</code></pre>` },
      { id: "cy17", title: "Masala #2: Ma'lumotlarni shifrlash (AES)", duration: "40 min", xp: 70, content: `<h2>Symmetrik Kriptografiya</h2><p>Bir xil kalit bilan qulflab oxirida yana shu kalit bilan ochuvchi tizim.</p><br><br><h3>💻 Amaliyot: Terminal</h3><p>Quyidagi buyruqni terminalga yozib ko'ring (yoki 'Ishga tushirish' ni bosing):</p><pre><code class="language-bash">nmap -sV 192.168.1.100

# Natija shunday ko'rinishi mumkin:
PORT   STATE SERVICE
22/tcp open  ssh
80/tcp open  http</code></pre>` },
      { id: "cy18", title: "Masala #3: Asimmetrik Kriptografiya (RSA)", duration: "45 min", xp: 80, content: `<h2>Public & Private Keys</h2><p>Dunyodagi eng xavfsiz ulanish, Telegram va HTTPS qanday ishlashi strukturasi haqida to'la malumot tushunchasi.</p><br><br><h3>💻 Amaliyot: Terminal</h3><p>Quyidagi buyruqni terminalga yozib ko'ring (yoki 'Ishga tushirish' ni bosing):</p><pre><code class="language-bash">nmap -sV 192.168.1.100

# Natija shunday ko'rinishi mumkin:
PORT   STATE SERVICE
22/tcp open  ssh
80/tcp open  http</code></pre>` },
      { id: "cy19", title: "Masala #4: Hash funksiyalari (MD5/SHA256)", duration: "35 min", xp: 70, content: `<h2>Orqaga qaytarib bo'lmas mikser</h2><p>Parollar hech qachon aslidek saqlanmaydi, faqat Hashlarga tekshiriladi.</p><br><br><h3>💻 Amaliyot: Terminal</h3><p>Quyidagi buyruqni terminalga yozib ko'ring (yoki 'Ishga tushirish' ni bosing):</p><pre><code class="language-bash">nmap -sV 192.168.1.100

# Natija shunday ko'rinishi mumkin:
PORT   STATE SERVICE
22/tcp open  ssh
80/tcp open  http</code></pre>` },
      { id: "cy20", title: "Masala #5: VPN qanday ishlaydi?", duration: "35 min", xp: 60, content: `<h2>Tunnellar o'tish</h2><p>IP manzilingizni ISP (Uztelecom/Beeline) ko'rmasligi shartlari.</p><br><br><h3>💻 Amaliyot: Terminal</h3><p>Quyidagi buyruqni terminalga yozib ko'ring (yoki 'Ishga tushirish' ni bosing):</p><pre><code class="language-bash">nmap -sV 192.168.1.100

# Natija shunday ko'rinishi mumkin:
PORT   STATE SERVICE
22/tcp open  ssh
80/tcp open  http</code></pre>` },
      { id: "cy21", title: "21-dars: Firewall va IDS", duration: "35 min", xp: 60, content: `<h2>Kiber-Chegara Qo'shinlari</h2><p>Router darajasidagi firewall qanday ishlashi. Kiruvchi traffiklarni bloklash haqida.</p><br><br><h3>💻 Amaliyot: Terminal</h3><p>Quyidagi buyruqni terminalga yozib ko'ring (yoki 'Ishga tushirish' ni bosing):</p><pre><code class="language-bash">nmap -sV 192.168.1.100

# Natija shunday ko'rinishi mumkin:
PORT   STATE SERVICE
22/tcp open  ssh
80/tcp open  http</code></pre>` },
      { id: "cy22", title: "22-dars: Ochiq Portlar Skane qilish", duration: "40 min", xp: 80, content: `<h2>NMAP tushunchasi</h2><p>Terminalda qaysi portlar ochiqligini bilish uchun <b>nmap target</b> yuramiz! Keling buni qora oynada sinaymiz (<b>nmap target</b> deng).</p><br><br><h3>💻 Amaliyot: Terminal</h3><p>Quyidagi buyruqni terminalga yozib ko'ring (yoki 'Ishga tushirish' ni bosing):</p><pre><code class="language-bash">nmap -sV 192.168.1.100

# Natija shunday ko'rinishi mumkin:
PORT   STATE SERVICE
22/tcp open  ssh
80/tcp open  http</code></pre>` },
      { id: "cy23", title: "23-dars: Metasploit Framework Intro", duration: "45 min", xp: 90, content: `<h2>Barcha exploitlar anbaridagi darslar</h2><p>Tayyor hujum skriptlari bo'lgan Metasploit bilan ishlash asoslari.</p><br><br><h3>💻 Amaliyot: Terminal</h3><p>Quyidagi buyruqni terminalga yozib ko'ring (yoki 'Ishga tushirish' ni bosing):</p><pre><code class="language-bash">nmap -sV 192.168.1.100

# Natija shunday ko'rinishi mumkin:
PORT   STATE SERVICE
22/tcp open  ssh
80/tcp open  http</code></pre>` },
      { id: "cy24", title: "24-dars: Wi-Fi Hacking asoslari", duration: "40 min", xp: 85, content: `<h2>WPA2/WPA3 teshiklari</h2><p>Aircrack-ng qanday qilib Handshakelarni tutib olishi xususida nazariy dars.</p><br><br><h3>💻 Amaliyot: Terminal</h3><p>Quyidagi buyruqni terminalga yozib ko'ring (yoki 'Ishga tushirish' ni bosing):</p><pre><code class="language-bash">nmap -sV 192.168.1.100

# Natija shunday ko'rinishi mumkin:
PORT   STATE SERVICE
22/tcp open  ssh
80/tcp open  http</code></pre>` },
      { id: "cy25", title: "25-dars: Steganografiya", duration: "30 min", xp: 60, content: `<h2>Rasm ichiga virus yashirish</h2><p>Pixels ortida maxfiy axborotni saqlash sirlari.</p><br><br><h3>💻 Amaliyot: Terminal</h3><p>Quyidagi buyruqni terminalga yozib ko'ring (yoki 'Ishga tushirish' ni bosing):</p><pre><code class="language-bash">nmap -sV 192.168.1.100

# Natija shunday ko'rinishi mumkin:
PORT   STATE SERVICE
22/tcp open  ssh
80/tcp open  http</code></pre>` },
      { id: "cy26", title: "26-dars: IoT Qurilmalar xavfsizligi", duration: "35 min", xp: 60, content: `<h2>Sizning aqlli sovitkichingiz xaker bo'lishi mumkin!</h2><p>Default parollarni o'zgartirish va zaif IoT qurilmalari tahlili.</p><br><br><h3>💻 Amaliyot: Terminal</h3><p>Quyidagi buyruqni terminalga yozib ko'ring (yoki 'Ishga tushirish' ni bosing):</p><pre><code class="language-bash">nmap -sV 192.168.1.100

# Natija shunday ko'rinishi mumkin:
PORT   STATE SERVICE
22/tcp open  ssh
80/tcp open  http</code></pre>` },
      { id: "cy27", title: "27-dars: Risk Managment", duration: "30 min", xp: 50, content: `<h2>CEO nazdida xavfsizlik bahosi</h2><p>Himoyaga ketadigan pul Hujumdan keladigan zarardan oshib ketmasligi haqidagi oltin qoida!</p><br><br><h3>💻 Amaliyot: Terminal</h3><p>Quyidagi buyruqni terminalga yozib ko'ring (yoki 'Ishga tushirish' ni bosing):</p><pre><code class="language-bash">nmap -sV 192.168.1.100

# Natija shunday ko'rinishi mumkin:
PORT   STATE SERVICE
22/tcp open  ssh
80/tcp open  http</code></pre>` },
      { id: "cy28", title: "28-dars: Bug Bounty ga kirish", duration: "40 min", xp: 90, content: `<h2>Qanday qilib qonuniy xaker sifatida pul ishlashadi?</h2><p>HackerOne va BugCrowd maydonlari qanday ishlaydi!</p><br><br><h3>💻 Amaliyot: Terminal</h3><p>Quyidagi buyruqni terminalga yozib ko'ring (yoki 'Ishga tushirish' ni bosing):</p><pre><code class="language-bash">nmap -sV 192.168.1.100

# Natija shunday ko'rinishi mumkin:
PORT   STATE SERVICE
22/tcp open  ssh
80/tcp open  http</code></pre>` },
      { id: "cy29", title: "29-dars: CTF (Capture The Flag) nima?", duration: "45 min", xp: 100, content: `<h2>Xakerlar musobaqasi</h2><p>Tizimlari ichiga berkitilgan flag fayllarini topish yo'llari.</p><br><br><h3>💻 Amaliyot: Terminal</h3><p>Quyidagi buyruqni terminalga yozib ko'ring (yoki 'Ishga tushirish' ni bosing):</p><pre><code class="language-bash">nmap -sV 192.168.1.100

# Natija shunday ko'rinishi mumkin:
PORT   STATE SERVICE
22/tcp open  ssh
80/tcp open  http</code></pre>` },
      { id: "cy30", title: "30-dars: YAKUNIY LOYIHA: Etik Xaker Va'dasi", duration: "50 min", xp: 150, content: `<h2>Oq Qalpoq qasamyodi</h2><p>Barcha olgan bilimingizni buzishga emas, yaratishga sarflashingiz zarur. Tabriklaymiz siz Asoslarni bitirdingiz!</p><br><br><h3>💻 Amaliyot: Terminal</h3><p>Quyidagi buyruqni terminalga yozib ko'ring (yoki 'Ishga tushirish' ni bosing):</p><pre><code class="language-bash">nmap -sV 192.168.1.100

# Natija shunday ko'rinishi mumkin:
PORT   STATE SERVICE
22/tcp open  ssh
80/tcp open  http</code></pre>` }
    ]
  },

  linux: {
    title: "Kali Linux va Pentesting",
    description: "Linux yadro, Bash skriptlar va hujum terminali",
    chapters: [
      { id: "l1", title: "1-dars: Linux ga o'tishimiz shartmi?", duration: "10 min", xp: 10, content: `<h2>Nima uchun Windows xakerlar uchun yaramaydi?</h2><p>O'ng tarafdagi Terminalni oching! Kali Linux dunyosiga xush kelibsiz. Eng avval <b>pwd</b> deb yozib turgan manzilimizni bilib olaylik!</p>` },
      { id: "l2", title: "2-dars: Fayllarni yig'ish (ls va cat)", duration: "15 min", xp: 15, content: `<h2>Terminalda ko'rish</h2><p>Papkada nimalar bor? Shunchaki <b>ls</b> ni klaviaturada uring. Faylni o'qish uchun esa <b>cat passwords.txt</b> o'yinidan foydalaning.</p>` },
      { id: "l3", title: "3-dars: Foydalanuvchilar hierarxiyasi (root)", duration: "20 min", xp: 20, content: `<h2>Xudo darajasi - Root</h2><p>Linuxda admin yo'q, root bor. <b>whoami</b> bosing.</p>` },
      { id: "l4", title: "4-dars: Sudo va Ruxsatnomalar", duration: "25 min", xp: 30, content: `<h2>Men Ruxsat berdim!</h2><p>Oddiy kompyuterda fayl ochib bo'lmaganda 'sudo' so'zidan foydalanib hamma xavfsizlik cheklovlarni chetlab o'tishni o'rganamiz!</p>` },
      { id: "l5", title: "5-dars: chmod va chown (Huquqlar)", duration: "30 min", xp: 40, content: `<h2>Raqamli kodli hujjatlar (777)</h2><p>chmod 777 ma'nosi barchaga faylni ruxsatsiz yurgizish huquqini berishdir. Xavfsizlikda juda noto'g'ri qadam.</p>` },
      { id: "l6", title: "6-dars: Fayllarni qidirish (find, locate)", duration: "25 min", xp: 35, content: `<h2>Butun boshli Tizimdan virus qidirish</h2><p>find / -name "*.py" tahlili.</p>` },
      { id: "l7", title: "7-dars: Echo orqali sehr qilish", duration: "20 min", xp: 25, content: `<h2>Terminalning qo'ng'irog'i</h2><p>Hozirning o'zida o'ng paneldagi muhitda <b>echo Men Bash dasturchiman</b> deb yozing.</p>` },
      { id: "l8", title: "8-dars: Qutqaruvchi Grep", duration: "30 min", xp: 40, content: `<h2>Grep orqali filtr</h2><p>10,000 qatorli fayl ichidan "password" ni srazi tortib olish sirlari.</p>` },
      { id: "l9", title: "9-dars: Tarmoq Sozlamalari (ifconfig/ip a)", duration: "35 min", xp: 45, content: `<h2>Bizning IP Manzilimiz topiladimi?</h2><p>Xaker eng birinchi o'z IP sini tekshiradi. Terminalda hozir <b>ip a</b> urib ko'ring (yoki <b>ifconfig</b>).</p>` },
      { id: "l10", title: "10-dars: Ping va Ulanish tahlili", duration: "25 min", xp: 30, content: `<h2>Ping ulab javob kutish</h2><p>Qachon javob qaytmasken biz hujum qila olmaymiz - ping amaliyoti.</p>` },
      { id: "l11", title: "11-dars: Qaysi portlar ochiq? (Nmap)", duration: "40 min", xp: 60, content: `<h2>Tirqishlarni Skannerlash</h2><p>Terminalga <b>nmap</b> deb yozib Nmap ning mashhur outputlaridan birining qanday ko'rinishini simulyatsiya orqali ko'ring!</p>` },
      { id: "l12", title: "12-dars: Curl vs Wget", duration: "30 min", xp: 40, content: `<h2>Brauzersiz Tarmoq</h2><p>Veb saytni to'g'ridan to'g'ri qora oynaga HTML shaklida tortib olish curl deb ataladi.</p>` },
      { id: "l13", title: "13-dars: Quvurlar (Pipes |)", duration: "30 min", xp: 50, content: `<h2>Buyruqlarni zanjirlash</h2><p>ls -la | grep "hacker" siri.</p>` },
      { id: "l14", title: "14-dars: Paket Menejer (Apt, Dpkg)", duration: "25 min", xp: 40, content: `<h2>apt-get install nmap</h2><p>Linuxda AppStore yo'q, hammasi terminaldan tortib olinadi.</p>` },
      { id: "l15", title: "15-dars: Jarayonlar monitoring (Top yoxud Ps)", duration: "30 min", xp: 45, content: `<h2>Yashirin troyanlarni tutish</h2><p>Task Manager o'rniga ps -aux.</p>` },
      { id: "l16", title: "16-dars: Bash Skripting Intro", duration: "40 min", xp: 70, content: `<h2>.sh faylini yozish</h2><p>#!/bin/bash nima ekanligi va uni bash skriptda nega birinchi qilib yozilish majburiyligi.</p>` },
      { id: "l17", title: "Masala #1: Avtomatlashtirilgan Nmap Script", duration: "40 min", xp: 70, content: `<h2>Tarmoqdagi barcha 255 ta komyuterni siklda bash orqali skan qilish!</h2><p>P.S. Bu ishi faqat bash bajaradi!</p>` },
      { id: "l18", title: "18-dars: Alias va Bashrc", duration: "30 min", xp: 50, content: `<h2>O'z shaxsiy buyruqlaringizni kashf eting</h2><p>Mening kompyuterim faqat "hak", "qulat", "o'g'rila" kabi menyularga ega - qanday qilish kerakligini o'rganamiz!</p>` },
      { id: "l19", title: "19-dars: SSH ulanish siri", duration: "40 min", xp: 60, content: `<h2>Teleportatsiya vositasi</h2><p>Boshqalarning terminaliga aynan shu yerning o'zidan ulanib olishni - SSH ta'minlaydi!</p>` },
      { id: "l20", title: "Masala #2: SSH Key Generate amali", duration: "35 min", xp: 60, content: `<h2>Paroli yo'q xavfsiz dunyo</h2><p>ssh-keygen amaliyoti va public faylni serverga uloqtirish.</p>` },
      { id: "l21", title: "21-dars: Netcat - Xakerlarning olmos pichog'i", duration: "45 min", xp: 80, content: `<h2>nc -lvnp 4444 siri</h2><p>Qanaqasiga Backdoor qilish kerakligining asoslari.</p>` },
      { id: "l22", title: "22-dars: Crontab yoxud Arvoh amallar", duration: "35 min", xp: 60, content: `<h2>Uyquda hackerlik</h2><p>Har kechasi soat 03:00 da uzini uzi qulatish sriptini orqada avtomat yurgizish.</p>` },
      { id: "l23", title: "23-dars: Burp Suite Intro", duration: "45 min", xp: 80, content: `<h2>Veb Xavfsizlik bo'yicha eng kuchli usukana</h2><p>Malumot so'rovlari osmonda uchayotganda havoda ushlab manzilni o'zgartirish usullari.</p>` },
      { id: "l24", title: "24-dars: Wireshark Pcap tahlili", duration: "45 min", xp: 75, content: `<h2>Tarmoq hujjatarini .pcap dan ko'rish</h2><p>Ushlangan paketlardan parollarni izlash metodologiyasi.</p>` },
      { id: "l25", title: "25-dars: John the Ripper (Parollarni bukish)", duration: "50 min", xp: 90, content: `<h2>Oflayn tizimlarda parolni ezish</h2><p>Shadow fayllaridagi hashlarni crack qilish amaliyoti nimalarga asoslanganligi haqida.</p>` },
      { id: "l26", title: "26-dars: Aircrack-ng Wi-fi crack", duration: "45 min", xp: 80, content: `<h2>Ethical Hacking da wireless vositalar</h2><p>Deauthentication hujumlari orqali routerdan barchani tushirib qoldirish mantig'i.</p>` },
      { id: "l27", title: "Masala #3: Reverse Shell Asoslari", duration: "50 min", xp: 120, content: `<h2>O'lja o'zi sizga bog'lanadi!</h2><p>Firewall qanday qilib tashqarini bloklaydi, qanday qilib hujumchini server o'zi chaqirib olishi mumkin (Reverse)? - Bu hackingdagi eng kerakli dars.</p>` },
      { id: "l28", title: "28-dars: Privilege Escalation Intro", duration: "45 min", xp: 90, content: `<h2>Oddiy mexmondan Root bo'lishgacha</h2><p>Tizimda root ruxsat olishning kernel exploitlari haqida gapiramiz.</p>` },
      { id: "l29", title: "29-dars: Tor Networks va Anonimlik", duration: "40 min", xp: 70, content: `<h2>Sizni topishlariga yo'l qo'ymang</h2><p>The Onion Router ning ishlash tarmoq qatlamlari, Proxy zanjirlar (Proxychains).</p>` },
      { id: "l30", title: "30-dars: YAKUNIY LOYIHA: OSCP qoidalari!", duration: "55 min", xp: 200, content: `<h2>Xulosa</h2><p>Xakerlik - bu jinoyat emas, balki chuqur bilim va qiziqish sohasidir. Kali Linux va ushbu terminallar asosini bitirganingiz bilan CyberEdu O'zbekiston tabriklaydi! Biz endi tayyormiz!</p>` }
    ]
  },

  tarmoq: {
    title: "Tarmoq Xavfsizligi Asoslari",
    description: "Routerlar, TCP/IP, va himoya devorlari bilan yaqindan tanishish.",
    chapters: [
      { id: "t1", title: "1-dars: Tarmoq nima?", duration: "10 min", xp: 10, content: `<h2>Kompyuterlar suhbati</h2><p>Tarmoq - bu ikki kompyuterning IP manzil orqali gaplashishidir. Dvijokda <b>ifconfig</b> orqali o'z tarmog'ingizni ko'ring.</p>` },
      { id: "t2", title: "2-dars: OSI Modeli", duration: "15 min", xp: 15, content: `<h2>7 qavatli internet</h2><p>Fizik kabeldan tortib, to ekranda ko'rinuvchi HTTP gacha bo'lgan 7 ta bosqichni anglash.</p>` },
      { id: "t3", title: "3-dars: TCP va UDP farqi", duration: "20 min", xp: 20, content: `<h2>Ishonchli va Tezkor</h2><p>TCP marshrutda xatoni tekshiradi, UDP esa o'qdek otib yuboraveradi. Qaysi biri xavfsizroq?</p>` },
      { id: "t4", title: "4-dars: IP Manzillar (IPv4 vs IPv6)", duration: "20 min", xp: 25, content: `<h2>Uyingizning internetdagi manzili</h2><p>Dunyoda IPv4 manzillari tugab qoldi, shuning uchun IPV6 ga o'tilmoqda!</p>` },
      { id: "t5", title: "5-dars: MAC Address", duration: "25 min", xp: 30, content: `<h2>Qurilmaning barmoq izi</h2><p>IP o'zgaradi, lekin kompyuteringiz fizik MAC manzili zavoddan chiqadi. Garchi xakerlar uni ham almashtira olsalar ham.</p>` },
      { id: "t6", title: "6-dars: DNS qanday ishlaydi?", duration: "25 min", xp: 35, content: `<h2>Internetning telefon kitobi</h2><p>Siz google.com yozganingizda kompyuter ortda 142.250.xxx.xxx ni qidiradi.</p>` },
      { id: "t7", title: "7-dars: DHCP protokoli", duration: "30 min", xp: 40, content: `<h2>IP tarqatuvchi quti</h2><p>Wi-Fi routeringiz qanday qilib hamma telefonlarga avtomat IP raqamlar berib chiqadi?</p>` },
      { id: "t8", title: "8-dars: Portlar orqali hujum (0 dan 65535)", duration: "30 min", xp: 40, content: `<h2>Uydagi 65 ming eshik!</h2><p>80-port Web uchun ochiq, lekin 22-portchi? SSH ochiq bo'lsa xaker kirishi mumkin.</p>` },
      { id: "t9", title: "9-dars: NAT texnologiyasi", duration: "35 min", xp: 50, content: `<h2>Bir IP ortidagi millionlar</h2><p>Tashqaridan barcha Uzbektelecom bitta IP bo'lib, ichkarida esa million simga bo'linishi siri. Terminalda yana xaker bo'lib <b>ping 8.8.8.8</b> ping qilib ko'ring!</p>` },
      { id: "t10", title: "10-dars: Ping yordamida ayg'oqchilik", duration: "25 min", xp: 35, content: `<h2>Tirikmisiz?</h2><p>Ayg'oqchilikning eng sodda va samarali usuli - ICMP Echo Request yuborish.</p>` },
      { id: "t11", title: "11-dars: Traceroute - Yo'lni chizish", duration: "35 min", xp: 45, content: `<h2>Mening ma'lumotim qayerdan o'tdi?</h2><p>Sizdan tortib Amerika serverigacha nechta mamlakat simlaridan otdingiz? Hammasini tahlil qilamiz.</p>` },
      { id: "t12", title: "12-dars: ARP Spoofing Asoslari", duration: "40 min", xp: 60, content: `<h2>Men Sening Routeringman!</h2><p>Router manzilini ataylab qalbaki qilish va barchaning traffigini uziga og'darish tahlili.</p>` },
      { id: "t13", title: "13-dars: Subnet Mask (Niqob)", duration: "30 min", xp: 50, content: `<h2>IP ni qismlarga bo'lish</h2><p>/24 (255.255.255.0) nima ma'noni anglatadi va u qanday xavotirlarga ega?</p>` },
      { id: "t14", title: "14-dars: VPN Arxitekturasi", duration: "40 min", xp: 65, content: `<h2>Virtual Shaxsiy Tarmoq</h2><p>Sizning uy internetingiz bilan kiber-tunel qurish va ma'lumotlarni hech kim o'qiy olmasligi.</p>` },
      { id: "t15", title: "15-dars: Proxy Serverlar", duration: "35 min", xp: 50, content: `<h2>O'zimizni Yashirish</h2><p>VPN dan farqli ravishda Proxy shifrlamasdan shunchaki maska kiygizadi. Nega xakerlar Proxy ni sevadi?</p>` },
      { id: "t16", title: "16-dars: Wi-Fi Shifrlash (WEP, WPA, WPA3)", duration: "45 min", xp: 75, content: `<h2>Wi-Fi parolini buzish shunchaki osonmi?</h2><p>Hozirgi WPA3 standarti va eski WEP o'rtasidagi qanday jiddiy halokat farqi bor.</p>` },
      { id: "t17", title: "17-dars: Handshake - Salomlashuvni o'g'irlash", duration: "45 min", xp: 80, content: `<h2>4x qadamli ulanish siri</h2><p>Foydalanuvchi routerga ulanyotgan soniyada xaker parolni ushlab olish texnikasi.</p>` },
      { id: "t18", title: "18-dars: Evil Twin Attack", duration: "50 min", xp: 90, content: `<h2>Qalbaki Wi-Fi Nuqta</h2><p>Kafe wi-fisi o'rniga aynan o'sha nom bilan qalbaki wi-fi ochib, odamlarni unga qanday og'dirib olinadi?</p>` },
      { id: "t19", title: "19-dars: Firewall Qoidalari", duration: "35 min", xp: 60, content: `<h2>Chegarachi - Iptables</h2><p>Linuxda ma'lum bir davlatdan (IP dan) kelayotgan ulanishlarni osongina bloklab qoyish kodi izohi.</p>` },
      { id: "t20", title: "20-dars: DoS va Tarmoqni to'ldirish", duration: "40 min", xp: 70, content: `<h2>Bufferlarni portlatish - SYN Flood</h2><p>Har kimga Salom deb so'rov yuborib, routerlarning CPU sini 100% ga chiqarib yuborish jinniligi.</p>` },
      { id: "t21", title: "21-dars: IDS va IPS Tizimlari", duration: "45 min", xp: 80, content: `<h2>Avtomat qorovullar (Snort)</h2><p>Kompaniyaning Firewall-i agar o'sha xakerlik kodini (sig) bilsa qanday bloklay oladi?</p>` },
      { id: "t22", title: "22-dars: Honeypot orqali tuzoq", duration: "35 min", xp: 65, content: `<h2>Asal solingan ko'za</h2><p>Xakerni aldash uchun qalbaki xavfsizliksiz server yaratib qoyish va uning nima qilishini orqadan kuzatish (Honeypot).</p>` },
      { id: "t23", title: "23-dars: Botnet tarmoqlari qanday yaratiladi?", duration: "40 min", xp: 75, content: `<h2>Zombi kompyuterlar armiyasi</h2><p>Millionlab virus tushgan kompyuterlardan bir paytda yagona serverga qarshi buyruq berish markazi arxitekturasi.</p>` },
      { id: "t24", title: "24-dars: Zero Trust Architecture", duration: "45 min", xp: 80, content: `<h2>Hech kimga ishonma! (Hatto ichkaridagilarga ham)</h2><p>Zamonaviy Google va Cloudflare kompaniyalarining tarmoq mudofaasi qoidalari.</p>` },
      { id: "t25", title: "25-dars: Tarmoq Port Skanner (Amaliy)", duration: "45 min", xp: 85, content: `<h2>C++ va Python da portlarni tahlil skriptini ko'rish.</h2><p>O'ngdagi Dvijokda <b>nmap</b> buyrug'ini tering. (Bu qora oynamiz Tarmoqlarni analiz qiladigan haqiqiy Terminaldek sozlangan!)</p>` },
      { id: "t26", title: "26-dars: Server SSH Config tahlili", duration: "35 min", xp: 70, content: `<h2>Root kirishini bloklash siri</h2><p>/etc/ssh/ bo'limda parolni yopib faqat Fayl bilan kiradigan qilib quyish qonuni.</p>` },
      { id: "t27", title: "27-dars: BGP Protokoli va Tarmoq chalg'itish", duration: "50 min", xp: 100, content: `<h2>Pochta manzillarini soxtalashtirish</h2><p>Qanday qilib yirik mamlakatlar boshqa mamlakatlar internet trafigini o'zidan o'tqazishga majbur qila olishi.</p>` },
      { id: "t28", title: "28-dars: 5G va IoT tarmoqlari ochiq darchalari", duration: "40 min", xp: 80, content: `<h2>Simsiz kelajakdagi katta xavflar</h2><p>Aqlli kameralar botneti va Mirai virusi haqidagi faktlar va loglar analitikasi.</p>` },
      { id: "t29", title: "29-dars: SOC va Monitoring asboblari", duration: "45 min", xp: 90, content: `<h2>Loglarni tahlil qilish asoslari</h2><p>Splunk va SIEM vositalari orqali xaker kechasi nima qilganligini tongda bilib qolish.</p>` },
      { id: "t30", title: "30-dars: YAKUN - Kiber-Mudofaa Arxitektori!", duration: "55 min", xp: 200, content: `<h2>Sertifikat</h2><p>Siz "Tarmoq Xavfsizligi" modullarining barchasidan otib bo'ldingiz. O'z kiber qasringizni har qanday xakerdan (o'zingizdan) bemalol asray olasiz!</p>` }
    ]
  },

  etikxakerlik: {
    title: "Etik Xakerlik Asoslari",
    description: "Ruхsat etilgan penetrasion testlar va tizim buzish amaliyoti.",
    chapters: [
      { id: "e1", title: "1-dars: Etik Xakker degani O'g'rimi?", duration: "10 min", xp: 10, content: `<h2>Hujjatli qo'riqchi (Pentester)</h2><p>Bugun siz Oq qalpoqli etik xakersiz! O'ng darchaga <b>whoami</b> deng va root admin ekligizni yana bir tasdiqlang!</p>` },
      { id: "e2", title: "2-dars: Hacking ning 5 Ta Bosqichi", duration: "15 min", xp: 20, content: `<h2>Ayg'oqchilikdan tortib tozalashgacha</h2><p>Information Gathering -> Scanning -> Exploitation -> Post-Exploitation -> Cover Tracks nazariyalari bilan dars.</p>` },
      { id: "e3", title: "3-dars: OSINT (Ochiq manbalar orqali ayg'oqchilik)", duration: "25 min", xp: 35, content: `<h2>Malumot izlash - Sherlock xaker</h2><p>Google Dorks yordamida saytning ichak chafog'larini parolsiz ham internet orqali qidirib topish san'ati.</p>` },
      { id: "e4", title: "4-dars: Shodan.io - Xakerlar Qidiruv Tizimi", duration: "30 min", xp: 45, content: `<h2>Zarar ko'rgan kameralar ombori</h2><p>Google faqta tekst izlaydi, Shodan esa paroli yuq router va IoT kameralarni topadi. Ushbu maqsaddan tekin shodan ishlatish tahlili.</p>` },
      { id: "e5", title: "5-dars: Port Skanner va Xizmat Versiyalari", duration: "35 min", xp: 50, content: `<h2>Eshiklar ochiqligi (Nmap amaliy)</h2><p>Qora oynaga chiqib turgan xaker Terminalida <b>nmap</b> deb uring. Agar port 22 bilan ochiq bo'lsa unda darcha borligidan darak!</p>` },
      { id: "e6", title: "6-dars: Nikto orqali Veb kamchiliklarni tekshirish", duration: "30 min", xp: 40, content: `<h2>Web Serverlarni qidirish</h2><p>Web serverlardagi default yopiq bo'lmagan admin panellar /wp-admin larni topar darsligi.</p>` },
      { id: "e7", title: "7-dars: Vulnerability Assessment (Nessus)", duration: "40 min", xp: 60, content: `<h2>Aftomat Zaiflik Detektorlari</h2><p>Katta kompaniyalarda har doim oflayn server tekshiruvida ishlaydigan skanerlar amaliyoti (Nessus bilan ishlash).</p>` },
      { id: "e8", title: "8-dars: Exploitation (Mo'ljalga Olish)", duration: "35 min", xp: 55, content: `<h2>Malware ni kiritish</h2><p>Terminalga yozib ko'ring o'xsharmikin: <b>echo qulatilamiz</b></p>` },
      { id: "e9", title: "9-dars: Reverse Bash Shell qilish", duration: "45 min", xp: 80, content: `<h2>Tarmoq mudofaasini aylanib o'tib ulanish</h2><p>Siz kompyuterimga kirmaysiz, Men sizning kompyuteringizga qolib, keyin ulanish so'rayman! Bunday teskari algoritm FireWallni bilmay turib buzadi.</p>` },
      { id: "e10", title: "10-dars: Metasploit: 'Use Exploit' va payloadlar", duration: "45 min", xp: 80, content: `<h2>msfconsole ustidan boshqaruv</h2><p>Exploit(qadam) va payload(bomba) ni alohida bog'lab Msf-Metasploit da o'rnatishni nazariy amalda boshlash.</p>` },
      { id: "e11", title: "11-dars: Meterpreter sehri", duration: "40 min", xp: 75, content: `<h2>Bu odatiy terminal emas</h2><p>Tushib qolgan odam kompyuteridan kamerani rasmga olish yoki mikrofon zapsini quloqchinlarga tortib beradigan Meterpreter kodlari.</p>` },
      { id: "e12", title: "12-dars: Privilege Escalation (Sudoer)", duration: "50 min", xp: 90, content: `<h2>Yana Root bo'lish harakati</h2><p>Agar host shell oddiy User (whoami -> nargiza) bo'lsachi? Uni zudlik bilan kernel exploti yordamida Root ga almashtirish operatsiyasi.</p>` },
      { id: "e13", title: "13-dars: Hashlarni yig'rib o'g'irlash", duration: "35 min", xp: 60, content: `<h2>/etc/shadow o'g'irlash</h2><p>O'ng tarafdagi simulyatorda <b>cat passwords.txt</b> ni terib, qanday qilib hashlar ichida yashiringan Adminlarni tortib olganingizni ko'ring!</p>` },
      { id: "e14", title: "14-dars: Hashcat vs JohnTheRipper", duration: "40 min", xp: 70, content: `<h2>Offline brute-forcing tushunchalari</h2><p>Ushlab olingan Hash-satrlarni endi 8 talik videokartali kompyuterlarda qo'yib parolni 10 soat ichida ochib yuborish sirlari.</p>` },
      { id: "e15", title: "15-dars: Post-Exploitation", duration: "35 min", xp: 65, content: `<h2>Hududga kirdik, nima qilish kerak?</h2><p>Maxfiyot saqlab qolish uchun nima kodlar ishlatilishi, Loglarni o'chirib tashlash, IP o'chirish kabilar.</p>` },
      { id: "e16", title: "M1: Web Serverga ulanib sqlmap", duration: "45 min", xp: 90, content: `<h2>SQLMap avtomatizatsiyasi</h2><p>Avtomat bo'lmaganda bir necha kunlik DB tahlili SQLMap bilan 1 soat ichida yechiladi!</p>` },
      { id: "e17", title: "17-dars: File Upload Hujumlari", duration: "40 min", xp: 70, content: `<h2>Saytga rasm o'rniga .php virus yuklash</h2><p>Avatar joyiga .php formatini majburlap kiritish va shundan keyin Shell arxitekturasini saytdan qidirish.</p>` },
      { id: "e18", title: "18-dars: LFI va RFI zaifliklari", duration: "45 min", xp: 85, content: `<h2>Local File Inclusion sirlari</h2><p>Vebsayt fayllarida url.com/file=../../etc/passwd deb /root papkalarini ham brauzerdan uqib olsa bo'ladi agar filter zaif bo'lsa!</p>` },
      { id: "e19", title: "19-dars: Burp Suite + Intruder", duration: "50 min", xp: 100, content: `<h2>Login-Parolni professional teshib o'tish (Burp)</h2><p>Web xavfsizlik testidagi Intruder instrumentida Sniper yoki Pitchfork moduli yordamini amalda qilish nazariyasi.</p>` },
      { id: "e20", title: "20-dars: Client-Side Hujumlari (XSS saqlash)", duration: "45 min", xp: 80, content: `<h2>Stored XSS qanchalik qorqinchli?</h2><p>Zararli sharxni Forüm bazasiga yozganda uni o'qigan minglab odamlarning pechenyelari (Cookies) o'g'irlaniladi.</p>` },
      { id: "e21", title: "21-dars: CORS va xato nastroykalar teshigi", duration: "40 min", xp: 75, content: `<h2>Misconfigured CORS qopqog'i</h2><p>Cross origin resource ruxsatlari barchaga oshiq bo'lsa, siz bankda turgandayoq begona domen xakkeri pullaringizni hisoblaydi!</p>` },
      { id: "e22", title: "22-dars: Active Directory Penetrasyon amali", duration: "50 min", xp: 110, content: `<h2>Korporativ dunyoning miyyasi Windows Serverda tahlili!</h2><p>Yirik davlat va tashkilot kompyuterlaridagi AD tarmoqlarni Kerberoasting amali bilan qo'lga olish.</p>` },
      { id: "e23", title: "23-dars: Pass The Hash nima?", duration: "40 min", xp: 80, content: `<h2>Parolni sindirmasdan ulanish?!</h2><p>Nega xakerlarga Parolni aslini ochiqlash vaqtincha umuman keraksiz! Hashni o'zini yuborib ham kirib ketish mumkun! Pass The Hash Windowsda.</p>` },
      { id: "e24", title: "24-dars: Social Engineering Toolkit (SET)", duration: "45 min", xp: 90, content: `<h2>Soxta Instagram yaratip tuzoq qo'yish (Linux qismi)</h2><p>Setoolkit ishlatish bilan saytlarning ko'chirmasini 1 minutda yasab odamlarni loginkabinasini oqish.</p>` },
      { id: "e25", title: "25-dars: Malware Tahlil (Teskari muhandislik Intro)", duration: "50 min", xp: 100, content: `<h2>Reverse Engineering nima?</h2><p>Tayyor yozilib bo'lgan Dasturni xaqiqiy Asl kodini (C++) qanday qilib buzib olish (Ghidra, IDA). Crack tushunchasi o'rni.</p>` },
      { id: "e26", title: "26-dars: Buffer Overflow qayta!", duration: "45 min", xp: 90, content: `<h2>EIP va ESP Registrlariga daxl qilish haqiqati.</h2><p>Qora oynaga chiqib turgan xaker Terminalida nima kiritilsa EIP manziliga boradi - C++ dagi asosiy Exploit asosini qayta idrok etib Pentestdagi urnini baholash.</p>` },
      { id: "e27", title: "27-dars: Hisobot yozish! (Xakkerning Asosiy ishi)", duration: "45 min", xp: 85, content: `<h2>Pentester kod yozmaydi, hisobot yozadi!</h2><p>Executive Summary va Teknik analizni rasm bilan chiroylab PDF da rahbarlarga (shartnoma yuzasidan) berib yuborish siri.</p>` },
      { id: "e28", title: "M2: Owasp Top 10 nima? Va u nima uchun?", duration: "40 min", xp: 80, content: `<h2>Dunyodagi Eng katta xatolar TOP ligi</h2><p>Har uch yilda e'lon qilinadigan eng kup topiladigan Web/Server xavflari haqida asosiy ma'lumot.</p>` },
      { id: "e29", title: "29-dars: Bug Bounty ga qanday o'tish", duration: "50 min", xp: 100, content: `<h2>Etik xaker bo'lib pul ishlash platfromasi!</h2><p>HackerOne va Google/Facebook dasturlari ro'yhatlarini ko'rib, u yoqdagi siyratni tahlili!</p>` },
      { id: "e30", title: "30-dars: YAKUN: O'ZINGIZ HAM ENDI ETICS!", duration: "60 min", xp: 250, content: `<h2>Eng yuksak bosqich</h2><p>Siz tizimlarning zaifligidan qanday foydalanishni 30 qadamda tushundingiz! Endi Saytdagi Simulyatorda maxsus ishlarni davom eting yoki tashqaridagi hayotga himoya devori buring!</p>` }
    ]
  },

  web: {
    title: "Web Dasturlash Asoslari",
    description: "HTML, CSS va sodda JavaScript kodlash - Siz nima yozsangiz ham vizual ekranda paydo bo'ladi!",
    chapters: [
      { id: "w1", title: "1-dars: HTML — Saytning suyaklari", duration: "10 min", xp: 10, content: `<h2>So'zlarni yarataylik</h2><p>O'ng paneldagi kod muharririda shunday yozing:<br><br><code>&lt;h1&gt;Salom Dunyo!&lt;/h1&gt;</code><br><br>...va Natijaga qarang! Saytingiz asosi yaraldi. Bu Terminal emas jonli dizayn oynasi!</p>` },
      { id: "w2", title: "2-dars: Ranglar mo'jizasi (CSS intro)", duration: "15 min", xp: 15, content: `<h2>Html ga stil beramiz</h2><p>Mana buni o'ngda sinab ko'ring:<br><br><code>&lt;h1 style="color:red;"&gt;Yonuvchi Matn&lt;/h1&gt;</code></p>` },
      { id: "w3", title: "3-dars: Paragraf va Rasmlar! (img tag)", duration: "20 min", xp: 25, content: `<h2>Surat qo'shish qoidalari</h2><p>Rasm olib kelamiz:<br><code>&lt;img src="https://via.placeholder.com/150" alt="Rasm"&gt;</code></p>` },
      { id: "w4", title: "4-dars: Linklar — Boshqa sahifaga sakrash", duration: "20 min", xp: 25, content: `<h2>&lt;a&gt; teg tahlili</h2><p>Matnni bossangiz saytga o'tish mantiqi.</p>` },
      { id: "w5", title: "5-dars: Jadvallar va Strukturaviy Ro'yxatlar", duration: "25 min", xp: 30, content: `<h2>ul, li larni teramiz!</h2><p>Nuqtali va raqamlashtirilgan ruyhatlar arxitekturasi asosi.</p>` },
      { id: "w6", title: "6-dars: Div va Span (Block vs Inline)", duration: "30 min", xp: 35, content: `<h2>Xonalar yaratish &lt;div&gt;</h2><p>HTML ning eng mashxur, qutilarga bulib joylashuvchi bloklari ustida <code>&lt;div style="background:blue; padding:10px"&gt;Quti&lt;/div&gt;</code> tajribasini yasang!</p>` },
      { id: "w7", title: "7-dars: Formalar va Inputlar (Input, Form)", duration: "30 min", xp: 40, content: `<h2>Haftalik qidiruvi yoki formalar yaratamiz</h2><p>Input yasang: <code>&lt;input type="text" placeholder="Ism yozing..."&gt;</code></p>` },
      { id: "w8", title: "8-dars: HTML5 Semantikasi (Nav, Footer, Section)", duration: "30 min", xp: 40, content: `<h2>Tushunarli arxitektura</h2><p>Nima u-n Div dan kura Nav yoki Header yozgan ma'qul - Google roboti uchun!</p>` },
      { id: "w9", title: "9-dars: Tashqi CSS fayl ulash (Style tegi)", duration: "35 min", xp: 45, content: `<h2>Head ichidagi daxriym</h2><p><code>&lt;style&gt; h1 { color: green } &lt;/style&gt;</code> kabi kodni yozganda endi barcha h1 lar yashil buladi, oynada ishlatib kuring!</p>` },
      { id: "w10", title: "10-dars: Class va Id Selektorlari", duration: "30 min", xp: 40, content: `<h2>Faqat tanlanganlarga amal qadash (CSS)</h2><p>.navbar classiga stil berish hamda #logo ga ulash jarayonlari tahlili.</p>` },
      { id: "w11", title: "11-dars: Margin va Padding Box-Model", duration: "35 min", xp: 50, content: `<h2>Ichkari yoki Tashqari joy ajratish!</h2><p>Box modeldagi sirli tushunchani amalda Qora oynaga yozib farqini his qilishingiz maqsad!</p>` },
      { id: "w12", title: "12-dars: Flexbox orqali Sehrli Tizilish (Display: flex)", duration: "40 min", xp: 60, content: `<h2>Eng og'ir muammo CSS da Hal buldi</h2><p>Elementlarni yonma-yon qilish qiyin edi! Lekin endi <code>display: flex</code> orqali bular hammasi suzma suz yuradi.</p>` },
      { id: "w13", title: "13-dars: CSS Animatsiyalari", duration: "45 min", xp: 75, content: `<h2>Harakatlantiramiz! (Transition)</h2><p>Hover hodisasida rangini asta ugaruvchan kilib qo'yish asoslari!</p>` },
      { id: "w14", title: "14-dars: Pozitsiyalash (Absolute, Relative, Sticky)", duration: "40 min", xp: 65, content: `<h2>Hover qilsangiz erga tushadigan logotip sirlari!</h2><p>O'z urnidan chiqib hoxlagan o'ringa uchib utuvchi elementlar CSS lari.</p>` },
      { id: "w15", title: "15-dars: Grid Tizimlari (Display: Grid)", duration: "45 min", xp: 70, content: `<h2>Galereyani yig'ish u-n ustunlar tizimi!</h2><p>Flexbox ni ko'rdingiz endi eng pro dizaynerlar grid orqali butun sayt panellarini yig'ishmoqda.</p>` },
      { id: "w16", title: "16-dars: Responsive Dizayn! (Media Queries)", duration: "40 min", xp: 70, content: `<h2>Telefonda moslashtirish</h2><p>@media orqali har xil razmer ekranlar uchun maxsus kodlarni ulash usuli.</p>` },
      { id: "w17", title: "17-dars: Pseudo classlar (nth-child, before, after)", duration: "45 min", xp: 80, content: `<h2>Sirli CSS o'g'rilari!</h2><p>Qo'shimcha HTML yozmay turib faqat CSS orqali sahifa ichiga element kritib ketish sehri.</p>` },
      { id: "w18", title: "18-dars: Box shadow va Text Shadow (Soyalar)", duration: "30 min", xp: 50, content: `<h2>Zamonaviy karta xolatlari</h2><p>Qanday kilib ko'rinishni hajmga ega shakl ko'rsatish (Neumorphism haqida).</p>` },
      { id: "w19", title: "Loyiha #1: Shaxsiy vizitka yasash", duration: "50 min", xp: 100, content: `<h2>Html + Css Portfolio</h2><p>Mening Qora oynamda Div lar orqali ismingiz yozilgan va rasmingiz joylangan karta yozib ko'ring, u avvalgidek qora matnmas! Vizual ishlashga guvoh bo'lasiz!</p>` },
      { id: "w20", title: "20-dars: JavaScript ga Katta O'tish!", duration: "40 min", xp: 80, content: `<h2>&lt;script&gt; tegi u-n qadam!</h2><p>JS HTML bilan qanday ishlaydi? Qora oynada mana buni sinab ko'ring:<br><br><code>&lt;button onclick="alert('Salom')"&gt;Meni bosing!&lt;/button&gt;</code></p>` },
      { id: "w21", title: "21-dars: JS: GetElementById orqali boglash", duration: "45 min", xp: 85, content: `<h2>Rangi tugma chertilganda o'zgarishi (DOM)</h2><p><code>document.getElementById("t1").innerHTML = "Ajoyib"</code> qanday kilib sahifa o'z yo'lida jonlanib ketishi mantig'i.</p>` },
      { id: "w22", title: "22-dars: JS EventListener lar tahlili", duration: "40 min", xp: 70, content: `<h2>Pishqirayotgan Tugmalar siri!</h2><p>Brauzerga barcha kursor harakatlarni o'qitish va Event ni trigger qilish.</p>` },
      { id: "w23", title: "23-dars: HTML da audio va video teglari", duration: "35 min", xp: 60, content: `<h2>Media oqimi arxitekturasi!</h2><p>To'g'ridan to'g'ri musiqa yuklash va video qo'yish shartli.</p>` },
      { id: "w24", title: "24-dars: IFrames - Boshqa sayt uning ichida!", duration: "40 min", xp: 70, content: `<h2>Sahifa ichidagi deraza (Iframe)</h2><p>Bu xozir Qora oyna sizga sayt yasatayotganda qanday ishlamokda uni uzi Iframe orqaliy sizni dastingizni ushlamokda, tahlillar!</p>` },
      { id: "w25", title: "25-dars: SVG Graphic tasvirlar tegi", duration: "45 min", xp: 80, content: `<h2>Dinamik vektorlar!</h2><p>Sayt o'zgarishi sifat yo'qolishiga ruxsat bermaslik uchun .png o'rnida SVG ikonlar kodlanishini tahlili.</p>` },
      { id: "w26", title: "Loyiha #2: Soat yasab koramiz (JS+HTML+CSS)", duration: "50 min", xp: 120, content: `<h2>Ekranda yurib turgan jonli SOAT!</h2><p>Script SetInterval va Time obyektlari.</p>` },
      { id: "w27", title: "27-dars: CSS Variables (O'zgaruvchilar)", duration: "40 min", xp: 80, content: `<h2>Saytga Dark mode kabi tushunchani yaratish kaliti!</h2><p>:root selektori yordamida ranglarni birdan o'zgartira olish usuli.</p>` },
      { id: "w28", title: "28-dars: Bootstrap va TailwindFramework lar ulanishi (CDN)", duration: "45 min", xp: 90, content: `<h2>Head ichiga chetdan CSS import qilish usullari.</h2><p>O'ziz still yasash o'rniga Tailwind dan tayyor oling!</p>` },
      { id: "w29", title: "29-dars: Web Accessibility Asoslari (Semantika va a11y)", duration: "40 min", xp: 75, content: `<h2>Ko'zi ojizlar gilosi uchun ekranuqiydigan saytni to'g'ri qilish</h2><p>Aria label lar xususida tafsilot va SEO robotni chaqirish!</p>` },
      { id: "w30", title: "30-dars: YAKUNIY LOYIHA: Kiber-Landing Page!", duration: "60 min", xp: 200, content: `<h2>Frontend bitirdi!</h2><p>Siz o'z Saytingiz front-UI ini yasashni hamda Qora Oynada bemalol ko'rib davom etish mantig'ini o'zlashtirdingiz. Siz Buyuksiz!</p>` }
    ]
  },

  kriptografiya: {
    title: "Python bilan Kriptografiya",
    description: "Axborotni yashirish, shifrlash algoritmlari va ularni Python tilida buzish ustuvorliklari.",
    chapters: [
      { id: "kr1", title: "1-dars: Sir saqlash asosi", duration: "10 min", xp: 10, content: `<h2>Kriptografiya nima?</h2><p>Kriptografiya — ma'lumotni begona ko'zlardan yashirish san'ati va fanidir. Internet orqali yuborilgan har bir xabar, parol, bank tranzaksiyasi — barchasi shifrlangan holda uzatiladi.</p><p><b>Hayotiy misol:</b> Siz do'stingizga "Bugun soat 5 da" deb SMS yubordingiz. Agar xaker ushlasa o'qiy oladi. Lekin shifrlangan holda "Xj7k@9mP" ko'rinishida ketsa — tushunmaydi!</p><pre><code class="language-python"># Oddiy shifrlash g'oyasi
xabar = "Salom"
shifr = ""
for harf in xabar:
    shifr += chr(ord(harf) + 3)
print("Shifrlangan:", shifr)
print("Asl xabar:", xabar)</code></pre><blockquote class="info-quote">Bu darsda Qora Oynada Python kodlarini yozib mashq qilasiz!</blockquote>` },
      { id: "kr2", title: "2-dars: Simmetrik va Asimmetrik farqi", duration: "15 min", xp: 15, content: `<h2>Kalitlar orqali shifrlash</h2><p><b>Simmetrik</b> — yuboruvchi va qabul qiluvchi bir xil kalit ishlatadi (AES). <b>Asimmetrik</b> — ikki kalit: Public va Private (RSA).</p><pre><code class="language-python"># Simmetrik misol
kalit = 5
xabar = "SALOM"
shifr = ""
for h in xabar:
    shifr += chr(ord(h) + kalit)
print("Shifrlangan:", shifr)

# Deshifrlash
asl = ""
for h in shifr:
    asl += chr(ord(h) - kalit)
print("Deshifrlangan:", asl)</code></pre><p><b>Farqi:</b> Simmetrikda kalit maxfiy saqlanishi kerak. Asimmetrikda Public kalitni hammaga tarqatish mumkin!</p>` },
      { id: "kr3", title: "3-dars: Hash vs Kripto", duration: "20 min", xp: 20, content: `<h2>Orqaga qaytarib bo'lmas o'zgarish</h2><p><b>Shifrlash</b> — kalitni bilib orqaga qaytarish mumkin. <b>Hashing</b> — hech qachon orqaga qaytarilmaydi!</p><pre><code class="language-python">import hashlib

parol = "Admin123"
h = hashlib.sha256(parol.encode()).hexdigest()
print("SHA-256 Hash:", h)
print("Uzunligi:", len(h), "belgi")

# Faqat solishtirish mumkin
tekshirish = hashlib.sha256("Admin123".encode()).hexdigest()
print("Mos keladi:", h == tekshirish)</code></pre><blockquote class="info-quote">Parollar hech qachon ochiq saqlanmaydi. Telegram, Gmail — hammasi faqat HASH ni saqlaydi!</blockquote>` },
      { id: "kr4", title: "4-dars: Caesar Shifri qoidasi", duration: "25 min", xp: 30, content: `<h2>Tarixdagi ilk shifr!</h2><p>Yuliy Sezar miloddan avval harbiy xabarlarni yashirish uchun ishlatgan. Qoida: <b>har bir harfni alifboda N ta oldinga surish</b>. Kalit=3: A->D, B->E</p><pre><code class="language-python">def caesar_shifrlash(matn, kalit):
    natija = ""
    for harf in matn:
        if harf.isalpha():
            b = ord('A') if harf.isupper() else ord('a')
            natija += chr((ord(harf) - b + kalit) % 26 + b)
        else:
            natija += harf
    return natija

xabar = "Salom Xaker"
shifr = caesar_shifrlash(xabar, 3)
print("Asl:", xabar)
print("Shifr:", shifr)
print("Deshifr:", caesar_shifrlash(shifr, -3))</code></pre><p><b>Zaiflik:</b> Faqat 26 ta variant — brute-force bilan osongina buziladi!</p>` },
      { id: "kr5", title: "5-dars: Caesar kodini Pythonda yozish", duration: "35 min", xp: 45, content: `<h2>Caesar ni buzish (Brute Force)</h2><p>Caesar shifri juda zaif — 25 ta variant sinash kifoya:</p><pre><code class="language-python"># Brute Force Caesar Buzish
shifrlangan = "Vdorp Kdnhu"

print("=== Barcha variantlar ===")
for kalit in range(1, 26):
    natija = ""
    for h in shifrlangan:
        if h.isalpha():
            b = ord('A') if h.isupper() else ord('a')
            natija += chr((ord(h) - b - kalit) % 26 + b)
        else:
            natija += h
    print(f"Kalit {kalit}: {natija}")</code></pre><blockquote class="info-quote">Natijada bir qatorda ma'noli so'z chiqadi — o'sha kalit to'g'ri javob!</blockquote>` },
      { id: "kr6", title: "6-dars: Vigenere shifri nima?", duration: "30 min", xp: 40, content: `<h2>Caesar ning mukammal ko'rinishi</h2><p>Vigenere shifrida har bir harf <b>turli miqdorda</b> siljiydi. Siljish miqdori "maxfiy so'z" harflariga bog'liq.</p><p><b>Misol:</b> Kalit=KEY, Xabar=HELLO: H+K(10)=R, E+E(4)=I, L+Y(24)=J...</p><pre><code class="language-python">xabar = "HELLO"
kalit = "KEY"
for i, h in enumerate(xabar):
    siljish = ord(kalit[i % len(kalit)]) - ord('A')
    yangi = chr((ord(h) - ord('A') + siljish) % 26 + ord('A'))
    print(f"{h} + {kalit[i%len(kalit)]}({siljish}) = {yangi}")</code></pre>` },
      { id: "kr7", title: "7-dars: Vigenere Pythonda tuzish", duration: "40 min", xp: 55, content: `<h2>To'liq Vigenere Dasturi</h2><pre><code class="language-python">def vigenere(matn, kalit, rejim="shifr"):
    natija, ki = "", 0
    for h in matn:
        if h.isalpha():
            s = ord(kalit[ki%len(kalit)].upper()) - 65
            if rejim == "deshifr": s = -s
            b = ord('A') if h.isupper() else ord('a')
            natija += chr((ord(h)-b+s)%26+b)
            ki += 1
        else: natija += h
    return natija

xabar = "Salom Dunyo"
kalit = "MAXFIY"
shifr = vigenere(xabar, kalit)
print("Shifr:", shifr)
print("Deshifr:", vigenere(shifr, kalit, "deshifr"))</code></pre>` },
      { id: "kr8", title: "8-dars: XOR (Exclusive OR) operatsiyasi", duration: "35 min", xp: 50, content: `<h2>Raqamli olamdagi eng kuchli mantiq</h2><p>XOR (^) ikki bitni solishtiradi: farqli=1, bir xil=0. Eng muhimi: <b>ikki marta XOR qilsang, asl qiymat qaytadi!</b></p><pre><code class="language-python">def xor_shifr(matn, kalit):
    natija = ""
    for i, h in enumerate(matn):
        natija += chr(ord(h) ^ ord(kalit[i % len(kalit)]))
    return natija

xabar = "Maxfiy xabar"
kalit = "K"
shifr = xor_shifr(xabar, kalit)
print("Shifrlangan:", repr(shifr))
deshifr = xor_shifr(shifr, kalit)
print("Deshifrlangan:", deshifr)</code></pre>` },
      { id: "kr9", title: "9-dars: Base64 kodlash", duration: "25 min", xp: 30, content: `<h2>Bu shifrlash Emas, Balki Kodlash!</h2><p>Base64 — binary ma'lumotni matn ko'rinishiga o'girish usuli. Rasmlar, tokenlarni uzatishda ishlatiladi.</p><pre><code class="language-python">import base64

matn = "Salom, Kriptografiya!"
kodlangan = base64.b64encode(matn.encode())
print("Base64:", kodlangan.decode())

asl = base64.b64decode(kodlangan)
print("Asl matn:", asl.decode())</code></pre><blockquote class="info-quote">Base64 shifrlash EMAS! Osongina dekod qilinadi!</blockquote>` },
      { id: "kr10", title: "Masala #1: Base64 encoder", duration: "30 min", xp: 50, content: `<h2>Amaliy mashq: Base64</h2><pre><code class="language-python">import base64

# 1. Ismingizni kodlang
ism = "Xaker"
kod = base64.b64encode(ism.encode()).decode()
print("Kodlangan:", kod)

# 2. Sirli kodni dekod qiling
sirli = "U2Fsb20gRHVueW8="
ochilgan = base64.b64decode(sirli).decode()
print("Dekod:", ochilgan)

# 3. URL-safe Base64
url = base64.urlsafe_b64encode(b"user=admin")
print("URL-safe:", url.decode())</code></pre><p>JWT tokenlar ham Base64 dan tashkil topgan: header.payload.signature</p>` },
      { id: "kr11", title: "11-dars: MD5 Hashing", duration: "35 min", xp: 45, content: `<h2>Eng qari va Zaiflashgan Hash</h2><p>MD5 128-bit (32 belgi hex) hash hosil qiladi. Bugun u <b>xavfli</b> hisoblanadi!</p><pre><code class="language-python">import hashlib

parollar = ["admin", "123456", "qwerty", "password"]
for p in parollar:
    h = hashlib.md5(p.encode()).hexdigest()
    print(f"{p:12} -> {h}")

# Rainbow Table orqali buzish
rainbow = {"21232f297a57a5a743894a0e4a801fc3": "admin"}
target = hashlib.md5("admin".encode()).hexdigest()
if target in rainbow:
    print("TOPILDI:", rainbow[target])</code></pre>` },
      { id: "kr12", title: "12-dars: SHA-1, SHA-256", duration: "40 min", xp: 60, content: `<h2>Zamonaviy Hash algoritmlari</h2><p>SHA oilasi MD5 dan ancha xavfsiz. SHA-256 bugun standart!</p><pre><code class="language-python">import hashlib

matn = "Salom Dunyo!"
md5 = hashlib.md5(matn.encode()).hexdigest()
sha1 = hashlib.sha1(matn.encode()).hexdigest()
sha256 = hashlib.sha256(matn.encode()).hexdigest()

print(f"MD5    ({len(md5)} belgi): {md5}")
print(f"SHA-1  ({len(sha1)} belgi): {sha1}")
print(f"SHA-256({len(sha256)} belgi): {sha256}")

# 1 harf o'zgarsa hash butunlay o'zgaradi!
matn2 = "Salom dunyo!"  # kichik 'd'
sha2 = hashlib.sha256(matn2.encode()).hexdigest()
print(f"\nAvalanche effect!")
print(f"Asl:    {sha256[:30]}...")
print(f"Yangi:  {sha2[:30]}...")</code></pre>` },
      { id: "kr13", title: "Masala #2: Hashlarni generatsiya qilish", duration: "30 min", xp: 50, content: `<h2>Hashlab ko'ramiz</h2><p>Qora terminaldagi import qilingan hashlib kutubxonasi yordamida "Admin123" ni hexdigest kiling.</p>` },
      { id: "kr14", title: "14-dars: Rainbow Table Hujumi", duration: "45 min", xp: 75, content: `<h2>Hashni "buzib" kiruvchi tizim</h2><p>Millionlab tayyor hash qiymatlarini bazaga tushish va mosini srazi topish nazariyasi tahlili.</p>` },
      { id: "kr15", title: "15-dars: Salting (Tuz sepish!)", duration: "40 min", xp: 70, content: `<h2>Hashlarni hujumdan himoya qilish!</h2><p>Agar ikki kishining paroli 123 bulsa hash ham bir xil turadi!! Ammo parollarga tuz qushilsa: <code>Hash(123 + "tasodifiy_112")</code> Hashlarni o'qib bo'lmaydi!</p>` },
      { id: "kr16", title: "16-dars: Simmetrik kalit ustuni: AES!", duration: "45 min", xp: 80, content: `<h2>Dunyoning standart himoyasi</h2><p>Advanced Encryption Standard (AES) qanday ishlaydi va uning 128 va 256 bitli qatlamlar tahlili.</p>` },
      { id: "kr17", title: "Masala #3: Fernet bilan Shifrlash", duration: "50 min", xp: 100, content: `<h2>Cryptography paketi amalda</h2><p>Symetrik shifrovka pythonda <code>from cryptography.fernet import Fernet</code> bilan yaratiladi!</p>` },
      { id: "kr18", title: "18-dars: Asimmetrik kod g'oyasi", duration: "40 min", xp: 60, content: `<h2>Private va Public kalitlar o'qi</h2><p>Siz xatingizni faqat "Public" kalit bn yopasiz, va uni dars olgan xat qabul qiluvchi o'zining mutlaqo yashirin "Private" kaliti bn uqiydi.</p>` },
      { id: "kr19", title: "19-dars: RSA Algoritmi", duration: "45 min", xp: 85, content: `<h2>Raqlamarning eng katta kupaytmasi asosi</h2><p>Faktorizatsiya nima va u kvant kompyuterlasiz nega buzilmaydi? Rivest-Shamir-Adleman.</p>` },
      { id: "kr20", title: "Masala #4: PyCryptodome", duration: "50 min", xp: 90, content: `<h2>Pythonda RSA key generatsiyasi</h2><p>Mening kompyuterim qanday qilib SSH ulanishi mumkin? RSA ni eksport qilish.</p>` },
      { id: "kr21", title: "21-dars: HTTPS qanday ishlaydi?", duration: "40 min", xp: 70, content: `<h2>Eng yirik kripto amaliyot</h2><p>Saytlardagi o'sha "Yashil Qulf" ustuvorligi va SSL/TLS protokollarining asimmetrik ulinish mantig'i.</p>` },
      { id: "kr22", title: "22-dars: Diffie-Hellman Key Exchange", duration: "45 min", xp: 85, content: `<h2>Yashirin tarmoq orqali kalit almashish</h2><p>O'rtada poylab turgan xakerga sezdirilmagan xolatni qanday bir hil maxfiy kalit uzatish amali o'tishi.</p>` },
      { id: "kr23", title: "23-dars: Elliptical Curve Cryptography (ECC)", duration: "45 min", xp: 80, content: `<h2>Bitcoin lar kaliti siri</h2><p>RSA juda katta fayl xajmida lekin ECC kichik bit hajmiga ega! Aynan shu uchun Telefon va Blokcheyn tizimlarida ishaldi.</p>` },
      { id: "kr24", title: "24-dars: Steganografiya asoslari", duration: "35 min", xp: 60, content: `<h2>Fayl ortiga sir yashirish</h2><p>Oddiy rasmning bitlaridagi qatoriga xaker kodini berkitish.</p>` },
      { id: "kr25", title: "Masala #5: Rasm ichidan yashirin matn ajratish", duration: "50 min", xp: 110, content: `<h2>Python bilan pixellarni ug'irlash</h2><p>Cv2 YOKI Pillow importi o'qib, Bitwise jarayon qilinishi.</p>` },
      { id: "kr26", title: "26-dars: Raqamli Imzolar", duration: "40 min", xp: 70, content: `<h2>Hujjatni o'zgartirmasligini tasdiqlash</h2><p>PDF va davlat xujjatlaridagi elektron imzolarining Asymmterik arxitekutradagi faoliyati! </p>` },
      { id: "kr27", title: "27-dars: Man-in-the-Middle hujumlari ehtimoli", duration: "40 min", xp: 75, content: `<h2>HTTPS buzilsa nima boladi?</h2><p>Qanday kilib kalitlarni fake sertifikat bilan chalg'itib o'qib qo'yish mantiqi.</p>` },
      { id: "kr28", title: "28-dars: Kriptografik Xatolar ro'yxati (OWASP)", duration: "35 min", xp: 60, content: `<h2>Kompaniyalar nima xato qilashdi?</h2><p>Weak Crypto algorithms xatosini tan olishing maxsadida va eskirgan SHA-1 va MD5 ni uchrashi.</p>` },
      { id: "kr29", title: "29-dars: Kvant Kompyuterlari Hujumiga Tayyorgarlik", duration: "45 min", xp: 90, content: `<h2>RSA portlashi yoxud kelajak</h2><p>Nima uchun kelajakda Kriptografiya olamini nollar va birlar ustida qurilgan fizik komputerlar vayron qilaishi!</p>` },
      { id: "kr30", title: "30-dars: YAKUNIY LOYIHA: Shifrlangan Chat!", duration: "60 min", xp: 200, content: `<h2>Full Python Socket AES</h2><p>Siz Kripto algoritmlarini o'z ko'zingiz bilan analiz qila oldingiz, siz bugundan Shifrlar xo'jayinisiz!</p>` }
    ]
  },

  linuxserver: {
    title: "Linux Server Boshqaruvi",
    description: "Server ma'muriyati asosi, Nginx, Xizmatlar, SSH va haqiqiy Linux arxitekturasi boshqiruvi.",
    chapters: [
      { id: "ls1", title: "1-dars: Qanday qilib Terminal ishlaydi? (Shell)", duration: "10 min", xp: 10, content: `<h2>Bash nima?</h2><p>Qora oynamizni oching! Biz bugun serverlarda <b>ls</b> va <b>pwd</b> bilan yuramiz! Ular - Serverning derazalari!</p>` },
      { id: "ls2", title: "2-dars: Qoida raqam 1: Sudo uylariga xush kelibsiz", duration: "15 min", xp: 15, content: `<h2>Super Admin</h2><p>Zarar beruvchi server komandalaridan faoliyatni asrash uchun ildiz 'root' maxfiyligi mantiqi.</p>` },
      { id: "ls3", title: "3-dars: Fayllar va Jildlar yaratish", duration: "20 min", xp: 25, content: `<h2>mkdir va touch amallari</h2><p>Jildlar ierarxiyasida "hacker_tools" deb papka yaratib olsak bo'ladigan dars.</p>` },
      { id: "ls4", title: "4-dars: /etc va /var papkasigacha boramiz", duration: "25 min", xp: 35, content: `<h2>Fayllar Tree xususiyati</h2><p>Barcha nastroykalar - /etc da bo'ladi, barcha saytingiz kodi e'sa - /var/www da turadi Linux serverida.</p>` },
      { id: "ls5", title: "5-dars: Faylni o'qish (cat, less, tail)", duration: "25 min", xp: 40, content: `<h2>Loglarni kuzatuvchi - tail!</h2><p>Saytingizga kim ulanib nimasi xato berayotganini <code>tail -f /var/log/syslog</code> bilan ko'rib o'tirish muhitligi.</p>` },
      { id: "ls6", title: "6-dars: Matn Tahrirlagichlar (Nano va Vim)", duration: "30 min", xp: 50, content: `<h2>Siz brauzersiz qanday kod yozasiz?</h2><p>Terminal ichiga kirvolib oddiy faylliklarni edit qilish asoslari. VIM dan qanday chikib ketish kerakligining "kuliguli" sharti.</p>` },
      { id: "ls7", title: "7-dars: Ruxsatnomalar (chmod, chown)", duration: "35 min", xp: 60, content: `<h2>Ruxsatlarni tortib olish</h2><p>777 nima deb yoziladi va nega web server 'www-data' useriga tegishli edi deb analiz olib borish.</p>` },
      { id: "ls8", title: "8-dars: Yangi foydalanuvchi qo'shish (useradd)", duration: "30 min", xp: 50, content: `<h2>Sherigiz kompyuterga kirishi u-n</h2><p>Qanday qilib root lik ruxsati berilmagan sudo guruxidagi admin akkount yaratilishi.</p>` },
      { id: "ls9", title: "9-dars: Tizim Monitoringi (top va htop)", duration: "35 min", xp: 60, content: `<h2>Server resurslaridan siqilish</h2><p>Protsessor nechiga chiqganligini yoki Ram tulib ulayotganin TaskManager orqali kurib bilish amalltiri.</p>` },
      { id: "ls10", title: "Masala #1: Tarmoq komandalari yig'indisi", duration: "30 min", xp: 55, content: `<h2>Terminalga urib koramiz!</h2><p>Keling oynaga kirib <b>ifconfig</b> va yana bir <b>whoami</b> tering, ko'nglimiz taskin topsin :)</p>` },
      { id: "ls11", title: "11-dars: xizmatlarni boshqarish (SystemD)", duration: "40 min", xp: 75, content: `<h2>Protsesslarni Yurgazish va Uldirish!</h2><p>Qanday qilib <code>systemctl status nginx</code> kabi server uzini o'zi orqa fonida saqlab turadi?</p>` },
      { id: "ls12", title: "12-dars: SSH Tizim Configi", duration: "35 min", xp: 70, content: `<h2>Dunyodagi eng xavfsiz ulanish</h2><p>Linuxda uzbekistondagi serveringizga amerikalik bo'lsada portni 22 dan almashtirib 1313 ga quyub kirish xavfsizligi.</p>` },
      { id: "ls13", title: "13-dars: CronJobs - Rejalashtirilgan vazifalar", duration: "35 min", xp: 70, content: `<h2>Server UXlamaydi!</h2><p><code>crontab -e</code> da kechasi soat 4:00 da uzidan o'zi backap olishini qanday sozlab kuyish mumkun?</p>` },
      { id: "ls14", title: "14-dars: Apt va App instalatsiyasi", duration: "25 min", xp: 45, content: `<h2>Dastur ornatish siri</h2><p>Server qanday qilib tashqaridagilarni o'z omboridan <code>apt update</code> orqali tortadi.</p>` },
      { id: "ls15", title: "15-dars: Grep bilan filtrlar", duration: "30 min", xp: 55, content: `<h2>Menga faqat Parolni qidirib top deb shart quyamiz</h2><p>1 gb lik loglar yig'indisidan hacker larning xatosini grep orqali toparamiz!</p>` },
      { id: "ls16", title: "16-dars: Tarmoq Portlari haqida (Netstat)", duration: "35 min", xp: 65, content: `<h2>"80 chi portnimani kutmoqda?"</h2><p>Netstat instrumentidan ishlamaydi nmagaki biror jarayon ochiq ekligin tekshirish xaqida.</p>` },
      { id: "ls17", title: "17-dars: Bash Scripting - Asos!", duration: "40 min", xp: 80, content: `<h2>If/Else ni Terminalda yozamiz</h2><p>Agar serverdagi RAM 90% ulsa Restart qiluvchi o'yin script.</p>` },
      { id: "ls18", title: "18-dars: Xavfsizlik kiskartmalati : UFW Firewall", duration: "35 min", xp: 70, content: `<h2>Atrofni ulim zonasi deb kuramiz.</h2><p>Sodda Uncomplicated Firewall da qanday 80 HTTP dan tashqari hamma narsani block qivorish!</p>` },
      { id: "ls19", title: "19-dars: Disk formatlar fdisk", duration: "40 min", xp: 75, content: `<h2>Diskdagi Joyni kurib ulchamiz</h2><p><code>df -h</code> amali bilan Server disklari qancha umri koganini topishimiz.</p>` },
      { id: "ls20", title: "20-dars: Nginx — Asosiy Web Server!", duration: "45 min", xp: 90, content: `<h2>Sayt nima orqalik brauzerga taqdim etiladi?</h2><p>Nima u-n Nginx ko'p million zaprosni uzi engli tarzida obrabotka hiladi. Config server block tahlili.</p>` },
      { id: "ls21", title: "21-dars: Nginx da Reverse Proxy yaratish", duration: "45 min", xp: 95, content: `<h2>Tashqi Dunyodan Ichakari maxfiy loyihani ochish</h2><p>Nginx 80 ni o'qib Uni Django 8000 iga yo'naltiruvchi Proxy_pass sirlar.</p>` },
      { id: "ls22", title: "Loyiha #2: LAMP / LEMP stek yig'ish", duration: "50 min", xp: 120, content: `<h2>Amaliyot boshlandi</h2><p>Linux, Nginx, MySQL, PHP larni bir vaqtda hammsini bir serverda ornatish ko'nikmalari.</p>` },
      { id: "ls23", title: "23-dars: SSL va HTTPS Sozlash", duration: "45 min", xp: 90, content: `<h2>Certbot Let's Encrypt orqali Yashil Qulf!</h2><p>Domen ulangan serverga mutlaqo tekinga certifikatsiya chiqarish va Nginx da HTTPS ni default qilish!</p>` },
      { id: "ls24", title: "24-dars: Xizmatlarni Jurnallash (Logrotate)", duration: "35 min", xp: 70, content: `<h2>Logs lar diskni tubidan chiritmasligi uchun</h2><p>Kunda logs larni arxivi bilan chop qip ketchamiz!</p>` },
      { id: "ls25", title: "25-dars: Fayllarni Arxivari va Zip", duration: "30 min", xp: 55, content: `<h2>TAR zanjiri qayta ishlatilishi!</h2><p>Papka va loglarni tar gz formatida siqish, hamda yuklashdagi <code>scp</code> operatsiyasi ishini yoratamiz.</p>` },
      { id: "ls26", title: "26-dars: Tmux va Nohup! Server sizsiz ishlaydi", duration: "45 min", xp: 85, content: `<h2>Oynani yopsangiz ham kodlar uzulmaydi!</h2><p>Terminaldan oyna mux bo'lib ishlansa siz internettan chiqsangizam botingiz ishlab yuraveradi.</p>` },
      { id: "ls27", title: "27-dars: Environment Fayllari va Bashrc", duration: "40 min", xp: 75, content: `<h2>Maxfiy sirlar faqat ENV larda saqlanadi.</h2><p>EXPORT orqali PATH larni almashtrish nima uchun foyda ko'rilishi.</p>` },
      { id: "ls28", title: "28-dars: Qutqaruv holati va Tarqatilgan tizim", duration: "35 min", xp: 65, content: `<h2>Rescue Mode! Tizim vayron bo'ldi!</h2><p>Bootloader Grub buzilga qanday usb fleshda qutkarilishi nazariyoti haqda gaplaringiz!</p>` },
      { id: "ls29", title: "29-dars: Docker arxitekturasi va Konteynerlar siri!", duration: "50 min", xp: 110, content: `<h2>Virtual Serverichida Minglab Micro-Serverlar quramizmi?</h2><p>Docker nima uchhun Linux adminni asabini yuz marta saqlab qoladi.</p>` },
      { id: "ls30", title: "30-dars: YAKUNIY LOYIHA: Server Administratori!", duration: "60 min", xp: 200, content: `<h2>Jangchi Maxkamladi</h2><p>Barcha buyruqlar simulyatsiya orqali sizga tayyor bo'ldi, endi istalgan ishxona Serverlari Sizdan titraydi!</p>` }
    ]
  },

  django: {
    title: "Django bilan Web Loyiha",
    description: "Eng mukammal va mashxur Python Frameworki bilan Haqiqiy Web Dastur Yaratamiz.",
    chapters: [
      { id: "dj1", title: "1-dars: Nega Django?", duration: "10 min", xp: 15, content: `<h2>Mug'ambir Framework</h2><p>Siz o'nlab fayllar o'ziz yozish o'rnida Django Tayyor panellarni uzi olib keladi. Qora Oynamiz maxsus 🐍 Django simulyatoriga tushdi!</p>` },
      { id: "dj2", title: "2-dars: Loyiha O'rnatish - Startproject", duration: "15 min", xp: 20, content: `<h2>Ilk kod: django-admin startproject</h2><p>Manage.py va Django loyiha sozlamalri (Settings) nega alohida ajratilgani sirlari haqida.</p>` },
      { id: "dj3", title: "3-dars: MVT Arxitektura naqshi", duration: "20 min", xp: 25, content: `<h2>Model - View - Template mantiqi!</h2><p>Django aynan shu strukturaga kora baza, controller va front end ni boshqaradi.</p>` },
      { id: "dj4", title: "4-dars: App Yaratish Asosi (Startapp)", duration: "25 min", xp: 35, content: `<h2>Modulli qoliplash yoxud Applar olami</h2><p>Loyiha ichiga kichik 'users', yoki 'store' applarini joylab Installed Apps da ro'yxatdan o'tkazish tajribasi!</p>` },
      { id: "dj5", title: "5-dars: Views va HttpResponse - Dastur yuzasi", duration: "30 min", xp: 45, content: `<h2>So'rovlarga javob qaytaraman! (Views.py)</h2><p>Funksioal ko'rinish deb web dagi so'rvga "Salom" matni qaytarish Pythondaham sodda.</p>` },
      { id: "dj6", title: "6-dars: URL Routing (Yo'llar)", duration: "25 min", xp: 40, content: `<h2>Sayt manzillarini kashf qilamiz (Urls.py)</h2><p>Nima uchun "/about" sahifasi views dagi usha AboutView ga ulash kerak.</p>` },
      { id: "dj7", title: "7-dars: Render va Templates (Sahifalar qoliplari)", duration: "35 min", xp: 55, content: `<h2>Html kodlarini Viewsdan olib tashlash va Tizimli faylda saqlaymiz.</h2><p>Render() metodidan o'rganish amallari.</p>` },
      { id: "dj8", title: "8-dars: DTL: Django Template Language (Jinja tutashtirma)", duration: "35 min", xp: 60, content: `<h2>Saytdagi If va For amallari!</h2><p>Qanday kilib HTML fayl ichiga '{%  if  %}' uslubida Python kodi yozilishi xuddi mo'jizadek kurinishi.</p>` },
      { id: "dj9", title: "9-dars: Static fayllarni Ulash (Css, rasmlar)", duration: "35 min", xp: 60, content: `<h2>Saytga dizayn ulashda muammolar chiqsachi?</h2><p>STATICFILES_DIRS qanday saqlaydi va '{%  load static  %}' nima mantiqda tayanch.</p>` },
      { id: "dj10", title: "Masala #1: Models.py orqali Baza ulash", duration: "40 min", xp: 75, content: `<h2>ORM - Object Relational Mapping</h2><p>Maxsus <code>models.Model</code> classi yordamida Python class laridan turib DB da jadval qurilish sanotlari.</p>` },
      { id: "dj11", title: "11-dars: Makemigrations va Migrate mexanizmi", duration: "30 min", xp: 55, content: `<h2>Jadval tuzishdagi eng asosiy qoida!</h2><p>Models da uzgarish buldi DB uni qachon eshitadi? - Migrate deb chertilganda SQL ga uzgartiradi!</p>` },
      { id: "dj12", title: "12-dars: Superuser - Tizim shohi va Admin Paneli!", duration: "40 min", xp: 80, content: `<h2>Djangoning Eng yirik mo'jizasi - ADMIN PANEL!</h2><p>Hech narsa yozmasdan createsuperuser zanjiri bn tayyroq Sayt paneliga kirib bazani bowqarish!</p>` },
      { id: "dj13", title: "13-dars: Admin xossalarini boyitish amali", duration: "35 min", xp: 70, content: `<h2>admin.site.register nima kiladi?</h2><p>Yaratgan Modellarni tayyor admin sahifada List_display siri yordamli chiqarilishining tezkor amaliyati.</p>` },
      { id: "dj14", title: "14-dars: ORM Amallari (Obyekt izlash/saqlash)", duration: "35 min", xp: 70, content: `<h2>Kod o'rnidan ishlash</h2><p>Tizimdan <code>Post.objects.all()</code> barcha malumotarni ushlovchi so'zi sql o'rinda o'ynashi sirlariga misol!</p>` },
      { id: "dj15", title: "15-dars: Class Based Views asosi", duration: "45 min", xp: 85, content: `<h2>Funksiyaning kattakon ukasi (CBV)</h2><p>ListView va DetailView orqali 30 qator funksiyani 3 ga qisqartirib yirik tahlil kursatuvchi dars.</p>` },
      { id: "dj16", title: "16-dars: Django Forms jinniliklari", duration: "45 min", xp: 85, content: `<h2>Foydalanuvchini Input formalari!</h2><p>ModelForms yordamida 1 qatorda Input bazaga tulik himolayangan xolatd uzatilish ko'rinishining logiklar ro'yxati.</p>` },
      { id: "dj17", title: "17-dars: CSRF Token xavfsizlik arxitekturasi!", duration: "30 min", xp: 60, content: `<h2>Formalarda Nima qoldirilishi majbur?!</h2><p>Kiber hujum u-n Owasp korsatgan xatoni oldin olish yuzasidan <code>{% csrf_token %}</code> shartligini sabablashtirish!</p>` },
      { id: "dj18", title: "18-dars: Authentication - Tizim login qulayligi!", duration: "50 min", xp: 95, content: `<h2>Login, Logout, Sign up! To'liq backend!</h2><p>User yaratish formasi, Parolni Hash qilib saqlovchi default xodisalar bazalarning arxitekturasi asosi.</p>` },
      { id: "dj19", title: "19-dars: Media Fayllari (Rasmlar) Yuklash sozlanishi", duration: "40 min", xp: 80, content: `<h2>Post larga Surat qo'shildi!</h2><p>MEDIA_ROOT da qanday malumotlar baza formadan keligan suratlarini qabul etilishi ruyobiga ishondirilish.</p>` },
      { id: "dj20", title: "20-dars: CRUD Qoida (Yarat, Uqi, Uzgartir, Uchra!)", duration: "55 min", xp: 110, content: `<h2>Sayt logikasi markazi!</h2><p>Barcha djangoda tutilgan UpdateView va DeleteView qatori formalanib asos buladigan yongdiruvchi elementlarni kuramiz.</p>` },
      { id: "dj21", title: "21-dars: Custom User Modelni Yaratuvchi asos!", duration: "45 min", xp: 90, content: `<h2>Username yo'q - Men Faqat Email bn kiraman!</h2><p>Avvaldan bor Adminni chalg'itib uni Customizatsiya qivorish muanomolarni ko'rsatish tahlili!</p>` },
      { id: "dj22", title: "22-dars: Signals (Signallar) daxriymlik!", duration: "45 min", xp: 95, content: `<h2>Kimgadir nimadur qilinsa - Men shunday kilaman</h2><p>Post_save larda user login qushilsa unga uzi ozi "Xabarnoma ochadigan arxitekurtasini quramiz.</p>` },
      { id: "dj23", title: "23-dars: Django Rest Framework (API asoslari)", duration: "55 min", xp: 120, content: `<h2>Barcha ishni JSON ga tortish!</h2><p>Serialazer lar olami! Ma'lumotlarni HTML ga emas To'g'ridan to'g'ri Front-end / App uchun Yalang'och Api ko'rinishini sozlash.</p>` },
      { id: "dj24", title: "Loyiha #2: Blog saytit munosabartlari, Xatlarga (Many-to-Many)", duration: "50 min", xp: 100, content: `<h2>Tag'lar qanday qilinadi</h2><p>Hashtag larning baza ko'rinshisni Foreign va ManytoMany filter logikasida kursatas.</p>` },
      { id: "dj25", title: "25-dars: Postgresql ga o'tishimiz va .ENV o'rni!", duration: "40 min", xp: 80, content: `<h2>SqLitedan Haqiqiy Katta Bazaga siljish!</h2><p>Parollarni Git Hub ochiq maydonda yashirish Decouple modullsi amaliyati!</p>` },
      { id: "dj26", title: "26-dars: Caching (Kesh usuli bilan Uchish)", duration: "40 min", xp: 85, content: `<h2>1 sekund emas! 0.1 sekund kerak!</h2><p>Sahifani Redis Caching orqali qayta hisoblashlar va qayta o'qishsiz yoddan ochilishining tezkor amali!</p>` },
      { id: "dj27", title: "27-dars: MIDDLEWARE tushunchasi asosi", duration: "45 min", xp: 90, content: `<h2>Yullar ortidagi postlar tahlili!</h2><p>Zapros kelganda unga log kod xabarlarini tushira oladigan Middleware qavati asosida gaplawish.</p>` },
      { id: "dj28", title: "28-dars: Gunicorn va Nginx bn bog'lash (Server qismi)", duration: "50 min", xp: 100, content: `<h2>Loyiani dunyoga qo'shish!</h2><p>Runserver o'rniga ishlab 80 chi portga asimiyatlar quyashini tahlilatish koidaligi!</p>` },
      { id: "dj29", title: "29-dars: Dockerization - Serverga uyga o'ragandek", duration: "50 min", xp: 110, content: `<h2>Barcha loyiha qismlarini Bitta Konteynerga joylash!</h2><p>Dockerfile yozing va compose orqali osongina deploy urivorish qismi tajribalari!</p>` },
      { id: "dj30", title: "30-dars: YAKUN. FULL-STACK DJANGO XODISASI!", duration: "60 min", xp: 250, content: `<h2>Tabriklaymiz yosh Muxandis!</h2><p>Endilikda Pythonni bilib Djangoda Web asosiylariniz qura oldiz, Bu ish bilan istalgan firmaga tayyorsiz. Olga!</p>` }
    ]
  },

  java: {
    title: "Java va OOP Asoslari",
    description: "Katta sanoat miqyosidagi loyihalar uchun Java dasturlash tili va to'liq OOP tamoyillari.",
    chapters: [
      { id: "jv1", title: "1-dars: Java nima va nega kerak?", duration: "10 min", xp: 10, content: `<h2>Dunyo tili</h2><p>Java dunyodagi eng ko'p ishlatiladigan tillardan biri. <b>Android ilovalar</b>, bank tizimlari, korporativ serverlar — barchasi Java da yozilgan!</p><p><b>Java ning kuchi:</b> "Write Once, Run Anywhere" — bir marta yoziladi, istalgan OS da ishlaydi!</p><pre><code class="language-java">// Birinchi Java dastur
public class Main {
    public static void main(String[] args) {
        System.out.println("Salom, Java!");
        System.out.println("Men istalgan OS da ishlayaman!");
    }
}</code></pre><blockquote class="info-quote">Java ni Google (Android), Amazon, Netflix, LinkedIn ishlatadi!</blockquote>` },
      { id: "jv2", title: "2-dars: JDK, JRE va JVM farqlari", duration: "15 min", xp: 15, content: `<h2>Java Virtual Machine</h2><p>Java kodi avval <b>.class</b> fayliga kompilyatsiya bo'ladi, keyin <b>JVM</b> uni istalgan operatsion tizimda ishga tushiradi.</p><p><b>JDK</b> = Development Kit (yozish + kompilyatsiya). <b>JRE</b> = Runtime (faqat ishga tushirish). <b>JVM</b> = Virtual Machine (baytcode tarjimon).</p><pre><code class="language-java">// Kompilyatsiya jarayoni:
// Main.java -> javac Main.java -> Main.class -> java Main

public class Main {
    public static void main(String[] args) {
        System.out.println("JVM meni ishga tushirdi!");
        System.out.println("Java versiya: " + System.getProperty("java.version"));
    }
}</code></pre>` },
      { id: "jv3", title: "3-dars: Hello World dasturi", duration: "15 min", xp: 20, content: `<h2>Birinchi dastur</h2><p>Java da har bir dastur <b>class</b> ichida yoziladi. <code>main</code> metodi dastur boshlanish nuqtasi.</p><pre><code class="language-java">public class Main {
    public static void main(String[] args) {
        // Ekranga chiqarish
        System.out.println("Salom Java!");
        
        // print vs println farqi
        System.out.print("Bu ");
        System.out.print("bir ");
        System.out.println("qatorda.");
        
        // Maxsus belgilar
        System.out.println("Tab:\tBu yerda");
        System.out.println("Yangi qator:\nPastda");
    }
}</code></pre><blockquote class="info-quote">println = print + line (yangi qatorga o'tadi), print = shu qatorda davom etadi</blockquote>` },
      { id: "jv4", title: "4-dars: O'zgaruvchilar va Ma'lumot Turlari", duration: "25 min", xp: 30, content: `<h2>int, double, String, boolean</h2><p>Java <b>statik tipli</b> til — har bir o'zgaruvchining turini oldindan ko'rsatish shart!</p><pre><code class="language-java">public class Main {
    public static void main(String[] args) {
        // Butun son
        int yosh = 20;
        // Kasr son
        double narx = 99.99;
        // Matn
        String ism = "Ali";
        // Haqiqat/Yolg'on
        boolean talaba = true;
        // Bitta belgi
        char baho = 'A';
        
        System.out.println("Ism: " + ism);
        System.out.println("Yoshi: " + yosh);
        System.out.println("Narxi: " + narx + " so'm");
        System.out.println("Talabami: " + talaba);
    }
}</code></pre><p><b>Muhim:</b> String katta harf bilan yoziladi (chunki u class), qolganlari kichik!</p>` },
      { id: "jv5", title: "5-dars: Operatorlar va Ifodalar", duration: "25 min", xp: 35, content: `<h2>Arifmetik va Mantiqiy operatorlar</h2><pre><code class="language-java">public class Main {
    public static void main(String[] args) {
        // Arifmetik
        int a = 15, b = 4;
        System.out.println("Qo'shish: " + (a + b));  // 19
        System.out.println("Bo'lish: " + (a / b));    // 3 (butun!)
        System.out.println("Qoldiq: " + (a % b));     // 3
        
        // Solishtirish
        System.out.println("a > b: " + (a > b));       // true
        System.out.println("a == b: " + (a == b));     // false
        
        // Mantiqiy
        boolean x = true, y = false;
        System.out.println("AND: " + (x && y));  // false
        System.out.println("OR: " + (x || y));   // true
        System.out.println("NOT: " + (!x));      // false
    }
}</code></pre>` },
      { id: "jv6", title: "6-dars: If/Else va Switch", duration: "30 min", xp: 40, content: `<h2>Shartli operatorlar</h2><pre><code class="language-java">public class Main {
    public static void main(String[] args) {
        int yosh = 20;
        
        // If/Else
        if (yosh >= 18) {
            System.out.println("Kattasiz, kirish mumkin");
        } else if (yosh >= 14) {
            System.out.println("O'smirsiiz");
        } else {
            System.out.println("Bolasiz");
        }
        
        // Switch
        int kun = 3;
        switch (kun) {
            case 1: System.out.println("Dushanba"); break;
            case 2: System.out.println("Seshanba"); break;
            case 3: System.out.println("Chorshanba"); break;
            default: System.out.println("Boshqa kun");
        }
    }
}</code></pre>` },
      { id: "jv7", title: "7-dars: For, While, Do-While tsikllari", duration: "35 min", xp: 50, content: `<h2>Takrorlash olami</h2><pre><code class="language-java">public class Main {
    public static void main(String[] args) {
        // For tsikli
        int yigindi = 0;
        for (int i = 1; i <= 100; i++) {
            yigindi += i;
        }
        System.out.println("1-100 yig'indi: " + yigindi);
        
        // While tsikli
        int son = 5;
        while (son > 0) {
            System.out.print(son + " ");
            son--;
        }
        System.out.println("Start!");
        
        // Do-While (kamida 1 marta ishlaydi)
        int x = 0;
        do {
            System.out.println("Bu kamida 1 marta chiqadi");
            x++;
        } while (x < 1);
    }
}</code></pre>` },
      { id: "jv8", title: "8-dars: Massivlar (Arrays)", duration: "30 min", xp: 45, content: `<h2>Bir nechta qiymatni saqlash</h2><pre><code class="language-java">public class Main {
    public static void main(String[] args) {
        // Massiv yaratish
        int[] sonlar = {10, 20, 30, 40, 50};
        
        // Elementga murojaat
        System.out.println("Birinchi: " + sonlar[0]);
        System.out.println("Oxirgi: " + sonlar[sonlar.length - 1]);
        
        // For-each bilan aylanish
        System.out.print("Hammasi: ");
        for (int s : sonlar) {
            System.out.print(s + " ");
        }
        
        // 2D massiv (matritsa)
        int[][] matritsa = {{1, 2}, {3, 4}};
        System.out.println("\nMatritsa[1][1]: " + matritsa[1][1]);
    }
}</code></pre>` },
      { id: "jv9", title: "9-dars: Metodlar (Funksiyalar)", duration: "35 min", xp: 55, content: `<h2>Kodni qayta ishlatish</h2><pre><code class="language-java">public class Main {
    // Return li metod
    static int qoshish(int a, int b) {
        return a + b;
    }
    
    // void metod (hech narsa qaytarmaydi)
    static void salom(String ism) {
        System.out.println("Salom, " + ism + "!");
    }
    
    // Overloading - bir nom, turli parametrlar
    static double qoshish(double a, double b) {
        return a + b;
    }
    
    public static void main(String[] args) {
        salom("Ali");
        System.out.println("3 + 5 = " + qoshish(3, 5));
        System.out.println("3.5 + 2.1 = " + qoshish(3.5, 2.1));
    }
}</code></pre><p><b>Overloading:</b> bir xil nomdagi metodlar turli parametrlar bilan ishlaydi!</p>` },
      { id: "jv10", title: "Masala #1: Kalkulyator dasturi", duration: "40 min", xp: 60, content: `<h2>Amaliyot: To'liq Kalkulyator</h2><pre><code class="language-java">public class Main {
    static double hisoblash(double a, double b, char amal) {
        switch (amal) {
            case '+': return a + b;
            case '-': return a - b;
            case '*': return a * b;
            case '/': 
                if (b == 0) {
                    System.out.println("Xato: 0 ga bo'lish!");
                    return 0;
                }
                return a / b;
            default:
                System.out.println("Noto'g'ri amal!");
                return 0;
        }
    }
    
    public static void main(String[] args) {
        System.out.println("10 + 5 = " + hisoblash(10, 5, '+'));
        System.out.println("10 / 3 = " + hisoblash(10, 3, '/'));
        System.out.println("10 / 0 = " + hisoblash(10, 0, '/'));
    }
}</code></pre>` },
      { id: "jv11", title: "11-dars: OOP nima? Sinf va Obyekt", duration: "40 min", xp: 70, content: `<h2>Ob'ektga Yo'naltirilgan Dasturlash</h2><p>Class = chizma (blueprint), Object = uyning o'zi. Class bir marta yoziladi, undan ko'p obyekt yaratiladi.</p><pre><code class="language-java">class Mashina {
    String nomi;
    int tezlik;
    
    void haydash() {
        System.out.println(nomi + " " + tezlik + " km/s tezlikda ketmoqda!");
    }
}

public class Main {
    public static void main(String[] args) {
        // Obyekt yaratish
        Mashina m1 = new Mashina();
        m1.nomi = "Tesla";
        m1.tezlik = 200;
        m1.haydash();
        
        Mashina m2 = new Mashina();
        m2.nomi = "BMW";
        m2.tezlik = 250;
        m2.haydash();
    }
}</code></pre>` },
      { id: "jv12", title: "12-dars: Konstruktor va this kalit so'zi", duration: "35 min", xp: 60, content: `<h2>Obyektni yaratish jarayoni</h2><p>Konstruktor — sinf yaratilganda avtomatik chaqiriladigan maxsus metod. <code>this</code> — o'z obyektiga ishora.</p><pre><code class="language-java">class Talaba {
    String ism;
    int yosh;
    
    // Konstruktor
    Talaba(String ism, int yosh) {
        this.ism = ism;    // this = shu obyekt
        this.yosh = yosh;
    }
    
    void info() {
        System.out.println(this.ism + ", " + this.yosh + " yoshda");
    }
}

public class Main {
    public static void main(String[] args) {
        Talaba t1 = new Talaba("Ali", 20);
        Talaba t2 = new Talaba("Guli", 22);
        t1.info();
        t2.info();
    }
}</code></pre>` },
      { id: "jv13", title: "13-dars: Inkapsulyatsiya (Encapsulation)", duration: "40 min", xp: 70, content: `<h2>Ma'lumotni himoyalash</h2><p><b>private</b> maydonlarga tashqaridan to'g'ridan-to'g'ri kirish bloklangan. Faqat <b>getter/setter</b> orqali!</p><pre><code class="language-java">class BankHisob {
    private double balans;  // Tashqaridan ko'rinmaydi!
    
    public BankHisob(double boshlangich) {
        this.balans = boshlangich;
    }
    
    // Getter
    public double getBalans() {
        return balans;
    }
    
    // Setter (tekshirish bilan)
    public void kiritish(double summa) {
        if (summa > 0) {
            balans += summa;
            System.out.println(summa + " kiritildi");
        } else {
            System.out.println("Manfiy summa kiritish mumkin emas!");
        }
    }
}

public class Main {
    public static void main(String[] args) {
        BankHisob h = new BankHisob(1000);
        h.kiritish(500);
        System.out.println("Balans: " + h.getBalans());
        // h.balans = 0; // XATO! private!
    }
}</code></pre>` },
      { id: "jv14", title: "14-dars: Meros olish (Inheritance)", duration: "45 min", xp: 80, content: `<h2>Ota-Bola munosabati</h2><p><code>extends</code> kalit so'zi bilan bir sinfdan boshqasiga xususiyatlarni meros qilib o'tkazish.</p><pre><code class="language-java">class Hayvon {
    String ism;
    void ovqatlanish() {
        System.out.println(ism + " ovqatlanyapti");
    }
}

class It extends Hayvon {
    void hurish() {
        System.out.println(ism + ": Vov-vov!");
    }
}

class Mushuk extends Hayvon {
    void miyovlash() {
        System.out.println(ism + ": Miyov!");
    }
}

public class Main {
    public static void main(String[] args) {
        It it = new It();
        it.ism = "Rex";
        it.ovqatlanish();  // Ota dan meros
        it.hurish();       // O'ziniki
        
        Mushuk m = new Mushuk();
        m.ism = "Murka";
        m.ovqatlanish();
        m.miyovlash();
    }
}</code></pre>` },
      { id: "jv15", title: "15-dars: Polimorfizm", duration: "45 min", xp: 85, content: `<h2>Ko'p shakllilik</h2><p>Bitta metod turli sinflarda <b>turlicha ishlashi</b> — method overriding. Ota tipidagi o'zgaruvchi bolani saqlaydi!</p><pre><code class="language-java">class Shakl {
    void chizish() {
        System.out.println("Shakl chizilmoqda...");
    }
}

class Doira extends Shakl {
    void chizish() {
        System.out.println("Doira: O chizildi");
    }
}

class Kvadrat extends Shakl {
    void chizish() {
        System.out.println("Kvadrat: [] chizildi");
    }
}

public class Main {
    public static void main(String[] args) {
        // Polimorfizm: Ota tipi, bola obyekti
        Shakl[] shakllar = {
            new Doira(),
            new Kvadrat(),
            new Shakl()
        };
        
        for (Shakl s : shakllar) {
            s.chizish();  // Har biri o'ziniki chaqiriladi!
        }
    }
}</code></pre>` },
      { id: "jv16", title: "16-dars: Abstrakt sinflar va Interfeyslar", duration: "45 min", xp: 80, content: `<h2>abstract class va interface</h2><p><b>Abstract</b> — to'liq bo'lmagan sinf, bolalar to'ldirishi shart. <b>Interface</b> — faqat metod nomlari, tanasi yo'q.</p><pre><code class="language-java">// Abstract class
abstract class Shakl {
    abstract double yuza();
    void info() {
        System.out.println("Yuza: " + yuza());
    }
}

// Interface
interface Chiziluvchi {
    void chizish();
}

class Doira extends Shakl implements Chiziluvchi {
    double r;
    Doira(double r) { this.r = r; }
    double yuza() { return 3.14 * r * r; }
    public void chizish() { System.out.println("O chizildi"); }
}

public class Main {
    public static void main(String[] args) {
        Doira d = new Doira(5);
        d.info();
        d.chizish();
    }
}</code></pre>` },
      { id: "jv17", title: "Masala #2: Hayvonlar Ierarxiyasi (OOP)", duration: "50 min", xp: 100, content: `<h2>Animal -> Dog, Cat</h2><pre><code class="language-java">abstract class Hayvon {
    String ism;
    Hayvon(String ism) { this.ism = ism; }
    abstract void ovoz();
    void ovqatlanish() {
        System.out.println(ism + " ovqatlanyapti");
    }
}

class It extends Hayvon {
    It(String ism) { super(ism); }
    void ovoz() { System.out.println(ism + ": Vov-vov!"); }
}

class Mushuk extends Hayvon {
    Mushuk(String ism) { super(ism); }
    void ovoz() { System.out.println(ism + ": Miyov!"); }
}

public class Main {
    public static void main(String[] args) {
        Hayvon[] ferma = { new It("Rex"), new Mushuk("Murka") };
        for (Hayvon h : ferma) {
            h.ovoz();
            h.ovqatlanish();
        }
    }
}</code></pre>` },
      { id: "jv18", title: "18-dars: String sinfi va metodlari", duration: "30 min", xp: 50, content: `<h2>Matn bilan ishlash</h2><pre><code class="language-java">public class Main {
    public static void main(String[] args) {
        String s = "Salom Dunyo!";
        System.out.println("Uzunlik: " + s.length());
        System.out.println("Katta: " + s.toUpperCase());
        System.out.println("Kichik: " + s.toLowerCase());
        System.out.println("Kesish: " + s.substring(6));
        System.out.println("Almashtir: " + s.replace("Dunyo", "Java"));
        System.out.println("Topish: " + s.contains("Salom"));
        
        // String solishtirish
        String a = "test";
        String b = "test";
        System.out.println("== :" + (a == b));
        System.out.println(".equals: " + a.equals(b));
    }
}</code></pre><blockquote class="info-quote">Stringlarni doim .equals() bilan solishtiring, == emas!</blockquote>` },
      { id: "jv19", title: "19-dars: ArrayList va Collections", duration: "40 min", xp: 70, content: `<h2>Dinamik massivlar</h2><p>Oddiy array hajmi o'zgarmaydi, lekin <b>ArrayList</b> ga istalgancha element qo'shiladi!</p><pre><code class="language-java">import java.util.ArrayList;
import java.util.Collections;

public class Main {
    public static void main(String[] args) {
        ArrayList<String> tillar = new ArrayList<>();
        tillar.add("Java");
        tillar.add("Python");
        tillar.add("Go");
        tillar.add("C++");
        
        System.out.println("Hajmi: " + tillar.size());
        System.out.println("Birinchi: " + tillar.get(0));
        
        // Saralash
        Collections.sort(tillar);
        System.out.println("Saralangan: " + tillar);
        
        // Olib tashlash
        tillar.remove("C++");
        System.out.println("Keyin: " + tillar);
    }
}</code></pre>` },
      { id: "jv20", title: "20-dars: HashMap va Key-Value tuzilmasi", duration: "40 min", xp: 75, content: `<h2>Lug'at tuzilmasi</h2><pre><code class="language-java">import java.util.HashMap;

public class Main {
    public static void main(String[] args) {
        HashMap<String, Integer> yoshlar = new HashMap<>();
        yoshlar.put("Ali", 20);
        yoshlar.put("Vali", 25);
        yoshlar.put("Guli", 22);
        
        System.out.println("Ali: " + yoshlar.get("Ali"));
        System.out.println("Hajmi: " + yoshlar.size());
        System.out.println("Bormi: " + yoshlar.containsKey("Vali"));
        
        // Aylanish
        for (String k : yoshlar.keySet()) {
            System.out.println(k + " -> " + yoshlar.get(k));
        }
    }
}</code></pre>` },
      { id: "jv21", title: "21-dars: Exception Handling (try-catch)", duration: "35 min", xp: 60, content: `<h2>Xatolarni boshqarish</h2><pre><code class="language-java">public class Main {
    public static void main(String[] args) {
        // try-catch-finally
        try {
            int[] arr = {1, 2, 3};
            System.out.println(arr[10]); // Xato!
        } catch (ArrayIndexOutOfBoundsException e) {
            System.out.println("Massiv chegarasidan chiqdi!");
        } catch (Exception e) {
            System.out.println("Boshqa xato: " + e.getMessage());
        } finally {
            System.out.println("Bu doim ishlaydi");
        }
        
        // O'z xatolarimiz
        try {
            int yosh = -5;
            if (yosh < 0) throw new Exception("Yosh manfiy!");
        } catch (Exception e) {
            System.out.println("Xato: " + e.getMessage());
        }
    }
}</code></pre>` },
      { id: "jv22", title: "22-dars: File I/O (Fayllar bilan ishlash)", duration: "40 min", xp: 70, content: `<h2>Faylni o'qish va yozish</h2><p>FileReader, BufferedReader va FileWriter sinflari orqali fayl operatsiyalari.</p>` },
      { id: "jv23", title: "23-dars: Static kalit so'zi", duration: "30 min", xp: 55, content: `<h2>Sinfga tegishli vs Ob'ektga tegishli</h2><p>static maydon va metodlar sinf darajasida ishlaydi, obyekt yaratish shart emas.</p>` },
      { id: "jv24", title: "24-dars: Generics (Umumiy tiplar)", duration: "45 min", xp: 80, content: `<h2>Tip xavfsizligi</h2><p>ArrayList&lt;String&gt; yoki &lt;T&gt; kalit bilan istalgan turni qabul qiluvchi sinflar yaratish.</p>` },
      { id: "jv25", title: "25-dars: Lambda ifodalar va Streams", duration: "50 min", xp: 100, content: `<h2>Zamonaviy Java (8+)</h2><p>Ro'yxatni filtrlash, map qilish va yig'ish — funksional uslubda qisqa kod yozish.</p>` },
      { id: "jv26", title: "26-dars: Multithreading asoslari", duration: "45 min", xp: 90, content: `<h2>Bir vaqtda ko'p ish</h2><p>Thread va Runnable orqali bir dastur ichida bir nechta jarayonni parallel bajarish.</p>` },
      { id: "jv27", title: "27-dars: JDBC - Bazaga ulanish", duration: "50 min", xp: 100, content: `<h2>Java + MySQL</h2><p>Connection, Statement, ResultSet orqali java dasturidan SQL so'rovlar yuborish.</p>` },
      { id: "jv28", title: "28-dars: Maven va Gradle loyiha boshqaruvi", duration: "40 min", xp: 80, content: `<h2>Dependency Management</h2><p>Kutubxonalarni avtomatik yuklab olish va loyihani professional tuzish.</p>` },
      { id: "jv29", title: "29-dars: Design Patterns (Singleton, Factory)", duration: "50 min", xp: 110, content: `<h2>Dasturlash naqshlari</h2><p>Professional dasturchalar qayta-qayta ishlatiladigan arxitektura yechimlarini o'rganish.</p>` },
      { id: "jv30", title: "30-dars: YAKUNIY LOYIHA: Bank tizimi simulyatsiyasi!", duration: "60 min", xp: 250, content: `<h2>Java OOP Professional</h2><p>Siz Java va OOP tamoyillarini to'liq o'zlashtirdingiz! Tabriklaymiz, endi katta loyihalarga tayyorsiz!</p>` }
    ]
  },

  golang: {
    title: "Go (Golang) Backend",
    description: "Yuqori tezlikka ega, concurrent backend tizimlarini qurish uchun Google'ning Go tili.",
    chapters: [
      { id: "go1", title: "1-dars: Go tili nima va nega tez?", duration: "10 min", xp: 10, content: `<h2>Google ning superkodi</h2><p>Go (Golang) 2009-yilda <b>Google</b> tomonidan yaratilgan. C tezligida, Python soddaligida ishlaydi. Docker, Kubernetes, Terraform — barchasi Go da yozilgan!</p><pre><code class="language-go">package main

import "fmt"

func main() {
    fmt.Println("Salom, Go!")
    fmt.Println("Men C tezligida ishlayaman!")
    fmt.Println("Lekin Python dek sodda yozilaman!")
}</code></pre><blockquote class="info-quote">Go ni Google, Uber, Twitch, Docker, Cloudflare ishlatadi!</blockquote>` },
      { id: "go2", title: "2-dars: Go o'rnatish va GOPATH", duration: "15 min", xp: 15, content: `<h2>Muhitni sozlash</h2><p>Go kompilyatori <b>go.dev</b> dan yuklanadi. Muhit o'zgaruvchilari:</p><pre><code class="language-go">// Terminaldagi buyruqlar:
// go version       - versiyani tekshirish
// go env GOPATH    - ish papkasi
// go env GOROOT    - Go o'rnatilgan joy

package main
import "fmt"
import "runtime"

func main() {
    fmt.Println("Go versiyasi:", runtime.Version())
    fmt.Println("OS:", runtime.GOOS)
    fmt.Println("Arxitektura:", runtime.GOARCH)
}</code></pre>` },
      { id: "go3", title: "3-dars: Hello World va fmt paketi", duration: "15 min", xp: 20, content: `<h2>Birinchi Go dastur</h2><p><code>fmt</code> paketi — Go dagi asosiy chop etish vositasi. Printf, Println, Sprintf metodlari mavjud.</p><pre><code class="language-go">package main
import "fmt"

func main() {
    // Oddiy chop etish
    fmt.Println("Salom Go!")
    
    // Formatlangan chop etish
    ism := "Ali"
    yosh := 20
    fmt.Printf("Ism: %s, Yosh: %d\n", ism, yosh)
    
    // Sprintf - satrga saqlash
    natija := fmt.Sprintf("%s %d yoshda", ism, yosh)
    fmt.Println(natija)
}</code></pre><blockquote class="info-quote">%s = string, %d = int, %f = float, %v = har qanday tip, %T = tip nomi</blockquote>` },
      { id: "go4", title: "4-dars: O'zgaruvchilar va Tiplar", duration: "25 min", xp: 30, content: `<h2>var vs := (qisqa e'lon)</h2><p>Go da o'zgaruvchilarni ikki usulda e'lon qilish mumkin. <b>:=</b> faqat funksiya ichida ishlaydi!</p><pre><code class="language-go">package main
import "fmt"

func main() {
    // Uzun usul
    var ism string = "Ali"
    var yosh int = 20
    
    // Qisqa usul (:=)
    narx := 99.99        // float64
    talaba := true       // bool
    
    fmt.Println("Ism:", ism)
    fmt.Println("Yosh:", yosh)
    fmt.Printf("Narx: %.2f\n", narx)
    fmt.Println("Talaba:", talaba)
    
    // Tip tekshirish
    fmt.Printf("narx tipi: %T\n", narx)
    
    // Konstanta (o'zgarmaydi)
    const PI = 3.14159
    fmt.Println("PI:", PI)
}</code></pre>` },
      { id: "go5", title: "5-dars: If/Else va Switch", duration: "25 min", xp: 35, content: `<h2>Shartli operatorlar</h2><p>Go dagi switch juda kuchli — <b>break yozish shart emas</b> va o'zgaruvchisiz ham ishlaydi!</p><pre><code class="language-go">package main
import "fmt"

func main() {
    yosh := 20
    
    // If/Else (qavssiz!)
    if yosh >= 18 {
        fmt.Println("Kattasiz")
    } else if yosh >= 14 {
        fmt.Println("O'smir")
    } else {
        fmt.Println("Bola")
    }
    
    // Switch (break kerak emas!)
    kun := "seshanba"
    switch kun {
    case "dushanba":
        fmt.Println("Hafta boshi")
    case "seshanba", "chorshanba":
        fmt.Println("Hafta o'rtasi")
    default:
        fmt.Println("Boshqa kun")
    }
}</code></pre>` },
      { id: "go6", title: "6-dars: For tsikli (yagona tsikl!)", duration: "30 min", xp: 40, content: `<h2>Go da faqat for bor — lekin u hammani qiladi!</h2><pre><code class="language-go">package main
import "fmt"

func main() {
    // Klassik for
    for i := 1; i <= 5; i++ {
        fmt.Print(i, " ")
    }
    fmt.Println()
    
    // While o'rniga for
    son := 10
    for son > 0 {
        son -= 3
    }
    fmt.Println("Qoldi:", son)
    
    // Range bilan massivni aylantirish
    mevalar := []string{"olma", "nok", "uzum"}
    for i, m := range mevalar {
        fmt.Printf("%d: %s\n", i, m)
    }
}</code></pre>` },
      { id: "go7", title: "7-dars: Funksiyalar va ko'p qiymat qaytarish", duration: "35 min", xp: 50, content: `<h2>Multiple return values</h2><p>Go funksiyalari <b>bir vaqtda ikki yoki undan ko'p qiymat</b> qaytara oladi — boshqa tillarda bunday kam uchraydi!</p><pre><code class="language-go">package main
import (
    "fmt"
    "errors"
)

// Ikki qiymat qaytaruvchi funksiya
func bolish(a, b float64) (float64, error) {
    if b == 0 {
        return 0, errors.New("0 ga bo'lish mumkin emas!")
    }
    return a / b, nil
}

func main() {
    natija, err := bolish(10, 3)
    if err != nil {
        fmt.Println("Xato:", err)
    } else {
        fmt.Printf("10 / 3 = %.2f\n", natija)
    }
    
    // Xato holati
    _, err2 := bolish(10, 0)
    if err2 != nil {
        fmt.Println("Xato:", err2)
    }
}</code></pre>` },
      { id: "go8", title: "8-dars: Slice va Array farqlari", duration: "30 min", xp: 45, content: `<h2>Dinamik ro'yxatlar</h2><p>Array hajmi o'zgarmaydi, lekin <b>Slice</b> — Go dagi eng ko'p ishlatiladigan dinamik tuzilma.</p><pre><code class="language-go">package main
import "fmt"

func main() {
    // Array (o'zgarmas hajm)
    var arr [3]int = [3]int{1, 2, 3}
    fmt.Println("Array:", arr)
    
    // Slice (dinamik!)
    slice := []int{10, 20, 30}
    slice = append(slice, 40, 50)
    fmt.Println("Slice:", slice)
    fmt.Println("Uzunlik:", len(slice))
    fmt.Println("Sig'im:", cap(slice))
    
    // Slice kesish
    fmt.Println("[1:3]:", slice[1:3])
    
    // make bilan yaratish
    s2 := make([]string, 0, 5)
    s2 = append(s2, "Go", "Java")
    fmt.Println("s2:", s2)
}</code></pre>` },
      { id: "go9", title: "9-dars: Map (Xarita) tuzilmasi", duration: "30 min", xp: 45, content: `<h2>Key-Value saqlash</h2><p><b>map</b> — Go dagi lug'at tuzilmasi. Kalit va qiymat juftlari bilan ishlaydi.</p><pre><code class="language-go">package main
import "fmt"

func main() {
    // Map yaratish
    yoshlar := map[string]int{
        "Ali":  20,
        "Vali": 25,
        "Guli": 22,
    }
    fmt.Println("Yoshlar:", yoshlar)
    fmt.Println("Ali yoshi:", yoshlar["Ali"])
    
    // Yangi element
    yoshlar["Sami"] = 30
    
    // Mavjudligini tekshirish
    yosh, bor := yoshlar["Nomalum"]
    if bor {
        fmt.Println("Topildi:", yosh)
    } else {
        fmt.Println("Bu kishi yo'q!")
    }
    
    // O'chirish
    delete(yoshlar, "Vali")
    fmt.Println("O'chirgandan keyin:", yoshlar)
}</code></pre>` },
      { id: "go10", title: "Masala #1: CLI Kalkulyator", duration: "35 min", xp: 60, content: `<h2>Amaliyot: Go da Kalkulyator</h2><pre><code class="language-go">package main
import "fmt"

func hisoblash(a, b float64, amal string) float64 {
    switch amal {
    case "+":
        return a + b
    case "-":
        return a - b
    case "*":
        return a * b
    case "/":
        if b == 0 {
            fmt.Println("Xato: 0 ga bo'lish!")
            return 0
        }
        return a / b
    default:
        fmt.Println("Noto'g'ri amal")
        return 0
    }
}

func main() {
    fmt.Printf("10 + 5 = %.0f\n", hisoblash(10, 5, "+"))
    fmt.Printf("10 / 3 = %.2f\n", hisoblash(10, 3, "/"))
    fmt.Printf("7 * 8 = %.0f\n", hisoblash(7, 8, "*"))
}</code></pre>` },
      { id: "go11", title: "11-dars: Struct (Tuzilma) — Go dagi sinf", duration: "40 min", xp: 70, content: `<h2>OOP o'rniga Struct</h2><p>Go da class yo'q, lekin <b>struct + methods</b> bilan xuddi shu ishni qilish mumkin.</p><pre><code class="language-go">package main
import "fmt"

type Talaba struct {
    Ism  string
    Yosh int
    GPA  float64
}

func main() {
    // Struct yaratish
    t1 := Talaba{Ism: "Ali", Yosh: 20, GPA: 3.8}
    t2 := Talaba{"Guli", 22, 3.5}
    
    fmt.Println(t1.Ism, t1.GPA)
    fmt.Println(t2)
    
    // Pointer bilan
    t1.Yosh = 21
    fmt.Printf("%s endi %d yoshda\n", t1.Ism, t1.Yosh)
}</code></pre>` },
      { id: "go12", title: "12-dars: Metodlar va Receiver", duration: "35 min", xp: 60, content: `<h2>Structga metod biriktirish</h2><p>Go da metod = oddiy funksiya + receiver. Receiver structga metodni "biriktiradi".</p><pre><code class="language-go">package main
import "fmt"

type Doira struct {
    Radius float64
}

// Metod (value receiver)
func (d Doira) Yuza() float64 {
    return 3.14 * d.Radius * d.Radius
}

// Metod (pointer receiver - o'zgartira oladi)
func (d *Doira) Kattalashtir(k float64) {
    d.Radius *= k
}

func main() {
    d := Doira{Radius: 5}
    fmt.Printf("Yuza: %.2f\n", d.Yuza())
    
    d.Kattalashtir(2)
    fmt.Printf("Yangi radius: %.0f\n", d.Radius)
    fmt.Printf("Yangi yuza: %.2f\n", d.Yuza())
}</code></pre>` },
      { id: "go13", title: "13-dars: Interface (Shartnoma)", duration: "45 min", xp: 80, content: `<h2>Implicit interface</h2><p>Go da interfeys <b>avtomatik</b> amalga oshiriladi — <code>implements</code> kalit so'zi yo'q! Metod nomlari mos kelsa, bas!</p><pre><code class="language-go">package main
import "fmt"

// Interface
type Shakl interface {
    Yuza() float64
}

type Kvadrat struct { Tomon float64 }
type Doira struct { Radius float64 }

// Kvadrat Shakl ni amalga oshiradi
func (k Kvadrat) Yuza() float64 {
    return k.Tomon * k.Tomon
}

// Doira ham Shakl ni amalga oshiradi
func (d Doira) Yuza() float64 {
    return 3.14 * d.Radius * d.Radius
}

func chop(s Shakl) {
    fmt.Printf("Yuza: %.2f\n", s.Yuza())
}

func main() {
    chop(Kvadrat{5})
    chop(Doira{3})
}</code></pre>` },
      { id: "go14", title: "14-dars: Error Handling (Xatolarni boshqarish)", duration: "35 min", xp: 65, content: `<h2>if err != nil</h2><p>Go da try-catch yo'q. O'rniga har bir funksiya <b>error</b> qaytaradi va tekshiriladi.</p><pre><code class="language-go">package main
import (
    "fmt"
    "errors"
    "strconv"
)

func yoshTekshir(s string) (int, error) {
    yosh, err := strconv.Atoi(s)
    if err != nil {
        return 0, errors.New("raqam emas: " + s)
    }
    if yosh < 0 || yosh > 150 {
        return 0, errors.New("mantiqsiz yosh")
    }
    return yosh, nil
}

func main() {
    // Muvaffaqiyatli
    yosh, err := yoshTekshir("25")
    if err != nil {
        fmt.Println("Xato:", err)
    } else {
        fmt.Println("Yosh:", yosh)
    }
    
    // Xato holat
    _, err2 := yoshTekshir("abc")
    if err2 != nil {
        fmt.Println("Xato:", err2)
    }
}</code></pre>` },
      { id: "go15", title: "15-dars: Goroutine — Yengil iplar!", duration: "50 min", xp: 100, content: `<h2>Concurrency asosi</h2><p><code>go</code> kalit so'zi bilan yangi goroutine ishga tushadi. Minglab iplarni bir vaqtda yurgizish mumkin!</p><pre><code class="language-go">package main
import (
    "fmt"
    "time"
)

func salom(ism string) {
    for i := 0; i < 3; i++ {
        fmt.Println(ism, "ishlayapti...")
        time.Sleep(100 * time.Millisecond)
    }
}

func main() {
    // Oddiy goroutine
    go salom("Ali")    // Parallel!
    go salom("Vali")   // Parallel!
    
    // Asosiy goroutine kutadi
    salom("Main")
    
    fmt.Println("Tugadi!")
}</code></pre><blockquote class="info-quote">Goroutine = OS thread emas! 1 MB emas, atigi 2KB xotira ishlatadi. Millionlabini ishga tushirish mumkin!</blockquote>` },
      { id: "go16", title: "16-dars: Channel (Kanal) — Goroutinelar aloqasi", duration: "50 min", xp: 100, content: `<h2>Ma'lumot almashish</h2><p>ch := make(chan int) — goroutinalar orasida xavfsiz ma'lumot uzatish kanali.</p>` },
      { id: "go17", title: "17-dars: Select va Buffered Channels", duration: "45 min", xp: 90, content: `<h2>Ko'p kanal boshqaruvi</h2><p>select operatori bir vaqtda bir nechta kanaldan ma'lumot kutishga imkon beradi.</p>` },
      { id: "go18", title: "Masala #2: Concurrent Web Scraper", duration: "50 min", xp: 110, content: `<h2>Amaliyot</h2><p>10 ta saytni bir vaqtda goroutinalar orqali tekshiruvchi dastur yozamiz.</p>` },
      { id: "go19", title: "19-dars: Paketlar va Modullar (go mod)", duration: "35 min", xp: 60, content: `<h2>Loyiha tuzilmasi</h2><p>go mod init, go.sum — Go loyihasini professional tuzish va paketlarni boshqarish.</p>` },
      { id: "go20", title: "20-dars: net/http — Web Server yaratish!", duration: "45 min", xp: 90, content: `<h2>5 qatorda server</h2><p>Go da hech qanday frameworksiz to'liq ishlaydigan HTTP server yozish mumkin!</p>` },
      { id: "go21", title: "21-dars: REST API yaratish (Routing)", duration: "50 min", xp: 100, content: `<h2>GET, POST, PUT, DELETE</h2><p>Gorilla/mux yoki chi router yordamida professional API endpointlarini yaratish.</p>` },
      { id: "go22", title: "22-dars: JSON bilan ishlash", duration: "35 min", xp: 65, content: `<h2>encoding/json paketi</h2><p>Struct taglar orqali Go obyektlarini JSON ga va JSON ni Go obyektlariga o'girish.</p>` },
      { id: "go23", title: "23-dars: Middleware tushunchasi", duration: "40 min", xp: 75, content: `<h2>So'rovlarni filtrlash</h2><p>Logging, Auth tekshiruvi va CORS — HTTP handlerlar orasiga qo'yiladigan qatlamlar.</p>` },
      { id: "go24", title: "24-dars: Database (SQL) ulanishi", duration: "50 min", xp: 100, content: `<h2>database/sql paketi</h2><p>PostgreSQL ga ulanish, Query va Exec operatsiyalari bilan CRUD amallar.</p>` },
      { id: "go25", title: "25-dars: GORM — Go ORM kutubxonasi", duration: "45 min", xp: 90, content: `<h2>Avtomatik migratsiya</h2><p>GORM yordamida struct yaratib, jadval avtomatik tuzish va boshqarish.</p>` },
      { id: "go26", title: "26-dars: JWT Authentication", duration: "50 min", xp: 110, content: `<h2>Tokenlar bilan autentifikatsiya</h2><p>Foydalanuvchi login bo'lganda JWT token berish va har so'rovda tekshirish.</p>` },
      { id: "go27", title: "27-dars: Unit Testing va Benchmark", duration: "40 min", xp: 80, content: `<h2>testing paketi</h2><p>Go da testlar _test.go fayllariga yoziladi. go test buyrug'i bilan avtomatik ishlaydi.</p>` },
      { id: "go28", title: "28-dars: Docker bilan Go ilovasini konteynerlashtirish", duration: "45 min", xp: 90, content: `<h2>Multi-stage build</h2><p>Go binary faylini minimal Alpine konteynerida ishga tushirish — hajmi atigi 10MB!</p>` },
      { id: "go29", title: "29-dars: gRPC va Microservice arxitekturasi", duration: "55 min", xp: 120, content: `<h2>Tezkor servislar aloqasi</h2><p>REST o'rniga protobuf formatidagi gRPC orqali serverlar orasida ko'p marta tezroq muloqot.</p>` },
      { id: "go30", title: "30-dars: YAKUNIY LOYIHA: Go Backend API!", duration: "60 min", xp: 250, content: `<h2>Full Backend Developer</h2><p>Siz Go tilini noldan to professional darajagacha o'rgandingiz! Docker, API, Concurrency — hammasi tayyor. Tabriklaymiz!</p>` }
    ]
  }
};
