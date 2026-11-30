/* TechVault – main script (pages, goals, roadmap, downloads) */
const $ = (s, r = document) => r.querySelector(s);
const PAGES = [
  ['home','Home'],['technologies','Technologies'],['projects','Projects'],['resume','Resume'],
  ['certificates','Certificates'],['notes','Notes'],['achievements','Achievements'],['goals','Goals'],
  ['research-papers','Research Papers'],['security-ctf','Security & CTF'],['about','About'],['contact','Contact']
];
const STACK = [['Python','b'],['Java','g'],['JavaScript','c'],['React','b'],['Cybersecurity','c'],['Firebase','g'],['Git & GitHub','p']];
const LEARN = ['Cloud computing','Linux','UI/UX design','SOC analyst skills'];
const SKILLS = ['Full-Stack Application Development','Networking','Cloud Computing','UI/UX Design and Prototyping','Data Structures and Algorithms','Cybersecurity','Research & Development','Git'];
const C = { email:'yashhjadhav.tech@gmail.com', phone:'8999806443', li:'https://linkedin.com/in/yashjadhav1812', gh:'https://github.com/yashjadhav1812', orcid:'https://orcid.org/0009-0003-3000-4571' };
const PDFM = 'application/pdf', PPTM = 'application/vnd.openxmlformats-officedocument.presentationml.presentation';
const DLS = {
 resume:['assets/docs/resume.pdf','Yash_Jadhav_Resume.pdf'],
 sih:['assets/docs/sih-certificate.pdf','Smart_India_Hackathon_2026_Certificate.pdf'],
 offer:['assets/docs/imun-offer-letter.pdf','IMUN_Internship_Offer_Letter.pdf'],
 joirem:['assets/docs/joirem-certificate.jpg','JOIREM_Publication_Certificate.jpg','image/jpeg'],
 iitcee:['assets/docs/paper-iitcee.pdf','XAI-ADAF_IITCEE_Paper.pdf'],
 gscon:['assets/docs/paper-gscon.pdf','6G-Plus_GScon_Paper.pdf'],
 histelcon:['assets/docs/paper-histelcon.pdf','Medical_Imaging_HISTELCON_Paper.pdf'],
 iciccds:['assets/docs/Yjadhav01.pdf','Federated_Edge_IDS_ICICCDS_Paper.pdf'],
 accr:['assets/docs/paper-accr.pdf','ACCR_WSN_ICCCT_Paper.pdf'],
 fitconnect:['assets/docs/paper-fitconnect.pdf','FitConnect_JOIREM_Paper.pdf'],
 'a2ids-pdf':['assets/docs/a2ids-presentation.pdf','A3IDS_Presentation.pdf'],
 'agentshield-pdf':['assets/docs/agentshield-presentation.pdf','AgentShield_AI_Presentation.pdf'],
 'smsentinel-pdf':['assets/docs/smsentinel-presentation.pdf','SMSentinel_Presentation.pdf'],
 'techvault-pdf':['assets/docs/techvault-presentation.pdf','TechVault_Presentation.pdf'],
 'at-unit1':['assets/docs/at-unit1.pdf','AT_Unit1_Finite_Automata_Regular_Expressions.pdf'],
 'at-unit2':['assets/docs/at-unit2.pdf','AT_Unit2_Context_Free_Grammars.pdf'],
 'at-pda':['assets/docs/at-pda.pdf','AT_Pushdown_Automata.pdf'],
 'at-tm':['assets/docs/at-tm.pdf','AT_Turing_Machines.pdf'],
 'at-lba':['assets/docs/at-lba.pdf','AT_Linear_Bounded_Automata.pdf'],
 acct:['assets/docs/paper-acct.pdf','HydroSense_ACCT_Paper.pdf'],
 emergin:['assets/docs/paper-emergin.pdf','Cyber_Wave_EMERGIN_Paper.pdf'],
 mpcon:['assets/docs/paper-mpcon.pdf','Web3_EWaste_MPCON_Paper.pdf'],
 radarconf:['assets/docs/paper-radarconf.pdf','mmWave_Radar_RadarConf_Paper.pdf'],
 pesccimcon:['assets/docs/paper-pesccimcon.pdf','Active_Power_Filter_PESCCIMCON_Paper.pdf'],
 apscon:['assets/docs/paper-apscon.pdf','Adaptive_Sensing_APSCON_Paper.pdf'],
};
const P = {
  gh:'M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.56v-2c-3.2.7-3.87-1.37-3.87-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.42-2.7 5.4-5.27 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z',
  li:'M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z'
};
const ICON = {
  mail:'<path d="M3 5h18v14H3z"/><path d="m3 6 9 7 9-7"/>',
  phone:'<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>',
  pin:'<path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/>',
  dl:'<path d="M12 3v12m0 0-4-4m4 4 4-4M4 19h16"/>',
  eye:'<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  lock:'<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
  send:'<path d="M22 2 11 13M22 2l-7 20-4-9-9-4 20-7z"/>',
  plus:'<path d="M12 5v14M5 12h14"/>',
  check:'<path d="m5 12 5 5 9-10"/>'
};
const ic = n => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${ICON[n]}</svg>`;
const brand = n => `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="${P[n]}"/></svg>`;
const GHI = brand('gh').replace('<svg','<svg class="ic" style="fill:currentColor;stroke:none"');
const ORC = '<svg viewBox="0 0 256 256" aria-hidden="true"><circle cx="128" cy="128" r="128" fill="#A6CE39"/><path fill="#fff" d="M86.3 186.2H70.9V79.1h15.4v107.1zM108.9 79.1h41.6c39.6 0 57 28.3 57 53.6 0 27.5-21.5 53.6-56.8 53.6h-41.8V79.1zm15.4 93.3h24.5c34.9 0 42.9-26.5 42.9-39.7 0-21.5-13.7-39.7-43.7-39.7h-23.7v79.4zM88.7 56.8c0 5.5-4.5 10.1-10.1 10.1s-10.1-4.6-10.1-10.1c0-5.6 4.5-10.1 10.1-10.1s10.1 4.6 10.1 10.1z"/></svg>';
const head = (t, d) => `<div class="ph"><h1>${t}</h1><p class="lead">${d}</p></div>`;
const open = (title, src, type = 'pdf') => `data-open="${src}|${title}|${type}"`;
const dlBtn = (id, label = 'Download', cls = 'ghost') => `<a class="btn ${cls} sm" href="${DLS[id][0]}" data-dl="${id}" download="${DLS[id][1]}">${ic('dl')} ${label}</a>`;
const esc = s => String(s).replace(/[&<>"]/g, m => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m]));

/* ---------- data ---------- */
const TECH = [
 ['Python','b','A readable, versatile language that dominates data science, AI and security tooling.','Machine learning and security projects: A3IDS (Random Forest, PyTorch autoencoder, SHAP), SMSentinel text classification, and the simulators behind my research papers.'],
 ['Java','g','A strongly typed, object-oriented language used for large, reliable applications and Android.','Object-oriented programming and data structures.'],
 ['JavaScript','c','The language of the web: interactive pages, apps and servers.','This TechVault site, and the front end of web and mobile apps such as FitConnect (React Native).'],
 ['React','b','A component-based library for building fast, maintainable user interfaces.','Web interfaces and cross-platform mobile apps (React Native in FitConnect).'],
 ['Cybersecurity','c','Protecting systems, networks and data from attacks, from detection to response.','Intrusion detection (A3IDS), AI agent security (AgentShield AI), CTF challenges and research with OWASP NMIET.'],
 ['Firebase','g','Google\u2019s backend platform: authentication, real-time database, hosting and storage.','User data and authentication in FitConnect, and hosting for my portfolio.'],
 ['Git & GitHub','p','Version control and collaboration: track every change, branch safely and share code.','All my projects live on GitHub at github.com/yashjadhav1812.']
];
const LV = ['Basic','Intermediate','Advanced','Pro'];
const ROAD = {
 'Networking':['Networking fundamentals to enterprise and cloud networks.',[
  'OSI and TCP/IP models|IP addressing and subnetting|Switches, routers, MAC and ARP|DNS, DHCP, HTTP and HTTPS|ping, traceroute and basic tools',
  'VLANs and trunking|Static routing, RIP and OSPF|NAT, ACLs and firewalls|TCP and UDP in depth|Packet analysis with Wireshark',
  'BGP and enterprise routing|VPNs: IPsec and WireGuard|Wireless security (WPA3)|IDS/IPS placement|Network automation with Python',
  'Design secure campus and data-centre networks|Zero-trust and SD-WAN|Cloud networking: VPCs and peering|Certifications: CCNA, then CCNP|Troubleshoot at scale and mentor others']],
 'Cybersecurity':['From security basics to red, blue and purple team work.',[
  'CIA triad, threats and attacks|Linux and Windows basics|Hashing and encryption basics|OWASP Top 10 overview|Passwords, MFA and safe habits',
  'Web testing: SQLi, XSS, CSRF|Nmap, Burp Suite and Metasploit basics|Vulnerability scanning|Beginner CTFs: picoCTF, TryHackMe|Secure coding basics',
  'Network and Active Directory pentesting|Reverse engineering and malware basics|Cloud and container security|Threat modelling (STRIDE)|Digital forensics and incident response',
  'Red, blue and purple team operations|Exploit development and advanced CTFs|Publish research, CVEs and papers|Certifications: Security+, CEH, OSCP|Lead security programs and mentor']],
 'SOC Analyst':['Becoming a detection and response specialist.',[
  'SOC roles, tiers and workflow|Windows and syslog log basics|Networking and Linux fundamentals|MITRE ATT&CK introduction|Phishing, malware and brute force attacks',
  'SIEM basics: Splunk, Elastic, Wazuh|Alert triage and false positives|Phishing email analysis|EDR basics|Threat intelligence and IOCs',
  'Detection rules: Sigma and SPL|Incident response playbooks|Threat hunting|Malware sandboxing|SOAR automation',
  'Lead investigations and handovers|Detection engineering and purple teaming|Metrics and management reporting|Certifications: Security+, CySA+, BTL1|Mentor junior analysts']],
 'Cloud & Linux':['Linux administration to cloud architecture and DevSecOps.',[
  'Linux file system, permissions and shell|Processes, services and package managers|IaaS, PaaS and SaaS concepts|SSH and networking basics|Bash scripting and Git',
  'Users, cron, systemd and logs|AWS, Azure or GCP core services and IAM|Docker containers|Web servers: Nginx|VPCs and security groups',
  'Kubernetes basics|Infrastructure as Code with Terraform|CI/CD pipelines|Monitoring: Prometheus and Grafana|Cloud security and cost control',
  'Design resilient multi-region systems|DevSecOps and compliance automation|Certifications: AWS Cloud Practitioner, Solutions Architect|Linux Foundation LFCS|Lead cloud migrations']],
 'Full-Stack Web':['Building and shipping complete web products.',[
  'HTML, CSS and JavaScript fundamentals|Git and GitHub|Responsive design|DOM and events|Fetching data from APIs',
  'React and state management|Node/Express or Flask backends|REST APIs and authentication|SQL, NoSQL and Firebase|Deploying apps',
  'TypeScript and testing|Security: OWASP and JWT|Performance and accessibility|Docker and CI/CD|System design basics',
  'Architect scalable full-stack systems|Real-time and offline-first apps|Open-source contributions|Code review and mentoring|Ship products end to end']],
 'AI / ML':['From Python and statistics to production and AI security.',[
  'Python, NumPy and pandas|Statistics and linear algebra|Supervised vs unsupervised learning|scikit-learn basics|Accuracy, precision, recall and F1',
  'Regression, classification and clustering|Feature engineering and PCA|Ensembles: Random Forest and boosting|Cross-validation and tuning|Notebooks to real projects',
  'Deep learning with PyTorch or TensorFlow|NLP and computer vision|Explainable AI: SHAP and LIME|Federated learning and privacy|MLOps basics',
  'Research and publish papers|Production ML and monitoring|AI security: adversarial ML, prompt injection|Competitions and open source|Lead ML projects']],
 'UI/UX':['Design thinking to design systems and product ownership.',[
  'Layout, colour and typography|Figma basics|User research and personas|Wireframes|Accessibility basics',
  'Design systems and components|Prototyping and interactions|Usability testing|Information architecture|Responsive design',
  'Advanced Figma and auto layout|Motion design|Developer handoff|Data-driven UX and A/B tests|Accessibility with WCAG',
  'Own end-to-end product design|Build and maintain design systems|Portfolio case studies|Lead design critiques|Mentor designers']]
};
const LEARNING_TRACKS = ['Cloud & Linux','UI/UX','SOC Analyst'];

const PROJECTS = [
 {cat:'Cybersecurity', id:'a2ids', name:'A3IDS \u2013 Adaptive AI Autonomous Intrusion Detection System', repo:'https://github.com/yashjadhav1812/A3IDS-Adaptive-AI-Autonomous-Intrusion-Detection-System',
  short:'An explainable AI-assisted network intrusion detection pipeline. A Random Forest classifies known attacks, an autoencoder flags unusual traffic, SHAP explains each alert, and a dashboard turns it into an analyst brief.',
  tags:['Random Forest','Autoencoder','SHAP','Python'],
  more:{ov:'A3IDS loads network-flow data, classifies known attacks, scores unusual traffic, explains every alert and gives analysts a short brief, so they can inspect evidence instead of trusting a label blindly.',
   feat:['Known attack classification with a Random Forest (DoS, DDoS, PortScan and other trained classes)','Anomaly detection with a PyTorch autoencoder that flags high reconstruction error','Explainable alerts: SHAP shows which traffic features drove each decision','Analyst brief from Gemini, Ollama or a rule-based fallback','Dashboard with alert feed, feedback logging and reports'],
   how:['Load CICIDS-style CSV data or synthetic flows','Clean and prepare features','Detect: Random Forest and autoencoder','Explain with SHAP','Write the analyst brief','Analyst reviews and gives feedback'],
   stack:'Python, Flask, PyTorch, Random Forest, SHAP', note:'An anomaly is not proof of a zero-day attack. The system supports investigation and does not replace a full security stack.'}},
 {cat:'Cybersecurity', id:'agentshield', name:'AgentShield AI', repo:'https://github.com/yashjadhav1812/AgentShield-AI',
  short:'A policy-enforcement and monitoring layer between an AI agent and its tools. It defends against prompt injection, enforces permissions, protects sensitive data and logs every decision.',
  tags:['AI Security','Prompt Injection','Policy Engine'],
  more:{ov:'AI agents can be manipulated through the content they read or the tools they use. AgentShield AI sits between the agent and its tools and checks every sensitive action before it runs.',
   feat:['Prompt-injection defense: untrusted content is treated as data, not authority','Permission enforcement for approved tools, actions, destinations and scopes','Sensitive-data protection: detect and redact secrets before tool calls','Risk-based approvals for high-impact actions like sending or deleting','Audit logs and alerts in a security dashboard'],
   how:['Observe the proposed tool call','Inspect for injection and secret patterns','Evaluate against policy and risk','Enforce: allow, block, redact or ask a human','Record the decision for audit'],
   stack:'AI agents, policy and risk engine, middleware, dashboard', note:'It is defense in depth, not a promise of perfect prevention. Detection can miss attacks and policies need tuning.'}},
 {cat:'Machine Learning', id:'smsentinel', name:'SMSentinel \u2013 SMS Spam Detection', repo:'https://github.com/yashjadhav1812/SMSentinel-SMS-Spam-Detection',
  short:'Real-time SMS spam and phishing detection with explainable ML verdicts, URL inspection and batch scanning.',
  tags:['Machine Learning','Naive Bayes','TF-IDF','Flask','Python'],
  more:{ov:'SMSentinel is a full-stack ML plus heuristic SMS inspection engine. It does not only say a message looks suspicious: it shows which words, links and urgency signals make it risky, and how confident the model is. In the slides, four models were compared on 1,034 unseen test messages from the UCI SMS Spam Collection, and Naive Bayes reached 98.9% accuracy.',
   feat:['Real-time classifier: TF-IDF (1\u20132 n-grams) with Multinomial Naive Bayes','Explainable predictions: inline word highlights and per-word signal chips','URL and phishing inspection: link shorteners, raw IP hosts, unencrypted http links','Heuristics and a code guard for urgency, prize bait and OTP-plus-link traps','Batch scanner for up to 100 messages from pasted text or .txt/.csv files','Live telemetry, a user-verified confusion matrix, and TXT, JSON and PDF reports'],
   how:['Normalize the text','Vectorize with TF-IDF','Classify with the trained model','Inspect URLs and heuristics','Explain and log the verdict'],
   stack:'Python, Flask, scikit-learn, TF-IDF, Naive Bayes', note:'Short standalone OTP texts can score high, and the model is trained on the UCI SMS corpus, so new slang needs retraining. Heuristics complement user caution.'}},
 {cat:'Web Development', id:'techvault', th:'assets/thumbs/techvault.png', name:'TechVault', repo:'https://github.com/yashjadhav1812/TechVault',
  short:'My personal tech workspace in one site: skills, roadmaps, projects, resume, certificates, notes, research papers, goals with badges, and an AI assistant.',
  tags:['HTML','CSS','JavaScript'],
  more:{ov:'TechVault is where I keep everything I learn and build, so I can find it again. It is a single website with a page for each part of my work, and a built-in assistant that answers questions about it.',
   feat:['Profile home page with animated hello text and a tech-stack card','Technologies, skills and basic-to-pro roadmaps with progress tracking','Projects with slides and read-more details, plus resume, certificates, notes and research papers','Goals page with GitHub-style green dots, analysis and badges','TechVault AI, a floating robot that answers from the site\u2019s content','Contact page with a message form'],
   how:['Plain HTML, CSS and JavaScript, with no framework','Pages are drawn by JavaScript from data in the code','Goals, tasks and roadmap progress are saved in the browser','Documents open in a built-in PDF viewer'],
   stack:'HTML, CSS, JavaScript', note:'Goals and progress are saved in the visitor\u2019s own browser, so each visitor sees their own.'}}
];
const CERTS = [
 { cat:'Hackathon', id:'sih', t:'Smart India Hackathon 2026 \u2013 Internal Round', s:'Team PolarisX \u00b7 NMIET \u00b7 4 September 2026', img:'assets/thumbs/sih.jpg', src:'assets/docs/sih-certificate.pdf', type:'pdf' },
 { cat:'Research Paper', id:'joirem', t:'Certificate of Publication \u2013 FitConnect: The Fitness Community App', s:'JOIREM', img:'assets/docs/joirem-certificate.jpg', src:'assets/docs/joirem-certificate.jpg', type:'img' }
];
const PAPERS = [
 {v:'IITCEE',t:'An Explainable AI-Based Intrusion Detection and Adaptive Defense Framework for Connected and Autonomous Vehicles',d:'XAI-ADAF: intrusion detection, SHAP/LIME explanations, risk scoring and safety-constrained defence for vehicle networks.',id:'iitcee',f:'paper-iitcee.pdf'},
 {v:'IEEE GScon',t:'Ideated 6G+: A Unified Framework for AI-Native, Energy-Aware, and Non-Terrestrial Networks',d:'A five-plane architecture for predictive allocation, energy control, terrestrial\u2013LEO handover, AI-state migration and self-healing security.',id:'gscon',f:'paper-gscon.pdf'},
 {v:'IEEE HISTELCON',t:'A Century of Medical Imaging Evolution: From Ionizing Radiation to Computational Acoustic Tomography',d:'A historical review of medical imaging across three technological eras, from X-rays and CT to ultrasound tomography.',id:'histelcon',f:'paper-histelcon.pdf'},
 {v:'ICICCDS',t:'Privacy-Aware Adaptive Federated Edge Intelligence for Real-Time Intrusion Detection in Heterogeneous IoT Networks',d:'A federated edge framework combining resource-matched training, quality-aware aggregation and differentially private, sparsified updates.',id:'iciccds',f:'Yjadhav01.pdf'},
 {v:'ICCCT',t:'Adaptive Cross-Layer Resource Coordination for Reliable and Energy-Efficient Wireless Sensor Networks Under Dynamic Interference',d:'ACCR: one shared interference and energy estimate drives power, retries, deferral and routing in sensor networks.',id:'accr',f:'paper-accr.pdf'},
 {v:'JOIREM',g:1,t:'FitConnect: The Fitness Community App',d:'A fitness community app that combines personalised tracking, community challenges and live sessions.',id:'fitconnect',f:'paper-fitconnect.pdf'},
 {v:'ACCT',t:'HydroSense: Satellite-Based Water Quality Anomaly Detection and Spatial Investigation Prioritization Using Sentinel-2 Imagery',d:'A satellite-based framework that flags spectrally unusual regions in lakes and reservoirs and prioritises where to investigate water quality, using cloud-masked Sentinel-2 imagery and Google Earth Engine.',id:'acct',f:'paper-acct.pdf'},
 {v:'EMERGIN 2027',t:'Cyber Wave: A Provenance-Aware Attention Routing Framework to Mitigate Indirect Prompt Injection',d:'Gates an AI agent\u2019s tool calls by measuring how much attention they place on untrusted content, to stop indirect prompt injection before a tool runs.',id:'emergin',f:'paper-emergin.pdf'},
 {v:'MPCON 2026',t:'A Web3 Framework for Verifiable E-Waste Lifecycle Management in Cloud Infrastructures',d:'Lifecycle tokens, refundable deposits and an auditor quorum make the end-of-life handling of cloud hardware verifiable and economically enforceable.',id:'mpcon',f:'paper-mpcon.pdf'},
 {v:'RadarConf 2027',t:'Millimeter-Wave Automotive Radar: Advanced Object Detection and Distance Estimation for Intelligent Transportation Systems',d:'76\u201381 GHz FMCW radar with TDM-MIMO arrays for object detection and distance estimation, evaluated with a Monte Carlo simulation.',id:'radarconf',f:'paper-radarconf.pdf'},
 {v:'PESCCIMCON 2027',t:'Harmonic Mitigation in a Smart-Grid Feeder with EV Charging Loads Using a Shunt Active Power Filter Based on Instantaneous p\u2013q Theory',d:'A three-phase shunt active power filter that cuts source-current harmonic distortion on a feeder with a rectifier load and an EV charger.',id:'pesccimcon',f:'paper-pesccimcon.pdf'},
 {v:'IEEE APSCON 2027',t:'Energy-Aware Adaptive Sensing for Occupancy-Informed Short-Term Building Electricity Demand Forecasting',d:'An edge-based sensing framework that adapts sampling rates to occupancy changes and forecast uncertainty, to save sensing energy while keeping forecasts reliable.',id:'apscon',f:'paper-apscon.pdf'}
];
const NOTES = [
 {id:'at-unit1',u:'Unit I',t:'Finite Automata and Regular Expressions',pg:12,topics:['DFA','NFA','NFA with \u03b5-moves','NFA to DFA conversion','Moore and Mealy machines','DFA minimization','Regular expressions','Pumping lemma','Regular grammars','24 solved examples']},
 {id:'at-unit2',u:'Unit II',t:'Context Free Grammars',pg:11,topics:['CFG and derivations','Parse trees','Ambiguity and its removal','Chomsky hierarchy','Simplification of CFG','Chomsky Normal Form','Greibach Normal Form','Left-recursion removal','Expression grammars','23 solved examples']},
 {id:'at-pda',u:'Pushdown Automata',t:'Pushdown Automata Study Guide',pg:16,topics:['What is a PDA','Acceptance modes','DPDA vs NPDA','9 solved examples','CFG to PDA','Practice exercises','SPPU exam question bank','Exam tips']},
 {id:'at-tm',u:'Turing Machines',t:'Turing Machines, Step by Step',pg:50,topics:['TM definition','a\u207fb\u207f and a\u207fb\u207fc\u207f','Palindromes','Unary and binary arithmetic','Multi-track and multi-tape TM','Random access TM','Non-deterministic TM','Universal TM','Halting problem','Post Correspondence Problem']},
 {id:'at-lba',u:'Linear Bounded Automata',t:'Linear Bounded Automata, Step by Step',pg:31,topics:['LBA definition','Tape strips, move by move','a\u207fb\u207f and a\u207fb\u207fc\u207f','w c w','a^(2\u207f)','LBA and grammars']}
];

/* ---------- roadmap progress (saved in this browser) ---------- */
let roadTrack = 'Networking';
let RP = {}; try { RP = JSON.parse(localStorage.getItem('tv_road') || '{}'); } catch(e) {}
const rsave = () => { try { localStorage.setItem('tv_road', JSON.stringify(RP)); } catch(e) {} };
const roadHTML = () => {
  const [desc, levels] = ROAD[roadTrack], done = RP[roadTrack] || {};
  let total = 0, got = 0;
  const cols = levels.map((txt, li) => {
    const items = txt.split('|'); total += items.length;
    return `<div class="lv lv${li}"><div class="lv-h"><span>${li + 1}</span><b>${LV[li]}</b></div>${items.map((it, ii) => {
      const k = li + '.' + ii, on = !!done[k]; if(on) got++;
      return `<label class="rt ${on ? 'on' : ''}"><input type="checkbox" data-rt="${k}" ${on ? 'checked' : ''}><span>${it}</span></label>`; }).join('')}</div>`;
  }).join('');
  const pct = Math.round(got / total * 100);
  return `<div class="tabs">${Object.keys(ROAD).map(k => `<button class="${k === roadTrack ? 'on' : ''}" data-track="${k}">${k}${LEARNING_TRACKS.includes(k) ? ' <i class="ln">learning now</i>' : ''}</button>`).join('')}</div>
   <p class="lead" style="margin-top:16px">${desc}</p>
   <div class="rprog"><div><i style="width:${pct}%"></i></div><span>${got} of ${total} topics done \u00b7 ${pct}%</span></div>
   <div class="road">${cols}</div><p class="note">Tick what you have learned. Your progress is saved in this browser.</p>`;
};

/* ---------- renderers ---------- */
const R = {};
R.technologies = () => head('Technologies','What I work with, what I am good at, and the roadmap to go from basic to pro.') +
  `<h3 class="sh">Technologies</h3><div class="grid">${TECH.map(t => `<article class="tc"><span class="chip tag t-${t[1]}" style="opacity:1;animation:none">${t[0]}</span><p>${t[2]}</p><small><b>Where I use it:</b> ${t[3]}</small></article>`).join('')}</div>
   <h3 class="sh">Skills</h3><div class="grid">${SKILLS.map(s => `<div class="tile">${s}</div>`).join('')}</div>
   <h3 class="sh">Roadmap: basic to pro</h3><div id="road">${roadHTML()}</div>`;

let projFilter = 'All';
R.projects = () => {
  const cats = ['All','Cybersecurity','Machine Learning','Web Development'];
  const list = PROJECTS.filter(p => projFilter === 'All' || p.cat === projFilter);
  return head('Projects','Cybersecurity, machine learning and web projects I have built.') +
  `<div class="tabs">${cats.map(c => `<button class="${c === projFilter ? 'on' : ''}" data-pfilter="${c}">${c}</button>`).join('')}</div>
   <div class="grid cols3">${list.map(p => {
    const deck = p.deck !== false, pdf = `assets/docs/${p.id}-presentation.pdf`, ttl = p.name + ' \u2013 Presentation', m = p.more, th = p.th || `assets/thumbs/${p.id}.jpg`;
    const thumb = deck ? open(ttl, pdf) : open(p.name, th, 'img');
    return `<article class="pc"><div class="pth" style="background-image:url('${th}')" ${thumb}></div>
     <span class="pill ${p.cat === 'Machine Learning' ? 'g' : ''}">${p.cat}</span><h3>${p.name}</h3><p>${p.short}</p>
     <div class="row">${p.tags.map(t => `<span class="pill">${t}</span>`).join('')}</div>
     <details class="more"><summary>Read more</summary>
      <p>${m.ov}</p><h5>Key features</h5><ul>${m.feat.map(f => `<li>${f}</li>`).join('')}</ul>
      <h5>How it works</h5><ol>${m.how.map(f => `<li>${f}</li>`).join('')}</ol>
      <h5>Built with</h5><p>${m.stack}</p><p class="note">${m.note}</p></details>
     <div class="row"><a class="btn ghost sm" href="${p.repo}" target="_blank" rel="noopener">${GHI}GitHub</a>${deck ? `<button class="btn primary sm" ${open(ttl, pdf)}>${ic('eye')} View slides</button>` : ''}</div></article>`; }).join('')}</div>`;
};

R.resume = () => head('Resume','Read it here, view it full screen, or download the PDF.') + `
<div class="rs-bar"><span>${ic('eye')} Resume.pdf</span><span class="acts"><button class="btn ghost sm" ${open('Resume','assets/docs/resume.pdf')}>${ic('eye')} View</button>${dlBtn('resume','Download resume','primary')}</span></div>
<div class="rs">
 <article class="paper">
  <h2>Yash Jadhav</h2><div class="t">Computer Science Engineering Student | Software Developer</div>
  <div class="ct"><span>${ic('mail')} ${C.email}</span><span>${ic('phone')} ${C.phone}</span><span>${ic('pin')} Pune, Maharashtra, India</span></div>
  <h4>SUMMARY</h4><p>Computer Science Engineering student with expertise in full-stack web and mobile application development, computer networking, cybersecurity, and UI/UX design. Actively involved in research and technical initiatives through IEEE and OWASP NMIET, with a strong focus on innovation, emerging technologies, and developing user-centric solutions to real-world challenges.</p>
  <h4>EDUCATION</h4>
  <div class="it"><div><b>Nutan Maharashtra Institute of Engineering and Technology (NMIET)</b><br><em>B.E. in Computer Science and Engineering</em><br>SE SGPA: 8.59, First Class with Distinction</div><small>09/2025 \u2013 06/2028</small></div>
  <div class="it"><div><b>Marathwada Mitra Mandal's Polytechnic</b><br><em>Diploma in Computer Engineering</em><br>Percentage: 90.00%, First Class with Distinction</div><small>07/2022 \u2013 05/2025</small></div>
  <div class="it"><div><b>Matru Vidyalaya</b>, <em>Secondary School Certificate (SSC)</em><br>Percentage: 75.40%</div><small>06/2021 \u2013 03/2022</small></div>
  <h4>SKILLS</h4><div class="chips">${SKILLS.map(s => `<span class="pill">${s}</span>`).join('')}</div>
  <h4>LANGUAGES</h4><p>English \u00b7 Marathi \u00b7 Hindi</p>
  <h4>PROJECTS</h4><div class="it"><div><b>AI Based Intrusion Detection System</b><br>A cybersecurity-focused application that detects and classifies malicious network activity using machine learning, with intelligent, automated threat detection, high accuracy and reduced false positives.</div><small>03/2026 \u2013 04/2026</small></div>
  <h4>INTERESTS</h4><p>Technology Innovation \u00b7 Research &amp; Development \u00b7 CTF Challenges \u00b7 Fitness \u00b7 Continuous Learning</p>
  <h4>PUBLICATIONS</h4><div class="it"><div><b>FitConnect: The Fitness Community App</b><br><em>Journal of International Research for Engineering &amp; Management</em></div><small>03/2025</small></div>
  <h4>ORGANIZATIONS</h4>
  <div class="it"><div><b>OWASP NMIET</b>, <em>Cybersecurity Researcher &amp; CTF Analyst</em></div><small>10/2026 \u2013 Present</small></div>
  <div class="it"><div><b>IEEE NMIET</b>, <em>Researcher</em></div><small>07/2026 \u2013 Present</small></div>
 </article>
 <aside class="rs-right"><iframe src="assets/docs/resume.pdf#page=1&zoom=page-fit&view=Fit" title="Resume PDF"></iframe></aside>
