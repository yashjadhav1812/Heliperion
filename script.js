/* Heliperion – main script (pages, goals, roadmap, downloads) */
const $ = (s, r = document) => r.querySelector(s);
const PAGES = [
  ['home','Home'],['technologies','Technologies'],['projects','Projects'],['resume','Resume'],
  ['certificates','Certificates'],['notes','Notes'],['achievements','Achievements'],['goals','Goals'],
  ['research-papers','Research Papers'],['security-ctf','Security & CTF'],['about','About'],['contact','Contact']
];
const STACK = [
 ['Python','b','AI / ML & Backend'],
 ['C++','b','DSA & Systems'],
 ['JavaScript','c','Web Development'],
 ['React','b','Frontend'],
 ['Node.js','c','Backend'],
 ['TensorFlow','g','AI / ML'],
 ['Kali Linux','b','Cybersecurity'],
 ['AWS','g','Cloud Computing'],
 ['Docker','b','DevOps & Deployment'],
 ['Git','g','Version Control']
];
const LEARN = ['Cloud computing','Linux','UI/UX design','SOC analyst skills'];
const SKILLS = ['Full-Stack Development','Networking','Cloud Computing','Linux','UI/UX Design','Data Structures & Algorithms','Cybersecurity','Research & Development','Git & Version Control'];
const C = { email:'heliperion1812@gmail.com', phone:'8999806443', li:'https://linkedin.com/in/yashjadhav1812', gh:'https://github.com/yashjadhav1812', orcid:'https://orcid.org/0009-0003-3000-4571' };
const PDFM = 'application/pdf', PPTM = 'application/vnd.openxmlformats-officedocument.presentationml.presentation';
const DLS = {
 resume:['assets/docs/resume.pdf','Yash_Jadhav_Resume.pdf'],
 sih:['assets/docs/sih-certificate.pdf','Smart_India_Hackathon_2026_Certificate.pdf'],
 offer:['assets/docs/imun-offer-letter.pdf','IMUN_Internship_Offer_Letter.pdf'],
 internpe:['assets/docs/internpe-offer-letter.webp','InternPE_Cyber_Security_Internship_Offer_Letter.webp','image/webp'],
 'unified-mentor':['assets/docs/unified-mentor.pdf','unified-mentor.pdf'],
 'dynamite-webtech':['assets/docs/dynamite-webtech.pdf','dynamite-webtech.pdf'],
 'ieee-offer':['assets/docs/ieee-offer-letter.pdf','IEEE_NMIET_Offer_Letter.pdf'],
 joirem:['assets/docs/joirem-certificate.jpg','JOIREM_Publication_Certificate.jpg','image/jpeg'],
 iitcee:['assets/docs/paper-iitcee.pdf','XAI-ADAF_IITCEE_Paper.pdf'],
 gscon:['assets/docs/paper-gscon.pdf','6G-Plus_GScon_Paper.pdf'],
 histelcon:['assets/docs/paper-histelcon.pdf','Medical_Imaging_HISTELCON_Paper.pdf'],
 iciccds:['assets/docs/Yjadhav01.pdf','Federated_Edge_IDS_ICICCDS_Paper.pdf'],
 accr:['assets/docs/paper-accr.pdf','ACCR_WSN_ICCCT_Paper.pdf'],
 fitconnect:['assets/docs/paper-fitconnect.pdf','FitConnect_JOIREM_Paper.pdf'],
 'a2ids-pdf':['assets/docs/A3IDS.pdf','A3IDS.pdf'],
 'a3ids-pptx':['assets/docs/A3IDS.pptx','A3IDS.pptx',PPTM],
 'a3ids-png':['assets/docs/a3ids-slide1.png','A3IDS_Slide1.png','image/png'],
 'agentshield-pdf':['assets/docs/AgentShield.pdf','AgentShield.pdf'],
 'agentshield-pptx':['assets/docs/AgentShield.pptx','AgentShield.pptx',PPTM],
 'agentshield-png':['assets/docs/agentshield-slide1.png','AgentShield_AI_Slide1.png','image/png'],
 'cipherguard-pdf':['assets/docs/CipherGuard.pdf','CipherGuard.pdf'],
 'cipherguard-pptx':['assets/docs/CipherGuard.pptx','CipherGuard.pptx',PPTM],
 'cipherguard-png':['assets/docs/cipherguard-slide1.png','CipherGuard_Slide1.png','image/png'],
 'elevatex-pdf':['assets/docs/ElevateX.pdf','ElevateX.pdf'],
 'elevatex-pptx':['assets/docs/ElevateX.pptx','ElevateX.pptx',PPTM],
 'elevatex-png':['assets/docs/elevatex-slide1.png','ElevateX_Slide1.png','image/png'],
 'heliperion-pdf':['assets/docs/Heliperion.pdf','Heliperion.pdf'],
 'heliperion-pptx':['assets/docs/Heliperion.pptx','Heliperion.pptx',PPTM],
 'heliperion-png':['assets/docs/heliperion-slide1.png','Heliperion_Slide1.png','image/png'],
 'smspectra-pdf':['assets/docs/SMSpectra.pdf','SMSpectra.pdf'],
 'smspectra-pptx':['assets/docs/SMSpectra.pptx','SMSpectra.pptx',PPTM],
 'smspectra-png':['assets/docs/smspectra-slide1.png','SMSpectra_Slide1.png','image/png'],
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
  check:'<path d="m5 12 5 5 9-10"/>',
  web:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>'
};
const ic = n => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${ICON[n]}</svg>`;
const brand = n => `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="${P[n]}"/></svg>`;
const GHI = brand('gh').replace('<svg','<svg class="ic" style="fill:currentColor;stroke:none"');
const ORC = '<svg viewBox="0 0 256 256" aria-hidden="true"><circle cx="128" cy="128" r="128" fill="#A6CE39"/><path fill="#fff" d="M86.3 186.2H70.9V79.1h15.4v107.1zM108.9 79.1h41.6c39.6 0 57 28.3 57 53.6 0 27.5-21.5 53.6-56.8 53.6h-41.8V79.1zm15.4 93.3h24.5c34.9 0 42.9-26.5 42.9-39.7 0-21.5-13.7-39.7-43.7-39.7h-23.7v79.4zM88.7 56.8c0 5.5-4.5 10.1-10.1 10.1s-10.1-4.6-10.1-10.1c0-5.6 4.5-10.1 10.1-10.1s10.1 4.6 10.1 10.1z"/></svg>';
const head = (t, d) => `<div class="ph"><h1>${t}</h1>${d ? `<p class="lead">${d}</p>` : ''}</div>`;
const open = (title, src, type = 'pdf') => `data-open="${src}|${title}|${type}"`;
const dlBtn = (id, label = 'Download', cls = 'ghost') => `<a class="btn ${cls} sm${label ? '' : ' ic-only'}" href="${DLS[id][0]}" data-dl="${id}" download="${DLS[id][1]}"${label ? '' : ' aria-label="Download" title="Download"'}>${ic('dl')}${label ? ' ' + label : ''}</a>`;
const esc = s => String(s).replace(/[&<>"]/g, m => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m]));

/* ---------- data ---------- */
const TECH = [
 ['HTML','g','The standard markup language for structuring web pages and applications.','Core markup for Heliperion and web projects.'],
 ['CSS','b','Stylesheet language for responsive layouts, typography, animations and themes.','Custom dark themes, grids and animations across web apps.'],
 ['JavaScript','c','The language of the web: interactive pages, apps and servers.','Heliperion, FitConnect (React Native) and full-stack web apps.'],
 ['TypeScript','b','Strongly typed superset of JavaScript for scalable, maintainable codebases.','Type-safe React, Next.js and Node.js applications.'],
 ['React','b','A component-based library for building fast, maintainable user interfaces.','Web interfaces and cross-platform mobile apps (React Native).'],
 ['Next.js','p','Full-stack React framework with SSR, routing and API routes.','Production-grade full-stack web applications.'],
 ['Node.js','c','JavaScript runtime for building fast, scalable server-side applications.','REST APIs, backends and developer tooling.'],
 ['Express','g','Minimal, flexible Node.js web framework for APIs and middleware.','Backend routing and server-side APIs.'],
 ['MongoDB','c','Document-oriented NoSQL database for flexible, JSON-like data models.','Full-stack Node.js and Express applications.'],
 ['PostgreSQL','b','Advanced open-source relational database with strong SQL compliance.','Structured relational data storage and queries.'],
 ['TCP/IP','b','Foundational internet protocol suite governing end-to-end network communication.','Packet analysis, routing and network troubleshooting.'],
 ['DNS','c','Domain Name System translating human-readable hostnames to IP addresses.','Network configuration, diagnostics and web security.'],
 ['HTTP/HTTPS','g','Application-layer web protocols for secure, encrypted client-server transfer.','Web development, APIs and security testing.'],
 ['Cisco Packet Tracer','b','Network simulation tool for designing and testing topologies and routing.','Simulating VLANs, OSPF, NAT and enterprise networks.'],
 ['Wireshark','b','Deep packet inspection and network protocol analyzer.','Inspecting traffic flows, protocols and security anomalies.'],
 ['Nmap','c','Network scanner for host discovery, port scanning and service enumeration.','Security auditing, CTF challenges and network mapping.'],
 ['VPN','p','Encrypted tunneling technology for secure remote access and privacy.','Secure networking and remote lab access.'],
 ['AWS','g','Amazon Web Services cloud platform for compute, storage and networking.','Cloud infrastructure, IAM, VPCs and deployments.'],
 ['Azure','b','Microsoft cloud platform for enterprise apps, VMs and DevOps.','Cloud computing labs and infrastructure services.'],
 ['Google Cloud','c','Google Cloud Platform for scalable compute, Kubernetes and AI workloads.','Cloud deployments and Firebase integration.'],
 ['Docker','b','Containerization platform packaging apps and dependencies consistently.','Portable development environments and microservices.'],
 ['Kubernetes','b','Container orchestration system for automating deployment and scaling.','Managing multi-container cloud workloads.'],
 ['Vercel','p','Cloud platform for instant frontend and Next.js deployments.','Hosting static sites and Next.js web apps.'],
 ['GitHub Actions','b','CI/CD automation integrated directly into GitHub repositories.','Automated testing, linting and deployment pipelines.'],
 ['Figma','p','Collaborative interface design and interactive prototyping tool.','UI/UX wireframes, design systems and prototypes.'],
 ['Framer','b','Interactive web design and motion prototyping platform.','High-fidelity interactive prototypes and landing pages.'],
 ['Tailwind CSS','c','Utility-first CSS framework for rapidly building custom user interfaces.','Modern responsive UI styling.'],
 ['Bootstrap','p','Component-based CSS framework for responsive, mobile-first layouts.','Rapid UI prototyping and grid layouts.'],
 ['Adobe Photoshop','b','Industry-standard raster graphics and visual editing software.','Thumbnails, brand assets and UI graphics.'],
 ['C','b','Low-level procedural language for systems programming and memory control.','Core programming, OS concepts and algorithms.'],
 ['C++','b','High-performance systems and object-oriented language with STL.','Competitive programming and data structures.'],
 ['Java','g','Strongly typed, object-oriented language for reliable applications.','Object-oriented programming and data structures.'],
 ['Python','b','Versatile language dominating AI/ML, data science and security tooling.','A3IDS, SMSentinel, research simulators and scripting.'],
 ['DSA','g','Data Structures & Algorithms for efficient problem-solving and optimization.','Problem solving, coding interviews and system efficiency.'],
 ['LeetCode','g','Coding practice platform for mastering algorithms and data structures.','Daily DSA practice and algorithmic problem solving.'],
 ['Kali Linux','b','Debian-based Linux distribution built for penetration testing and forensics.','Security labs, pentesting and CTF challenges.'],
 ['Burp Suite','g','Web application security testing proxy and vulnerability scanner.','Intercepting HTTP traffic and testing SQLi/XSS/CSRF.'],
 ['Metasploit','b','Penetration testing framework for exploit development and validation.','Authorized vulnerability verification and labs.'],
 ['OWASP ZAP','c','Open-source web app security scanner for finding vulnerabilities.','Automated web security scanning and OWASP Top 10 checks.'],
 ['Ghidra','c','NSA open-source software reverse engineering suite and decompiler.','Binary analysis and reverse-engineering CTFs.'],
 ['NumPy','b','Fundamental Python package for fast N-dimensional array computing.','Numerical computation in ML and research simulators.'],
 ['Pandas','p','Python data analysis library for tabular DataFrames and preprocessing.','Cleaning CICIDS datasets and SMS/research data.'],
 ['Scikit-learn','g','Python machine learning library for classification, regression and metrics.','Random Forest in A3IDS and Naive Bayes in SMSentinel.'],
 ['TensorFlow','g','End-to-end open-source platform for deep learning and neural networks.','Deep learning experimentation and model training.'],
 ['PyTorch','g','Flexible deep learning framework with dynamic computation graphs.','Autoencoder anomaly detection in A3IDS.'],
 ['Jupyter','g','Interactive notebook environment for code, visualizations and research.','Exploratory data analysis, ML experiments and plots.'],
 ['LaTeX','c','Document preparation system for publication-grade academic papers.','Writing IEEE and conference research papers.'],
 ['Git','g','Distributed version control system for tracking code changes and branches.','Version control across all software and research projects.'],
 ['GitHub','p','Code hosting platform for collaboration, issues and repositories.','Hosting all open-source projects at github.com/yashjadhav1812.'],
 ['GitLab','g','DevSecOps platform for Git repositories and CI/CD pipelines.','Source control and CI/CD workflows.'],
 ['Markdown','c','Lightweight markup language for clean documentation and READMEs.','Project documentation, notes and technical writing.']
];
const LV = ['Basic','Intermediate','Advanced','Pro'];
const ROAD = {
 'Networking':['Networking fundamentals to enterprise and cloud networks.',[
  'OSI and TCP/IP models|IP addressing and subnetting|Switches, routers, MAC and ARP|DNS, DHCP, HTTP and HTTPS|ping, traceroute and basic tools|Cabling, Ethernet and Wi-Fi standards|Ports, protocols and sockets|Network topologies and hardware',
  'VLANs and trunking|Static routing, RIP and OSPF|NAT, ACLs and firewalls|TCP and UDP in depth|Packet analysis with Wireshark|STP, EtherChannel and link aggregation|DHCP snooping and port security|IPv6 addressing and dual-stack',
  'BGP and enterprise routing|VPNs: IPsec and WireGuard|Wireless security (WPA3)|IDS/IPS placement|Network automation with Python|MPLS, QoS and traffic shaping|Load balancing and reverse proxies|SNMP, NetFlow and network telemetry',
  'Design secure campus and data-centre networks|Zero-trust and SD-WAN|Cloud networking: VPCs and peering|Certifications: CCNA, then CCNP|Troubleshoot at scale and mentor others|BGP route optimization and peering|High-availability failover architectures|Automated compliance and netdevops']],
 'Cybersecurity':['From security basics to red, blue and purple team work.',[
  'CIA triad, threats and attacks|Linux and Windows basics|Hashing and encryption basics|OWASP Top 10 overview|Passwords, MFA and safe habits|Networking ports and protocol security|Social engineering and phishing awareness|Endpoint security and OS hardening',
  'Web testing: SQLi, XSS, CSRF|Nmap, Burp Suite and Metasploit basics|Vulnerability scanning|Beginner CTFs: picoCTF, TryHackMe|Secure coding basics|API security and authentication flaws|Privilege escalation on Linux and Windows|Log analysis and threat hunting basics',
  'Network and Active Directory pentesting|Reverse engineering and malware basics|Cloud and container security|Threat modelling (STRIDE)|Digital forensics and incident response|Mobile and wireless security testing|Supply-chain and CI/CD security|Purple team detection engineering',
  'Red, blue and purple team operations|Exploit development and advanced CTFs|Publish research, CVEs and papers|Certifications: Security+, CEH, OSCP|Lead security programs and mentor|Zero-trust architecture design|Security governance, risk and compliance|Threat intelligence and adversary emulation']],
 'SOC Analyst':['Becoming a detection and response specialist.',[
  'SOC roles, tiers and workflow|Windows and syslog log basics|Networking and Linux fundamentals|MITRE ATT&CK introduction|Phishing, malware and brute force attacks|Cyber Kill Chain and Diamond Model|DNS, HTTP and proxy log reading|Endpoint vs network telemetry',
  'SIEM basics: Splunk, Elastic, Wazuh|Alert triage and false positives|Phishing email analysis|EDR basics|Threat intelligence and IOCs|Memory and process tree analysis|YARA rules and IOC sweeping|Case documentation and escalation',
  'Detection rules: Sigma and SPL|Incident response playbooks|Threat hunting|Malware sandboxing|SOAR automation|Cloud audit logs (AWS CloudTrail, Azure)|Threat actor TTP profiling|Network packet forensics in Brim/Zeek',
  'Lead investigations and handovers|Detection engineering and purple teaming|Metrics and management reporting|Certifications: Security+, CySA+, BTL1|Mentor junior analysts|SOC maturity assessments and KPIs|Automating response with Python and APIs|Cross-team tabletop incident exercises']],
 'Cloud & Linux':['Linux administration to cloud architecture and DevSecOps.',[
  'Linux file system, permissions and shell|Processes, services and package managers|IaaS, PaaS and SaaS concepts|SSH and networking basics|Bash scripting and Git|Text processing: grep, awk and sed|Storage, disks, mounts and LVM|Cloud pricing, regions and availability zones',
  'Users, cron, systemd and logs|AWS, Azure or GCP core services and IAM|Docker containers|Web servers: Nginx|VPCs and security groups|Reverse proxies, SSL/TLS and Let\u2019s Encrypt|Serverless functions and managed databases|Container networking and multi-stage builds',
  'Kubernetes basics|Infrastructure as Code with Terraform|CI/CD pipelines|Monitoring: Prometheus and Grafana|Cloud security and cost control|Helm charts and Kubernetes security|Secrets management (Vault, KMS)|Auto-scaling, load balancers and CDN',
  'Design resilient multi-region systems|DevSecOps and compliance automation|Certifications: AWS Cloud Practitioner, Solutions Architect|Linux Foundation LFCS|Lead cloud migrations|Disaster recovery and chaos engineering|FinOps and multi-cloud governance|Platform engineering and GitOps']],
 'Full-Stack Web':['Building and shipping complete web products.',[
  'HTML, CSS and JavaScript fundamentals|Git and GitHub|Responsive design|DOM and events|Fetching data from APIs|Semantic HTML and SEO basics|CSS Grid, Flexbox and animations|Browser DevTools debugging',
  'React and state management|Node/Express or Flask backends|REST APIs and authentication|SQL, NoSQL and Firebase|Deploying apps|Form validation and error handling|Caching, pagination and file uploads|WebSockets and real-time updates',
  'TypeScript and testing|Security: OWASP and JWT|Performance and accessibility|Docker and CI/CD|System design basics|Server-side rendering and Next.js|GraphQL and API rate limiting|Observability, logging and monitoring',
  'Architect scalable full-stack systems|Real-time and offline-first apps|Open-source contributions|Code review and mentoring|Ship products end to end|Micro-frontends and monorepos|Edge computing and global distribution|Security audits and penetration testing']],
 'AI / ML':['From Python and statistics to production and AI security.',[
  'Python, NumPy and pandas|Statistics and linear algebra|Supervised vs unsupervised learning|scikit-learn basics|Accuracy, precision, recall and F1|Data cleaning and exploratory analysis|Matplotlib and Seaborn visualization|Train/validation/test splits',
  'Regression, classification and clustering|Feature engineering and PCA|Ensembles: Random Forest and boosting|Cross-validation and tuning|Notebooks to real projects|Hyperparameter search (Optuna, GridSearch)|Dimensionality reduction and embeddings|Handling imbalanced datasets',
  'Deep learning with PyTorch or TensorFlow|NLP and computer vision|Explainable AI: SHAP and LIME|Federated learning and privacy|MLOps basics|Transformers, LLMs and fine-tuning|RAG pipelines and vector databases|Model quantization and edge inference',
  'Research and publish papers|Production ML and monitoring|AI security: adversarial ML, prompt injection|Competitions and open source|Lead ML projects|Evaluation benchmarks and red-teaming|Distributed training and GPU scaling|AI governance, bias and safety']],
 'UI/UX':['Design thinking to design systems and product ownership.',[
  'Layout, colour and typography|Figma basics|User research and personas|Wireframes|Accessibility basics|Visual hierarchy and spacing|User flows and sitemaps|Heuristic evaluation basics',
  'Design systems and components|Prototyping and interactions|Usability testing|Information architecture|Responsive design|Microcopy and UX writing|Responsive grid systems|Dark mode and theming tokens',
  'Advanced Figma and auto layout|Motion design|Developer handoff|Data-driven UX and A/B tests|Accessibility with WCAG|Interactive state machines and variants|UX metrics, funnels and heatmaps|Inclusive and localization-ready design',
  'Own end-to-end product design|Build and maintain design systems|Portfolio case studies|Lead design critiques|Mentor designers|Product strategy and roadmap alignment|Cross-platform design systems (web & mobile)|Executive storytelling and stakeholder buy-in']]
};
const LEARNING_TRACKS = ['Cloud & Linux','UI/UX','SOC Analyst'];

const PROJECTS = [
 {cat:'Web Development', id:'capturetheglobe', deck:false, th:'', name:'CaptureTheGlobe', repo:'https://github.com/yashjadhav1812/CaptureTheGlobe', url:'https://capturetheglobe.vercel.app',
  short:'An interactive globe-based challenge and discovery web app combining geography, exploration, and gamified problem solving.',
  tags:['JavaScript','Web App','Interactive'],
  more:{ov:'CaptureTheGlobe turns global exploration and challenge solving into an interactive web experience where users navigate locations and complete tasks.',
   feat:['Interactive globe and location-based exploration','Gamified challenge and discovery mechanics','Score and progress tracking across regions','Responsive layout built for smooth interaction'],
   how:['Render interactive map or globe views in the browser','Present location-based clues or challenges','Validate user submissions and update progress'],
   stack:'HTML, CSS, JavaScript', note:'Combines interactive web UI with challenge-driven learning.'}},
 {cat:'Web Development', id:'techvault', th:'assets/docs/heliperion-slide1.png', pdf:'assets/docs/Heliperion.pdf', pptx:'heliperion-pptx', png:'heliperion-png', name:'Heliperion', repo:'https://github.com/yashjadhav1812/TechVault', url:'https://heliperion-1812.vercel.app/',
  short:'My personal tech workspace in one site: skills, roadmaps, projects, resume, certificates, notes, research papers, goals with badges, and an AI assistant.',
  tags:['HTML','CSS','JavaScript'],
  more:{ov:'Heliperion is where I keep everything I learn and build, so I can find it again. It is a single website with a page for each part of my work, and a built-in assistant that answers questions about it.',
   feat:['Profile home page with animated hello text and a tech-stack card','Technologies, skills and basic-to-pro roadmaps with progress tracking','Projects with slides and read-more details, plus resume, certificates, notes and research papers','Goals page with GitHub-style green dots, analysis and badges','Heliperion AI, a floating robot that answers from the site\u2019s content','Contact page with a message form'],
   how:['Plain HTML, CSS and JavaScript, with no framework','Pages are drawn by JavaScript from data in the code','Goals, tasks and roadmap progress are saved in the browser','Documents open in a built-in PDF viewer'],
   stack:'HTML, CSS, JavaScript', note:'Goals and progress are saved in the visitor\u2019s own browser, so each visitor sees their own.'}},
 {cat:'Cybersecurity', id:'a2ids', th:'assets/docs/a3ids-slide1.png', pdf:'assets/docs/A3IDS.pdf', pptx:'a3ids-pptx', png:'a3ids-png', name:'A3IDS', repo:'https://github.com/yashjadhav1812/A3IDS-Adaptive-AI-Autonomous-Intrusion-Detection-System', url:'https://a3ids-1812.vercel.app',
  short:'Explainable AI network intrusion detection combining Random Forest, an autoencoder, SHAP, and an analyst dashboard.',
  tags:['Random Forest','Autoencoder','SHAP','Python'],
  more:{ov:'A3IDS loads network-flow data, classifies known attacks, scores unusual traffic, explains every alert and gives analysts a short brief, so they can inspect evidence instead of trusting a label blindly.',
   feat:['Known attack classification with a Random Forest (DoS, DDoS, PortScan and other trained classes)','Anomaly detection with a PyTorch autoencoder that flags high reconstruction error','Explainable alerts: SHAP shows which traffic features drove each decision','Analyst brief from Gemini, Ollama or a rule-based fallback','Dashboard with alert feed, feedback logging and reports'],
   how:['Load CICIDS-style CSV data or synthetic flows','Clean and prepare features','Detect: Random Forest and autoencoder','Explain with SHAP','Write the analyst brief','Analyst reviews and gives feedback'],
   stack:'Python, Flask, PyTorch, Random Forest, SHAP', note:'An anomaly is not proof of a zero-day attack. The system supports investigation and does not replace a full security stack.'}},
 {cat:'Cybersecurity', id:'agentshield', th:'assets/docs/agentshield-slide1.png', pdf:'assets/docs/AgentShield.pdf', pptx:'agentshield-pptx', png:'agentshield-png', name:'AgentShield AI', repo:'https://github.com/yashjadhav1812/AgentShield-AI', url:'https://agentshield-1812.vercel.app',
  short:'A policy-enforcement and monitoring layer between an AI agent and its tools. It defends against prompt injection, enforces permissions, protects sensitive data and logs every decision.',
  tags:['AI Security','Prompt Injection','Policy Engine'],
  more:{ov:'AI agents can be manipulated through the content they read or the tools they use. AgentShield AI sits between the agent and its tools and checks every sensitive action before it runs.',
   feat:['Prompt-injection defense: untrusted content is treated as data, not authority','Permission enforcement for approved tools, actions, destinations and scopes','Sensitive-data protection: detect and redact secrets before tool calls','Risk-based approvals for high-impact actions like sending or deleting','Audit logs and alerts in a security dashboard'],
   how:['Observe the proposed tool call','Inspect for injection and secret patterns','Evaluate against policy and risk','Enforce: allow, block, redact or ask a human','Record the decision for audit'],
   stack:'AI agents, policy and risk engine, middleware, dashboard', note:'It is defense in depth, not a promise of perfect prevention. Detection can miss attacks and policies need tuning.'}},
 {cat:'Cybersecurity', id:'cipherguard', th:'assets/docs/cipherguard-slide1.png', pdf:'assets/docs/CipherGuard.pdf', pptx:'cipherguard-pptx', png:'cipherguard-png', name:'CipherGuard AI', repo:'https://github.com/yashjadhav1812/CipherGuard-AI', url:'https://cipherguard-1812.vercel.app',
  short:'AI-powered ransomware detection, behavioral analysis, and predictive early-warning SOC platform.',
  tags:['FastAPI','Scikit-Learn','Ransomware ML','SOC'],
  more:{ov:'CipherGuard AI combines safe static ML scanning, live host behavioral telemetry, and predictive early-warning scoring with human-in-the-loop containment.',
   feat:['Intelligent File Scanner with SHA-256, Shannon entropy, PE metadata, and ML classification (no execution)','AI Threat Radar monitoring live host processes (ps), sockets (lsof), and filesystem entropy','Predictive Early-Warning correlating entropy spikes, mass renames, and backup tampering','Attack Simulation Lab with 6 harmless sandboxed scenarios and Threat Replay'],
   how:['Observe static file bytes, live OS processes, sockets, and filesystem events','Analyze entropy, PE structure, and Random Forest / Isolation Forest scores','Predict Safe\u2013Critical early-warning risk levels with confidence scores','Contain artifacts or isolate endpoints upon explicit human approval'],
   stack:'FastAPI, Python, Scikit-Learn, SQLAlchemy, HTML/CSS/JS', note:'Static parsing never executes uploaded binaries; containment requires explicit human approval.'}},
 {cat:'Web Development', id:'elevatex', th:'assets/docs/elevatex-slide1.png', pdf:'assets/docs/ElevateX.pdf', pptx:'elevatex-pptx', png:'elevatex-png', name:'ElevateX', repo:'https://github.com/yashjadhav1812/ElevateX-AI-Skill-Gap-Career-Roadmap-Platform', url:'https://elevatex-1812.vercel.app',
  short:'AI-powered skill gap analysis, career readiness scoring, and personalized learning roadmap platform.',
  tags:['FastAPI','SQLAlchemy','LLM Agent','OAuth 2.0'],
  more:{ov:'ElevateX combines weighted career readiness scoring, prerequisite dependency graphs, and a real LLM career agent grounded in the user\u2019s saved profile.',
   feat:['Career Explorer for 10+ tech roles with Ctrl+K search and 3-role comparison','Skill Gap Analyzer using weighted readiness (proficiency \u00d7 evidence) and a prerequisite DAG','Job Description Decoder and Weekly Planner tailored to available study hours','Gemini / OpenAI / Anthropic tool-calling AI Career Agent with live UI actions'],
   how:['Authenticate via JWT or Google OAuth 2.0 and log skills and weekly hours','Score each skill by proficiency \u00d7 evidence weight','Traverse the prerequisite dependency graph and decode target JDs','Schedule weekly study blocks and mentor via live LLM tool calls'],
   stack:'FastAPI, Python, SQLAlchemy, Google OAuth 2.0, HTML/CSS/JS', note:'AI responses are grounded strictly in real user profile data; self-reported skills count at 0.5\u00d7 weight.'}},
 {cat:'Machine Learning', id:'smspectra', th:'assets/docs/smspectra-slide1.png', pdf:'assets/docs/SMSpectra.pdf', pptx:'smspectra-pptx', png:'smspectra-png', name:'SMSpectra', repo:'https://github.com/yashjadhav1812/SMSpectra-SMS-Spam-Detection', url:'https://smspectra-1812.vercel.app',
  short:'ML-powered SMS spam detection that catches spam, phishing links, and social-engineering attacks in real time with explainable predictions and URL risk analysis.',
  tags:['Machine Learning','NLP','Phishing Detection','Explainable AI'],
  more:{ov:'SMSpectra is an ML-powered SMS spam detection system that identifies spam, phishing links, and social-engineering attacks in real time, pairing explainable predictions with a dark-themed glassmorphic UI.',
   feat:['Real-time detection of spam, phishing links, and social-engineering attacks','Explainable predictions showing why a message was flagged','Batch scanning for checking multiple SMS messages at once','URL risk analysis and a dark-themed glassmorphic UI'],
   how:['Accept single SMS messages or batch inputs through the UI','Run ML classification and URL risk analysis on embedded links','Generate explainable prediction scores for spam and social-engineering cues','Display risk results and explanations in the dark glassmorphic interface'],
   stack:'Python, Machine Learning, NLP, HTML/CSS/JS', note:'Designed to highlight phishing and social-engineering signals with human-readable explanations.'}},
 {cat:'Cybersecurity', id:'securepayx', deck:false, th:'', name:'SecurePayX', repo:'https://github.com/yashjadhav1812/SecurePayX-AI-Powered-Digital-Payment-Fraud-Detection-Prevention', url:'https://securepayx-1812.vercel.app',
  short:'An AI-driven payment security system leveraging machine learning to detect fraudulent transactions, prevent financial threats, and safeguard digital payments.',
  tags:['Machine Learning','Fraud Detection','Payment Security','Real-Time Analytics'],
  more:{ov:'SecurePayX is an intelligent AI-driven payment security system that leverages machine learning to detect fraudulent transactions, prevent financial threats, and safeguard digital payments through real-time fraud analytics.',
   feat:['Real-time fraud analytics for digital payment transactions','ML-based detection of anomalous and fraudulent transaction patterns','Proactive financial threat prevention and risk scoring','Focused on safeguarding digital payment workflows'],
   how:['Ingest transaction metadata and payment signals in real time','Evaluate transaction risk using machine learning fraud detection models','Flag suspicious activity and surface real-time fraud analytics','Prevent financial threats before fraudulent payments complete'],
   stack:'Python, Machine Learning, Real-Time Analytics', note:'Built to detect fraudulent payment behavior early using real-time ML risk analytics.'}}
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
const NOTES = [];

/* ---------- roadmap progress (saved in this browser) ---------- */
let roadTrack = 'Networking';
let RP = {}; try { RP = JSON.parse(localStorage.getItem('tv_road') || '{}') || {}; } catch(e) {}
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
const TECH_ICONS = {
 HTML:'<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#E34F26" d="M3 2h18l-1.6 18.2L12 22l-7.4-1.8L3 2z"/><path fill="#EF652A" d="M12 3.5v17l6-1.5L19.3 3.5H12z"/><path fill="#fff" d="M6.7 6.5h10.6l-.3 2.3H9.3l.2 2.4h7.2l-.6 6.2-4.1 1.1-4.1-1.1-.3-3.1h2.3l.1 1.4 2 .5 2-.5.2-2.3H7.3l-.6-6.9z"/></svg>',
 CSS:'<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#1572B6" d="M3 2h18l-1.6 18.2L12 22l-7.4-1.8L3 2z"/><path fill="#33A9DC" d="M12 3.5v17l6-1.5L19.3 3.5H12z"/><path fill="#fff" d="M6.8 6.5h10.4l-.2 2.2H9.3l.2 2.2h7.3l-.6 6.5-4.2 1.1-4.2-1.1-.3-3.1h2.2l.2 1.4 2.1.5 2.1-.5.2-2.5H7.4l-.6-6.7z"/></svg>',
 JavaScript:'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="3.5" fill="#F7DF1E"/><path fill="#111" d="M10.7 16.7c0 1.4-.8 2-2 2-.9 0-1.5-.4-1.9-1l1-.7c.2.4.4.7.8.7.4 0 .7-.2.7-.9v-5h1.4v4.9zm2.3.5c.4.6.9 1 1.8 1 .7 0 1.2-.4 1.2-.9 0-.6-.5-.8-1.3-1.2l-.4-.2c-1.3-.5-2.1-1.2-2.1-2.6 0-1.3 1-2.3 2.5-2.3 1.1 0 1.9.4 2.4 1.4l-1.3.8c-.3-.5-.6-.7-1.1-.7-.5 0-.8.3-.8.7 0 .5.3.7 1.1 1.1l.4.2c1.5.6 2.3 1.3 2.3 2.8 0 1.6-1.2 2.4-2.9 2.4-1.6 0-2.6-.8-3.1-1.8l1.3-.7z"/></svg>',
 TypeScript:'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="3.5" fill="#3178C6"/><path fill="#fff" d="M6.2 11.4h5.4v1.4H9.7v5.7H8.1v-5.7H6.2v-1.4zm6.4 5.8c.4.5 1 .8 1.8.8.7 0 1.2-.3 1.2-.8s-.4-.7-1.3-1c-1.3-.5-2.1-1-2.1-2.2 0-1.2 1-2.1 2.4-2.1 1 0 1.8.3 2.3 1.1l-1.1.8c-.3-.4-.7-.6-1.2-.6s-.9.3-.9.7.3.6 1.2.9c1.4.5 2.2 1.1 2.2 2.3 0 1.4-1.1 2.2-2.7 2.2-1.4 0-2.4-.6-2.9-1.4l1.1-.7z"/></svg>',
 React:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="2.1" fill="#61DAFB"/><g fill="none" stroke="#61DAFB" stroke-width="1.3"><ellipse cx="12" cy="12" rx="9.5" ry="3.7"/><ellipse cx="12" cy="12" rx="9.5" ry="3.7" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="9.5" ry="3.7" transform="rotate(120 12 12)"/></g></svg>',
 'Next.js':'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="#111" stroke="#fff" stroke-width="1.2"/><path fill="#fff" d="M8.2 16.5V7.5h1.5l5.9 7.8V7.5h1.4v9h-1.4l-6-8v8H8.2z"/></svg>',
 'Node.js':'<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#339933" d="M12 2 3.3 7v10L12 22l8.7-5V7L12 2z"/><path fill="#fff" d="M12 7.2c-2.6 0-4.5 1.8-4.5 4.8s1.9 4.8 4.5 4.8c2 0 3.4-.9 4-2.4l-1.7-.7c-.4.9-1.2 1.4-2.3 1.4-1.6 0-2.7-1.1-2.7-3.1s1.1-3.1 2.7-3.1c1.1 0 1.9.5 2.3 1.4l1.7-.7c-.6-1.5-2-2.4-4-2.4z"/></svg>',
 Express:'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="4" fill="#1e2048" stroke="#9aa0d0" stroke-width="1.2"/><text x="12" y="15" text-anchor="middle" fill="#f4f4ff" font-size="9.5" font-weight="700" font-family="system-ui,sans-serif">ex</text></svg>',
 MongoDB:'<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#47A248" d="M12 2.2c-.3 1.4-4.8 5.2-4.8 10.6 0 4.1 2.7 6.8 4.4 7.8v1.4h.8v-1.4c1.7-1 4.4-3.7 4.4-7.8C16.8 7.4 12.3 3.6 12 2.2z"/><path fill="#B8E986" d="M12 2.2v18.4c1.7-1 4.4-3.7 4.4-7.8 0-5.4-4.1-9.2-4.4-10.6z" opacity=".45"/></svg>',
 PostgreSQL:'<svg viewBox="0 0 24 24" aria-hidden="true"><ellipse cx="12" cy="11.5" rx="7.5" ry="7.8" fill="#336791"/><circle cx="9.5" cy="10" r="1.1" fill="#fff"/><circle cx="14.5" cy="10" r="1.1" fill="#fff"/><path fill="none" stroke="#fff" stroke-width="1.5" stroke-linecap="round" d="M12 12.2v5.8c0 1.4 1.6 1.8 2.4.8M8 6.5c-2.2-.8-3.8.8-3.4 3.4M16 6.5c2.2-.8 3.8.8 3.4 3.4"/></svg>',
 'TCP/IP':'<svg viewBox="0 0 24 24" fill="none" stroke="#5b6cf0" stroke-width="1.7" aria-hidden="true"><circle cx="6" cy="12" r="2.5" fill="#5b6cf0"/><circle cx="18" cy="6.5" r="2.5" fill="#5eead4" stroke="#5eead4"/><circle cx="18" cy="17.5" r="2.5" fill="#8b5cf6" stroke="#8b5cf6"/><path d="M8.3 10.9 15.6 7.5M8.3 13.1l7.3 3.4"/></svg>',
 DNS:'<svg viewBox="0 0 24 24" fill="none" stroke="#5eead4" stroke-width="1.6" aria-hidden="true"><circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3.5 9h17M3.5 15h17"/></svg>',
 'HTTP/HTTPS':'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="10.5" width="14" height="9.5" rx="2.5" fill="#5eead4" fill-opacity=".2" stroke="#5eead4" stroke-width="1.6"/><path fill="none" stroke="#e8c872" stroke-width="1.7" d="M8 10.5V7.5a4 4 0 0 1 8 0v3"/><circle cx="12" cy="15.2" r="1.4" fill="#e8c872"/></svg>',
 'Cisco Packet Tracer':'<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="#00BCEB" stroke-width="2" stroke-linecap="round" d="M4 13v-2m4 4V9m4 7V6m4 9V9m4 4v-2"/><circle cx="12" cy="18.5" r="1.5" fill="#6CC04A"/></svg>',
 Wireshark:'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="3" width="20" height="18" rx="4" fill="#1679A7"/><path fill="#fff" d="M5 16c2.5 0 3.2-7.5 8.5-9-1 3.3-.6 6.2 1.5 9H5z"/></svg>',
 Nmap:'<svg viewBox="0 0 24 24" fill="none" stroke="#5eead4" stroke-width="1.6" aria-hidden="true"><path d="M2.5 12S6.5 6 12 6s9.5 6 9.5 6-4 6-9.5 6-9.5-6-9.5-6z"/><circle cx="12" cy="12" r="3" fill="#5b6cf0" stroke="#fff" stroke-width="1.2"/></svg>',
 VPN:'<svg viewBox="0 0 24 24" fill="none" stroke="#8b5cf6" stroke-width="1.7" aria-hidden="true"><path d="M12 3 5 6v5.5c0 4.5 3 8.5 7 9.8 4-1.3 7-5.3 7-9.8V6l-7-3z" fill="#8b5cf6" fill-opacity=".18"/><path d="M9 12.2 11.2 14.4 15.2 9.8" stroke="#5eead4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
 AWS:'<svg viewBox="0 0 24 24" aria-hidden="true"><text x="12" y="13" text-anchor="middle" fill="#fff" font-size="8.5" font-weight="700" font-family="system-ui,sans-serif">AWS</text><path fill="none" stroke="#FF9900" stroke-width="2" stroke-linecap="round" d="M4.5 16.5c4.5 2.7 10.5 2.7 14.8-.2"/><path fill="#FF9900" d="M18.2 14.8l2 .8-.9 2-1.1-2.8z"/></svg>',
 Azure:'<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#0078D4" d="M10.4 4.5 4.2 18.5h4.3l1.3-3.2h5.1l1.2 3.2h3.7L13.5 4.5h-3.1zm.5 7.9 1.6-4.1 1.6 4.1h-3.2z"/></svg>',
 'Google Cloud':'<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#EA4335" d="M12.5 5.2a5.5 5.5 0 0 0-5.1 3.5l2.6 1.5a2.8 2.8 0 0 1 4.6-.7l2-2A5.5 5.5 0 0 0 12.5 5.2z"/><path fill="#4285F4" d="M17.3 10.2h-.8l-.2-.7a4.8 4.8 0 0 0-1.7-2l-2 2a2.8 2.8 0 0 1 1.1 2.2v.8h3.6a2 2 0 0 1 0 4H12v2.8h5.3a4.8 4.8 0 0 0 0-9.1z"/><path fill="#34A853" d="M7.4 16.5H12v2.8H7.4a4.6 4.6 0 0 1-3.1-1.2l2-2c.3.2.7.4 1.1.4z"/><path fill="#FBBC05" d="M7.4 8.7A4.7 4.7 0 0 0 4.3 18l2-2a2 2 0 0 1 1.1-3.7l2.6-1.5-2.6-2.1z"/></svg>',
 Docker:'<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#2496ED" d="M13 7h2.5v2.3H13V7zm-3 0h2.5v2.3H10V7zm-3 0h2.5v2.3H7V7zm3 3h2.5v2.3H10V10zm-3 0h2.5v2.3H7V10zm-3 0h2.5v2.3H4V10zm9 0h2.5v2.3H13V10zm8.5 1.8c-.7-.5-1.9-.6-2.8-.3-.2-.9-.9-1.7-1.7-2.2l-.4-.3-.3.4c-.4.7-.5 1.7-.2 2.5.2.5.5.9.9 1.2H2.5c-.4 2.4.5 5.2 2.8 6.6 1.7 1 4.2 1.3 6.5 1 3.7-.5 6.8-2.9 8.1-6.2.9.1 1.9-.2 2.4-1l.2-.4-.9-.3z"/></svg>',
 Kubernetes:'<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#326CE5" d="M12 2.2 4.3 5.9 2.4 14.2 7.7 21h8.6l5.3-6.8-1.9-8.3L12 2.2z"/><circle cx="12" cy="12" r="3" fill="none" stroke="#fff" stroke-width="1.5"/><path stroke="#fff" stroke-width="1.4" stroke-linecap="round" d="M12 6.5V9m0 6v2.5M6.8 9.2 9 10.5m6 3 2.2 1.3M6.8 14.8 9 13.5m6-3 2.2-1.3"/></svg>',
 Vercel:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="#111" stroke="#333" stroke-width="1"/><path fill="#fff" d="M12 6.5 18 16.8H6L12 6.5z"/></svg>',
 'GitHub Actions':'<svg viewBox="0 0 24 24" fill="none" stroke="#79B8FF" stroke-width="1.7" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path fill="#79B8FF" stroke="none" d="M10 8.5 16 12l-6 3.5V8.5z"/></svg>',
 Figma:'<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#F24E1E" d="M8.5 3h3.5v6H8.5a3 3 0 0 1 0-6z"/><path fill="#FF7262" d="M12 3h3.5a3 3 0 0 1 0 6H12V3z"/><path fill="#A259FF" d="M8.5 9H12v6H8.5a3 3 0 0 1 0-6z"/><path fill="#1ABCFE" d="M15.5 9a3 3 0 1 1 0 6 3 3 0 0 1 0-6z"/><path fill="#0ACF83" d="M8.5 15H12v3a3 3 0 0 1-3.5 0 3 3 0 0 1 0-3z"/></svg>',
 Framer:'<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#0099FF" d="M5 3h14v6h-7L5 3zm0 6h7l7 6H5V9zm0 6h7v6l-7-6z"/></svg>',
 'Tailwind CSS':'<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#38BDF8" d="M12 6c-2.7 0-4.3 1.3-5 4 1-1.3 2.2-1.8 3.5-1.5.8.2 1.3.7 1.9 1.3 1 1 2.1 2.2 4.6 2.2 2.7 0 4.3-1.3 5-4-1 1.3-2.2 1.8-3.5 1.5-.8-.2-1.3-.7-1.9-1.3C15.6 7.2 14.5 6 12 6zm-5 6c-2.7 0-4.3 1.3-5 4 1-1.3 2.2-1.8 3.5-1.5.8.2 1.3.7 1.9 1.3 1 1 2.1 2.2 4.6 2.2 2.7 0 4.3-1.3 5-4-1 1.3-2.2 1.8-3.5 1.5-.8-.2-1.3-.7-1.9-1.3C10.6 13.2 9.5 12 7 12z"/></svg>',
 Bootstrap:'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="3" width="20" height="18" rx="4" fill="#7952B3"/><text x="12" y="16.5" text-anchor="middle" fill="#fff" font-size="13" font-weight="700" font-family="system-ui,sans-serif">B</text></svg>',
 'Adobe Photoshop':'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="4" fill="#001E36" stroke="#31A8FF" stroke-width="1.3"/><text x="12" y="15.8" text-anchor="middle" fill="#31A8FF" font-size="11" font-weight="700" font-family="system-ui,sans-serif">Ps</text></svg>',
 C:'<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#00599C" d="M12 2 3.3 7v10L12 22l8.7-5V7L12 2z"/><text x="12" y="16" text-anchor="middle" fill="#fff" font-size="12" font-weight="700" font-family="system-ui,sans-serif">C</text></svg>',
 'C++':'<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#00599C" d="M12 2 3.3 7v10L12 22l8.7-5V7L12 2z"/><text x="12" y="15.5" text-anchor="middle" fill="#fff" font-size="8.5" font-weight="700" font-family="system-ui,sans-serif">C++</text></svg>',
 Java:'<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#EA2D2E" d="M12.5 2c1.2 1.5-2.6 2.9-1.5 4.9.8 1.4 3.1 1.7 2.1 4.1 0 0 2.3-1.4 1.3-3.6-.8-1.7-2.6-2.5-.8-4.5.3-.4.6-.7-1.1-.9zm-2.9 2.8c-1.5 1.3-1.3 2.8-.2 3.9.9.9 1.7 1.6.7 3 0 0 2-1.1 1.2-2.9-.6-1.4-2.1-1.9-1.7-4z"/><path fill="#5382A1" d="M7.5 13.5c-1.8.5-1.1 1.6 1.4 1.9 2.9.3 6.2.1 8-.6 1-.4.6-1-.4-1.2.4.3-.3.6-1.4.8-2.3.4-5.9.3-7.6-.2-.4-.1-.4-.4 0-.7zm-.8 2.9c-1.5.4-.9 1.4 1.2 1.7 2.6.3 5.7.1 7.3-.5.8-.3.5-.8-.3-1 .3.3-.2.5-1.2.7-2 .3-5.2.3-6.8-.2-.3-.1-.3-.4-.2-.7zm11.2-2.7c.9-.1 1.7.4 1.7 1.3 0 1.1-1.1 2-2.8 2.3.7-.7 1.5-1.5 1.4-2.4 0-.5-.4-.8-.9-.8.2-.2.4-.4.6-.4zM5.5 19.8c3.6 1 9.5 1.1 12.7 0 .8-.3 1.4-.7 1-.9-.3-.1-.6 0-1.1.2-2.8.8-8.1.9-11.2.2-.8-.2-1.2-.5-.8-.8-.9.2-1.5.9-.6 1.3z"/></svg>',
 Python:'<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#3776AB" d="M11.9 2c-4.9 0-4.6 2.1-4.6 2.1v2.2h4.7v.7H5.4S2 6.6 2 11.5s3 4.8 3 4.8h1.8v-2.3s-.1-3 2.9-3h5s2.8 0 2.8-2.7V4.8S18 2 11.9 2zm-2.6 1.6a.9.9 0 1 1 0 1.8.9.9 0 0 1 0-1.8z"/><path fill="#FFD43B" d="M12.1 22c4.9 0 4.6-2.1 4.6-2.1v-2.2H12v-.7h6.6s3.4.4 3.4-4.5-3-4.8-3-4.8h-1.8V10s.1 3-2.9 3h-5s-2.8 0-2.8 2.7v3.5S6 22 12.1 22zm2.6-1.6a.9.9 0 1 1 0-1.8.9.9 0 0 1 0 1.8z"/></svg>',
 DSA:'<svg viewBox="0 0 24 24" fill="none" stroke="#e8c872" stroke-width="1.6" aria-hidden="true"><circle cx="12" cy="5" r="2.2" fill="#e8c872"/><circle cx="6.5" cy="13" r="2.2" fill="#5b6cf0" stroke="#5b6cf0"/><circle cx="17.5" cy="13" r="2.2" fill="#5b6cf0" stroke="#5b6cf0"/><circle cx="4" cy="20" r="1.8" fill="#5eead4" stroke="#5eead4"/><circle cx="9.5" cy="20" r="1.8" fill="#5eead4" stroke="#5eead4"/><path d="M10.5 6.8 7.8 11m5.7-4.2L16.2 11m-10.7 4-1 3.2m3-3.2 1.2 3.2"/></svg>',
 LeetCode:'<svg viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path stroke="#FFA116" d="M14.5 4.5 7 12l7.5 7.5"/><path stroke="#fff" d="M11 8.5 16.5 14"/><path stroke="#B3B3B3" d="M12 12h7.5"/></svg>',
 'Kali Linux':'<svg viewBox="0 0 24 24" fill="none" stroke="#557C94" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 17c4-7 10-10 16-11-3 3-5 6-5 10 0 1.5.5 2.8 1.5 4-3-1-5.5-2-8.5-1.5L4 17z" fill="#268BEE" fill-opacity=".25" stroke="#268BEE"/></svg>',
 'Burp Suite':'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="4" fill="#FF6633"/><path fill="#fff" d="M8.5 6.5h4.2c2.1 0 3.3 1 3.3 2.6 0 1.1-.6 1.9-1.6 2.2 1.2.3 1.9 1.2 1.9 2.5 0 1.8-1.3 2.9-3.6 2.9H8.5V6.5zm2.2 4.1h1.7c.9 0 1.4-.4 1.4-1.1s-.5-1.1-1.4-1.1h-1.7v2.2zm0 4.2h1.9c1 0 1.5-.4 1.5-1.2s-.5-1.2-1.5-1.2h-1.9v2.4z"/></svg>',
 Metasploit:'<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#2596CD" d="M12 2.5 4.5 5.5v6c0 4.8 3.2 8.9 7.5 10.2 4.3-1.3 7.5-5.4 7.5-10.2v-6L12 2.5z"/><path fill="#fff" d="M7.5 15.5V8.5h1.8l2.7 3.8 2.7-3.8h1.8v7h-1.8v-4l-2.7 3.7-2.7-3.7v4H7.5z"/></svg>',
 'OWASP ZAP':'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9.5" fill="#00549E"/><path fill="#FFD54F" d="M13.5 4.5 7 13h4.5l-1 6.5L17 11h-4.5l1-6.5z"/></svg>',
 Ghidra:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9.5" fill="#182B22" stroke="#4ADE80" stroke-width="1.5"/><path fill="#4ADE80" d="M8 14c0-3 1.8-5.5 4-6.5 2.2 1 4 3.5 4 6.5l-2-1.5L12 16l-2-3.5L8 14z"/></svg>',
 NumPy:'<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#4DABCF" d="M12 2.5 4 6.8v9.4L12 20.5l8-4.3V6.8L12 2.5z"/><path fill="#4D77CF" d="M12 11.5v9l8-4.3V6.8l-8 4.7z"/><path fill="#fff" d="M7.8 14.5V8.8h1.4l2.9 3.9V8.8h1.4v5.7h-1.4L9.2 10.6v3.9H7.8z"/></svg>',
 Pandas:'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="3" width="2.4" height="7" rx="1" fill="#150458"/><rect x="6" y="13.5" width="2.4" height="7" rx="1" fill="#150458"/><rect x="6" y="10.8" width="2.4" height="2" rx=".5" fill="#FFCA00"/><rect x="10.8" y="6" width="2.4" height="12" rx="1" fill="#E70488"/><rect x="15.6" y="3.5" width="2.4" height="7" rx="1" fill="#150458"/><rect x="15.6" y="14" width="2.4" height="7" rx="1" fill="#150458"/><rect x="15.6" y="11.3" width="2.4" height="2" rx=".5" fill="#FFCA00"/></svg>',
 'Scikit-learn':'<svg viewBox="0 0 24 24" aria-hidden="true"><ellipse cx="13" cy="12" rx="7.5" ry="5.5" fill="#F89939"/><circle cx="7.5" cy="13.5" r="4" fill="#3499CD"/><text x="14" y="14" text-anchor="middle" fill="#fff" font-size="6.5" font-weight="700" font-family="system-ui,sans-serif">sk</text></svg>',
 TensorFlow:'<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#FF6F00" d="M12 2.5 4 7v4.2l5-2.8V21l3 1.7V2.5zm0 0v20.2l3-1.7v-5.3l2.5 1.4v-3.5L15 12.2V9.5l5 2.8V7l-8-4.5z"/></svg>',
 PyTorch:'<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#EE4C2C" d="M16.2 7.2a6.8 6.8 0 1 0 1.4 9.6 6.8 6.8 0 0 0-1.4-9.6l-1.4 1.4a4.8 4.8 0 1 1-6.8 0l4-4V2L6.6 7.4a6.8 6.8 0 0 0 9.6-.2z"/><circle cx="15.5" cy="6" r="1.3" fill="#EE4C2C"/></svg>',
 Jupyter:'<svg viewBox="0 0 24 24" aria-hidden="true"><ellipse cx="12" cy="12" rx="9" ry="4" fill="none" stroke="#F37626" stroke-width="1.8" transform="rotate(-15 12 12)"/><circle cx="17.5" cy="6" r="1.5" fill="#9E9E9E"/><circle cx="6.5" cy="18" r="1.5" fill="#9E9E9E"/></svg>',
 LaTeX:'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="4" fill="#008080"/><text x="12" y="15" text-anchor="middle" fill="#fff" font-size="8.5" font-weight="700" font-family="Georgia,serif">TeX</text></svg>',
 Git:'<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#F05032" d="M21.4 11 13 2.6a1.5 1.5 0 0 0-2.1 0L9.1 4.4l2.2 2.2a1.8 1.8 0 0 1 2.2 2.2l2.1 2.1a1.8 1.8 0 1 1-1.1 1.1l-2-2v5.2a1.8 1.8 0 1 1-1.5-.1V9.8a1.8 1.8 0 0 1-1-2.4L7.9 5.3 2.6 10.6a1.5 1.5 0 0 0 0 2.1L11 21.4a1.5 1.5 0 0 0 2.1 0l8.3-8.3a1.5 1.5 0 0 0 0-2.1z"/></svg>',
 GitHub:'<svg viewBox="0 0 24 24" fill="#c4a5ff" aria-hidden="true"><path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.56v-2c-3.2.7-3.87-1.37-3.87-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.42-2.7 5.4-5.27 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z"/></svg>',
 GitLab:'<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#E24329" d="M12 20.5 15.6 9.5H8.4L12 20.5z"/><path fill="#FC6D26" d="M12 20.5 8.4 9.5H3.3L12 20.5zm0 0 3.6-11h5.1L12 20.5z"/><path fill="#FCA326" d="M3.3 9.5 2 13.5c-.1.4 0 .8.4 1l9.6 6-8.7-11zm17.4 0L22 13.5c.1.4 0 .8-.4 1l-9.6 6 8.7-11z"/><path fill="#E24329" d="M3.3 9.5h5.1L6.2 3c-.1-.4-.7-.4-.8 0L3.3 9.5zm17.4 0h-5.1L17.8 3c.1-.4.7-.4.8 0l2.1 6.5z"/></svg>',
 Markdown:'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="5" width="20" height="14" rx="2.5" fill="none" stroke="#9aa0d0" stroke-width="1.6"/><path fill="#f4f4ff" d="M5 15V9h2l2 2.5L11 9h2v6h-2v-3.2L9 14.3 7 11.8V15H5zm11.5 0-3-3.2h2V9h2v2.8h2l-3 3.2z"/></svg>'
};
R.technologies = () => head('Technologies','What I work with, what I am good at, and the roadmap to go from basic to pro.') +
  `<h3 class="sh">Technologies</h3><div class="grid">${TECH.map(t => `<article class="tc"><div class="tc-h"><span class="tc-ic">${TECH_ICONS[t[0]] || ''}</span><span class="chip tag t-${t[1]}" style="opacity:1;animation:none">${t[0]}</span></div><p>${t[2]}</p></article>`).join('')}</div>
   <h3 class="sh">Skills</h3><div class="grid">${SKILLS.map(s => `<div class="tile">${s}</div>`).join('')}</div>
   <h3 class="sh">Roadmap: basic to pro</h3><div id="road">${roadHTML()}</div>`;

let projFilter = 'All';
R.projects = () => {
  const cats = ['All','Cybersecurity','Machine Learning','Web Development'];
  const list = PROJECTS.filter(p => projFilter === 'All' || p.cat === projFilter);
  return head('Projects','Cybersecurity, machine learning and web projects I have built.') +
  `<div class="tabs">${cats.map(c => `<button class="${c === projFilter ? 'on' : ''}" data-pfilter="${c}">${c}</button>`).join('')}</div>
   <div class="grid cols3">${list.map(p => {
    const deck = p.deck !== false, base = p.file || p.name.split(' ')[0], pdf = p.pdf || `assets/docs/${base}.pdf`, ttl = p.name + ' \u2013 Presentation', m = p.more, th = p.th !== undefined ? p.th : `assets/thumbs/${p.id}.jpg`;
    const thumb = deck ? open(ttl, pdf) : (th ? open(p.name, th, 'img') : '');
    const thHtml = th ? `<div class="pth" style="background-image:url('${th}')" ${thumb}></div>` : `<div class="pth pth-empty"><span>${p.name}</span></div>`;
    return `<article class="pc">${thHtml}
     <span class="pill ${p.cat === 'Machine Learning' ? 'g' : ''}">${p.cat}</span><h3>${p.name}</h3><p>${p.short}</p>
     <div class="row">${p.tags.map(t => `<span class="pill">${t}</span>`).join('')}</div>
     <div class="pmore-row"><button class="pmore-btn" type="button" data-pmore="${p.id}">Read more +</button></div>
     <div class="row">${deck ? `<button class="btn primary sm" ${open(ttl, pdf)}>${ic('eye')} View slides</button>` : ''}${p.pptx ? dlBtn(p.pptx, '') : ''}<a class="btn ghost sm ic-only" href="${p.repo}" target="_blank" rel="noopener" aria-label="GitHub" title="GitHub">${GHI}</a>${p.url ? `<a class="btn ghost sm ic-only" href="${p.url}" target="_blank" rel="noopener" aria-label="Website" title="Website">${ic('web')}</a>` : ''}</div></article>`; }).join('')}</div>`;
};

R.resume = () => head('Resume','Read it here, view it full screen, or download the PDF.') + `
<div class="rs-bar"><span>${ic('eye')} Resume.pdf</span><span class="acts"><button class="btn ghost sm" ${open('Resume','assets/docs/resume.pdf')}>${ic('eye')} View</button>${dlBtn('resume','Download resume','primary')}</span></div>
<div class="rs">
 <article class="paper">
  <h2>Yash Jadhav</h2><div class="t">Computer Science Engineering Student | Software Developer</div>
  <div class="ct"><span>${ic('mail')} jadhavyash.tech@gmail.com</span><span>${ic('phone')} 8999806443</span><span>${ic('pin')} Pune, Maharashtra, India</span></div>
  <div class="ct"><span>${brand('li').replace('<svg','<svg class="ic" style="fill:currentColor;stroke:none"')} linkedin.com/in/yashjadhav1812</span><span>${GHI} github.com/yashjadhav1812</span><span>${ic('web')} heliperion-1812.vercel.app</span></div>
  <h4>SUMMARY</h4>
  <p style="text-align: justify;">Computer Science Engineering student and software developer with a strong foundation in full-stack web and mobile application development, cybersecurity, computer networking, cloud computing, artificial intelligence, and UI/UX design. Builds practical, user-focused digital solutions and explores emerging technologies through hands-on projects and research. Actively contributes to the technology community as Founder of CaptureTheGlobe, Lead of the Security & CTF Team at OWASP NMIET, and Researcher at IEEE NMIET. Published researcher with a keen interest in cybersecurity innovation, research and development, CTF challenges, and solving real-world problems through technology.</p>
  <h4>EDUCATION</h4>
  <div class="it edu-item"><div class="edu-info"><div class="edu-head"><b>Nutan Maharashtra Institute of Engineering and Technology (NMIET)</b><small>09/2025 – 06/2028</small></div><em>Bachelor of Engineering (B.E.) in Computer Science and Engineering</em><div>First Class with Distinction</div></div></div>
  <div class="it edu-item"><div class="edu-info"><div class="edu-head"><b>Marathwada Mitra Mandal's Polytechnic</b><small>08/2022 – 05/2025</small></div><em>Diploma in Computer Engineering</em><div>First Class with Distinction</div></div></div>
  <div class="it edu-item"><div class="edu-info"><div class="edu-head"><b>Matru Vidyalaya</b><small>06/2021 – 03/2022</small></div><em>Secondary School Certificate (SSC)</em><div>First Class with Distinction</div></div></div>
  <h4>SKILLS</h4>
  <div class="chips">${['Full-Stack Application Development','Cybersecurity','Networking','Cloud Computing','Linux','Artificial Intelligence','UI/UX Designing','Git & GitHub'].map(s => `<span class="pill">${s}</span>`).join('')}</div>
  <h4>PROJECTS</h4>
  <div class="it"><div><b>A3IDS — Adaptive AI Autonomous Intrusion Detection System</b></div></div>
  <div class="it"><div><b>SecurePayX — AI Powered Digital Payment Fraud Detection &amp; Prevention</b></div></div>
  <div class="it"><div><b>ElevateX — AI Skill Gap &amp; Career Roadmap Platform</b></div></div>
  <div class="it"><div><b>CipherGuard AI</b></div></div>
  <h4>PUBLICATIONS</h4>
  <div class="it"><div><b>Privacy-Aware Adaptive Federated Edge Intelligence for Real-Time Intrusion Detection in Heterogeneous IoT Networks</b><br><em>International Journal of Multidisciplinary Research in Science, Engineering and Technology</em></div></div>
  <div class="it"><div><b>FitConnect: The Fitness Community App</b><br><em>Journal of International Research for Engineering &amp; Management</em></div></div>
  <h4>ORGANIZATIONS</h4>
  <div class="it"><div class="edu-info"><div class="edu-head"><b>CaptureTheGlobe</b><small>12/2026 – Present</small></div><em>Founder</em></div></div>
  <div class="it"><div class="edu-info"><div class="edu-head"><b>OWASP NMIET</b><small>10/2026 – Present</small></div><em>Lead of Security &amp; CTF Team</em></div></div>
  <div class="it"><div class="edu-info"><div class="edu-head"><b>IEEE NMIET</b><small>07/2026 – Present</small></div><em>Researcher</em></div></div>
  <div class="it"><div class="edu-info"><div class="edu-head"><b>International Model United Nation</b><small>12/2026 – Present</small></div><em>Campus Ambassador &amp; Intern</em></div></div>
  <h4>INTERESTS</h4>
  <p>Technology Innovation · CTF Challenges · Fitness · Continuous Learning</p>
  <h4>LANGUAGES</h4>
  <p>English · Marathi · Hindi</p>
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
  `<div class="nsearch"><input id="nsearch" type="text" placeholder="Search notes..." aria-label="Search notes" autocomplete="off"></div>
   <div class="grid cols3" id="notegrid">${NOTES.map(n => `<article class="doc" data-text="${esc((n.u + ' ' + n.t + ' ' + n.topics.join(' ')).toLowerCase())}">
     <div class="th" style="background-image:url('assets/thumbs/${n.id}.jpg')" ${open(n.u + ' \u2013 ' + n.t, 'assets/docs/' + n.id + '.pdf')}></div>
     <div class="bd"><span class="pill">${n.u} \u00b7 ${n.pg} pages</span><h3>${n.t}</h3>
     <div class="row tp">${n.topics.map(t => `<span class="pill">${t}</span>`).join('')}</div>
     <div class="row"><button class="btn primary sm" ${open(n.u + ' \u2013 ' + n.t, 'assets/docs/' + n.id + '.pdf')}>${ic('eye')} Read</button>${dlBtn(n.id)}</div></div></article>`).join('')}
     <article class="doc soon" data-text="more subjects coming soon new notes"><div class="th empty">More subjects coming soon</div><div class="bd"><h3>New notes</h3><p>I will add notes for other subjects here.</p></div></article></div>
   <p class="note" id="nnone" hidden>No notes match that search.</p>`;

