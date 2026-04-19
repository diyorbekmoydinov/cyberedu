// ========================================
// HunterEdu.uz — Online Python Compiler (Skulpt Engine)
// Real Python code execution sandbox in the Browser!
// ========================================

document.addEventListener('DOMContentLoaded', () => {

  const codeEditor = document.getElementById('code-editor');
  const outputArea = document.getElementById('compiler-output');
  const runBtn = document.getElementById('run-btn');
  const clearBtn = document.getElementById('clear-btn');
  const lineNumbers = document.getElementById('line-numbers');

  if (!codeEditor) return;

  // ---- Line Numbers ----
  function updateLineNumbers() {
    const lines = codeEditor.value.split('\n').length;
    let html = '';
    for (let i = 1; i <= Math.max(lines, 20); i++) {
      html += i + '\n';
    }
    if (lineNumbers) lineNumbers.textContent = html;
  }

  codeEditor.addEventListener('input', updateLineNumbers);
  codeEditor.addEventListener('scroll', () => {
    if (lineNumbers) lineNumbers.scrollTop = codeEditor.scrollTop;
  });

  // ---- Tab key support inside editor ----
  codeEditor.addEventListener('keydown', (e) => {
    if (e.key === 'Tab') {
      e.preventDefault();
      const start = codeEditor.selectionStart;
      const end = codeEditor.selectionEnd;
      codeEditor.value = codeEditor.value.substring(0, start) + '    ' + codeEditor.value.substring(end);
      codeEditor.selectionStart = codeEditor.selectionEnd = start + 4;
      updateLineNumbers();
    }
  });

  // ---- Custom Mock for "requests" library for Skulpt ----
  // Because Skulpt does not have 'requests' natively
  function initCustomSkulptModules() {
    if (typeof Sk === 'undefined') return;
    
    Sk.builtinFiles = Sk.builtinFiles || {};
    Sk.builtinFiles["files"] = Sk.builtinFiles["files"] || {};
    
    // Register fake 'requests'
    Sk.builtinFiles["files"]["src/lib/requests.js"] = `
var $builtinmodule = function() {
    var mod = {};
    
    var ResponseObj = function($gbl, $loc) {
        $loc.__init__ = new Sk.builtin.func(function(self, status_code, text, headers) {
            self.status_code = status_code;
            self.text = text;
            // Fake headers dictionary
            self.headers = new Sk.builtin.dict([]);
            self.headers.mp$ass_subscript(new Sk.builtin.str("Server"), new Sk.builtin.str("HunterEdu Mock Server"));
        });
    };

    mod.get = new Sk.builtin.func(function(url) {
        let u = url.v;
        
        // Let's fake wttr.in since it might block CORS
        if (u.includes("wttr.in")) {
            let cityName = u.split("wttr.in/")[1]?.split("?")[0] || "Noma'lum Shahar";
            let fakeText = "🌤 Ob-havo ko'rsatkichi:\n" + cityName + " uchun maxsus simulyatsiya: +22°C (Muvaffaqiyatli ulangan!)";
            let RespClass = Sk.misceval.buildClass(mod, ResponseObj, 'Response', []);
            return Sk.misceval.callsimArray(RespClass, [
                new Sk.builtin.int_(200),
                new Sk.builtin.str(fakeText)
            ]);
        }
        
        // For github or others
        if (u.includes("api.github.com")) {
            let RespClass = Sk.misceval.buildClass(mod, ResponseObj, 'Response', []);
            return Sk.misceval.callsimArray(RespClass, [
                new Sk.builtin.int_(200),
                new Sk.builtin.str("Github Public API: OK")
            ]);
        }

        // Default mock
        let RespClass = Sk.misceval.buildClass(mod, ResponseObj, 'Response', []);
        return Sk.misceval.callsimArray(RespClass, [
            new Sk.builtin.int_(404),
            new Sk.builtin.str("Bunday manzil topilmadi (Skulpt Mock)")
        ]);
    });
    
    return mod;
};
    `;
  }

  // ---- Main Execution Hub ----
  runBtn?.addEventListener('click', () => {
    const code = codeEditor.value;
    if (!code.trim()) {
      outputArea.innerHTML = '<span style="color:var(--text-tertiary);">Kod yozing va "Ishga tushirish" tugmasini bosing...</span>';
      return;
    }

    const urlParams = new URLSearchParams(window.location.search);
    const courseId = urlParams.get('course') || 'python';

    outputArea.innerHTML = '<span style="color:var(--accent-green);">⏳ Ishga tushirilmoqda...</span><br><br>';

    if (courseId === 'javascript') {
      try {
        let logged = [];
        const originalLog = console.log;
        console.log = function(...args) {
          logged.push(args.map(a => typeof a === 'object' ? JSON.stringify(a) : a).join(' '));
        };
        // Evaluate JavaScript natively
        new Function(code)();
        console.log = originalLog;
        
        const endMsg = document.createElement('div');
        endMsg.innerHTML = escapeHtml(logged.join('\n')).replace(/\\n/g, '<br>') + '<br><span style="color:var(--text-tertiary);">— Dastur tugadi —</span>';
        outputArea.appendChild(endMsg);
        
        addXP(5);
        if (typeof showToast === 'function') showToast('+5 XP olganingiz bilan tabriklaymiz! ⭐');
      } catch (err) {
        const errMsg = document.createElement('div');
        errMsg.innerHTML = `\n<span style="color:#ff5f57;">❌ Xatolik: ${escapeHtml(err.toString())}</span>`;
        outputArea.appendChild(errMsg);
      }
      return;
    } else if (courseId === 'cpp') {
      // Fake C++ execution for educational sandbox
      setTimeout(() => {
        let result = "";
        let lines = code.split('\n');
        for (let l of lines) {
            let match = l.match(/cout\\s*<<\\s*"(.*?)"/);
            if (match) {
                result += escapeHtml(match[1]) + "<br>";
            } else if (l.includes("cout <<")) {
                result += "[Xotira manzili / O'zgaruvchi javobi]<br>";
            }
        }
        if (code.includes("int main()") && !result) {
            result = "[C++ Dastur ishladi - Oynaga chiqadigan e'lon topilmadi]<br>";
        } else if (!code.includes("int main()")) {
            result = '<span style="color:#ff5f57;">❌ Main funksiyasi (int main) topilmadi!</span><br>';
        }
        
        const endMsg = document.createElement('div');
        endMsg.innerHTML = result + '<br><span style="color:var(--text-tertiary);">— Dastur tugadi (C++ Sandbox Simulyatsiyasi) —</span>';
        outputArea.appendChild(endMsg);
        
        addXP(5);
        if (typeof showToast === 'function') showToast('+5 XP olganingiz bilan tabriklaymiz! ⭐');
      }, 600);
      return;
    } else if (courseId === 'linux' || courseId === 'kiberxavfsizlik' || courseId === 'tarmoq' || courseId === 'etikxakerlik' || courseId === 'linuxserver') {
      setTimeout(() => {
        let result = "";
        let lines = code.split('\n').filter(l => l.trim() !== '');
        
        for (let cmd of lines) {
            cmd = cmd.trim();
            if (cmd === 'ls') {
                result += "<span style='color:var(--accent-blue)'>Desktop  Downloads  Pictures  hacker_tools  passwords.txt</span><br>";
            } else if (cmd === 'whoami') {
                result += "root<br>";
            } else if (cmd === 'pwd') {
                result += "/root/CyberEdu<br>";
            } else if (cmd.startsWith('echo ')) {
                result += escapeHtml(cmd.substring(5)) + "<br>";
            } else if (cmd.startsWith('cat ')) {
                let file = cmd.substring(4).trim();
                if (file === 'passwords.txt') result += "admin:admin123<br>root:hunter2<br>";
                else result += `cat: ${escapeHtml(file)}: No such file or directory<br>`;
            } else if (cmd.startsWith('nmap')) {
                result += `Starting Nmap 7.93 ( https://nmap.org )<br>Nmap scan report for target<br>Host is up (0.0012s latency).<br>Not shown: 998 closed tcp ports (reset)<br>PORT     STATE SERVICE<br>22/tcp   open  ssh<br>80/tcp   open  http<br><br>Nmap done: 1 IP address (1 host up) scanned in 0.52 seconds<br>`;
            } else if (cmd === 'ifconfig' || cmd === 'ip a') {
                result += "eth0: flags=4163<UP,BROADCAST,RUNNING,MULTICAST>  mtu 1500<br>        inet 192.168.1.100  netmask 255.255.255.0  broadcast 192.168.1.255<br>";
            } else {
                result += `bash: ${escapeHtml(cmd.split(' ')[0])}: command not found<br>`;
            }
        }
        if (lines.length === 0) {
            result = "<span style='color:var(--text-tertiary)'>Terminal ishga tayyor... (Masalan: ls yoki whoami yozing)</span><br>";
        }
        
        const endMsg = document.createElement('div');
        endMsg.innerHTML = result + '<br><span style="color:var(--text-tertiary);">— Terminal ijrosi yakunlandi —</span>';
        outputArea.appendChild(endMsg);
        
        addXP(5);
        if (typeof showToast === 'function') showToast('+5 XP olganingiz bilan tabriklaymiz! ⭐');
      }, 400);
      return;
    } else if (courseId === 'web') {
      // Direct visual rendering of HTML/CSS/JS via an iframe!
      setTimeout(() => {
        outputArea.innerHTML = '';
        outputArea.style.padding = '0';
        
        const iframe = document.createElement('iframe');
        iframe.style.width = '100%';
        iframe.style.height = '100%';
        iframe.style.border = 'none';
        iframe.style.background = '#ffffff';
        iframe.style.borderRadius = 'var(--radius-md)';
        
        // Ensure HTML structure is somewhat valid for generic codes without tags
        let finalCode = code;
        if (!code.includes('<html')) {
            finalCode = `<!DOCTYPE html><html><head><style>body{font-family:sans-serif;}</style></head><body>${code}</body></html>`;
        }
        
        iframe.srcdoc = finalCode;
        outputArea.appendChild(iframe);
        
        addXP(5);
        if (typeof showToast === 'function') showToast('+5 XP olganingiz bilan tabriklaymiz! ⭐');
      }, 200);
      return;
    }

    // Default to Python (Skulpt)
    if (typeof Sk === 'undefined') {
      outputArea.innerHTML = '<span style="color:#ff5f57;">❌ Xatolik: Python dvijogi (Skulpt) yuklanmagan. Internet aloqangizni tekshiring.</span>';
      return;
    }
    
    initCustomSkulptModules();

    // Configure Skulpt
    Sk.configure({
      output: function(text) {
        const div = document.createElement('div');
        div.textContent = text;
        div.style.display = 'inline';
        outputArea.appendChild(div);
      },
      read: function(x) {
        if (Sk.builtinFiles === undefined || Sk.builtinFiles["files"][x] === undefined)
            throw "File not found: '" + x + "'";
        return Sk.builtinFiles["files"][x];
      },
      inputfun: function(promptStr) {
        return new Promise((resolve) => {
          let req = window.prompt(promptStr || "");
          resolve(req || "");
        });
      }
    });

    // Run Asynchronously
    var myPromise = Sk.misceval.asyncToPromise(function() {
        return Sk.importMainWithBody("<stdin>", false, code, true);
    });

    myPromise.then(function() {
        const endMsg = document.createElement('div');
        endMsg.innerHTML = '<br><span style="color:var(--text-tertiary);">— Dastur tugadi —</span>';
        outputArea.appendChild(endMsg);
        
        addXP(5);
        if (typeof showToast === 'function') showToast('+5 XP olganingiz bilan tabriklaymiz! ⭐');
    }, function(err) {
        const errMsg = document.createElement('div');
        errMsg.innerHTML = `\n<span style="color:#ff5f57;">❌ Xatolik: ${escapeHtml(err.toString())}</span>`;
        outputArea.appendChild(errMsg);
    });
    
  });

  // ---- Clear Button ----
  clearBtn?.addEventListener('click', () => {
    outputArea.innerHTML = '<span style="color:var(--text-tertiary);">Natija shu yerda chiqadi...</span>';
  });

  // ---- Example Code Buttons ----
  document.querySelectorAll('.example-code-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const code = btn.getAttribute('data-code');
      if (code) {
        codeEditor.value = code.replace(/\\n/g, '\n');
        updateLineNumbers();
      }
    });
  });

  function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }

  // Initialize line numbers
  updateLineNumbers();
});

// XP helper
function addXP(amount) {
  if (typeof window.addXP === 'function' && window.addXP !== addXP) {
    window.addXP(amount);
    return;
  }
  let xp = parseInt(localStorage.getItem('HunterEdu_xp') || '0');
  xp += amount;
  localStorage.setItem('HunterEdu_xp', xp);
}
