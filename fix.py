import io

def fix_tools():
    with io.open('tools.html', 'r', encoding='utf-8', errors='replace') as f:
        text = f.read()
    
    replacements = [
        ('?? Premium', '💎 Premium'),
        ('<span>??</span> Onlayn Asboblar', '<span>🛠️</span> Onlayn Asboblar'),
        ('#??', '🔐'),
        ('<div class=\"icon\" style=\"background:linear-gradient(135deg,rgba(0,180,255,0.1),rgba(139,92,246,0.1));\">??</div>', '<div class=\"icon\" style=\"background:linear-gradient(135deg,rgba(0,180,255,0.1),rgba(139,92,246,0.1));\">🔄</div>'),
        ('<div class=\"icon\" style=\"background:linear-gradient(135deg,rgba(255,71,87,0.1),rgba(255,159,67,0.1));\">??</div>', '<div class=\"icon\" style=\"background:linear-gradient(135deg,rgba(255,71,87,0.1),rgba(255,159,67,0.1));\">🛡️</div>'),
        ('Kamida 8 belgi', '❌ Kamida 8 belgi'),
        ('Katta harf', '❌ Katta harf'),
        ('Kichik harf', '❌ Kichik harf'),
        ('Raqam (0-9)', '❌ Raqam (0-9)'),
        ('Maxsus belgi', '❌ Maxsus belgi'),
        ('<div class=\"icon\" style=\"background:linear-gradient(135deg,rgba(139,92,246,0.1),rgba(0,229,255,0.1));\">??</div>', '<div class=\"icon\" style=\"background:linear-gradient(135deg,rgba(139,92,246,0.1),rgba(0,229,255,0.1));\">🔢</div>'),
        ('Binary \ufffd Decimal \ufffd Hexadecimal \ufffd Octal', 'Binary ➡️ Decimal ➡️ Hexadecimal ➡️ Octal'),
        ('<div class=\"icon\" style=\"background:linear-gradient(135deg,rgba(0,229,255,0.1),rgba(0,255,136,0.1));\">??</div>', '<div class=\"icon\" style=\"background:linear-gradient(135deg,rgba(0,229,255,0.1),rgba(0,255,136,0.1));\">🔗</div>'),
        ('<div class=\"icon\" style=\"background:linear-gradient(135deg,rgba(255,159,67,0.1),rgba(255,107,157,0.1));\">???</div>', '<div class=\"icon\" style=\"background:linear-gradient(135deg,rgba(255,159,67,0.1),rgba(255,107,157,0.1));\">🎫</div>'),
        ('<div class=\"icon\" style=\"background:linear-gradient(135deg,rgba(255,107,157,0.1),rgba(139,92,246,0.1));\">??</div>', '<div class=\"icon\" style=\"background:linear-gradient(135deg,rgba(255,107,157,0.1),rgba(139,92,246,0.1));\">📻</div>'),
        ('Morze kodiga \ufffd', 'Morze kodiga ➡️'),
        ('\ufffd Matn ga', '➡️ Matn ga'),
        ('<div class=\"icon\" style=\"background:linear-gradient(135deg,rgba(0,180,255,0.1),rgba(0,255,136,0.1));\">??</div>', '<div class=\"icon\" style=\"background:linear-gradient(135deg,rgba(0,180,255,0.1),rgba(0,255,136,0.1));\">📝</div>'),
        ('\ufffd 2026 HunterEdu.uz', '© 2026 HunterEdu.uz'),
        ('O\'zbekiston \ufffd\ufffd\ufffd\ufffd', 'O\'zbekiston 🇺🇿'),
        ('?? Nusxa', '📋 Nusxa'),
        ('?? Nusxalandi!', '✅ Nusxalandi!'),
        ('\ufffd ', '✅ '),
        ('\ufffd ', '❌ '),
        ('?? Juda zaif', '🔴 Juda zaif'),
        ('?? Zaif', '🟠 Zaif'),
        ('?? O\'rtacha', '🟡 O\'rtacha'),
        ('?? Kuchli', '🟢 Kuchli'),
        ('?? Juda kuchli', '🟢 Juda kuchli'),
        ('\ufffd Bir zumda buziladi', '⏳ Bir zumda buziladi'),
        ('?? ~', '⏳ ~'),
        ('?? Buzish mumkin emas', '🛡️ Buzish mumkin emas'),
        ('\ufffd', ' ')
    ]
    for old, new in replacements:
        text = text.replace(old, new)
        text = text.replace(old.replace('\ufffd', '?'), new)
    
    with io.open('tools.html', 'w', encoding='utf-8') as f:
        f.write(text)