</div>`;

let certFilter = 'All';
R.certificates = () => {
  const cats = ['All','Hackathon','Research Paper'];
  const list = CERTS.filter(c => certFilter === 'All' || c.cat === certFilter);
  return head('Certificates','Hackathon and research paper certificates.') +
   `<div class="tabs">${cats.map(c => `<button class="${c === certFilter ? 'on' : ''}" data-filter="${c}">${c}</button>`).join('')}</div>
    <div class="grid cols3">${list.map(c => `<article class="doc"><div class="th" style="background-image:url('${c.img}')" ${open(c.t, c.src, c.type)}></div>
      <div class="bd"><span class="pill">${c.cat}</span><h3>${c.t}</h3><p>${c.s}</p>
      <div class="row"><button class="btn primary sm" ${open(c.t, c.src, c.type)}>${ic('eye')} View</button>${dlBtn(c.id)}</div></div></article>`).join('')}</div>`;
};

R.notes = () => head('Notes','Study notes you can search, read and download.') +
  `<div class="nsearch"><input id="nsearch" type="text" placeholder="Search notes: DFA, regular expression, CFG, PDA, Turing machine..." aria-label="Search notes" autocomplete="off"></div>
   <h3 class="sh">Automata Theory (Theory of Computation)</h3>
   <div class="grid cols3" id="notegrid">${NOTES.map(n => `<article class="doc" data-text="${esc((n.u + ' ' + n.t + ' ' + n.topics.join(' ')).toLowerCase())}">
     <div class="th" style="background-image:url('assets/thumbs/${n.id}.jpg')" ${open('AT ' + n.u + ' \u2013 ' + n.t, 'assets/docs/' + n.id + '.pdf')}></div>
     <div class="bd"><span class="pill">${n.u} \u00b7 ${n.pg} pages</span><h3>${n.t}</h3>
     <div class="row tp">${n.topics.map(t => `<span class="pill">${t}</span>`).join('')}</div>
     <div class="row"><button class="btn primary sm" ${open('AT ' + n.u + ' \u2013 ' + n.t, 'assets/docs/' + n.id + '.pdf')}>${ic('eye')} Read</button>${dlBtn(n.id)}</div></div></article>`).join('')}
     <article class="doc soon" data-text="more subjects coming soon new notes"><div class="th empty">More subjects coming soon</div><div class="bd"><h3>New notes</h3><p>I will add notes for other subjects here.</p></div></article></div>
   <p class="note" id="nnone" hidden>No notes match that search.</p>`;

R.achievements = () => head('Achievements','Offers, awards and milestones.') +
  `<div class="grid cols3"><article class="doc">
   <div class="th" style="background-image:url('assets/thumbs/offer.jpg')" ${open('IMUN Internship Offer Letter','assets/docs/imun-offer-letter.pdf')}></div>
   <div class="bd"><span class="pill g">Offer letter</span><h3>Social Media Marketing Intern \u2013 International Model United Nations (IMUN)</h3>
   <p>Internship offer from IMUN, signed by Mohneesh Bhardwaj, Executive Chairman.</p>
   <div class="row"><button class="btn primary sm" ${open('IMUN Internship Offer Letter','assets/docs/imun-offer-letter.pdf')}>${ic('eye')} View</button>${dlBtn('offer')}</div></div></article></div>`;

R['research-papers'] = () => head('Research Papers','Papers I have written with my teams, across different conferences and journals.') +
  `<div class="grid cols3">${PAPERS.map(p => `<article class="doc"><div class="th" style="background-image:url('assets/thumbs/${p.id}.jpg')" ${open(p.t, 'assets/docs/' + p.f)}></div>
   <div class="bd"><span class="pill ${p.g ? 'g' : ''}">${p.v}</span><h3>${p.t}</h3><p>${p.d}</p>
   <div class="row"><button class="btn primary sm" ${open(p.t, 'assets/docs/' + p.f)}>${ic('eye')} Read paper</button>${dlBtn(p.id)}</div></div></article>`).join('')}</div>`;

R['security-ctf'] = () => head('Security & CTF','Write-ups, labs and challenges.') + `
<div class="sec">
  <span class="status"><i></i>ACCESS RESTRICTED</span>
  <div class="glitch" data-t="Coming Soon">Coming Soon</div>
  <p class="lead" style="margin:0 auto">Something is being decrypted. The vault opens soon.</p>
  <div class="term">
    <div style="animation-delay:.3s">$ ./unlock_vault --ctf</div>
    <div class="w3" style="animation-delay:1.6s">[*] scanning challenges...</div>
    <div style="animation-delay:2.9s">[+] 3 modules found</div>
    <div class="w2" style="animation-delay:4.2s">[!] decrypting write-ups...</div>
    <div class="w2" style="animation-delay:5.5s">[!] status: pending release</div>
  </div>
  <div class="prog"><i></i></div><div class="pl"><span>Decrypting</span><span>87%</span></div>
  <div class="locks">
    <div class="lk">${ic('lock')}<b>Write-ups</b><span>Every challenge I solve, explained.</span></div>
    <div class="lk">${ic('lock')}<b>Labs</b><span>Tools, commands and setups.</span></div>
    <div class="lk">${ic('lock')}<b>Checklists</b><span>Reusable security checklists.</span></div>
  </div>
