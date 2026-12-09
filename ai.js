/* Heliperion AI: a built-in assistant that answers from this site's own content */
(function(){
  const robot = id => `<svg viewBox="0 0 64 64" aria-hidden="true"><defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#5b6cf0"/><stop offset="1" stop-color="#8b5cf6"/></linearGradient></defs>
   <line x1="32" y1="6" x2="32" y2="14" stroke="#8da0ff" stroke-width="2.2" stroke-linecap="round"/><circle class="ant" cx="32" cy="5.5" r="3.2" fill="#5eead4"/>
   <rect x="4.5" y="25" width="6" height="13" rx="3" fill="#3f53e0"/><rect x="53.5" y="25" width="6" height="13" rx="3" fill="#3f53e0"/>
   <rect x="10" y="13" width="44" height="35" rx="14" fill="url(#${id})" stroke="#ffffff55"/><rect x="15" y="19" width="34" height="23" rx="10" fill="#080818"/>
   <rect class="eye" x="21" y="26" width="7" height="9" rx="3.5" fill="#5eead4"/><rect class="eye" x="36" y="26" width="7" height="9" rx="3.5" fill="#5eead4"/>
   <path d="M27 38.5q5 3 10 0" fill="none" stroke="#8da0ff" stroke-width="2" stroke-linecap="round"/><rect x="19" y="50" width="26" height="9" rx="4.5" fill="url(#${id})" opacity=".9"/></svg>`;
  const root = document.createElement('div'); root.id = 'ai';
  root.innerHTML = `<div class="ai-panel" id="ai-panel" hidden role="dialog" aria-label="Heliperion AI chat">
    <div class="ai-h">${robot('rg2')}<div class="ai-brand-meta"><b>Heliperion AI</b><small><i></i>Online <span>·</span> Your personal site guide</small></div><span class="ai-head-tag">AI ASSISTANT</span><button id="ai-x" aria-label="Close chat">\u00d7</button></div>
    <div class="ai-msgs" id="ai-msgs" aria-live="polite"></div><div class="ai-chips" id="ai-chips"></div>
    <form class="ai-f" id="ai-form"><input id="ai-in" type="text" placeholder="Message Heliperion AI..." aria-label="Ask Heliperion AI" autocomplete="off"><button class="ai-send" type="submit" aria-label="Send message" title="Send message"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12 20 4l-5 16-3-7-8-1Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="m12 13 8-9" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg></button></form></div>
   <div class="ai-tip" id="ai-tip" hidden>Hi! Ask me anything about Yash</div>
   <button class="ai-fab" id="ai-fab" aria-label="Open Heliperion AI chat">${robot('rg1')}</button>`;
  document.body.appendChild(root);
  const $a = s => root.querySelector(s), msgs = $a('#ai-msgs');
  const lk = (...a) => `<div class="ai-links">${a.map(([l, h]) => `<a href="${h}"${h.startsWith('http') ? ' target="_blank" rel="noopener"' : ''}>${l}</a>`).join('')}</div>`;
  const li = a => `<ul>${a.map(x => `<li>${x}</li>`).join('')}</ul>`;
  const word = (q, w) => new RegExp('\\b' + w + '\\b', 'i').test(q);

  /* ---- general knowledge entries (keywords are matched as word starts) ---- */
  const KB = [
   {k:'hi hello hey namaste hola', a:() => 'Hello! I am Heliperion AI. I know what is on this site: Yash\u2019s projects, research papers, skills, roadmap, notes, goals and contact details. What would you like to know?'},
   {k:'thanks thank bye great awesome cool', a:() => 'Happy to help! Ask me anything else about Yash or this site.'},
   {k:'who are you ai bot robot assistant heliperion techvault', a:() => 'I am Heliperion AI, a built-in assistant. I answer from the content of this site only. I do not browse LinkedIn or GitHub live, but I know the links and what is on every page here.'},
   {k:'who yash about introduce himself tell him background story', a:() => 'Yash Jadhav is a Computer Science and Engineering student at NMIET, Pune. He works across cybersecurity, AI/ML and full-stack development, writes research papers, and is a researcher at IEEE NMIET and a cybersecurity researcher and CTF analyst at OWASP NMIET.' + lk(['About','#about'],['Resume','#resume'])},
   {k:'education study college university nmiet sgpa diploma polytechnic ssc school marks percentage degree', a:() => 'Education:' + li(['B.E. in Computer Science and Engineering, NMIET (09/2025 \u2013 06/2028), SE SGPA 8.59, First Class with Distinction','Diploma in Computer Engineering, Marathwada Mitra Mandal\u2019s Polytechnic (2022 \u2013 2025), 90.00%','SSC, Matru Vidyalaya (2021 \u2013 2022), 75.40%']) + lk(['Resume','#resume'])},
   {k:'skill skills expertise good', a:() => 'Skills: ' + SKILLS.join(', ') + '.' + lk(['Technologies & skills','#technologies'])},
   {k:'tech technology technologies stack tools', a:() => 'Tech stack: ' + TECH.map(t => t[0]).join(', ') + '. Ask about any one of them for details.' + lk(['Technologies','#technologies'])},
   {k:'roadmap path pro basic advanced intermediate learn guide', a:() => 'There are basic-to-pro roadmaps for ' + Object.keys(ROAD).join(', ') + '. Each has four levels: Basic, Intermediate, Advanced and Pro. Ask for one, for example "roadmap for networking".' + lk(['Open roadmap','#technologies'])},
   {k:'project projects built work portfolio', a:() => 'Projects:' + li(PROJECTS.map(p => `<b>${p.name}</b> (${p.cat})`)) + 'Each project card has a Read more section, slides and a GitHub link.' + lk(['Projects','#projects'])},
   {k:'paper papers research publication publications conference journal published', a:() => 'Research papers:' + li(PAPERS.map(p => `<b>${p.v}</b>: ${p.t}`)) + lk(['Research Papers','#research-papers'])},
   {k:'certificate certificates certified', a:() => 'Certificates: the Smart India Hackathon 2026 internal round certificate (Team PolarisX, 4 September 2026) and the JOIREM certificate of publication for FitConnect.' + lk(['Certificates','#certificates'])},
   {k:'hackathon sih smart polarisx', a:() => 'Yash took part in the Smart India Hackathon 2026 internal round on 4 September 2026 with Team PolarisX, representing NMIET.' + lk(['Certificates','#certificates'])},
   {k:'achievement achievements award offer imun internship intern', a:() => 'Achievement: an internship offer from International Model United Nations (IMUN) as a Social Media Marketing Intern.' + lk(['Achievements','#achievements'])},
   {k:'note notes study unit syllabus', a:() => (NOTES.length ? 'Notes:' + li(NOTES.map(n => `${n.u}: ${n.t} (${n.pg} pages)`)) + 'You can search, read and download them.' : 'New study notes are coming soon on the Notes page.') + lk(['Notes','#notes'])},
   {k:'goal goals task tasks streak badge badges dots green progress habit', a:() => { const s = realStats(), b = BADGES.filter(x => G.badges[x.id]).length;
      return `In this browser: ${G.goals.length} goal${G.goals.length === 1 ? '' : 's'} (${s.goalsDone} achieved), ${s.total} tasks completed in the last year, a current streak of ${s.cur} day${s.cur === 1 ? '' : 's'}, and ${b} of ${BADGES.length} badges unlocked. The Goals page has a GitHub-style green dots graph, analysis, goal tracking, and badges. Every goal gets its own badge that unlocks when the goal is achieved.` + lk(['Goals','#goals']); }},
   {k:'security ctf capture flag owasp', a:() => 'Security & CTF is a coming-soon page for write-ups, labs and checklists. Yash is a Cybersecurity Researcher & CTF Analyst at OWASP NMIET.' + lk(['Security & CTF','#security-ctf'])},
   {k:'contact email mail phone call number reach message hire', a:() => `You can reach Yash at <b>${C.email}</b> or on <b>${C.phone}</b>. The Contact page also has a message form.` + lk(['Contact','#contact'])},
   {k:'linkedin github orcid profile social link links', a:() => 'Profiles:' + li([`LinkedIn: linkedin.com/in/yashjadhav1812`, `GitHub: github.com/yashjadhav1812`, `ORCID: 0009-0003-3000-4571`]) + 'I know these links, but I cannot read the live content of those sites.' + lk(['LinkedIn', C.li],['GitHub', C.gh],['ORCID', C.orcid])},
   {k:'resume cv download', a:() => 'The Resume page shows his resume as styled text next to the PDF, with View and Download buttons.' + lk(['Resume','#resume'])},
   {k:'learning currently studying now learn', a:() => 'Yash is currently learning ' + LEARN.join(', ').toLowerCase() + '.' + lk(['Roadmaps','#technologies'])},
   {k:'organization organizations ieee society club member', a:() => 'Organizations:' + li(['OWASP NMIET: Cybersecurity Researcher & CTF Analyst (10/2026 \u2013 Present)','IEEE NMIET: Researcher (07/2026 \u2013 Present)'])},
   {k:'interest interests hobby hobbies fitness', a:() => 'Interests: technology innovation, research and development, CTF challenges, fitness and continuous learning.'},
   {k:'language languages speak', a:() => 'Yash speaks English, Marathi and Hindi. For programming languages, ask about Python, Java or JavaScript.'},
   {k:'help pages site navigate menu what can', a:() => 'I can answer about: about, education, skills, technologies, roadmaps, projects, research papers, certificates, achievements, notes, goals, security & CTF, resume and contact. Try one of the buttons below.'}
  ];
  const SUGGEST = ['Who is Yash?','Show his projects','Research papers','Roadmap for cybersecurity','What is he learning?','How to contact him?'];

  /* ---- specific lookups (checked first) ---- */
  function special(q){
    const tr = [['networking?|network','Networking'],['soc|analyst','SOC Analyst'],['cyber|security|pentest|hacking','Cybersecurity'],['cloud|linux|devops','Cloud & Linux'],['full.?stack|web dev|frontend|backend','Full-Stack Web'],['\\bai\\b|\\bml\\b|machine learning|deep learning','AI / ML'],['\\bui\\b|\\bux\\b|design|figma','UI/UX']];
    if(/roadmap|path|become pro|basic|beginner|advanced|pro\b/.test(q)){ for(const [re, name] of tr) if(new RegExp(re, 'i').test(q)){ const [d, lv] = ROAD[name];
      return `<b>${name} roadmap</b>: ${d}` + li(lv.map((s, i) => `<b>${LV[i]}:</b> ${s.split('|').slice(0, 3).join(', ')}\u2026`)) + lk(['Full roadmap','#technologies']); } }
    for(const t of TECH){ const n = t[0].toLowerCase().replace(' & github', ''); if(word(q, n === 'git' ? 'git(hub)?' : n.replace(/[+.]/g, '\\$&'))) return `<b>${t[0]}</b>: ${t[2]}<br><b>Where Yash uses it:</b> ${t[3]}` + lk(['Technologies','#technologies']); }
    for(const p of PROJECTS){ const re = {a2ids:'a3ids|a2ids|intrusion|ids\\b',agentshield:'agent ?shield|agent',techvault:'(heliperion|techvault) (project|repo|github|site|website)|this (site|website)|how .*built|built with',cipherguard:'cipher ?guard',elevatex:'elevate ?x',capturetheglobe:'capture ?the ?globe',smspectra:'sm ?spectra|sms spam',securepayx:'secure ?pay ?x|payment security|fraud'}[p.id];
      if(re && new RegExp(re, 'i').test(q)){ const m = p.more; return `<b>${p.name}</b><br>${m.ov}` + li(m.feat.slice(0, 4)) + `<b>Built with:</b> ${m.stack}.` + lk(['Read more','#projects'],['GitHub', p.repo]); } }
    const pp = [['iitcee|xai|adaf|vehicle|autonomous','iitcee'],['gscon|6g','gscon'],['histelcon|medical|imaging','histelcon'],['iciccds|federated|iot','iciccds'],['accr|iccct|wireless|sensor|cross-layer','accr'],['fitconnect|joirem|fitness','fitconnect'],['acct|hydrosense|water quality|satellite|sentinel-2','acct'],['emergin|cyber wave|prompt injection|attention routing','emergin'],['mpcon|web3|e-waste|ewaste|blockchain','mpcon'],['radar|mmwave|millimeter','radarconf'],['pesccimcon|harmonic|active power filter|ev charg|smart.grid','pesccimcon'],['apscon|adaptive sensing|building electricity|occupancy','apscon']];
    for(const [re, id] of pp) if(new RegExp(re, 'i').test(q)){ const p = PAPERS.find(x => x.id === id); return `<b>${p.t}</b><br>Venue: ${p.v}.<br>${p.d}` + lk(['Read the paper','#research-papers']); }
    return null;
  }
  function answer(raw){
    const q = ' ' + raw.toLowerCase().replace(/[^a-z0-9+.#& /-]/g, ' ') + ' ';
    const sp = special(q); if(sp) return sp;
    let best = null, bs = 0;
    for(const e of KB){ let s = 0; for(const w of e.k.split(' ')) if(q.includes(' ' + w)) s += w.length > 3 ? 2 : 1; if(s > bs){ bs = s; best = e; } }
    return best ? best.a() : 'I am not sure about that. I only know what is on this site: about, education, skills, technologies, roadmaps, projects, papers, certificates, achievements, notes, goals, security & CTF, resume and contact. Try one of the buttons below.';
  }

  /* ---- chat UI ---- */
  const add = (html, who) => { const d = document.createElement('div'); d.className = 'ai-m ' + who; d.innerHTML = html; msgs.appendChild(d); msgs.scrollTop = msgs.scrollHeight; return d; };
  function ask(text){
    text = text.trim(); if(!text) return;
    add(esc(text), 'me'); const t = add('<span class="ai-dots"><span></span><span></span><span></span></span>', 'bot');
    setTimeout(() => { t.innerHTML = answer(text); msgs.scrollTop = msgs.scrollHeight; }, 450 + Math.random() * 350);
  }
  const chips = $a('#ai-chips'); chips.innerHTML = SUGGEST.map(s => `<button type="button">${s}</button>`).join('');
  chips.onclick = e => { if(e.target.tagName === 'BUTTON') ask(e.target.textContent); };
  $a('#ai-form').onsubmit = e => { e.preventDefault(); const i = $a('#ai-in'); ask(i.value); i.value = ''; };
  let started = false;
  const panel = $a('#ai-panel'), tip = $a('#ai-tip');
  const toggle = open => { panel.hidden = !open; tip.hidden = true; if(open){ if(!started){ started = true; add(KB[0].a(), 'bot'); } setTimeout(() => $a('#ai-in').focus(), 50); } };
  $a('#ai-fab').onclick = () => toggle(panel.hidden); $a('#ai-x').onclick = () => toggle(false);
  addEventListener('keydown', e => { if(e.key === 'Escape' && !panel.hidden) toggle(false); });
  root.addEventListener('click', e => { if(e.target.closest('.ai-links a[href^="#"]') && innerWidth < 700) toggle(false); });
  setTimeout(() => { if(panel.hidden){ tip.hidden = false; setTimeout(() => tip.hidden = true, 6000); } }, 3500);
})();