def fix_games():
    with io.open('games.html', 'r', encoding='utf-8', errors='replace') as f:
        text = f.read()
    
    replacements = [
        ('?? Premium', '💎 Premium'),
        ('<span>??</span> Interaktiv o\'yinlar', '<span>🎮</span> Interaktiv o\'yinlar'),
        ('<span class=\"game-icon\">??</span><h3>Hacker Typing', '<span class=\"game-icon\">⌨️</span><h3>Hacker Typing'),
        ('<span class=\"game-icon\">??</span><h3>Phishing Detector', '<span class=\"game-icon\">🎣</span><h3>Phishing Detector'),
        ('<span class=\"game-icon\">??</span><h3>Password Cracker', '<span class=\"game-icon\">🔐</span><h3>Password Cracker'),
        ('<span class=\"game-icon\">??</span><h3>Binary Challenge', '<span class=\"game-icon\">🔢</span><h3>Binary Challenge'),
        ('<span class=\"game-icon\">???</span><h3>Cyber Attack Map', '<span class=\"game-icon\">🗺️</span><h3>Cyber Attack Map'),
        ('<span class=\"game-icon\">??</span><h3>Network Visualizer', '<span class=\"game-icon\">🌐</span><h3>Network Visualizer'),
        ('<span class=\"game-icon\">??</span><h3>OSINT Challenge', '<span class=\"game-icon\">🕵️</span><h3>OSINT Challenge'),
        ('<span class=\"game-icon\">??</span><h3>Morse Code Game', '<span class=\"game-icon\">📻</span><h3>Morse Code Game'),
        ('<span class=\"game-tag\">?? Tezlik o\'yini</span>', '<span class=\"game-tag\">⏱️ Tezlik o\'yini</span>'),
        ('<span class=\"game-tag\">?? Bilim o\'yini</span>', '<span class=\"game-tag\">🧠 Bilim o\'yini</span>'),
        ('<span class=\"game-tag\">?? Simulyatsiya</span>', '<span class=\"game-tag\">🛡️ Simulyatsiya</span>'),
        ('<span class=\"game-tag\">?? Matematik</span>', '<span class=\"game-tag\">➕ Matematik</span>'),
        ('<span class=\"game-tag\">?? Vizualizatsiya</span>', '<span class=\"game-tag\">👁️ Vizualizatsiya</span>'),
        ('<span class=\"game-tag\">?? Ta\'limiy</span>', '<span class=\"game-tag\">📚 Ta\'limiy</span>'),
        ('<span class=\"game-tag\">??? Detektiv</span>', '<span class=\"game-tag\">🔍 Detektiv</span>'),
        ('<span class=\"game-tag\">?? Deshifrlash</span>', '<span class=\"game-tag\">🔓 Deshifrlash</span>'),
        ('<h2>?? Hacker Typing</h2>', '<h2>⌨️ Hacker Typing</h2>'),
        ('<h2>?? Phishing Detector</h2>', '<h2>🎣 Phishing Detector</h2>'),
        ('<h2>?? Password Cracker Simulator</h2>', '<h2>🔐 Password Cracker Simulator</h2>'),
        ('<h2>?? Binary Challenge</h2>', '<h2>🔢 Binary Challenge</h2>'),
        ('<h2>??? Cyber Attack Map</h2>', '<h2>🗺️ Cyber Attack Map</h2>'),
        ('<h2>?? Network Attack Visualizer</h2>', '<h2>🌐 Network Attack Visualizer</h2>'),
        ('<h2>?? OSINT Challenge</h2>', '<h2>🕵️ OSINT Challenge</h2>'),
        ('<h2>?? Morse Code Game</h2>', '<h2>📻 Morse Code Game</h2>'),
        ('?? Qaytadan boshlash', '🔄 Qaytadan boshlash'),
        ('\ufffd To\'g\'ri!', '✅ To\'g\'ri!'),
        ('\ufffd Noto\'g\'ri!', '❌ Noto\'g\'ri!'),
        ('?? Buzishni boshlash', '🔓 Buzishni boshlash'),
        ('?? Tahlil:', '📊 Tahlil:'),
        ('?? Kuchli', '🟢 Kuchli'),
        ('?? Zaif', '🔴 Zaif'),
        ('?? DDoS', '🛑 DDoS'),
        ('??? MITM', '🕵️ MITM'),
        ('?? Port Scan', '🔍 Port Scan'),
        ('?? Yuboruvchi:', '📧 Yuboruvchi:'),
        ('?? Qaytadan', '🔄 Qaytadan'),
        ('Tekshirish \ufffd', 'Tekshirish ➡️'),
        ('\ufffd Savol', '📝 Savol'),
        ('?? Maslahat', '💡 Maslahat'),
        ('??? Trafikni tinglash', '👁️ Trafikni tinglash'),
        ('\ufffd 2026 HunterEdu.uz', '© 2026 HunterEdu.uz'),
        ('O\'zbekiston \ufffd\ufffd\ufffd\ufffd', 'O\'zbekiston 🇺🇿'),
        ('\ufffd', ' '),
        ('?', ' ')
    ]
    for old, new in replacements:
        text = text.replace(old, new)
        text = text.replace(old.replace('\ufffd', '?'), new)

    with io.open('games.html', 'w', encoding='utf-8') as f:
        f.write(text)

fix_tools()
fix_games()
print("Done")
