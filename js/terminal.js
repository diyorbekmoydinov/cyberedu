// ========================================
// HunterEdu.uz — Terminal Simulator
// Realistic Kali Linux-style terminal
// ========================================

document.addEventListener('DOMContentLoaded', () => {
  const terminalOutput = document.getElementById('terminal-output');
  const terminalInput = document.getElementById('terminal-input');
  if (!terminalOutput || !terminalInput) return;

  let currentDir = '~';
  let history = [];
  let historyIndex = -1;

  // Virtual filesystem
  const filesystem = {
    '~': {
      type: 'dir',
      children: {
        'Desktop': { type: 'dir', children: {
          'secret.txt': { type: 'file', content: '🚩 Flag: hunteredu{desktop_explorer}' },
          'notes.txt': { type: 'file', content: 'Kiberxavfsizlikni o\'rganish boshlanishi...\nPython + Linux = Kuchli kombinatsiya!' },
        }},
        'Documents': { type: 'dir', children: {
          'darslar.md': { type: 'file', content: '# HunterEdu Darsliklar\n1. Python asoslari\n2. Kiberxavfsizlik\n3. Kali Linux\n4. Tarmoq xavfsizligi' },
          'passwords.hash': { type: 'file', content: 'admin:$2b$10$X3Kz...(hashed)\nuser1:$2b$10$Yz8k...(hashed)' },
        }},
        'scripts': { type: 'dir', children: {
          'scanner.py': { type: 'file', content: 'import nmap\nnm = nmap.PortScanner()\nnm.scan("192.168.1.1", "22-443")\nfor host in nm.all_hosts():\n    print(f"Host: {host} State: {nm[host].state()}")' },
          'bruteforce.py': { type: 'file', content: '# ⚠️ Faqat o\'z tizimlaringizda sinab ko\'ring!\nimport itertools\nimport string\n\ndef brute(length=4):\n    chars = string.ascii_lowercase\n    for combo in itertools.product(chars, repeat=length):\n        yield "".join(combo)' },
          'encrypt.py': { type: 'file', content: 'from cryptography.fernet import Fernet\n\nkey = Fernet.generate_key()\nf = Fernet(key)\n\nxabar = b"Maxfiy xabar!"\ntoken = f.encrypt(xabar)\nprint(f"Shifrlangan: {token}")\nprint(f"Tiklangan: {f.decrypt(token)}")' },
        }},
        '.hidden_flag': { type: 'file', content: '🚩 Flag: hunteredu{hidden_files_found}' },
      }
    }
  };

  // Command implementations
  const commands = {
    help: () => `
<span class="term-green">Mavjud buyruqlar:</span>
  <span class="term-cyan">ls</span>          - Fayllar ro'yxati
  <span class="term-cyan">ls -la</span>      - Batafsil ro'yxat (yashirin fayllar bilan)
  <span class="term-cyan">cd [dir]</span>    - Papkaga kirish
  <span class="term-cyan">cat [file]</span>  - Fayl mazmunini ko'rish
  <span class="term-cyan">pwd</span>         - Hozirgi papka yo'li
  <span class="term-cyan">whoami</span>      - Foydalanuvchi nomi
  <span class="term-cyan">uname -a</span>    - Tizim ma'lumotlari
  <span class="term-cyan">date</span>       - Bugungi sana
  <span class="term-cyan">echo [text]</span> - Matn chiqarish
  <span class="term-cyan">ping [host]</span> - Tarmoq tekshirish
  <span class="term-cyan">nmap [ip]</span>   - Port skanerlash (simulyatsiya)
  <span class="term-cyan">ifconfig</span>    - Tarmoq interfeyslari
  <span class="term-cyan">history</span>     - Buyruqlar tarixi
  <span class="term-cyan">clear</span>       - Ekranni tozalash
  <span class="term-cyan">python3</span>     - Python rejim
  <span class="term-cyan">hashcat</span>     - Parol buzish (simulyatsiya)
  <span class="term-cyan">man [cmd]</span>   - Qo'llanma
  <span class="term-cyan">neofetch</span>    - Tizim haqida`,

    ls: (args) => {
      const showHidden = args.includes('-la') || args.includes('-a');
      const dir = getDir(currentDir);
      if (!dir) return '<span class="term-red">Papka topilmadi</span>';
      const entries = Object.entries(dir.children || {});
      return entries
        .filter(([name]) => showHidden || !name.startsWith('.'))
        .map(([name, item]) => {
          if (item.type === 'dir') return `<span class="term-blue">${name}/</span>`;
          if (name.endsWith('.py')) return `<span class="term-green">${name}</span>`;
          if (name.endsWith('.hash')) return `<span class="term-red">${name}</span>`;
          return `<span class="term-white">${name}</span>`;
        }).join('  ') || '<span class="term-dim">(bo\'sh papka)</span>';
    },

    cd: (args) => {
      const target = args[0] || '~';
      if (target === '..') {
        const parts = currentDir.split('/');
        if (parts.length > 1) { parts.pop(); currentDir = parts.join('/'); }
        else currentDir = '~';
        return '';
      }
      if (target === '~' || target === '/') { currentDir = '~'; return ''; }
      const fullPath = currentDir === '~' ? `~/${target}` : `${currentDir}/${target}`;
      const dir = getDir(fullPath);
      if (dir && dir.type === 'dir') { currentDir = fullPath; return ''; }
      return `<span class="term-red">cd: ${target}: Bunday papka mavjud emas</span>`;
    },

    cat: (args) => {
      if (!args[0]) return '<span class="term-red">cat: fayl nomi kerak</span>';
      const dir = getDir(currentDir);
      const file = dir?.children?.[args[0]];
      if (!file) return `<span class="term-red">cat: ${args[0]}: Fayl topilmadi</span>`;
      if (file.type === 'dir') return `<span class="term-red">cat: ${args[0]}: Bu papka, fayl emas</span>`;
      // XP for discovering flags
      if (file.content.includes('Flag:')) {
        addXP(15);
        if (typeof showToast === 'function') showToast('🚩 Bayroq topildi! +15 XP');
      }
      return `<span class="term-white">${escapeHtml(file.content).replace(/\n/g, '<br>')}</span>`;
    },

    pwd: () => `<span class="term-white">/home/hacker/${currentDir.replace('~', '')}</span>`,
    whoami: () => '<span class="term-green">hacker</span>',
    hostname: () => '<span class="term-cyan">hunteredu-kali</span>',
    'uname': (args) => args.includes('-a') ?
      'Linux hunteredu-kali 6.1.0-kali9 #1 SMP x86_64 GNU/Linux' :
      'Linux',
    date: () => `<span class="term-white">${new Date().toLocaleString('uz-UZ')}</span>`,
    echo: (args) => `<span class="term-white">${args.join(' ')}</span>`,
    clear: () => { terminalOutput.innerHTML = ''; return null; },

    history: () => history.map((cmd, i) => `  <span class="term-dim">${i + 1}</span>  ${cmd}`).join('\n'),

    ping: (args) => {
      const host = args[0] || '192.168.1.1';
      return `PING ${host} (${host}) 56(84) bytes of data.
64 bytes from ${host}: icmp_seq=1 ttl=64 time=<span class="term-green">0.042</span> ms
64 bytes from ${host}: icmp_seq=2 ttl=64 time=<span class="term-green">0.038</span> ms
64 bytes from ${host}: icmp_seq=3 ttl=64 time=<span class="term-green">0.041</span> ms

--- ${host} ping statistics ---
3 packets transmitted, 3 received, <span class="term-green">0% packet loss</span>, time 2003ms`;
    },

    nmap: (args) => {
      const host = args[0] || '192.168.1.1';
      addXP(5);
      return `Starting Nmap 7.94 ( https://nmap.org )
Nmap scan report for ${host}
Host is up (<span class="term-green">0.0042s latency</span>).

PORT     STATE    SERVICE        VERSION
<span class="term-green">22/tcp   open</span>     ssh            OpenSSH 8.9
<span class="term-green">80/tcp   open</span>     http           Apache 2.4.54
<span class="term-green">443/tcp  open</span>     https          Apache 2.4.54
<span class="term-yellow">3306/tcp filtered</span> mysql
<span class="term-red">8080/tcp closed</span>   http-proxy

Service detection performed. 5 services scanned.
Nmap done: 1 IP address (1 host up) scanned in 4.32 seconds`;
    },

    ifconfig: () => `
<span class="term-green">eth0</span>: flags=4163<UP,BROADCAST,RUNNING,MULTICAST>  mtu 1500
        inet <span class="term-cyan">192.168.1.105</span>  netmask 255.255.255.0  broadcast 192.168.1.255
        ether 08:00:27:a3:b5:c7  txqueuelen 1000
        RX packets 15234  bytes 12485632

<span class="term-green">wlan0</span>: flags=4163<UP,BROADCAST,RUNNING,MULTICAST>  mtu 1500
        inet <span class="term-cyan">10.0.0.15</span>  netmask 255.255.255.0
        ether 48:2c:a0:12:ef:91  txqueuelen 1000

<span class="term-green">lo</span>: flags=73<UP,LOOPBACK,RUNNING>  mtu 65536
        inet 127.0.0.1  netmask 255.0.0.0`,

    hashcat: (args) => {
      addXP(10);
      return `<span class="term-cyan">hashcat v6.2.6</span>

Dictionary cache built:
* Filename: /usr/share/wordlists/rockyou.txt
* Passwords: 14344392
* Bytes: 139921497

<span class="term-yellow">[STATUS]</span> Attempting passwords...
<span class="term-green">[FOUND]</span> admin:password123
<span class="term-green">[FOUND]</span> user1:qwerty2024

Session completed. 2 passwords recovered.
<span class="term-dim">🚩 Maslahat: Kuchli parollar qo'llang!</span>`;
    },

    python3: () => {
      return `Python 3.11.4 (main, Jun  9 2024, 00:00:00)
[GCC 12.3.0] on linux
Type "help", "copyright" for more information.
<span class="term-dim">>>> (Python rejimi simulyatsiyasi. Kodni /compiler sahifasida yozing)</span>`;
    },

    neofetch: () => `
<span class="term-blue">       ,.        </span>  <span class="term-green">hacker</span>@<span class="term-green">hunteredu-kali</span>
<span class="term-blue">      /  \\       </span>  ──────────────────────
<span class="term-blue">     /    \\      </span>  <span class="term-cyan">OS:</span> Kali GNU/Linux 2024.1
<span class="term-blue">    /      \\     </span>  <span class="term-cyan">Kernel:</span> 6.1.0-kali9
<span class="term-blue">   /   ,,   \\    </span>  <span class="term-cyan">Shell:</span> zsh 5.9
<span class="term-blue">  /   |  |   \\   </span>  <span class="term-cyan">Terminal:</span> HunterEdu Web
<span class="term-blue"> /_-''    ''-_\\  </span>  <span class="term-cyan">CPU:</span> Intel i7-12700K
<span class="term-blue">                 </span>  <span class="term-cyan">Memory:</span> 4.2G / 16G
<span class="term-blue">                 </span>  <span class="term-cyan">Uptime:</span> ${Math.floor(Math.random() * 24)}h ${Math.floor(Math.random() * 60)}m`,

    man: (args) => {
      const manuals = {
        nmap: 'Nmap - tarmoq skanerlash va xavfsizlik auditi vositasi.\nFoydalanish: nmap [target]\nMasalan: nmap 192.168.1.1',
        ping: 'PING - tarmoq ulanishini tekshirish.\nFoydalanish: ping [host]\nMasalan: ping google.com',
        ls: 'LS - papka tarkibini ko\'rish.\n-l  batafsil ko\'rinish\n-a  yashirin fayllarni ham ko\'rsatish',
        cat: 'CAT - fayl mazmunini ko\'rish.\nFoydalanish: cat [fayl_nomi]',
      };
      return manuals[args[0]] || `<span class="term-red">man: ${args[0] || '?'} uchun qo'llanma topilmadi</span>`;
    },
  };

  function getDir(path) {
    const parts = path.split('/').filter(Boolean);
    let current = filesystem['~'];
    if (parts[0] === '~') parts.shift();
    for (const part of parts) {
      if (current?.children?.[part]) {
        current = current.children[part];
      } else return null;
    }
    return current;
  }

  function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }

  function processCommand(cmd) {
    cmd = cmd.trim();
    if (!cmd) return;

    history.push(cmd);
    historyIndex = history.length;

    const parts = cmd.split(/\s+/);
    const command = parts[0].toLowerCase();
    const args = parts.slice(1);

    // Display input
    appendOutput(`<span class="term-green">┌──(</span><span class="term-red">hacker㉿hunteredu</span><span class="term-green">)-[</span><span class="term-white">${currentDir}</span><span class="term-green">]</span>\n<span class="term-green">└─$</span> ${escapeHtml(cmd)}`);

    if (commands[command]) {
      const result = commands[command](args);
      if (result !== null && result !== undefined && result !== '') {
        appendOutput(result);
      }
    } else {
      appendOutput(`<span class="term-red">bash: ${escapeHtml(command)}: buyruq topilmadi</span>\n<span class="term-dim">'help' buyrug'ini yozing</span>`);
    }
  }

  function appendOutput(html) {
    const line = document.createElement('div');
    line.className = 'term-line';
    line.innerHTML = html;
    terminalOutput.appendChild(line);
    terminalOutput.scrollTop = terminalOutput.scrollHeight;
  }

  // Input handling
  terminalInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      processCommand(terminalInput.value);
      terminalInput.value = '';
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (historyIndex > 0) { historyIndex--; terminalInput.value = history[historyIndex]; }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIndex < history.length - 1) { historyIndex++; terminalInput.value = history[historyIndex]; }
      else { historyIndex = history.length; terminalInput.value = ''; }
    } else if (e.key === 'Tab') {
      e.preventDefault();
      // Tab completion
      const partial = terminalInput.value.split(/\s+/).pop();
      const dir = getDir(currentDir);
      if (dir?.children) {
        const match = Object.keys(dir.children).find(k => k.startsWith(partial));
        if (match) {
          const parts = terminalInput.value.split(/\s+/);
          parts[parts.length - 1] = match;
          terminalInput.value = parts.join(' ');
        }
      }
    } else if (e.ctrlKey && e.key === 'l') {
      e.preventDefault();
      commands.clear();
    }
  });

  // Welcome message
  appendOutput(`<span class="term-cyan">
╔══════════════════════════════════════════════╗
║  🛡️  HunterEdu Terminal Simulator v2.0      ║
║  Kali Linux muhitini brauzerda sinab ko'ring ║
║  'help' buyrug'ini yozing                    ║
╚══════════════════════════════════════════════╝
</span>`);

  terminalInput.focus();

  // Focus on click
  document.getElementById('terminal-container')?.addEventListener('click', () => {
    terminalInput.focus();
  });
});

function addXP(n) {
  let xp = parseInt(localStorage.getItem('hunteredu_xp') || '0');
  xp += n;
  localStorage.setItem('hunteredu_xp', xp);
}