R.achievements = () => head('Achievements','Offers, awards and milestones.') +
  `<div class="grid cols3">
   <article class="doc">
    <div class="th" style="background:linear-gradient(135deg,#101a35,#263d78);display:grid;place-items:center;color:#fff;text-align:center;padding:22px" aria-label="InternPE offer letter preview"><div><div style="font-size:13px;letter-spacing:2px;color:#a9c5ff">INTERNPE</div><div style="font-size:30px;font-weight:800;margin:10px 0">OFFER LETTER</div><div style="font-size:13px">IP#89994 · CYBER SECURITY</div></div></div>
    <div class="bd"><span class="pill g">Offer letter</span><h3>Cyber Security Intern – InternPE</h3>
    <p>Selected for the InternPE Cyber Security Internship Program, an 8-week program running from 4 January 2027 to 28 February 2027. Offer reference: IP#89994.</p>
    <div class="row"><span class="pill">Cyber Security</span><span class="pill">8 Weeks</span></div>
    <div class="row"><span class="pill">04 Jan – 28 Feb 2027</span></div></div>
   </article>
   <article class="doc">
    <div class="th pdf-card-preview" style="overflow:hidden;background:#111827" ${open('Unified Mentor Cybersecurity Internship Offer Letter','assets/docs/unified-mentor.pdf')}><iframe src="assets/docs/unified-mentor.pdf#page=1&toolbar=0&navpanes=0&scrollbar=0&view=FitH" title="Unified Mentor offer letter preview" loading="lazy" tabindex="-1" style="width:100%;height:100%;border:0;pointer-events:none;background:#fff"></iframe></div>
    <div class="bd"><span class="pill g">Offer letter</span><h3>Cybersecurity Intern – Unified Mentor</h3>
    <p>Selected for a three-month Cybersecurity Internship at Unified Mentor Private Limited, from 15 December 2026 to 15 March 2027.</p>
    <div class="row"><span class="pill">Cybersecurity</span><span class="pill">3 Months</span></div>
    <div class="row"><button class="btn primary sm" ${open('Unified Mentor Cybersecurity Internship Offer Letter','assets/docs/unified-mentor.pdf')}>${ic('eye')} View</button>${dlBtn('unified-mentor')}</div></div>
   </article>
   <article class="doc">
    <div class="th pdf-card-preview" style="overflow:hidden;background:#111827" ${open('Dynamite Webtech Web Developer Internship Offer Letter','assets/docs/dynamite-webtech.pdf')}><iframe src="assets/docs/dynamite-webtech.pdf#page=1&toolbar=0&navpanes=0&scrollbar=0&view=FitH" title="Dynamite Webtech offer letter preview" loading="lazy" tabindex="-1" style="width:100%;height:100%;border:0;pointer-events:none;background:#fff"></iframe></div>
    <div class="bd"><span class="pill g">Offer letter</span><h3>Web Developer Intern – Dynamite Webtech</h3>
    <p>Selected for the Web Developer Intern position at Dynamite Webtech. Offer letter dated 8 December 2026.</p>
    <div class="row"><span class="pill">Web Development</span></div>
    <div class="row"><button class="btn primary sm" ${open('Dynamite Webtech Web Developer Internship Offer Letter','assets/docs/dynamite-webtech.pdf')}>${ic('eye')} View</button>${dlBtn('dynamite-webtech')}</div></div>
   </article>
   <article class="doc">
    <div class="th" style="background-image:url('assets/thumbs/offer.jpg')" ${open('IMUN Internship Offer Letter','assets/docs/imun-offer-letter.pdf')}></div>
    <div class="bd"><span class="pill g">Offer letter</span><h3>Social Media Marketing Intern – International Model United Nations (IMUN)</h3>
    <p>Internship offer from IMUN, signed by Mohneesh Bhardwaj, Executive Chairman.</p>
    <div class="row"><button class="btn primary sm" ${open('IMUN Internship Offer Letter','assets/docs/imun-offer-letter.pdf')}>${ic('eye')} View</button>${dlBtn('offer')}</div></div></article>
   <article class="doc">
    <div class="th" style="background-image:url('assets/docs/ieee-offer-letter.jpg')" ${open('IEEE NMIET Research Team Offer Letter','assets/docs/ieee-offer-letter.pdf')}></div>
    <div class="bd"><span class="pill g">Offer letter</span><h3>Member of the Research Team – IEEE Student Branch, NMIET</h3>
    <p>Appointment letter (IEEE/NMIET/2026/006, 30 July 2026), signed by Prof. Seema Mahalungkar and Mr. Parth Muley.</p>
    <div class="row"><button class="btn primary sm" ${open('IEEE NMIET Research Team Offer Letter','assets/docs/ieee-offer-letter.pdf')}>${ic('eye')} View</button>${dlBtn('ieee-offer')}</div></div></article>
  </div>`;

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

