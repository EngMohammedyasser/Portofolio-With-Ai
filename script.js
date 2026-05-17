    // ========== DATA ==========
    const SKILLS = [
      { name:'HTML5', icon:'🌐', level:92, color:'#E34F26', glow:'rgba(227,79,38,0.15)', border:'rgba(227,79,38,0.4)', gradient:'linear-gradient(90deg,#E34F26,#b33a10)' },
      { name:'CSS3', icon:'🎨', level:88, color:'#1572B6', glow:'rgba(21,114,182,0.15)', border:'rgba(21,114,182,0.4)', gradient:'linear-gradient(90deg,#1572B6,#0d5a96)' },
      { name:'JavaScript', icon:'JS', level:85, color:'#F7DF1E', glow:'rgba(247,223,30,0.15)', border:'rgba(247,223,30,0.4)', gradient:'linear-gradient(90deg,#F7DF1E,#c9b800)' },
      { name:'React.js', icon:'⚛️', level:78, color:'#61DAFB', glow:'rgba(97,218,251,0.15)', border:'rgba(97,218,251,0.4)', gradient:'linear-gradient(90deg,#61DAFB,#21a0c4)' },
      { name:'Tailwind', icon:'🌊', level:80, color:'#38BDF8', glow:'rgba(56,189,248,0.15)', border:'rgba(56,189,248,0.4)', gradient:'linear-gradient(90deg,#38BDF8,#0284c7)' },
      { name:'Bootstrap', icon:'🅱', level:82, color:'#7952B3', glow:'rgba(121,82,179,0.15)', border:'rgba(121,82,179,0.4)', gradient:'linear-gradient(90deg,#7952B3,#5a3d8a)' },
      { name:'Git / GitHub', icon:'🐙', level:75, color:'#f05032', glow:'rgba(240,80,50,0.15)', border:'rgba(240,80,50,0.4)', gradient:'linear-gradient(90deg,#f05032,#b22f15)' },
      { name:'Local Storage', icon:'💾', level:85, color:'#00ff88', glow:'rgba(0,255,136,0.12)', border:'rgba(0,255,136,0.4)', gradient:'linear-gradient(90deg,#00ff88,#00aa55)' },
    ];

    const PROJECTS = [
      {
        num:'01', title:'Food Ordering Web App',
        desc:'A full-featured food ordering platform with item browsing, shopping cart, and user authentication — all powered by Local Storage with no backend required.',
        tags:['JavaScript','HTML/CSS','Bootstrap','Local Storage'],
        bg:'linear-gradient(135deg,#1a0a0a 0%,#2e1010 100%)',
        emoji:'🍕', status:'live', color:'#ff6b35',
        github:'https://github.com/EngMohammedyasser/Food-cart',
        demo:'https://6a066f8552484f335f7b4f4f--statuesque-crostata-75fce7.netlify.app/'
      },
      {
        num:'02', title:'Library Management System',
        desc:'A structured web application to manage library records — including book listings, search functionality, and organized data display. Built with React.js and Tailwind CSS.',
        tags:['React.js','JavaScript','Tailwind CSS'],
        bg:'linear-gradient(135deg,#0a1a0a 0%,#0d2e0d 100%)',
        emoji:'📚', status:'live', color:'#00ff88',
        github:'https://github.com/EngMohammedyasser/Library_Management_System.git',
        demo:'https://mylibrahub.netlify.app/login'
      },
      {
        num:'03', title:'Electronics Store Website',
        desc:'A responsive static website for a new and used electronics marketplace, featuring a clean product display layout and mobile-friendly design.',
        tags:['HTML5','CSS3','Bootstrap'],
        bg:'linear-gradient(135deg,#0a0a1a 0%,#10102e 100%)',
        emoji:'⚡', status:'live', color:'#00d4ff',
        github:'https://github.com/EngMohammedyasser/Project1.git',
        demo:'https://project1-three-swart.vercel.app/'
      },
    ];

    const TIMELINE = [
      {
        emoji:'🎓', period:'2022 – PRESENT',
        role:'B.Sc. Computer Science & Information',
        company:'Faculty of Computers & Information · Assiut University',
        desc:'Studying computer science fundamentals, algorithms, data structures, and web development. Maintaining a 3.8 GPA while building real-world projects outside curriculum.',
        tags:['GPA 3.8/4.0','Year 3','Cairo, Egypt']
      },
      {
        emoji:'⚛️', period:'2023',
        role:'React.js Developer',
        company:'Self-taught · Hands-on Projects',
        desc:'Deep-dived into React.js ecosystem — built the Library Management System using React Hooks, component-based architecture, and Tailwind CSS for a production-quality UI.',
        tags:['React.js','Tailwind CSS','Hooks','Components']
      },
      {
        emoji:'🚀', period:'2023',
        role:'Frontend Developer',
        company:'Personal Projects · Netlify / Vercel',
        desc:'Shipped the Food Ordering App using Vanilla JavaScript and Local Storage for persistence — demonstrating full-app thinking without a backend. Deployed on Netlify.',
        tags:['JavaScript','Local Storage','Bootstrap','Netlify']
      },
      {
        emoji:'📖', period:'2025 – NOW',
        role:'Currently Learning',
        company:'Expanding the Stack',
        desc:'Actively learning React Hooks in depth, REST APIs integration, Node.js for backend basics, and TypeScript for type-safe development. Seeking internship to put skills to work.',
        tags:['React Hooks','REST APIs','Node.js','TypeScript']
      },
    ];

    // ========== CURSOR ==========
    const dot = document.getElementById('cursor-dot');
    const ring = document.getElementById('cursor-ring');
    let mx=0,my=0,rx=0,ry=0;
    document.addEventListener('mousemove', e => {
      mx=e.clientX; my=e.clientY;
      dot.style.transform=`translate(${mx-3}px,${my-3}px)`;
    });
    function animateRing(){ rx+=(mx-rx-18)*0.15; ry+=(my-ry-18)*0.15; ring.style.transform=`translate(${rx}px,${ry}px)`; requestAnimationFrame(animateRing); }
    animateRing();

    // ========== LOADER ==========
    window.addEventListener('load',()=>{ setTimeout(()=>document.getElementById('loader').classList.add('hidden'),2200); });

    // ========== NAVBAR ==========
    window.addEventListener('scroll',()=>{ document.getElementById('navbar').classList.toggle('scrolled',window.scrollY>50); });

    // ========== TYPED TEXT ==========
    const roles = ['Frontend Developer','React.js Developer','UI/UX Enthusiast','CS Student @ Assiut','Open Source Learner'];
    let rIdx=0,cIdx=0,isDeleting=false;
    const typedEl = document.getElementById('typed-text');
    function typeLoop(){
      const current=roles[rIdx];
      if(isDeleting){ typedEl.textContent=current.substring(0,cIdx--); if(cIdx<0){isDeleting=false;rIdx=(rIdx+1)%roles.length;setTimeout(typeLoop,500);return;} setTimeout(typeLoop,50); }
      else{ typedEl.textContent=current.substring(0,cIdx++); if(cIdx>current.length){isDeleting=true;setTimeout(typeLoop,2000);return;} setTimeout(typeLoop,90); }
    }
    setTimeout(typeLoop,2400);

    // ========== TERMINAL ==========
    const termOutput = document.getElementById('term-output');
    const termInput = document.getElementById('term-input');
    let history=[],histIdx=-1;

    const COMMANDS = {
      help: ()=>[
        {cls:'cyan',text:'┌─ Available Commands ──────────────────────┐'},
        {cls:'output',text:'│  about     — Who is Mohammed Yasser?      │'},
        {cls:'output',text:'│  skills    — Technical skill set           │'},
        {cls:'output',text:'│  projects  — Shipped projects              │'},
        {cls:'output',text:'│  education — Academic background           │'},
        {cls:'output',text:'│  contact   — Get in touch                  │'},
        {cls:'output',text:'│  github    — GitHub profile stats          │'},
        {cls:'output',text:'│  clear     — Clear terminal                │'},
        {cls:'cyan',text:'└────────────────────────────────────────────┘'},
      ],
      about: ()=>[
        {cls:'cyan',text:'> Mohammed Yasser — Frontend Developer'},
        {cls:'output',text:''},
        {cls:'output',text:'  3rd-year CS student @ Assiut University.'},
        {cls:'output',text:'  GPA: 3.8 / 4.0  ⭐'},
        {cls:'output',text:'  Based in: Cairo, Egypt 🇪🇬'},
        {cls:'output',text:''},
        {cls:'output',text:'  Skilled in React, JS, CSS & Tailwind.'},
        {cls:'output',text:'  Shipped 3 live projects. Seeking internship.'},
        {cls:'output',text:'  Native Arabic · Intermediate English.'},
      ],
      skills: ()=>[
        {cls:'cyan',text:'> Technical Skills'},
        {cls:'output',text:''},
        {cls:'output',text:'  ████████████  HTML5             92%'},
        {cls:'output',text:'  ███████████░  CSS3              88%'},
        {cls:'output',text:'  ██████████░░  JavaScript        85%'},
        {cls:'output',text:'  ████████████  Local Storage     85%'},
        {cls:'output',text:'  ██████████░░  Bootstrap         82%'},
        {cls:'output',text:'  █████████░░░  React.js          78%'},
        {cls:'output',text:'  █████████░░░  Tailwind CSS      80%'},
        {cls:'output',text:'  █████████░░░  Git / GitHub      75%'},
        {cls:'output',text:''},
        {cls:'cyan',text:'  Learning → Node.js · TypeScript · REST APIs'},
      ],
      projects: ()=>[
        {cls:'cyan',text:'> Shipped Projects'},
        {cls:'output',text:''},
        {cls:'output',text:'  🍕 Food Ordering App    — JS + Local Storage'},
        {cls:'output',text:'  📚 Library Management   — React.js + Tailwind'},
        {cls:'output',text:'  ⚡ Electronics Store    — HTML5 + CSS + Bootstrap'},
        {cls:'output',text:''},
        {cls:'cyan',text:'  → All live on Netlify / Vercel'},
        {cls:'cyan',text:'  → Scroll to #projects for live demos'},
      ],
      education: ()=>[
        {cls:'cyan',text:'> Education'},
        {cls:'output',text:''},
        {cls:'output',text:'  🎓 B.Sc. Computer Science & Information'},
        {cls:'output',text:'     Faculty of Computers & Information'},
        {cls:'output',text:'     Assiut University · 2022 – Present'},
        {cls:'output',text:'     Year 3 · GPA: 3.8 / 4.0'},
      ],
      contact: ()=>[
        {cls:'cyan',text:'> Contact Information'},
        {cls:'output',text:''},
        {cls:'output',text:'  📧 mhmdyasrmohammedyasser@gmail.com'},
        {cls:'output',text:'  📱 01154163480'},
        {cls:'output',text:'  💼 linkedin.com/in/mohammed-yasser'},
        {cls:'output',text:'  ⭐ github.com/EngMohammedyasser'},
        {cls:'output',text:'  📍 Cairo, Egypt'},
        {cls:'output',text:''},
        {cls:'cyan',text:'  → Scroll down to send a message directly'},
      ],
      github: ()=>[
        {cls:'cyan',text:'> GitHub Stats — @EngMohammedyasser'},
        {cls:'output',text:''},
        {cls:'output',text:'  📦 Repositories:     3 public projects'},
        {cls:'output',text:'  🚀 Deployed:         Netlify & Vercel'},
        {cls:'output',text:'  🔥 Active:           Pushing commits regularly'},
        {cls:'output',text:''},
        {cls:'output',text:'  Top langs: JavaScript · HTML/CSS · React'},
      ],
      clear: ()=>null,
    };

    function termPrint(lines){
      lines.forEach((l,i)=>{
        setTimeout(()=>{
          const div=document.createElement('div');
          div.className='terminal-line '+(l.cls||'');
          div.textContent=l.text;
          termOutput.appendChild(div);
          termOutput.scrollTop=termOutput.scrollHeight;
        },i*40);
      });
    }

    function termRun(cmd){
      cmd=cmd.trim().toLowerCase();
      if(!cmd) return;
      history.unshift(cmd); histIdx=-1;
      const cmdLine=document.createElement('div');
      cmdLine.className='terminal-line cmd';
      cmdLine.textContent=`mohammed@portfolio ~ $ ${cmd}`;
      termOutput.appendChild(cmdLine);
      if(cmd==='clear'){ termOutput.innerHTML=''; return; }
      if(COMMANDS[cmd]){ const r=COMMANDS[cmd](); if(r) termPrint(r); }
      else { termPrint([{cls:'error',text:`bash: ${cmd}: command not found. Type 'help' for commands.`}]); }
      termInput.value='';
    }

    termInput.addEventListener('keydown',e=>{
      if(e.key==='Enter'){ termRun(termInput.value); }
      else if(e.key==='ArrowUp'){ e.preventDefault(); if(histIdx<history.length-1){ histIdx++; termInput.value=history[histIdx]; } }
      else if(e.key==='ArrowDown'){ e.preventDefault(); if(histIdx>0){ histIdx--; termInput.value=history[histIdx]; } else { histIdx=-1; termInput.value=''; } }
    });

    // ========== SKILLS RENDER ==========
    const skillsGrid = document.getElementById('skills-grid');
    SKILLS.forEach(s=>{
      skillsGrid.innerHTML+=`
        <div class="skill-card scroll-reveal" style="--card-glow:${s.glow};--card-border:${s.border}">
          <div class="skill-icon" style="background:${s.glow};color:${s.color}">${s.icon}</div>
          <div class="skill-name">${s.name}</div>
          <div class="skill-level-bar"><div class="skill-level-fill" style="width:0%;background:${s.gradient}" data-w="${s.level}%"></div></div>
          <div class="skill-percent">${s.level}%</div>
        </div>`;
    });

    // ========== PROJECTS RENDER ==========
    const projectsGrid = document.getElementById('projects-grid');
    PROJECTS.forEach(p=>{
      projectsGrid.innerHTML+=`
        <div class="project-card scroll-reveal">
          <div class="project-preview">
            <div class="project-preview-bg" style="background:${p.bg}">${p.emoji}</div>
            <div class="project-overlay"></div>
            <div class="project-status ${p.status==='live'?'status-live':'status-wip'}">${p.status==='live'?'● LIVE':'◌ WIP'}</div>
          </div>
          <div class="project-body">
            <div class="project-num">PROJECT ${p.num}</div>
            <div class="project-title" style="color:${p.color}">${p.title}</div>
            <div class="project-desc">${p.desc}</div>
            <div class="project-tags">${p.tags.map(t=>`<span class="project-tag">${t}</span>`).join('')}</div>
            <div class="project-actions">
              <a href="${p.demo}" target="_blank" class="project-btn project-btn-primary">↗ Live Demo</a>
              <a href="${p.github}" target="_blank" class="project-btn project-btn-ghost">⭐ GitHub</a>
            </div>
          </div>
        </div>`;
    });

    // ========== GITHUB STATS ==========
    const ghStats = document.getElementById('gh-stats');
    const stats = [
      {icon:'📦',num:'3',label:'REPOSITORIES',orb:'rgba(0,212,255,0.15)'},
      {icon:'🚀',num:'3',label:'LIVE PROJECTS',orb:'rgba(0,255,136,0.15)'},
      {icon:'⭐',num:'3.8',label:'GPA SCORE',orb:'rgba(247,223,30,0.15)'},
      {icon:'🎓',num:'Yr3',label:'UNIVERSITY',orb:'rgba(124,58,237,0.15)'},
    ];
    stats.forEach(s=>{
      ghStats.innerHTML+=`
        <div class="gh-stat-card" style="--card-orb:${s.orb}">
          <div class="gh-stat-icon">${s.icon}</div>
          <div class="gh-stat-num">${s.num}</div>
          <div class="gh-stat-label">${s.label}</div>
        </div>`;
    });

    // ========== CONTRIBUTION GRAPH ==========
    const contribGrid = document.getElementById('contrib-grid');
    for(let w=0;w<32;w++){
      const week=document.createElement('div'); week.className='contrib-week';
      for(let d=0;d<7;d++){
        const day=document.createElement('div');
        const r=Math.random();
        let cls='contrib-day';
        if(r>0.85) cls+=' contrib-l4';
        else if(r>0.65) cls+=' contrib-l3';
        else if(r>0.45) cls+=' contrib-l2';
        else if(r>0.3) cls+=' contrib-l1';
        day.className=cls;
        week.appendChild(day);
      }
      contribGrid.appendChild(week);
    }

    // ========== LANGUAGE BARS ==========
    const langs=[
      {name:'JavaScript',pct:55,color:'#F7DF1E'},
      {name:'HTML/CSS',pct:30,color:'#E34F26'},
      {name:'React/JSX',pct:12,color:'#61DAFB'},
      {name:'Misc',pct:3,color:'#38BDF8'},
    ];
    const langBars=document.getElementById('lang-bars');
    langs.forEach(l=>{
      langBars.innerHTML+=`
        <div class="lang-item">
          <div class="lang-header"><span class="lang-name">${l.name}</span><span class="lang-pct">${l.pct}%</span></div>
          <div class="lang-track"><div class="lang-fill" style="width:0%;background:${l.color}" data-w="${l.pct}%"></div></div>
        </div>`;
    });

    // ========== TIMELINE ==========
    const timelineEl=document.getElementById('timeline');
    TIMELINE.forEach(item=>{
      timelineEl.innerHTML+=`
        <div class="timeline-item">
          <div class="timeline-dot">${item.emoji}</div>
          <div class="timeline-content">
            <div class="timeline-period">${item.period}</div>
            <div class="timeline-role">${item.role}</div>
            <div class="timeline-company">${item.company}</div>
            <div class="timeline-desc">${item.desc}</div>
            <div class="timeline-tags">${item.tags.map(t=>`<span class="timeline-tag">${t}</span>`).join('')}</div>
          </div>
        </div>`;
    });

    // ========== SCROLL ANIMATIONS ==========
    const observer=new IntersectionObserver((entries)=>{
      entries.forEach(entry=>{
        if(entry.isIntersecting){
          entry.target.classList.add('visible');
          entry.target.querySelectorAll('[data-w]').forEach(bar=>{
            setTimeout(()=>{ bar.style.width=bar.dataset.w; },200);
          });
        }
      });
    },{threshold:0.1});
    document.querySelectorAll('.scroll-reveal,.timeline-item').forEach(el=>observer.observe(el));

    const skillObserver=new IntersectionObserver(entries=>{
      entries.forEach(e=>{ if(e.isIntersecting){ document.querySelectorAll('[data-w]').forEach(bar=>{ bar.style.width=bar.dataset.w; }); } });
    },{threshold:0.3});
    const skillsEl=document.getElementById('skills');
    if(skillsEl) skillObserver.observe(skillsEl);

    // ========== AI ASSISTANT ==========
    let aiOpen=false;
    function toggleAI(){ aiOpen=!aiOpen; document.getElementById('ai-panel').classList.toggle('open',aiOpen); }

    const AI_RESPONSES = {
      skills: "Mohammed's strongest skills are HTML5 (92%), CSS3 (88%), and JavaScript (85%). He's also skilled in React.js, Tailwind CSS, Bootstrap, and Git. Currently expanding into Node.js, TypeScript, and REST APIs.",
      projects: "Mohammed has shipped 3 live projects: 🍕 Food Ordering App (JS + Local Storage on Netlify), 📚 Library Management System (React.js + Tailwind), and ⚡ Electronics Store (HTML5 + Bootstrap on Vercel). All are live and publicly accessible!",
      contact: "You can reach Mohammed at mhmdyasrmohammedyasser@gmail.com, call 01154163480, find him on GitHub at EngMohammedyasser, or connect on LinkedIn. He's based in Cairo, Egypt.",
      about: "Mohammed Yasser is a 3rd-year Computer Science student at Assiut University with a 3.8 GPA. He's a passionate frontend developer with hands-on experience building responsive web apps using React, JavaScript, and modern CSS frameworks. He's actively seeking an internship.",
      default: "Great question! Mohammed is a frontend developer and CS student with skills in React, JavaScript, HTML5, CSS3, and Tailwind. He's shipped 3 live projects and is actively learning Node.js and TypeScript. What would you like to know specifically?"
    };

    function aiQuick(q){ document.getElementById('ai-input').value=q; sendAI(); }

    function sendAI(){
      const input=document.getElementById('ai-input');
      const q=input.value.trim(); if(!q) return;
      input.value='';
      const msgs=document.getElementById('ai-messages');
      msgs.innerHTML+=`<div class="ai-msg user"><div class="ai-msg-avatar human">👤</div><div class="ai-msg-bubble">${q}</div></div>`;
      const typingId='typing-'+Date.now();
      msgs.innerHTML+=`<div class="ai-msg bot" id="${typingId}"><div class="ai-msg-avatar bot">🤖</div><div class="ai-msg-bubble"><div class="ai-typing"><span></span><span></span><span></span></div></div></div>`;
      msgs.scrollTop=msgs.scrollHeight;
      const qLow=q.toLowerCase();
      let resp=AI_RESPONSES.default;
      if(qLow.includes('skill')||qLow.includes('tech')) resp=AI_RESPONSES.skills;
      else if(qLow.includes('project')||qLow.includes('work')||qLow.includes('build')) resp=AI_RESPONSES.projects;
      else if(qLow.includes('contact')||qLow.includes('reach')||qLow.includes('email')||qLow.includes('phone')) resp=AI_RESPONSES.contact;
      else if(qLow.includes('about')||qLow.includes('who')||qLow.includes('mohammed')) resp=AI_RESPONSES.about;
      setTimeout(()=>{
        document.getElementById(typingId).outerHTML=`<div class="ai-msg bot"><div class="ai-msg-avatar bot">🤖</div><div class="ai-msg-bubble">${resp}</div></div>`;
        msgs.scrollTop=msgs.scrollHeight;
      },1200);
    }

    // ========== CONTACT FORM ==========
    function submitForm(){
      const name=document.getElementById('f-name').value;
      const email=document.getElementById('f-email').value;
      const msg=document.getElementById('f-message').value;
      if(!name||!email||!msg){ alert('Please fill in all required fields.'); return; }
      const btn=document.querySelector('.form-submit');
      btn.textContent='✓ Message Sent!';
      btn.style.background='linear-gradient(135deg,var(--green),#00aa55)';
      setTimeout(()=>{
        btn.textContent='Send Message ↗'; btn.style.background='';
        ['f-name','f-email','f-subject','f-message'].forEach(id=>document.getElementById(id).value='');
      },3000);
    }

    // ========== PARTICLES ==========
    (function(){
      const canvas=document.createElement('canvas');
      canvas.style.cssText='position:fixed;inset:0;z-index:0;pointer-events:none;opacity:0.4';
      document.body.prepend(canvas);
      const ctx=canvas.getContext('2d');
      let W,H,particles=[];
      function resize(){ W=canvas.width=window.innerWidth; H=canvas.height=window.innerHeight; }
      resize(); window.addEventListener('resize',resize);
      for(let i=0;i<60;i++) particles.push({x:Math.random()*1920,y:Math.random()*1080,vx:(Math.random()-0.5)*0.3,vy:(Math.random()-0.5)*0.3,r:Math.random()*1.5+0.5,a:Math.random()});
      function draw(){
        ctx.clearRect(0,0,W,H);
        particles.forEach(p=>{
          p.x+=p.vx; p.y+=p.vy;
          if(p.x<0)p.x=W; if(p.x>W)p.x=0; if(p.y<0)p.y=H; if(p.y>H)p.y=0;
          ctx.beginPath(); ctx.arc(p.x,p.y,p.r,0,Math.PI*2);
          ctx.fillStyle=`rgba(0,212,255,${p.a*0.6})`; ctx.fill();
        });
        particles.forEach((a,i)=>{ particles.slice(i+1).forEach(b=>{ const d=Math.hypot(a.x-b.x,a.y-b.y); if(d<120){ ctx.beginPath(); ctx.moveTo(a.x,a.y); ctx.lineTo(b.x,b.y); ctx.strokeStyle=`rgba(0,212,255,${(1-d/120)*0.15})`; ctx.lineWidth=0.5; ctx.stroke(); } }); });
        requestAnimationFrame(draw);
      }
      draw();
    })();
 