</div>`;

R.about = () => head('About','Student, builder and researcher.') + `
<div class="ab">
 <div class="txt">
  <p>I'm Yash Jadhav, a Computer Science and Engineering student at NMIET, Pune. I like building things that are both useful and secure: full-stack web and mobile apps, networked systems, and machine learning models that protect them.</p>
  <p>My work sits between cybersecurity, AI/ML and research. I have co-authored papers on intrusion detection for connected vehicles, 6G networks, wireless sensor networks, federated IoT security, medical imaging, water-quality remote sensing, prompt-injection defence, Web3 e-waste tracking, mmWave radar, smart-grid power quality, adaptive building sensing and a fitness community app, and I have built projects like A3IDS, AgentShield AI, SMSentinel and this TechVault site. I am a researcher at IEEE NMIET, a cybersecurity researcher and CTF analyst at OWASP NMIET, and I took part in Smart India Hackathon 2026 with Team PolarisX.</p>
  <p>Right now I am learning cloud computing, Linux, UI/UX and SOC analyst skills. Outside code, I follow tech innovation, take on CTF challenges, keep fit and try to learn something new every day. TechVault is where I keep all of it, so nothing I learn gets lost.</p>
 </div>
 <aside>
  <div class="fact"><h4>Education</h4><p><b>NMIET</b>, B.E. Computer Science and Engineering</p><p>Marathwada Mitra Mandal's Polytechnic, Diploma in Computer Engineering (90.00%)</p></div>
  <div class="fact"><h4>Organizations</h4><p>OWASP NMIET, Cybersecurity Researcher &amp; CTF Analyst</p><p>IEEE NMIET, Researcher</p></div>
  <div class="fact"><h4>Interests</h4><div class="chips">${['Technology Innovation','Research & Development','CTF Challenges','Fitness','Continuous Learning'].map(i => `<span class="pill">${i}</span>`).join('')}</div></div>
  <div class="fact"><h4>Languages</h4><p>English, Marathi, Hindi</p></div>
 </aside>