R.about = () => head('About','Computer Science Engineering Student | Software Developer') + `
<div class="ab">
 <div class="txt">
  <p>I'm Yash Jadhav, a Computer Science Engineering student and software developer based in Pune, Maharashtra. My work and learning focus on full-stack web and mobile application development, computer networking, cybersecurity, and UI/UX design.</p>
  <p>I'm interested in building useful, user-focused digital solutions and exploring emerging technologies. I develop projects across cybersecurity, artificial intelligence, digital payment fraud prevention, and career development, including A3IDS (Adaptive AI Autonomous Intrusion Detection System), SecurePayX, ElevateX, and CipherGuard AI.</p>
  <p>Alongside development, I actively participate in research and technical communities. I am the Founder of CaptureTheGlobe, Lead of the Security &amp; CTF Team at OWASP NMIET, and a Researcher at IEEE NMIET. I also serve as a Campus Ambassador &amp; Intern with International Model United Nation.</p>
  <p>My publications include research on privacy-aware adaptive federated edge intelligence for real-time intrusion detection in heterogeneous IoT networks, and FitConnect: The Fitness Community App. I enjoy technology innovation, research and development, CTF challenges, fitness, and continuous learning.</p>
 </div>
 <aside>
  <div class="fact"><h4>Education</h4><p><b>Nutan Maharashtra Institute of Engineering and Technology (NMIET)</b><br>B.E. in Computer Science and Engineering</p><p><b>Marathwada Mitra Mandal's Polytechnic</b><br>Diploma in Computer Engineering</p><p><b>Matru Vidyalaya</b><br>Secondary School Certificate (SSC)</p></div>
  <div class="fact"><h4>Skills</h4><div class="chips">${['Full-Stack Application Development','Cybersecurity','Networking','Cloud Computing','Artificial Intelligence','Linux','UI/UX Designing','Git & GitHub'].map(i => `<span class="pill">${i}</span>`).join('')}</div></div>
  <div class="fact"><h4>Projects</h4><p>A3IDS — Adaptive AI Autonomous Intrusion Detection System</p><p>SecurePayX — AI Powered Digital Payment Fraud Detection &amp; Prevention</p><p>ElevateX — AI Skill Gap &amp; Career Roadmap Platform</p><p>CipherGuard AI</p></div>
  <div class="fact"><h4>Organizations</h4><p>CaptureTheGlobe — Founder</p><p>OWASP NMIET — Lead of Security &amp; CTF Team</p><p>IEEE NMIET — Researcher</p><p>International Model United Nation — Campus Ambassador &amp; Intern</p></div>
  <div class="fact"><h4>Publications</h4><p>Privacy-Aware Adaptive Federated Edge Intelligence for Real-Time Intrusion Detection in Heterogeneous IoT Networks</p><p>FitConnect: The Fitness Community App</p></div>
  <div class="fact"><h4>Interests</h4><div class="chips">${['Technology Innovation','Research & Development','CTF Challenges','Fitness','Continuous Learning'].map(i => `<span class="pill">${i}</span>`).join('')}</div></div>
  <div class="fact"><h4>Languages</h4><p>English, Marathi, Hindi</p></div>
 </aside>
</div>`;

