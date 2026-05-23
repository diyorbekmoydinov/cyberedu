import io, re

with io.open('games.html', 'r', encoding='utf-8') as f:
    text = f.read()

# Fix the broken ternary operators in games.html
# ${i<typingCorrect||true 'correct':'wrong'} -> ${i<typingCorrect ? 'correct':'wrong'}
text = text.replace("${i<typingCorrect||true 'correct':'wrong'}", "${i<typingCorrect ? 'correct':'wrong'}")
text = text.replace("${ch===' \\n' ' <br>':escHtml(ch)}", "${ch===' \\n' ? ' <br>':escHtml(ch)}")
text = text.replace("ch===' \\n' ' \\n':ch", "ch===' \\n' ? ' \\n':ch")
text = text.replace("${phishScore>=7 '  ':'  '}", "${phishScore>=7 ? '✅':'❌'}")
text = text.replace("${phishScore>=7 'Ajoyib! Siz phishing ustasiz!':'Ko\\'proq mashq qiling!'}", "${phishScore>=7 ? 'Ajoyib! Siz phishing ustasiz!':'Ko\\'proq mashq qiling!'}")
text = text.replace("+(correct 'correct':'wrong')", "+(correct ? 'correct':'wrong')")
text = text.replace("+(correct '  To\\'g\\'ri! ':'  Noto\\'g\\'ri! ')", "+(correct ? '✅ To\\'g\\'ri! ':'❌ Noto\\'g\\'ri! ')")
text = text.replace("guess===pwd 'var(--accent-green)':'var(--accent-red)'", "guess===pwd ? 'var(--accent-green)':'var(--accent-red)'")
text = text.replace("(/[a-z]/.test(pwd) 26:0)", "(/[a-z]/.test(pwd) ? 26:0)")
text = text.replace("(/[A-Z]/.test(pwd) 26:0)", "(/[A-Z]/.test(pwd) ? 26:0)")
text = text.replace("(/[0-9]/.test(pwd) 10:0)", "(/[0-9]/.test(pwd) ? 10:0)")
text = text.replace("(/[^A-Za-z0-9]/.test(pwd) 32:0)", "(/[^A-Za-z0-9]/.test(pwd) ? 32:0)")
text = text.replace("secs<1 'bir zumda':", "secs<1 ? 'bir zumda':")
text = text.replace("secs<60 Math.round(secs)+' soniya':", "secs<60 ? Math.round(secs)+' soniya':")
text = text.replace("secs<3600 Math.round(secs/60)+' daqiqa':", "secs<3600 ? Math.round(secs/60)+' daqiqa':")
text = text.replace("secs<86400 Math.round(secs/3600)+' soat':", "secs<86400 ? Math.round(secs/3600)+' soat':")
text = text.replace("secs<31536000 Math.round(secs/86400)+' kun':", "secs<31536000 ? Math.round(secs/86400)+' kun':")
text = text.replace("secs<31536000*1000 Math.round(secs/31536000)+' yil':", "secs<31536000*1000 ? Math.round(secs/31536000)+' yil':")
text = text.replace("${secs>31536000 'var(--accent-green)':'var(--accent-red)'}", "${secs>31536000 ? 'var(--accent-green)':'var(--accent-red)'}")
text = text.replace("${pwd.length>=12&&/[A-Z]/.test(pwd)&&/[0-9]/.test(pwd)&&/[^A-Za-z0-9]/.test(pwd) '🟢 Kuchli':'🔴 Zaif'}", "${pwd.length>=12&&/[A-Z]/.test(pwd)&&/[0-9]/.test(pwd)&&/[^A-Za-z0-9]/.test(pwd) ? '🟢 Kuchli':'🔴 Zaif'}")
text = text.replace("${binScore>=7 '  ':'  '}", "${binScore>=7 ? '✅':'❌'}")
text = text.replace("n.evil 'rgba(255,71,87,0.2)':'rgba(0,255,136,0.1)'", "n.evil ? 'rgba(255,71,87,0.2)':'rgba(0,255,136,0.1)'")
text = text.replace("n.evil 'rgba(255,71,87,0.5)':'rgba(0,255,136,0.3)'", "n.evil ? 'rgba(255,71,87,0.5)':'rgba(0,255,136,0.3)'")
text = text.replace("n.evil '#ff4757':'#00ff88'", "n.evil ? '#ff4757':'#00ff88'")
text = text.replace("Math.random()>.7 'rgba(0,255,136,0.8)':'rgba(255,71,87,0.6)'", "Math.random()>.7 ? 'rgba(0,255,136,0.8)':'rgba(255,71,87,0.6)'")
text = text.replace("Math.random()>.7 'OPEN':'CLOSED'", "Math.random()>.7 ? 'OPEN':'CLOSED'")

with io.open('games.html', 'w', encoding='utf-8') as f:
    f.write(text)

print('games.html JS fixed')