</div>`;

R.contact = () => {
  const row = (i, n, ico, lab, val, href, copy) => `<${href ? 'a href="' + href + '"' + (href.startsWith('http') ? ' target="_blank" rel="noopener"' : '') : 'div'} class="cl" style="--n:${i}"><span class="bub">${ico}</span><div><small>${lab}</small><b>${val}</b></div>${copy ? `<button type="button" class="btn ghost sm" data-copy="${copy}">Copy</button>` : ''}</${href ? 'a' : 'div'}>`;
  return head('Contact','Say hello. I read every message.') + `
<div class="ct2">
 <div class="ct-l">
  ${row(0,0,ic('mail'),'Email',C.email,'mailto:' + C.email,C.email)}
  ${row(1,0,ic('phone'),'Phone',C.phone,'tel:+91' + C.phone,C.phone)}
  ${row(2,0,brand('li'),'LinkedIn','linkedin.com/in/yashjadhav1812',C.li)}
  ${row(3,0,brand('gh'),'GitHub','github.com/yashjadhav1812',C.gh)}
  ${row(4,0,ORC,'ORCID','0009-0003-3000-4571',C.orcid)}
  ${row(5,0,ic('pin'),'Location','Pune, Maharashtra, India','')}
 </div>
 <form class="cform" id="cf">
  <h3>Contact us</h3><p class="note" style="margin:0 0 14px">Write your message and your email app will open with it ready to send.</p>
  <label>Your name<input name="name" type="text" required placeholder="Your name" autocomplete="name"></label>
  <label>Your email<input name="email" type="email" required placeholder="you@example.com" autocomplete="email"></label>
  <label>Subject<input name="subject" type="text" required placeholder="What is this about?"></label>
  <label>Message<textarea name="msg" required rows="5" placeholder="Write your message"></textarea></label>
  <button class="btn primary" type="submit">${ic('send')} Send message</button>
  <p class="note" id="cfmsg" hidden></p>
 </form>