R.contact = () => {
  const row = (i, n, ico, lab, val, href, copy) => `<${href ? 'a href="' + href + '"' + (href.startsWith('http') ? ' target="_blank" rel="noopener"' : '') : 'div'} class="cl" style="--n:${i}"><span class="bub">${ico}</span><div><small>${lab}</small><b>${val}</b></div>${copy ? `<button type="button" class="btn ghost sm" data-copy="${copy}">Copy</button>` : ''}</${href ? 'a' : 'div'}>`;
  return head('Contact') + `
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
  <h3>Contact us</h3><p class="note" style="margin:0 0 14px">Fill out the form below and your message will be sent directly to my email.</p>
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
nav.innerHTML = PAGES.map(([id,l],k) => `<a href="#${id}" data-id="${id}" style="--n:${k}" class="${k === PAGES.length - 1 ? 'contact' : ''}">${k === PAGES.length - 1 ? `<span>${l}</span>` : l}</a>`).join('');
$('#stack').innerHTML = STACK.map(([n,c,sub],k) => `<span class="tag t-${c}" style="--n:${k}" title="${sub}">${TECH_ICONS[n] || ''}${n}</span>`).join('');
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
  if(did){ a.href = src; a.dataset.dl = did; a.download = DLS[did][1]; a.textContent = type === 'img' ? 'Download' : 'Download PDF'; a.hidden = false; } else a.hidden = true;
  $('#m-body').innerHTML = type === 'img' ? `<img src="${src}" alt="${esc(title)}">` : `<iframe src="${src}#view=FitH" title="${esc(title)}"></iframe>`;
  modal.hidden = false;
}
function openProject(id){
  const p = PROJECTS.find(x => x.id === id); if(!p) return;
  const m = p.more;
  $('#m-title').textContent = p.name;
  $('#m-dl').hidden = true;
  $('#m-body').innerHTML = `<div class="pmore-body">
    <div class="row" style="margin-bottom:14px"><span class="pill ${p.cat === 'Machine Learning' ? 'g' : ''}">${p.cat}</span>${p.tags.map(t => `<span class="pill">${t}</span>`).join('')}</div>
    <p>${m.ov}</p>
    <h5>Key features</h5><ul>${m.feat.map(f => `<li>${f}</li>`).join('')}</ul>
    <h5>How it works</h5><ol>${m.how.map(f => `<li>${f}</li>`).join('')}</ol>
    <h5>Built with</h5><p>${m.stack}</p>
    <p class="note">${m.note}</p>
    <div class="row" style="margin-top:20px"><a class="btn ghost sm" href="${p.repo}" target="_blank" rel="noopener">${GHI}GitHub</a></div>
  </div>`;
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
  const [path, name, mime] = DLS[id];
  let blob = null;
  if(location.protocol !== 'file:'){
    try { const r = await fetch(path, { cache: 'no-store' }); if(r.ok) blob = await r.blob(); } catch(e) {}
  }
  if(!blob){
    await loadData(id);
    const b64 = window.__D && window.__D[id];
    if(!b64){ window.open(path, '_blank'); return; }
    const bin = atob(b64), arr = new Uint8Array(bin.length); for(let k = 0; k < bin.length; k++) arr[k] = bin.charCodeAt(k);
    blob = new Blob([arr], { type: mime || PDFM });
  }
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a'); a.href = url; a.download = name; document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 5000);
}
function saveAndRefresh(){ checkBadges(); gsave(); rerender(); }

document.addEventListener('click', e => {
  const q = s => e.target.closest(s);
  let x;
  if(x = q('[data-dl]')){ e.preventDefault(); return download(x.dataset.dl); }
  if(x = q('[data-open]')){ const [s,t,ty] = x.dataset.open.split('|'); return openDoc(s, t, ty); }
  if(x = q('[data-pmore]')) return openProject(x.dataset.pmore);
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
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(G, null, 2)], { type:'application/json' })); a.download = 'heliperion-goals-backup.json'; a.click(); return;
  }
});
document.addEventListener('change', e => {
  const t = e.target;
  if(t.dataset.task){ const x = G.tasks.find(k => k.id == t.dataset.task); x.done = t.checked; bump(x.done ? 1 : -1); return saveAndRefresh(); }
  if(t.dataset.rt){ (RP[roadTrack] = RP[roadTrack] || {})[t.dataset.rt] = t.checked; rsave(); return $('#road').innerHTML = roadHTML(); }
  if(t.id === 'importG' && t.files[0]){ const r = new FileReader(); r.onload = () => { try { const d = JSON.parse(r.result); if(d && d.log && d.tasks && d.goals){ G = Object.assign({ badges:{}, sample:null, nid:1 }, d); gsave(); toast('Backup restored'); rerender(); } else toast('That file is not a Heliperion backup'); } catch(err) { toast('Could not read that file'); } }; r.readAsText(t.files[0]); }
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
  if(f.id === 'cf'){
    const d = new FormData(f), m = $('#cfmsg'), btn = f.querySelector('button[type="submit"]'), orig = btn.innerHTML;
    const name = String(d.get('name') || '').trim(), email = String(d.get('email') || '').trim();
    const subject = String(d.get('subject') || '').trim(), msg = String(d.get('msg') || '').trim();
    const to = 'heliperion1812@gmail.com';
    btn.disabled = true; btn.textContent = 'Sending...'; m.hidden = false; m.textContent = 'Sending your message...';
    const fd = new FormData();
    fd.append('name', name); fd.append('email', email); fd.append('_replyto', email);
    fd.append('subject', subject); fd.append('_subject', 'Heliperion Contact: ' + subject);
    fd.append('message', msg); fd.append('_template', 'table'); fd.append('_captcha', 'false');
    const controller = new AbortController();
    const sendTimeout = setTimeout(() => controller.abort(), 20000);
    fetch('https://formsubmit.co/ajax/' + to, {
      method: 'POST',
      headers: { 'Accept': 'application/json' },
      body: fd,
      signal: controller.signal
    }).then(r => r.text().then(t => { let j = null; try { j = JSON.parse(t); } catch(e) {} return { ok: r.ok, status: r.status, j }; })).then(({ ok, status, j }) => {
      if(j && j.message && /activat/i.test(j.message)){
        m.textContent = 'First-time setup: check ' + to + ' (and Spam) for the FormSubmit activation link, click it once, then send again.';
        return;
      }
      if(!ok || !j || j.success === 'false' || j.success === false) throw new Error((j && j.message) || 'HTTP ' + status);
      f.reset();
      m.textContent = 'Message sent! I will reply to your email soon.';
      toast('Message sent');
    }).catch(err => {
      const body = `Hi Yash,\n\n${msg}\n\nFrom: ${name} (${email})`;
      if(err && err.name === 'AbortError'){
        m.textContent = 'The email service is taking too long to respond. Your message was not confirmed as sent; please try again or email ' + to + '.';
      } else {
        location.href = `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        m.textContent = 'Could not send directly (' + (err && err.message ? err.message : 'network error') + '); opening your email app instead. You can also write to ' + to + '.';
      }
    }).finally(() => { clearTimeout(sendTimeout); btn.disabled = false; btn.innerHTML = orig; });
  }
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
