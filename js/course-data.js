const courseData = {
  python: {
    id: "python",
    title: "Python Dasturlash Asoslari",
    badge: "Bepul",
    level: "🟢 Boshlang'ich",
    description: "Noldan Python dasturlash tilini o'rganing. O'zgaruvchilar, sikllar, funksiyalar va amaliy loyihalar.",
    stats: { lessons: 36, duration: "8 soat", enrolled: 450 },
    icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><polyline points="16 13 8 13 8 17 16 17 16 13"></polyline></svg>`,
    color: "var(--accent-green)",
    modules: [
      {
        id: "m1",
        title: "1. Python'ga Kirish va Asoslar",
        lessons: [
          {
            id: "py-1",
            title: "Python haqida tushuncha",
            content: `
              <h2>Python nima?</h2>
              <p>O'zbekistonda va butun dunyoda eng tez o'sayotgan tillardan biri bo'lgan <b>Python</b> — bu yuqori darajadagi, obyektga yo'naltirilgan va interpretatsiya qilinadigan dasturlash tilidir.</p>
              <p>Kiberxavfsizlikda asosan skriptlar yozish, portlarni skanerlash, tarmoq zaifliklarini avtomatlashtirilgan tarzda qidiruvchi utilitalar tuzish (masalan `+`Nmap`+` va `+`Scapy`+` kutubxonalari) uchun keng qo'llaniladi.</p>
              <br>
              <div class="cyber-alert alert-info">
                <strong>💡 Fakt:</strong> Instagram, Spotify va Netflix backendlari asosan Python'da yaratilgan. Hakerlik olamida esa har 3 ta mashhur vositadan bittasi aynan shu tilda yoziladi.
              </div>
            `,
            type: "read",
            quiz: {
              type: "multiple_choice",
              question: "Python odatda qanday maqsadlarda eng ko'p ishlatiladi?",
              options: [
                "Faqatgina Windows dasturlarini yaratishda",
                "Sun'iy intellekt, Data Science va Kiberxavfsizlik avtomatizatsiyasida",
                "Faqat veb-saytlarning front-end qismini yozishda",
                "O'yin grafikasini chizishda"
              ],
              correctAnswer: 1
            }
          },
          {
            id: "py-2",
            title: "O'zgaruvchilar va Ma'lumot turlari",
            content: `
              <h2>O'zgaruvchi (Variable) nima?</h2>
              <p>O'zgaruvchi bu axborot saqlovchi "quti". Biz ma'lumotni kompyuter xotirasiga vaqtincha saqlab qo'yish uchun xizmat qiladi.</p>
              
              <pre class="code-block" data-lang="python"><code># Bu butun son (Integer)
yosh = 25

# Bu matn (String)
ism = "HakerUz"

# Bu mantiqiy tip (Boolean)
haker_mi = True

print(ism, "haqiqiy haker:", haker_mi)</code></pre>
            
              <h3>Ma'lumotlar turlari (Data Types):</h3>
              <ul>
                <li><strong>int</strong> (Integer) - butun sonlar: 5, -10, 2026.</li>
                <li><strong>float</strong> (Float) - o'nlik sonlar: 3.14, -0.5.</li>
                <li><strong>str</strong> (String) - matnlar: "Salom", 'CyberEdu'.</li>
                <li><strong>bool</strong> (Boolean) - Mantiqiy: True (rost), False (yolg'on).</li>
              </ul>
            `,
            type: "code",
            quiz: {
              type: "flag",
              question: "Quyidagi shart bo'yicha flagni toping: Agar 'yosh=18' bo'lsa, bu o'zgaruvchining tipi qanday nomlanadi? (Inglizcha, kichik harflar bilan yozing)",
              correctAnswer: "int"
            }
          }
        ]
      },
      {
        id: "m2",
        title: "2. Boshqaruv Konstruksiyalari (If/Else)",
        lessons: [
          {
            id: "py-3",
            title: "If va Else operatorlari",
            content: `
              <h2>Mantiqiy ifodalar: if, elif, else</h2>
              <p>Dasturimiz ma'lum bir qaror qabul qilishi uchun biz <b>if</b> (agar) shartlaridan foydalanamiz.</p>
              
              <pre class="code-block" data-lang="python"><code>parol = input("Parolni kiriting: ")

if parol == "cyber2026":
    print("Tizimga kirishga ruxsat!")
elif parol == "admin":
    print("Admin parolini qaytatdan tering!")
else:
    print("XATO: Ruxsat etilmagan kishi!")</code></pre>

              <p>Parolni tekshirish ham kiberxavfsizlik amaliyotining ilk tushunchasi. Xakerlar Brute-force qilib, aynan mana shu <code>if</code> kodlarini aldashga urinishadi.</p>
            `,
            type: "read",
            quiz: {
              type: "multiple_choice",
              question: "Qaysi blok shart xato bo'lgandagina ishga tushadi?",
              options: [
                "if",
                "elif",
                "else",
                "for"
              ],
              correctAnswer: 2
            }
          }
        ]
      }
    ]
  },

  kalilinux: {
    id: "kalilinux",
    title: "Kali Linux Qo'llanmasi",
    badge: "Ommabop",
    level: "🔵 O'rta",
    description: "Kiberxavfsizlik mutaxassislari uchun maxsus operatsion tizim (OS). Terminallar, tarmoq skannerlari va hack-asboblar.",
    stats: { lessons: 36, duration: "12 soat", enrolled: 290 },
    icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="4 17 10 11 4 5"></polyline><line x1="12" y1="19" x2="20" y2="19"></line></svg>`,
    color: "var(--accent-purple)",
    modules: [
      {
        id: "kl-m1",
        title: "1. Tizim Asoslari va Terminal",
        lessons: [
          {
            id: "kl-1",
            title: "Kali Linux arxitekturasi",
            content: `
              <h2>Kali Linux - nima va u qanday ishlaydi?</h2>
              <p>Kali Linux — bu Debian-ga asoslangan Linux distributivi bo'lib, axborot xavfsizligini ta'minlash va penetratsion test (Penetration Testing) o'tkazish uchun mo'ljallangan.</p>
              <p>Unda 600+ bepul kiberxavfsizlik vositalari (Nmap, Wireshark, Metasploit) oldindan o'rnatilgan keladi.</p>
              
              <div class="cyber-alert alert-warning">
                <strong>⚠️ Diqqat!</strong> Kali Linux'da ehtiyotsizlik bilan tarmoq skanerlash ishlari haqiqiy hayotda serverlar uchun xavf tug'dirishi mumkin. Har doim o'z kompyuterlaringiz ustida mashq qiling.
              </div>
            `,
            type: "read",
            quiz: {
              type: "multiple_choice",
              question: "Kali Linux qaysi tizim oilasiga tegishli?",
              options: [
                "Windows",
                "MacOS",
                "Debian (Linux)",
                "RedHat"
              ],
              correctAnswer: 2
            }
          },
          {
            id: "kl-2",
            title: "Eng muhim Terminal buyruqlari",
            content: `
              <h2>Terminal sirlari</h2>
              <p>Haqiqiy haker hamma ishni sichqoncha bilan emas, qora oyna - Terminalda bajaradi.</p>
              <ul>
                <li><code>ls</code> - Fayllarni ro'yxatda ko'rsatadi.</li>
                <li><code>cd</code> - Papkaga kirish (Change Directory).</li>
                <li><code>pwd</code> - Hozirgi kunda turgan papkangiz manzilini beradi.</li>
                <li><code>mkdir secret</code> - "secret" degan papka ochadi.</li>
              </ul>
              
              <pre class="code-block" data-lang="bash"><code># Root huquqiga o'tish
sudo su

# Tizimni yangilash
apt get update && apt get upgrade</code></pre>
            `,
            type: "read",
            quiz: {
              type: "flag",
              question: "Aytaylik siz `/home/user` papkasidasiz. `/home` ga bitta papka orqaga qaytish uchun terminalga aynan qanday buyruq kiritasiz? (Flag)",
              correctAnswer: "cd .."
            }
          }
        ]
      }
    ]
  },

  "cyber-warfare": {
    id: "cyber-warfare",
    title: "Advanced Cyber Defense & SOC",
    badge: "PRO 👑",
    level: "🔴 Advanced",
    is_premium: true,
    description: "SANS Institute va OSCP standartlari asosida. Zero-Trust Architecture, MITRE ATT&CK va korporativ himoya tizimlari.",
    stats: { lessons: 45, duration: "40 soat", enrolled: 120 },
    icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path><path d="M12 8v4"></path><path d="M12 16h.01"></path></svg>`,
    color: "var(--accent-red)",
    modules: [
      {
        id: "cw-m1",
        title: "1. The Threat Landscape & MITRE ATT&CK",
        lessons: [
          {
            id: "cw-1",
            title: "Advanced Persistent Threats (APT)",
            content: `
              <h2>Davlat darajasidagi hujumlar (APT)</h2>
              <p>Haqiqiy xakerlar yakkaxon ishlamaydi. Ular APT guruhlarida yillab bitta tizim ichida sezilmasdan yashaydi.</p>
              <h3>MITRE ATT&CK Framework</h3>
              <p>Bu hujumchilarning taktikalari (Tactics) va texnikalarini (Techniques) tasniflovchi global bazadir. Barcha kiber mudofaa markazlari (SOC) aynan shunga tayanadi.</p>
              <pre class="code-block" data-lang="bash"><code># SOC da shubhali jarayonni tekshirish (Linux)
ps -aux | awk '{print $11}' | grep "kworker"</code></pre>
            `,
            type: "read",
            quiz: {
              type: "multiple_choice",
              question: "MITRE ATT&CK matritsasi qanday maqsadda ishlatiladi?",
              options: [
                "Faqat Windows tizimlarini yangilash uchun",
                "Xakerlik hujumlarini tasniflash va himoya strategiyalarini yaratish uchun",
                "Kompaniya xodimlarini boshqarish uchun",
                "Tizim tezligini oshirish uchun"
              ],
              correctAnswer: 1
            }
          },
          {
            id: "cw-2",
            title: "Zero-Trust Architecture (ZTNA)",
            content: `
              <h2>Hech kimga ishonma falsafasi</h2>
              <p>Korporativ tarmoqning ichida turgan kompyuter ham "tashqi va dushman" hisoblanishi kerak. Bu VPN larga nisbatan kuchliroq arxitektura bo'lib, har bir mikro-servis o'zining mustaqil qulfiga (Authentication) ega bo'ladi.</p>
              <pre class="code-block" data-lang="yaml"><code># Istio Service Mesh da Strict mTLS sozlamasi
apiVersion: security.istio.io/v1beta1
kind: PeerAuthentication
metadata:
  name: default
  namespace: default
spec:
  mtls:
    mode: STRICT</code></pre>
            `,
            type: "code",
            quiz: {
              type: "flag",
              question: "ZTA (Zero Trust Architecture) da asosiy shior nima? Kichik harflarda lotincha yozing: (never ____, always ____)",
              correctAnswer: "never trust, always verify"
            }
          }
        ]
      },
      {
        id: "cw-m2",
        title: "2. SOC & Reverse Engineering",
        lessons: [
          {
            id: "cw-3",
            title: "Malware Analysis Basics",
            content: `
              <h2>Zararli Kodlarni Qismlarga Ajratish</h2>
              <p>Qanday qilib yopiq dasturlarning ichidagi mantig'ini (Assembly tiliga o'girib) ko'rish mumkin? Bunga Ghidra yoki IDA Pro kabi vositalar ishlatiladi.</p>
              <div class="cyber-alert alert-warning">
                <strong>⚠️ Diqqat!</strong> Malware tahlilni HEC QACHON o'z shaxsiy kompyuteringizda qilmang! Har doim Sandbox (Virtual Mashina) dan foydalaning.
              </div>
            `,
            type: "read",
            quiz: {
              type: "flag",
              question: "NSA tomonidan ishlab chiqilgan mashhur bepul Reverse Engineering vositasi nima?",
              correctAnswer: "Ghidra"
            }
          }
        ]
      }
    ]
  },

  "ai-mlops": {
    id: "ai-mlops",
    title: "Applied AI & MLOps",
    badge: "PRO 👑",
    level: "🟣 Advanced",
    is_premium: true,
    description: "Stanford va DeepLearning.AI arxitekturalari. Neyron tarmoqlari, LLM yaratish va ularni himoyalash.",
    stats: { lessons: 50, duration: "55 soat", enrolled: 85 },
    icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2a10 10 0 1 0 10 10H12V2z"></path><path d="M12 12 2.1 7.1"></path><path d="M12 12l9.9 4.9"></path></svg>`,
    color: "var(--accent-purple)",
    modules: [
      {
        id: "ai-m1",
        title: "1. Neyron Tarmoqlari Matematikasi",
        lessons: [
          {
            id: "ai-1",
            title: "Gradient Descent va Backpropagation",
            content: `
              <h2>Neyron tarmoq qanday o'rganadi?</h2>
              <p>Model o'zining "xatosi"ni (Loss) hisoblab, uni kamaytirish uchun orqaga qaytadi (Backpropagation). Bu PyTorch da avtomatik amalga oshadi (<code>loss.backward()</code>).</p>
              <pre class="code-block" data-lang="python"><code>import torch

# Oddiy xato hisoblash va gradient
x = torch.tensor(2.0, requires_grad=True)
y = x ** 2
y.backward()

print("x ning gradienti:", x.grad) # 4.0</code></pre>
            `,
            type: "code",
            quiz: {
              type: "multiple_choice",
              question: "Neyron tarmoqlarda 'Loss' funksiyasi nima vazifani bajaradi?",
              options: [
                "Tarmoqning o'rganish tezligini oshiradi",
                "Kompyuter xotirasini bo'shatadi",
                "Model bashorati haqiqatdan qanchalik xato ekanini o'lchaydi",
                "Datasetlarni tozalashda ishlatiladi"
              ],
              correctAnswer: 2
            }
          }
        ]
      },
      {
        id: "ai-m2",
        title: "2. Large Language Models (LLM)",
        lessons: [
          {
            id: "ai-2",
            title: "Retrieval-Augmented Generation (RAG)",
            content: `
              <h2>Kompaniyaning shaxsiy AIsi</h2>
              <p>ChatGPT barcha narsani bilishi mumkin, lekin sizning kompaniyangiz maxfiy hujjatlarini bilmaydi. RAG - bu o'sha hujjatlarni vektor bazaga aylantirib, faqat shular asosida javob beradigan AI tizimidir.</p>
              <pre class="code-block" data-lang="python"><code>from langchain_community.document_loaders import TextLoader
from langchain_chroma import Chroma

loader = TextLoader("maxfiy_hujjat.txt")
docs = loader.load()
# docs ni vektorga o'girib ChromaDB da saqlaymiz...</code></pre>
            `,
            type: "code",
            quiz: {
              type: "flag",
              question: "Matnni kompyuter tushunadigan raqamli ko'rinishga qanday ataladi? (Embedding yoki Array?)",
              correctAnswer: "Embedding"
            }
          }
        ]
      }
    ]
  },

  "enterprise-fullstack": {
    id: "enterprise-fullstack",
    title: "Distributed Systems & Full-Stack",
    badge: "PRO 👑",
    level: "🔵 Advanced",
    is_premium: true,
    description: "AWS va GCP standartlari. Highload arxitektura, Microservices, va DevSecOps (Docker/Kubernetes).",
    stats: { lessons: 60, duration: "60 soat", enrolled: 150 },
    icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="8" rx="2" ry="2"></rect><rect x="2" y="14" width="20" height="8" rx="2" ry="2"></rect><line x1="6" y1="6" x2="6.01" y2="6"></line><line x1="6" y1="18" x2="6.01" y2="18"></line></svg>`,
    color: "var(--accent-blue)",
    modules: [
      {
        id: "fs-m1",
        title: "1. Cloud Native va Kubernetes",
        lessons: [
          {
            id: "fs-1",
            title: "Microservices Dockerization",
            content: `
              <h2>Monolitdan Microservice ga</h2>
              <p>Saytingizni millionlab foydalanuvchilar qulata olmasligi uchun kodlaringiz yagona serverda emas, minglab konteynerlarda (Docker) klasterlarga bo'linishi kerak (Kubernetes).</p>
              <pre class="code-block" data-lang="docker"><code># Minimal Dockerfile for FastAPI
FROM python:3.10-slim
WORKDIR /app
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt
COPY . .
CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "80"]</code></pre>
            `,
            type: "code",
            quiz: {
              type: "flag",
              question: "Konteynerlarni orkestratsiya qiluvchi (boshqaruvchi) eng mashhur ochiq manbali tizim nima?",
              correctAnswer: "Kubernetes"
            }
          },
          {
            id: "fs-2",
            title: "Redis va High-Load API",
            content: `
              <h2>Tezlik 1 millisoniya</h2>
              <p>Ma'lumotlar bazasiga to'g'ridan-to'g'ri murojaat qilish serverni qulatadi. Orada Redis Cache orqali javoblarni tezkor xotiradan (RAM) berish zarur.</p>
              <pre class="code-block" data-lang="python"><code>import redis
import json

r = redis.Redis(host='localhost', port=6379, db=0)

def get_user_data(user_id):
    cached = r.get(f"user:{user_id}")
    if cached:
        return json.loads(cached)
    
    # Agar keshda yo'q bo'lsa, ma'lumotlar bazasiga so'rov (SQL)...
    data = {"id": user_id, "name": "Admin"}
    r.setex(f"user:{user_id}", 3600, json.dumps(data))
    return data</code></pre>
            `,
            type: "code",
            quiz: {
              type: "multiple_choice",
              question: "Nima uchun Redis ma'lumotlarni juda tez o'qiydi va yozadi?",
              options: [
                "U SSD xotiradan ishlatadi",
                "U SQL standartlaridan voz kechgan",
                "U barcha ma'lumotlarni RAM da (Tezkor xotirada) saqlaydi",
                "U faqat kichik fayllarni saqlaydi"
              ],
              correctAnswer: 2
            }
          }
        ]
      }
    ]
  }
};
