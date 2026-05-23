
  function openGame(id){document.getElementById('modal-'+id).classList.add('active');document.body.style.overflow='hidden';if(id==='typing')startTyping();if(id==='phishing')startPhishing();if(id==='binary')startBinary();if(id==='attackmap')startAttackMap();if(id==='osint')startOsint();if(id==='morse')startMorseGame();if(id==='network')showNetAttack('ddos');}
  function closeGame(id){document.getElementById('modal-'+id).classList.remove('active');document.body.style.overflow='';clearInterval(window._gameTimer)}

  // ===== HACKER TYPING =====
  const codeSnippets=["import socket\nimport sys\n\ndef scan_ports(target, ports):\n    for port in ports:\n        sock = socket.socket()\n        sock.settimeout(1)\n        result = sock.connect_ex((target, port))\n        if result == 0:\n            print(f'Port {port}: OPEN')\n        sock.close()","from hashlib import sha256\n\ndef crack_hash(hash_val, wordlist):\n    for word in wordlist:\n        if sha256(word.encode()).hexdigest() == hash_val:\n            return word\n    return None","#!/bin/bash\nnmap -sV -sC -O target_ip\necho 'Scan complete'\ngrep 'open' scan_results.txt\ncat /etc/shadow 2>/dev/null"];
  let typingText='',typingPos=0,typingStart=0,typingCorrect=0,typingTotal=0,typingTimer=null;
  function startTyping(){
    typingText=codeSnippets[Math.floor(Math.random()*codeSnippets.length)];
    typingPos=0;typingCorrect=0;typingTotal=0;typingStart=0;
    clearInterval(typingTimer);
    document.getElementById('typing-wpm').textContent='0';
    document.getElementById('typing-accuracy').textContent='100%';
    document.getElementById('typing-time').textContent='60';
    document.getElementById('typing-chars').textContent='0';
    document.getElementById('typing-input').value='';
    document.getElementById('typing-input').focus();
    renderTyping();
  }
  function renderTyping(){
    let html='';
    for(let i=0;i<typingText.length;i++){
      let ch=typingText[i];if(ch==='\n')ch=' \n';
      if(i<typingPos){html+=`<span class="${i<typingCorrect ? 'correct':'wrong'}">${ch===' \n' ? ' <br>':escHtml(ch)}</span>`}
      else if(i===typingPos){html+=`<span class="cursor-char">${escHtml(ch)}</span>`}
      else{html+=escHtml(ch===' \n' ? ' \n':ch)}
    }
    document.getElementById('typing-display').innerHTML=html;
  }
  function escHtml(s){return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/ /g,'&nbsp;')}
  document.addEventListener('DOMContentLoaded',()=>{
    const inp=document.getElementById('typing-input');
    if(inp)inp.addEventListener('keydown',function(e){
      if(!document.getElementById('modal-typing').classList.contains('active'))return;
      if(!typingStart){typingStart=Date.now();typingTimer=setInterval(()=>{
        const elapsed=Math.floor((Date.now()-typingStart)/1000);
        const remain=Math.max(0,60-elapsed);
        document.getElementById('typing-time').textContent=remain;
        if(remain<=0){clearInterval(typingTimer);inp.disabled=true}
        const wpm=Math.round((typingCorrect/5)/((Date.now()-typingStart)/60000))||0;
        document.getElementById('typing-wpm').textContent=wpm;
      },500);}
      if(e.key==='Enter'){if(typingText[typingPos]==='\n'){typingPos++;typingCorrect++;typingTotal++;renderTyping();document.getElementById('typing-chars').textContent=typingTotal;e.preventDefault();return}e.preventDefault();return}
      if(e.key==='Backspace')return e.preventDefault();
      if(e.key.length===1){
        e.preventDefault();typingTotal++;
        if(e.key===typingText[typingPos]){typingCorrect++}
        typingPos++;
        const acc=Math.round((typingCorrect/typingTotal)*100);
        document.getElementById('typing-accuracy').textContent=acc+'%';
        document.getElementById('typing-chars').textContent=typingTotal;
        renderTyping();
        if(typingPos>=typingText.length){clearInterval(typingTimer);inp.disabled=true}
      }
    })
  });

  // ===== PHISHING DETECTOR =====
  const phishingData=[
    {url:"https://www.google.com/login",from:"Google Security <no-reply@google.com>",real:true,explain:"Bu Google'ning haqiqiy login sahifasi."},
    {url:"https://www.g00gle-secure.com/verify",from:"Google <security@g00gle-secure.com>",real:false,explain:"'g00gle'   nol harfi bilan yozilgan soxta domen!"},
    {url:"https://www.paypal.com/myaccount",from:"PayPal <service@paypal.com>",real:true,explain:"Bu PayPal'ning rasmiy sahifasi."},
    {url:"https://paypal-secure-login.com/verify",from:"PayPal <alert@paypal-secure-login.com>",real:false,explain:"'paypal-secure-login.com'   bu rasmiy PayPal domeni emas!"},
    {url:"https://login.microsoftonline.com",from:"Microsoft <account@microsoft.com>",real:true,explain:"Bu Microsoft'ning rasmiy login portali."},
    {url:"https://microsoft-password-reset.xyz/urgent",from:"Microsoft <urgent@microsoft-reset.xyz>",real:false,explain:"'.xyz' domeni va 'urgent'   firibgarlik belgilari!"},
    {url:"https://github.com/settings/security",from:"GitHub <noreply@github.com>",real:true,explain:"Bu GitHub'ning rasmiy xavfsizlik sozlamalari."},
    {url:"https://githubb.com/free-premium",from:"GitHub <free@githubb.com>",real:false,explain:"'githubb'   ikki 'b' harfi bilan yozilgan soxta domen!"},
    {url:"https://www.instagram.com/accounts/login",from:"Instagram <no-reply@mail.instagram.com>",real:true,explain:"Bu Instagram'ning rasmiy login sahifasi."},
    {url:"https://insta-verify.com/account-secure",from:"Instagram <verify@insta-verify.com>",real:false,explain:"'insta-verify.com'   bu Instagram domeni emas!"}
  ];
  let phishIdx=0,phishScore=0,phishAnswered=false;
  function startPhishing(){phishIdx=0;phishScore=0;phishAnswered=false;document.getElementById('phishing-score').textContent='0';showPhishing()}
  function showPhishing(){
    if(phishIdx>=10){document.getElementById('phishing-area').innerHTML=`<div style="text-align:center;padding:var(--space-2xl)"><div style="font-size:3rem;margin-bottom:var(--space-md)">${phishScore>=7 ? '✅':'❌'}</div><h3>${phishScore}/10 to'g'ri!</h3><p style="margin:var(--space-md) 0">${phishScore>=7 ? 'Ajoyib! Siz phishing ustasiz!':'Ko\'proq mashq qiling!'}</p><button class="btn btn-primary" onclick="startPhishing()">🔄 Qaytadan</button></div>`;return}
    phishAnswered=false;const d=phishingData[phishIdx];
    document.getElementById('phishing-area').innerHTML=`
      <div class="phishing-card">
        <div style="font-size:.82rem;color:var(--text-tertiary);margin-bottom:var(--space-sm)">Savol ${phishIdx+1}/10</div>
        <div style="font-size:.85rem;color:var(--text-secondary);margin-bottom:var(--space-sm)">📧 Yuboruvchi: <span style="color:var(--text-primary)">${d.from}</span></div>
        <div class="phishing-url">${d.url}</div>
        <div class="phishing-btns">
          <button class="btn btn-primary btn-sm" onclick="answerPhish(true)">  Haqiqiy</button>
          <button class="btn btn-sm" style="background:rgba(255,71,87,.1);color:var(--accent-red);border:1px solid rgba(255,71,87,.2)" onclick="answerPhish(false)">   Firibgarlik</button>
        </div>
        <div class="phishing-result" id="phish-result"></div>
      </div>`;
  }
  function answerPhish(isReal){
    if(phishAnswered)return;phishAnswered=true;
    const d=phishingData[phishIdx];const correct=isReal===d.real;
    if(correct)phishScore++;
    document.getElementById('phishing-score').textContent=phishScore;
    const el=document.getElementById('phish-result');
    el.className='phishing-result '+(correct ? 'correct':'wrong');
    el.textContent=(correct ? '  To\'g\'ri! ':'  Noto\'g\'ri! ')+d.explain;
    el.style.display='block';
    setTimeout(()=>{phishIdx++;showPhishing()},2500);
  }

  // ===== PASSWORD CRACKER =====
  function startCrack(){
    const pwd=document.getElementById('crack-input').value;
    if(!pwd)return;
    const visual=document.getElementById('crack-visual');
    const info=document.getElementById('crack-info');
    document.getElementById('crack-btn').disabled=true;
    const chars='abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*';
    let found=false,attempts=0;
    const maxAttempts=Math.min(pwd.length*50,300);
    const interval=setInterval(()=>{
      attempts++;
      let guess='';
      for(let i=0;i<pwd.length;i++){
        if(attempts>maxAttempts-pwd.length+i) guess+=pwd[i];
        else guess+=chars[Math.floor(Math.random()*chars.length)];
      }
      visual.textContent=guess;
      visual.style.color=guess===pwd ? 'var(--accent-green)':'var(--accent-red)';
      if(attempts>=maxAttempts){
        clearInterval(interval);found=true;visual.textContent=pwd;visual.style.color='var(--accent-green)';
        document.getElementById('crack-btn').disabled=false;
        const charset=(/[a-z]/.test(pwd) ? 26:0)+(/[A-Z]/.test(pwd) ? 26:0)+(/[0-9]/.test(pwd) ? 10:0)+(/[^A-Za-z0-9]/.test(pwd) ? 32:0)||1;
        const combos=Math.pow(charset,pwd.length);const secs=combos/1e10;
        let timeStr=secs<1 ? 'bir zumda':secs<60 ? Math.round(secs)+' soniya':secs<3600 ? Math.round(secs/60)+' daqiqa':secs<86400 ? Math.round(secs/3600)+' soat':secs<31536000 ? Math.round(secs/86400)+' kun':secs<31536000*1000 ? Math.round(secs/31536000)+' yil':'millionlab yil';
        info.innerHTML=`<strong>📊 Tahlil:</strong><br>  Parol uzunligi: ${pwd.length} belgi<br>  Mumkin bo'lgan kombinatsiyalar: ${combos.toExponential(2)}<br>  Taxminiy buzilish vaqti: <strong style="color:${secs>31536000 ? 'var(--accent-green)':'var(--accent-red)'}">${timeStr}</strong><br>  Xavfsizlik darajasi: <strong>${pwd.length>=12&&/[A-Z]/.test(pwd)&&/[0-9]/.test(pwd)&&/[^A-Za-z0-9]/.test(pwd) ? '🟢 Kuchli':'🔴 Zaif'}</strong>`;
      }
    },30);
  }

  // ===== BINARY CHALLENGE =====
  let binQ=0,binScore=0;
  function startBinary(){binQ=0;binScore=0;document.getElementById('bin-score').textContent='0';document.getElementById('bin-qnum').textContent='1';nextBinQ()}
  function nextBinQ(){
    if(binQ>=10){document.getElementById('bin-options').innerHTML=`<div style="grid-column:1/-1;text-align:center;padding:var(--space-xl)"><div style="font-size:3rem;margin-bottom:var(--space-md)">${binScore>=7 ? '✅':'❌'}</div><h3>${binScore}/10 to'g'ri!</h3><button class="btn btn-primary" onclick="startBinary()" style="margin-top:var(--space-md)">🔄 Qaytadan</button></div>`;document.getElementById('bin-question').style.display='none';return}
    document.getElementById('bin-question').style.display='';
    const num=Math.floor(Math.random()*256);
    const binary=num.toString(2).padStart(8,'0');
    document.getElementById('bin-question').textContent=binary;
    document.getElementById('bin-qnum').textContent=binQ+1;
    document.getElementById('bin-result').textContent='';
    const opts=[num];
    while(opts.length<4){const r=Math.floor(Math.random()*256);if(!opts.includes(r))opts.push(r)}
    opts.sort(()=>Math.random()-.5);
    document.getElementById('bin-options').innerHTML=opts.map(o=>`<div class="binary-opt" onclick="answerBin(${o},${num})">${o}</div>`).join('');
  }
  function answerBin(sel,correct){
    if(sel===correct){binScore++;document.getElementById('bin-result').innerHTML='<span style="color:var(--accent-green)">  To\'g\'ri!</span>'}
    else{document.getElementById('bin-result').innerHTML=`<span style="color:var(--accent-red)">❌ Noto'g'ri! Javob: ${correct}</span>`}
    document.getElementById('bin-score').textContent=binScore;
    binQ++;setTimeout(nextBinQ,1200);
  }

  // ===== ATTACK MAP =====
  let atkInterval;
  function startAttackMap(){
    const svg=document.getElementById('attack-svg');
    const countries=[{name:'AQSH',x:180,y:160},{name:'Yevropa',x:400,y:130},{name:'Rossiya',x:520,y:100},{name:'Xitoy',x:600,y:170},{name:'Braziliya',x:250,y:300},{name:'Hindiston',x:560,y:220},{name:'Yaponiya',x:680,y:160},{name:'Avstraliya',x:660,y:330},{name:"O'zbekiston",x:530,y:150},{name:'Janubiy Afrika',x:430,y:320}];
    // Draw world dots
    let bg='';countries.forEach(c=>{bg+=`<circle cx="${c.x}" cy="${c.y}" r="5" fill="rgba(0,255,136,0.3)" /><text x="${c.x}" y="${c.y-10}" fill="rgba(255,255,255,0.4)" font-size="8" text-anchor="middle">${c.name}</text>`});
    svg.innerHTML=bg;
    let total=0,ddos=0,malware=0,phish=0;
    clearInterval(atkInterval);
    atkInterval=setInterval(()=>{
      const from=countries[Math.floor(Math.random()*countries.length)];
      let to=countries[Math.floor(Math.random()*countries.length)];
      while(to===from)to=countries[Math.floor(Math.random()*countries.length)];
      const types=['DDoS','Malware','Phishing'];const type=types[Math.floor(Math.random()*3)];
      const colors={'DDoS':'#ff4757','Malware':'#ff9f43','Phishing':'#8b5cf6'};
      const line=document.createElementNS('http://www.w3.org/2000/svg','line');
      line.setAttribute('x1',from.x);line.setAttribute('y1',from.y);line.setAttribute('x2',to.x);line.setAttribute('y2',to.y);
      line.setAttribute('stroke',colors[type]);line.setAttribute('stroke-width','1.5');line.classList.add('attack-line');
      svg.appendChild(line);setTimeout(()=>line.remove(),2000);
      total++;if(type==='DDoS')ddos++;if(type==='Malware')malware++;if(type==='Phishing')phish++;
      document.getElementById('atk-total').textContent=total;
      document.getElementById('atk-ddos').textContent=ddos;
      document.getElementById('atk-malware').textContent=malware;
      document.getElementById('atk-phish').textContent=phish;
    },800);
  }

  // ===== NETWORK VISUALIZER =====
  function showNetAttack(type){
    const canvas=document.getElementById('network-canvas');const ctx=canvas.getContext('2d');
    ctx.clearRect(0,0,700,300);
    // Draw nodes
    const nodes=[{x:350,y:150,label:'Server',r:25},{x:100,y:80,label:'User A',r:18},{x:100,y:220,label:'User B',r:18},{x:600,y:80,label:'Router',r:20},{x:600,y:220,label:'Firewall',r:20},{x:350,y:40,label:'Hacker',r:18,evil:true}];
    // Draw connections
    ctx.strokeStyle='rgba(0,255,136,0.15)';ctx.lineWidth=1;
    [[0,1],[0,2],[0,3],[0,4],[3,4]].forEach(([a,b])=>{ctx.beginPath();ctx.moveTo(nodes[a].x,nodes[a].y);ctx.lineTo(nodes[b].x,nodes[b].y);ctx.stroke()});
    // Draw nodes
    nodes.forEach(n=>{ctx.beginPath();ctx.arc(n.x,n.y,n.r,0,Math.PI*2);ctx.fillStyle=n.evil ? 'rgba(255,71,87,0.2)':'rgba(0,255,136,0.1)';ctx.fill();ctx.strokeStyle=n.evil ? 'rgba(255,71,87,0.5)':'rgba(0,255,136,0.3)';ctx.lineWidth=2;ctx.stroke();ctx.fillStyle=n.evil ? '#ff4757':'#00ff88';ctx.font='11px Inter';ctx.textAlign='center';ctx.fillText(n.label,n.x,n.y+n.r+15)});
    // Animate attack
    const desc=document.getElementById('net-description');
    if(type==='ddos'){
      desc.innerHTML='<strong>🛑 DDoS (Jumlai Xizmat Ko\'rsatmaslik) Hujumi:</strong><br>Minglab soxta so\'rovlar serverga yuboriladi va u javob bera olmay qoladi. Himoya: CDN, rate limiting, WAF.';
      let i=0;const iv=setInterval(()=>{if(i>20){clearInterval(iv);return}
      ctx.strokeStyle='rgba(255,71,87,0.6)';ctx.lineWidth=2;ctx.beginPath();const sx=Math.random()*700,sy=Math.random()*40;ctx.moveTo(sx,sy);ctx.lineTo(350,150);ctx.stroke();i++},150);
    }else if(type==='mitm'){
      desc.innerHTML='<strong>🕵️ MITM (Man in the Middle) Hujumi:</strong><br>Hujumchi ikki tomon orasiga kirib, barcha trafikni tinglaydi. Himoya: HTTPS, sertifikat tekshiruvi.';
      ctx.strokeStyle='rgba(255,159,67,0.8)';ctx.lineWidth=3;ctx.setLineDash([5,5]);
      ctx.beginPath();ctx.moveTo(100,80);ctx.lineTo(350,40);ctx.lineTo(350,150);ctx.stroke();ctx.setLineDash([]);
      ctx.fillStyle='rgba(255,159,67,0.15)';ctx.fillRect(280,25,140,30);ctx.fillStyle='#ff9f43';ctx.font='12px Inter';ctx.fillText('👁️ Trafikni tinglash',350,45);
    }else{
      desc.innerHTML='<strong>🔍 Port Scanning Hujumi:</strong><br>Hujumchi serverning ochiq portlarini tekshirib, zaif nuqtalarni qidiradi. Himoya: Firewall, IDS/IPS.';
      let port=0;const iv=setInterval(()=>{if(port>15){clearInterval(iv);return}
      ctx.fillStyle=Math.random()>.7 ? 'rgba(0,255,136,0.8)':'rgba(255,71,87,0.6)';ctx.font='11px monospace';ctx.textAlign='left';
      ctx.fillText(`Port ${20+port*5}: ${Math.random()>.7 ? 'OPEN':'CLOSED'}`,380,60+port*14);port++},200);
    }
  }

  // ===== OSINT CHALLENGE =====
  const osintData=[
    {clue:"Quyidagi email manzil qaysi kompaniyaga tegishli: admin@tesla.com ",answer:"tesla",hint:"Domen nomiga e'tibor bering."},
    {clue:"IP manzili 8.8.8.8 qaysi kompaniyaga tegishli ",answer:"google",hint:"Bu dunyodagi eng mashhur DNS server."},
    {clue:"GitHub'da eng ko'p yulduz olgan dasturlash tili repository nomi nima  (2 so'z)",answer:"freeCodeCamp",hint:"Bu bepul dasturlash o'rgatuvchi platforma.".toLowerCase()},
    {clue:"'sudo' buyrug'i qaysi operatsion tizimda ishlatiladi ",answer:"linux",hint:"Pingvin maskotli OS."},
    {clue:"WHOIS ma'lumotlarida 'Registrar' nima ",answer:"domen",hint:"Bu domen nomini ro'yxatdan o'tkazgan kompaniya haqida."}
  ];
  let osintIdx=0,osintScore=0;
  function startOsint(){osintIdx=0;osintScore=0;document.getElementById('osint-score').textContent='0';showOsint()}
  function showOsint(){
    if(osintIdx>=osintData.length){document.getElementById('osint-area').innerHTML=`<div style="text-align:center;padding:var(--space-2xl)"><div style="font-size:3rem;margin-bottom:var(--space-md)">  </div><h3>${osintScore}/${osintData.length} to'g'ri!</h3><button class="btn btn-primary" onclick="startOsint()" style="margin-top:var(--space-md)">🔄 Qaytadan</button></div>`;return}
    const d=osintData[osintIdx];
    document.getElementById('osint-area').innerHTML=`
      <div class="phishing-card"><div style="font-size:.82rem;color:var(--text-tertiary);margin-bottom:var(--space-md)"> 📝 Savol ${osintIdx+1}/${osintData.length}</div>
      <p style="font-size:1rem;color:var(--text-primary);margin-bottom:var(--space-lg)">${d.clue}</p>
      <div class="tool-input-group"><input type="text" id="osint-input" placeholder="Javobingiz..." class="form-input" autocomplete="off"></div>
      <div style="display:flex;gap:var(--space-sm)">
        <button class="btn btn-primary btn-sm" onclick="checkOsint()">Tekshirish ➡️</button>
        <button class="btn btn-ghost btn-sm" onclick="document.getElementById('osint-hint').style.display='block'">💡 Maslahat</button>
      </div>
      <div id="osint-hint" style="display:none;margin-top:var(--space-md);padding:var(--space-md);background:rgba(255,159,67,.08);border:1px solid rgba(255,159,67,.2);border-radius:var(--radius-md);font-size:.85rem;color:var(--accent-orange)">   ${d.hint}</div>
      <div id="osint-result" style="margin-top:var(--space-md);font-size:.9rem;min-height:20px"></div></div>`;
  }
  function checkOsint(){
    const input=document.getElementById('osint-input').value.trim().toLowerCase();
    const d=osintData[osintIdx];
    if(input.includes(d.answer.toLowerCase())){osintScore++;document.getElementById('osint-result').innerHTML='<span style="color:var(--accent-green)">  To\'g\'ri!</span>'}
    else{document.getElementById('osint-result').innerHTML=`<span style="color:var(--accent-red)">❌ Noto'g'ri! Javob: ${d.answer}</span>`}
    document.getElementById('osint-score').textContent=osintScore;osintIdx++;setTimeout(showOsint,1500);
  }

  // ===== MORSE CODE GAME =====
  const MORSE_MAP={'A':'.-','B':'-...','C':'-.-.','D':'-..','E':'.','F':'..-.','G':'--.','H':'....','I':'..','J':'.---','K':'-.-','L':'.-..','M':'--','N':'-.','O':'---','P':'.--.','Q':'--.-','R':'.-.','S':'...','T':'-','U':'..-','V':'...-','W':'.--','X':'-..-','Y':'-.--','Z':'--..'};
  const morseWords=["SOS","HELP","HACK","CODE","LINUX","PYTHON","VIRUS","CYBER","DATA","SAFE"];
  let mgIdx=0,mgScore=0,mgWord='';
  function startMorseGame(){mgIdx=0;mgScore=0;document.getElementById('mg-score').textContent='0';nextMorseQ()}
  function nextMorseQ(){
    if(mgIdx>=10){document.getElementById('mg-code').textContent='   Tugadi!';document.getElementById('mg-input').style.display='none';
    document.querySelector('#modal-morse .btn-primary').style.display='none';
    document.getElementById('mg-result').innerHTML=`<h3>${mgScore}/10 to'g'ri!</h3><button class="btn btn-primary" onclick="startMorseGame();document.getElementById('mg-input').style.display='';document.querySelector('#modal-morse .btn-primary').style.display=''" style="margin-top:var(--space-md)">🔄 Qaytadan</button>`;return}
    mgWord=morseWords[mgIdx%morseWords.length];
    const morse=mgWord.split('').map(c=>MORSE_MAP[c]).join(' ');
    document.getElementById('mg-code').textContent=morse;
    document.getElementById('mg-qnum').textContent=mgIdx+1;
    document.getElementById('mg-input').value='';
    document.getElementById('mg-result').textContent='';
  }
  function checkMorseGame(){
    const ans=document.getElementById('mg-input').value.trim().toUpperCase();
    if(ans===mgWord){mgScore++;document.getElementById('mg-result').innerHTML='<span style="color:var(--accent-green)">  To\'g\'ri!</span>'}
    else{document.getElementById('mg-result').innerHTML=`<span style="color:var(--accent-red)">❌ Noto'g'ri! Javob: ${mgWord}</span>`}
    document.getElementById('mg-score').textContent=mgScore;mgIdx++;setTimeout(nextMorseQ,1200);
  }
  