</div>`;
};

/* ---------- goals: tasks, goals, green dots, badges (saved in this browser) ---------- */
const MON = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'], DAY = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
const key = d => `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const today = () => { const d = new Date(); d.setHours(0,0,0,0); return d; };
const lvl = n => n === 0 ? 0 : n === 1 ? 1 : n <= 3 ? 2 : n <= 5 ? 3 : 4;
const fmt = s => { const d = new Date(s + 'T00:00:00'); return `${d.getDate()} ${MON[d.getMonth()]} ${d.getFullYear()}`; };
const GK = 'tv_goals_v2';
let G; try { G = JSON.parse(localStorage.getItem(GK) || 'null'); } catch(e) {}
G = G || { tasks:[], log:{}, goals:[], badges:{}, sample:null, nid:1 };
const gsave = () => { try { localStorage.setItem(GK, JSON.stringify(G)); } catch(e) {} };
const bump = n => { const k = key(today()); G.log[k] = Math.max(0, (G.log[k] || 0) + n); };
const effLog = () => G.sample ? Object.assign({}, G.sample, G.log) : G.log;
function sampleLog(){
  const log = {}; let r = 7; const t = today();
  for(let i = 0; i < 364; i++){ const d = new Date(t); d.setDate(t.getDate() - i); r = (r * 9301 + 49297) % 233280; const x = r / 233280;
    let n = x < .28 ? 0 : x < .55 ? 1 : x < .78 ? 2 : x < .92 ? 4 : 6; if(d.getDay() % 6 === 0) n = Math.floor(n / 2); if(n) log[key(d)] = n; }
  return log;
}
function dayList(log){ const t = today(), a = []; for(let i = 363; i >= 0; i--){ const d = new Date(t); d.setDate(t.getDate() - i); a.push([d, log[key(d)] || 0]); } return a; }
function analysis(log){
  const days = dayList(log), t = today();
  const total = days.reduce((a,[,n]) => a + n, 0), active = days.filter(([,n]) => n).length;
  let cur = 0, i = days.length - 1; if(!days[i][1]) i--; while(i >= 0 && days[i][1]){ cur++; i--; }
  let best = 0, run = 0; days.forEach(([,n]) => { run = n ? run + 1 : 0; best = Math.max(best, run); });
  const wd = Array(7).fill(0); days.forEach(([d,n]) => wd[d.getDay()] += n);
  const mo = []; for(let m = 11; m >= 0; m--){ const d = new Date(t.getFullYear(), t.getMonth() - m, 1); mo.push([MON[d.getMonth()], 0, d.getFullYear(), d.getMonth()]); }
  days.forEach(([d,n]) => { const x = mo.find(m => m[2] === d.getFullYear() && m[3] === d.getMonth()); if(x) x[1] += n; });
  const sw = new Date(t); sw.setDate(t.getDate() - t.getDay()); const lw = new Date(sw); lw.setDate(sw.getDate() - 7); const tm = new Date(t); tm.setDate(t.getDate() + 1);
  const sum = (a, b) => days.filter(([d]) => d >= a && d < b).reduce((s,[,n]) => s + n, 0);
  return { total, active, cur, best, wd, mo, thisW: sum(sw, tm), lastW: sum(lw, sw), maxDay: Math.max(0, ...days.map(([,n]) => n)), bestDay: total ? DAY[wd.indexOf(Math.max(...wd))] : '\u2013' };
}
const realStats = () => { const a = analysis(G.log); a.goals = G.goals.length; a.goalsDone = G.goals.filter(g => g.done).length; a.tasksDone = G.tasks.filter(t => t.done).length; return a; };
const BADGES = [
 {id:'first',n:'First Step',d:'Complete your first task',g:'1',c:'bronze',t:s => s.total >= 1},
 {id:'ten',n:'Double Digits',d:'Complete 10 tasks',g:'10',c:'bronze',t:s => s.total >= 10},
 {id:'warm',n:'Getting Warm',d:'Reach a 3-day streak',g:'3d',c:'bronze',t:s => s.best >= 3},
 {id:'setter',n:'Goal Setter',d:'Set your first goal',g:'G',c:'bronze',t:s => s.goals >= 1},
 {id:'week',n:'Week Warrior',d:'Reach a 7-day streak',g:'7d',c:'silver',t:s => s.best >= 7},
 {id:'fort',n:'Fortnight Focus',d:'Reach a 14-day streak',g:'14d',c:'silver',t:s => s.best >= 14},
 {id:'power',n:'Power Day',d:'Complete 5 items in one day',g:'5x',c:'silver',t:s => s.maxDay >= 5},
 {id:'fifty',n:'Task Master',d:'Complete 50 tasks',g:'50',c:'silver',t:s => s.total >= 50},
 {id:'consistent',n:'Consistent',d:'Be active on 20 different days',g:'20',c:'silver',t:s => s.active >= 20},
 {id:'getter',n:'Goal Getter',d:'Achieve a goal',g:'G1',c:'silver',t:s => s.goalsDone >= 1},
 {id:'hat',n:'Hat-trick',d:'Achieve 3 goals',g:'G3',c:'gold',t:s => s.goalsDone >= 3},
 {id:'crusher',n:'Goal Crusher',d:'Achieve 5 goals',g:'G5',c:'gold',t:s => s.goalsDone >= 5},
 {id:'hundred',n:'Century Club',d:'Complete 100 tasks',g:'100',c:'gold',t:s => s.total >= 100},
 {id:'marathon',n:'Marathon',d:'Be active on 60 different days',g:'60',c:'gold',t:s => s.active >= 60},
 {id:'unstop',n:'Unstoppable',d:'Reach a 30-day streak',g:'30d',c:'gold',t:s => s.best >= 30}
];
function toast(msg){ const d = document.createElement('div'); d.className = 'toast'; d.textContent = msg; d.style.bottom = (30 + document.querySelectorAll('.toast').length * 62) + 'px'; document.body.appendChild(d); setTimeout(() => d.remove(), 4200); }
function checkBadges(){
  const s = realStats(); BADGES.forEach(b => { if(!G.badges[b.id] && b.t(s)){ G.badges[b.id] = key(today()); toast('Badge unlocked: ' + b.n); } });
}
const bars = (arr, labels) => { const mx = Math.max(1, ...arr); return `<div class="bars">${arr.map((v,i) => `<div class="bar" title="${v}"><i style="height:${Math.max(3, v / mx * 100)}%"></i>${labels[i]}</div>`).join('')}</div>`; };

