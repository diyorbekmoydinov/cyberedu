import re

file_path = r"c:\Users\kelaj\.gemini\antigravity\scratch\cyberedu-uz\js\lessons-data.js"
with open(file_path, "r", encoding="utf-8") as f:
    content = f.read()

def enhance_lesson(match):
    full_lesson = match.group(0)
    id_match = re.search(r'id: "([^"]+)"', full_lesson)
    if not id_match:
        return full_lesson
    
    lid = id_match.group(1)
    
    # Check if it already has <pre>
    if "<pre>" in full_lesson:
        return full_lesson
        
    # Generate generic terminal commands based on course
    term_cmd = "whoami"
    output = "root"
    
    if lid.startswith('cy'):
        term_cmd = "nmap -sV 192.168.1.100"
        output = "PORT   STATE SERVICE\\n22/tcp open  ssh\\n80/tcp open  http"
    elif lid.startswith('kl'):
        term_cmd = "ls -la /var/log/auth.log"
        output = "-rw-r----- 1 root adm 1.2M May 23 12:00 /var/log/auth.log"
    
    addition = f"""<br><br><h3>💻 Amaliyot: Terminal</h3><p>Quyidagi buyruqni terminalga yozib ko'ring (yoki 'Ishga tushirish' ni bosing):</p><pre><code class="language-bash">{term_cmd}\\n\\n# Natija shunday ko'rinishi mumkin:\\n{output}</code></pre>"""
    
    # Inject before the closing backtick
    full_lesson = re.sub(r'(`\s*})$', addition + r'\1', full_lesson)
    return full_lesson

# Find all lesson objects and enhance them
content = re.sub(r'\{\s*id: "(cy\d+|kl\d+)".*?`\s*\}', enhance_lesson, content, flags=re.DOTALL)

with open(file_path, "w", encoding="utf-8") as f:
    f.write(content)
print("Updated lessons-data.js successfully!")