let gTab = 'activity';
function activityHTML(){
  const log = effLog(), t = today(), start = new Date(t); start.setDate(t.getDate() - t.getDay() - 52 * 7);
  let cols = '', months = '', last = -1;
  for(let w = 0; w < 53; w++){
    let col = '';
    for(let d = 0; d < 7; d++){
      const dt = new Date(start); dt.setDate(start.getDate() + w * 7 + d);
      if(dt > t){ col += '<i class="dot empty"></i>'; continue; }
      const n = log[key(dt)] || 0; col += `<i class="dot l${lvl(n)}" title="${n} completed on ${dt.toDateString()}"></i>`;
    }
    const f = new Date(start); f.setDate(start.getDate() + w * 7); const m = f.getMonth();
    months += `<span>${m !== last ? MON[m] : ''}</span>`; last = m; cols += `<div class="wk">${col}</div>`;
  }
  const a = analysis(log), tk = G.log[key(t)] || 0;
  return `<div class="heat"><div class="mrow">${months}</div><div class="hm">${cols}</div>
   <div class="legend">Less ${[0,1,2,3,4].map(l => `<i class="dot l${l}"></i>`).join('')} More</div>
   <p class="note">${G.sample ? 'Sample activity is shown behind your real data. ' : ''}Each completed task or goal step adds to today's dot.</p></div>
  <div class="tk"><div class="panel"><h3>Today's tasks</h3>
    <form class="add" id="addT"><input id="newT" type="text" placeholder="Add a task" aria-label="New task" autocomplete="off"><button class="btn primary sm" type="submit">Add</button></form>
    ${G.tasks.length ? G.tasks.map(x => `<div class="t-i ${x.done ? 'done' : ''}"><input type="checkbox" data-task="${x.id}" ${x.done ? 'checked' : ''} aria-label="Done"><span>${esc(x.text)}</span><button data-tdel="${x.id}" aria-label="Delete task">\u00d7</button></div>`).join('') : '<p class="note">No tasks yet. Add your first one.</p>'}
    <p class="note">Completed today: ${tk}</p></div>
   <div class="panel"><h3>Analysis</h3><div class="stats">
    <div class="st"><b>${a.total}</b><span>Completed in the last year</span></div><div class="st"><b>${a.active}</b><span>Active days</span></div>
    <div class="st"><b>${a.cur}</b><span>Current streak (days)</span></div><div class="st"><b>${a.best}</b><span>Longest streak (days)</span></div>
    <div class="st"><b>${a.thisW}</b><span>This week (last week ${a.lastW})</span></div><div class="st"><b>${a.bestDay}</b><span>Most productive day</span></div></div></div></div>
  <div class="an"><div class="panel"><h3>By day of week</h3>${bars(a.wd, DAY)}</div><div class="panel"><h3>By month</h3>${bars(a.mo.map(m => m[1]), a.mo.map(m => m[0]))}</div></div>
  <div class="panel dbp"><h3>Your data</h3><p class="note" style="margin-top:0">Goals, tasks, dots and badges are saved in this browser. Back them up to keep a copy or move to another device.</p>
   <div class="row"><button class="btn ghost sm" id="exportG">${ic('dl')} Back up</button><label class="btn ghost sm" for="importG">Restore</label><input id="importG" type="file" accept=".json" hidden>
   ${G.sample ? '<button class="btn ghost sm" id="clearSample">Remove sample activity</button>' : '<button class="btn ghost sm" id="loadSample">Show sample activity</button>'}</div></div>`;
}
const tier = n => n >= 20 ? 'gold' : n >= 8 ? 'silver' : 'bronze';
const gGlyph = g => (String(g.title).trim()[0] || 'G').toUpperCase();
function goalsHTML(){
  const mine = G.goals.slice().sort((a,b) => a.done - b.done), t = today();
  return `<div class="panel" style="margin-top:20px"><h3>Set a goal</h3>
   <form class="gform" id="addG"><label>Goal<input name="title" type="text" required placeholder="e.g. Finish the networking roadmap" autocomplete="off"></label>
   <label>Steps to achieve it<input name="target" type="number" min="1" max="1000" value="10" required></label>
   <label>Deadline (optional)<input name="due" type="date"></label>
   <button class="btn primary" type="submit">${ic('plus')} Add goal</button></form>
   <p class="note">Every goal gets its own badge. It stays locked until you achieve the goal, then it unlocks.</p></div>
   <div class="grid cols3">${mine.length ? mine.map(g => {
     const pct = Math.round(g.progress / g.target * 100), over = !g.done && g.due && new Date(g.due + 'T00:00:00') < t;
     return `<article class="gc ${g.done ? 'done' : ''}"><div class="gtop"><div class="bm ${g.done ? 'on' : 'off'} ${tier(g.target)}" title="${g.done ? 'Badge unlocked' : 'Badge unlocks when you achieve this goal'}"><div class="hexw"><div class="hexb"><div class="hex sm"><span>${gGlyph(g)}</span></div></div>${g.done ? '' : `<i class="lkico">${ic('lock')}</i>`}</div></div>
      <div><h3>${esc(g.title)}</h3>${g.done ? `<span class="pill g">${ic('check')} Achieved ${fmt(g.doneDate)}</span>` : over ? '<span class="pill od">Overdue</span>' : g.due ? `<span class="pill">Due ${fmt(g.due)}</span>` : ''}</div></div>
      <div class="rprog"><div><i style="width:${pct}%"></i></div><span>${g.progress} of ${g.target} steps \u00b7 ${pct}%</span></div>
      <div class="row">${g.done ? '' : `<button class="btn primary sm" data-gstep="${g.id}|1">${ic('plus')} Add a step</button>`}<button class="btn ghost sm" data-gstep="${g.id}|-1">Undo step</button><button class="btn ghost sm" data-gdel="${g.id}">Delete</button></div></article>`; }).join('') : '<p class="note">No goals yet. Set one above and its badge will appear here, locked until you achieve it.</p>'}</div>`;
}
function badgesHTML(){
  const gb = G.goals.map(g => ({n:g.title, d:g.done ? 'Goal achieved' : 'Locked until you complete this goal', g:gGlyph(g), c:tier(g.target), on:g.done, e:g.done ? 'Unlocked ' + fmt(g.doneDate) : 'Locked', fresh:g.doneDate === key(today())}));
  const ms = BADGES.map(b => ({n:b.n, d:b.d, g:b.g, c:b.c, on:!!G.badges[b.id], e:G.badges[b.id] ? 'Unlocked ' + fmt(G.badges[b.id]) : 'Locked', fresh:G.badges[b.id] === key(today())}));
  const card = b => `<div class="bdg ${b.on ? 'on' : 'off'} ${b.c} ${b.fresh ? 'fresh' : ''}"><div class="hexw"><div class="hexb"><div class="hex"><span>${esc(b.g)}</span></div></div>${b.on ? '' : `<i class="lkico">${ic('lock')}</i>`}</div><b>${esc(b.n)}</b><small>${b.d}</small><em>${b.e}</em></div>`;
  const sort = a => a.slice().sort((x, y) => y.on - x.on);
  const earned = gb.filter(b => b.on).length + ms.filter(b => b.on).length;
  return `<p class="note" style="margin-top:18px">${earned} of ${gb.length + ms.length} badges earned. Locked badges are blurred. Complete the goal or milestone and the badge unlocks.</p>
   <h3 class="sh">Goal badges</h3>${gb.length ? `<div class="bgrid">${sort(gb).map(card).join('')}</div>` : '<p class="note">Every goal you set gets its own badge. Set a goal to generate one.</p>'}
   <h3 class="sh">Milestone badges</h3><div class="bgrid">${sort(ms).map(card).join('')}</div>`;
}
R.goals = () => head('Goals','Set goals, check off tasks, grow your green dots and earn badges. Everything is saved.') +
  `<div class="tabs">${[['activity','Activity'],['goals','Set a goal'],['badges','Badges']].map(([k,l]) => `<button class="${k === gTab ? 'on' : ''}" data-gtab="${k}">${l}</button>`).join('')}</div>` +
  (gTab === 'activity' ? activityHTML() : gTab === 'goals' ? goalsHTML() : badgesHTML());

/* ---------- nav, routing, events ---------- */
const nav = $('#nav');
nav.innerHTML = PAGES.map(([id,l],k) => `<a href="#${id}" data-id="${id}" style="--n:${k}" class="${k === PAGES.length - 1 ? 'contact' : ''}">${l}</a>`).join('');
$('#stack').innerHTML = STACK.map(([n,c],k) => `<span class="tag t-${c}" style="--n:${k}">${n}</span>`).join('');
const curId = () => { let id = (location.hash || '#home').slice(1); if(id === 'tasks') id = 'goals'; return PAGES.some(p => p[0] === id) ? id : 'home'; };
function route(){
  const v = curId(), home = v === 'home';
  nav.querySelectorAll('a').forEach(a => a.classList.toggle('on', a.dataset.id === v));
  $('#view-home').classList.toggle('active', home); $('#view-page').classList.toggle('active', !home);
  if(!home) $('#pg').innerHTML = R[v]();
  nav.classList.remove('open'); $('#burger').setAttribute('aria-expanded', 'false'); scrollTo(0, 0);
}
const rerender = () => { const y = scrollY; $('#pg').innerHTML = R[curId()](); scrollTo(0, y); };
addEventListener('hashchange', route); route();
$('#burger').onclick = () => { const o = nav.classList.toggle('open'); $('#burger').setAttribute('aria-expanded', o); };

const modal = $('#modal');
function openDoc(src, title, type){
  $('#m-title').textContent = title;
  const did = Object.keys(DLS).find(k => DLS[k][0] === src), a = $('#m-dl');
  if(did){ a.href = src; a.dataset.dl = did; a.download = DLS[did][1]; a.hidden = false; } else a.hidden = true;
  $('#m-body').innerHTML = type === 'img' ? `<img src="${src}" alt="${esc(title)}">` : `<iframe src="${src}#view=FitH" title="${esc(title)}"></iframe>`;
  modal.hidden = false;
}
const closeDoc = () => { modal.hidden = true; $('#m-body').innerHTML = ''; };
$('#m-x').onclick = closeDoc; modal.onclick = e => { if(e.target === modal) closeDoc(); };
addEventListener('keydown', e => { if(e.key === 'Escape' && !modal.hidden) closeDoc(); });

/* downloads that also work when the site is opened from a local folder */
const loadData = id => new Promise(res => {
  if(window.__D && window.__D[id]) return res();
  const t = document.createElement('script'); t.src = 'assets/data/' + id + '.js'; t.onload = res; t.onerror = res; document.head.appendChild(t);
});
async function download(id){
  const [path, name, mime] = DLS[id]; await loadData(id);
  const b64 = window.__D && window.__D[id];
  if(!b64){ window.open(path, '_blank'); return; }
  const bin = atob(b64), arr = new Uint8Array(bin.length); for(let k = 0; k < bin.length; k++) arr[k] = bin.charCodeAt(k);
  const url = URL.createObjectURL(new Blob([arr], { type: mime || PDFM }));
  const a = document.createElement('a'); a.href = url; a.download = name; document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 5000);
}
function saveAndRefresh(){ checkBadges(); gsave(); rerender(); }

document.addEventListener('click', e => {
  const q = s => e.target.closest(s);
  let x;
  if(x = q('[data-dl]')){ e.preventDefault(); return download(x.dataset.dl); }
  if(x = q('[data-open]')){ const [s,t,ty] = x.dataset.open.split('|'); return openDoc(s, t, ty); }
  if(x = q('[data-filter]')){ certFilter = x.dataset.filter; return rerender(); }
  if(x = q('[data-pfilter]')){ projFilter = x.dataset.pfilter; return rerender(); }
  if(x = q('[data-track]')){ roadTrack = x.dataset.track; return $('#road').innerHTML = roadHTML(); }
  if(x = q('[data-gtab]')){ gTab = x.dataset.gtab; return rerender(); }
  if(x = q('[data-copy]')){ e.preventDefault(); navigator.clipboard && navigator.clipboard.writeText(x.dataset.copy); x.textContent = 'Copied'; return setTimeout(() => x.textContent = 'Copy', 1500); }
  if(x = q('[data-tdel]')){ G.tasks = G.tasks.filter(t => t.id != x.dataset.tdel); return saveAndRefresh(); }
  if(x = q('[data-gdel]')){ G.goals = G.goals.filter(g => g.id != x.dataset.gdel); return saveAndRefresh(); }
  if(x = q('[data-gstep]')){
    const [id, d] = x.dataset.gstep.split('|'), g = G.goals.find(g => g.id == id), delta = +d; if(!g) return;
    const np = Math.max(0, Math.min(g.target, g.progress + delta)); if(np === g.progress) return; bump(np > g.progress ? 1 : -1); g.progress = np;
    if(g.progress >= g.target && !g.done){ g.done = true; g.doneDate = key(today()); toast('Goal achieved: ' + g.title + '. Badge unlocked!'); }
    else if(g.progress < g.target && g.done){ g.done = false; g.doneDate = null; }
    return saveAndRefresh();
  }
  if(q('#loadSample')){ G.sample = sampleLog(); gsave(); return rerender(); }
  if(q('#clearSample')){ G.sample = null; gsave(); return rerender(); }
  if(q('#exportG')){
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(G, null, 2)], { type:'application/json' })); a.download = 'techvault-goals-backup.json'; a.click(); return;
  }
});
document.addEventListener('change', e => {
  const t = e.target;
  if(t.dataset.task){ const x = G.tasks.find(k => k.id == t.dataset.task); x.done = t.checked; bump(x.done ? 1 : -1); return saveAndRefresh(); }
  if(t.dataset.rt){ (RP[roadTrack] = RP[roadTrack] || {})[t.dataset.rt] = t.checked; rsave(); return $('#road').innerHTML = roadHTML(); }
  if(t.id === 'importG' && t.files[0]){ const r = new FileReader(); r.onload = () => { try { const d = JSON.parse(r.result); if(d && d.log && d.tasks && d.goals){ G = Object.assign({ badges:{}, sample:null, nid:1 }, d); gsave(); toast('Backup restored'); rerender(); } else toast('That file is not a TechVault backup'); } catch(err) { toast('Could not read that file'); } }; r.readAsText(t.files[0]); }
});
document.addEventListener('input', e => {
  if(e.target.id !== 'nsearch') return;
  const q = e.target.value.trim().toLowerCase(); let n = 0;
  document.querySelectorAll('#notegrid .doc[data-text]').forEach(c => { const ok = !q || c.dataset.text.includes(q); c.hidden = !ok; if(ok) n++; });
  $('#nnone').hidden = n > 0;
});
document.addEventListener('submit', e => {
  const f = e.target; e.preventDefault();
  if(f.id === 'addT'){ const v = $('#newT').value.trim(); if(!v) return; G.tasks.push({ id: G.nid++, text: v, done: false }); return saveAndRefresh(); }
  if(f.id === 'addG'){ const d = new FormData(f), title = String(d.get('title')).trim(); if(!title) return;
    G.goals.push({ id: G.nid++, title, target: Math.max(1, Math.min(1000, +d.get('target') || 1)), progress: 0, due: d.get('due') || '', created: key(today()), done: false, doneDate: null }); toast('Goal added'); return saveAndRefresh(); }
  if(f.id === 'cf'){ const d = new FormData(f);
    const body = `Hi Yash,\n\n${d.get('msg')}\n\nFrom: ${d.get('name')} (${d.get('email')})`;
    location.href = `mailto:${C.email}?subject=${encodeURIComponent(d.get('subject'))}&body=${encodeURIComponent(body)}`;
    const m = $('#cfmsg'); m.hidden = false; m.textContent = 'Your email app should open with the message ready. If nothing opens, write to ' + C.email + '.'; }
});

/* typewriter */
let i = 0, j = 0, del = false;
(function type(){
  const w = LEARN[i]; $('#type').textContent = w.slice(0, j);
  if(!del && j === w.length){ del = true; return setTimeout(type, 1400); }
  if(del && j === 0){ del = false; i = (i + 1) % LEARN.length; }
  j += del ? -1 : 1; setTimeout(type, del ? 35 : 75);
})();

/* footer year */
{ const y = $('#yr'); if(y) y.textContent = new Date().getFullYear(); }
