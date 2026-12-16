<h1 align="center">Abdelmoudjib Zerrougue</h1>

<p align="center">
  <strong>Security-Minded Systems &amp; Full-Stack Engineer</strong><br>
  Final-year AI &amp; Data Science engineering student (Diplôme d'Ingénieur) at <strong>ESTIN</strong>, Algeria (graduating 2027).<br>
  I harden network infrastructure, ship production web &amp; Android software, and build leak-free ML systems.
</p>

<p align="center">
  📍 Constantine, Algeria · Open to <strong>Security / Infrastructure, Systems, and Full-Stack Engineering</strong> roles (2027) &amp; technical collaborations
</p>

<p align="center">
  <a href="https://portfolio-moudjib16.vercel.app/"><img src="https://img.shields.io/badge/Portfolio-111111?style=flat-square&logo=vercel&logoColor=white" alt="Portfolio" /></a>
  <a href="https://github.com/Moudjib16/portfolio-next"><img src="https://img.shields.io/badge/Portfolio_Source-24292F?style=flat-square&logo=github&logoColor=white" alt="Portfolio Source" /></a>
  <a href="https://www.linkedin.com/in/abdelmoudjib-zerrougue-56a1aa260/"><img src="https://img.shields.io/badge/LinkedIn-0A66C2?style=flat-square&logo=linkedin&logoColor=white" alt="LinkedIn" /></a>
  <a href="mailto:zerrouguemoudjib@gmail.com"><img src="https://img.shields.io/badge/Email-EA4335?style=flat-square&logo=gmail&logoColor=white" alt="Email" /></a>
</p>

<p align="center">
  <a href="https://committers.top/algeria"><img src="https://user-badge.committers.top/algeria/Moudjib16.svg" alt="Algeria GitHub commits rank" /></a>
</p>

---

## About & Experience

- **Security-first engineering:** I deploy firewalls, IDS/IPS, and TLS reverse proxies, validate controls with active probing, and build software with strict access boundaries and offline-first defaults.
- **End-to-end delivery:** Across internships and personal projects, I have taken systems from bare Linux servers and database schemas to intranet web apps, multi-module Android releases, and audited ML pipelines.

**Internships**

- **Software Engineering Intern** — *EHS Mother & Child Hospital of Sidi Mabrouk* (Aug–Sep 2026): Built and deployed the Obstetrics & Gynecology operative-report portal now in active use on the hospital intranet (RBAC, bcrypt/JWT sessions, PDF printing, French full-text search).
- **IT Infrastructure Intern** — *University of Constantine 3 (DSI)* (Jun–Jul 2026): Deployed a pfSense 2.7 UTM stack (pfBlockerNG, Suricata IDS/IPS, Squid TLS proxy, ntopng) verified with `nmap`, hosted Odoo behind Nginx with Let's Encrypt TLS, and planned the campus IP-camera VLAN rollout.
- **Network Operations Intern** — *Algérie Télécom* (Aug 2025): Configured access network equipment and assisted with subscriber connection-quality diagnostics.

---

## Featured Projects

### Security & Systems

| Project | Overview & Proof | Stack |
| :--- | :--- | :--- |
| [**BitTorrent-client-Go**](https://github.com/Moudjib16/BitTorrent-client-Go) | BitTorrent v1 CLI client with pipelined downloads, SHA-1 piece verification, path-traversal guards, and **29 offline tests** (fake peer & tracker) | `Go` · `TCP` · `SHA-1` · `Bencode` |
| [**PicoCTF-Writeups**](https://github.com/Moudjib16/PicoCTF-Writeups) | **55 CTF write-ups** across 5 categories (General Skills, AI Foundations, Crypto, Web, Forensics) with a GitHub Actions auto-updated progress table | `Linux` · `Bash` · `Python` · `GitHub Actions` |
| [**blockchain-js**](https://github.com/Moudjib16/blockchain-js) | Minimal P2P blockchain node with WebSocket peer syncing and longest-chain consensus | `Node.js` · `JavaScript` · `WebSocket` |

### Full-Stack Web & Mobile

| Project | Overview & Proof | Stack |
| :--- | :--- | :--- |
| [**hospital-labour-portal**](https://github.com/Moudjib16/hospital-labour-portal) · [demo](https://hospital-labour-portal.vercel.app) | Operative-report portal in active hospital intranet use; RBAC, PDF export, and accent-tolerant French `tsvector` search | `Next.js 16` · `Prisma 7` · `PostgreSQL` · `Auth.js v5` |
| [**sahl**](https://github.com/Moudjib16/sahl) · [v1.4.0](https://github.com/Moudjib16/sahl/releases/latest) | Offline-first Android app bundling 10 tools across **10 isolated Gradle feature modules**, **332 unit tests**, and a zero-`INTERNET` F-Droid flavor | `Kotlin` · `Jetpack Compose` · `Hilt` · `Room` |

*Also built:* [**fi-tri9i**](https://github.com/Moudjib16/fi-tri9i) (Algerian intercity carpooling · Express, MongoDB, Docker) · [**Maze-Solver**](https://github.com/Moudjib16/Maze-Solver) (6 pathfinding algorithms in React · [demo](https://ai-assignment-new.vercel.app/)) · [**Brain-Rot-Tracker**](https://github.com/Moudjib16/Brain-Rot-Tracker) (Manifest V3 extension for Chrome & Firefox)

### Machine Learning & RL

| Project | Overview & Proof | Stack |
| :--- | :--- | :--- |
| [**packet-router-rl**](https://github.com/Moudjib16/packet-router-rl) | Network-defense routing game & MaskablePPO agent achieving a **95.8% win rate** across 500 unseen seeds (vs. 34.4% rule-based) and blocking **98.5%** of DDoS packets | `Python` · `PyTorch` · `MaskablePPO` · `pygame` |
| [**chest-xray-pneumonia-cv**](https://github.com/Moudjib16/chest-xray-pneumonia-cv) | ResNet18 classifier rebuilt with MD5, patient-ID & pHash leak-free splits, Grad-CAM heatmaps & Streamlit review app (**0.968 ROC-AUC**, **98.97% sensitivity**) | `PyTorch` · `OpenCV` · `Grad-CAM` · `Streamlit` |
| [**Heart-Disease-Prediction**](https://github.com/Moudjib16/Heart-Disease-Prediction) · [demo](https://heart-disease-prediction-k4mpjl9fct4svfm5ggrpwb.streamlit.app/) | Clinical risk pipeline with per-patient SHAP explanations, MLflow tracking & Docker (**0.907 ROC-AUC**, **0.951 recall** on 184 held-out patients) | `XGBoost` · `Scikit-Learn` · `SHAP` · `MLflow` · `Docker` |

---

## Technical Stack

| Domain | Tools & Technologies |
| :--- | :--- |
| **Security, Networking & Infra** | `pfSense` · `Suricata` · `Squid` · `pfBlockerNG` · `ntopng` · `nmap` · `Nginx` · `Let's Encrypt` · `Docker` · `GitHub Actions` · `Arch Linux` · `Ubuntu Server` · `Bash` · `Git` |
| **Full-Stack & Mobile** | `Next.js` · `React` · `Node.js` · `Express` · `Tailwind CSS` · `Auth.js` · `Zod` · `Kotlin` · `Jetpack Compose` · `Android` · `Hilt` · `Gradle` |
| **Databases** | `PostgreSQL` · `Prisma` · `MongoDB` · `SQLite / Room` |
| **ML & Data** | `PyTorch` · `scikit-learn` · `XGBoost` · `SHAP` · `OpenCV` · `Pandas` · `NumPy` · `MLflow` · `Streamlit` |
| **Languages** | `Go` · `Python` · `TypeScript` · `JavaScript` · `Kotlin` · `SQL` · `C` · `C++` · `Java` |

---

## Beyond the Code

- **Hardware & Builds:** PC hardware repairs & custom builds.
- **Arch Linux:** Daily-driving and ricing Arch Linux (window managers, terminal workflows, utility scripts).
- **Homelab & Consoles:** Running homelab experiments and tinkering with older console hardware (custom dashboards, homebrew, NAND backups).
- **CTFs:** Writing up [picoCTF](https://github.com/Moudjib16/PicoCTF-Writeups) challenges and competing (**NexTrace CTF 2025** — PWN, reverse engineering, Linux).
- **Gaming:** Shooters, esports, story-driven indies, Soulsborne titles, and tight platformers.
- **Football & Chess:** Five-a-side football away from the desk, and regular chess.

---

## GitHub Activity

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://github-stats-extended.vercel.app/api?username=Moudjib16&show_icons=true&hide_border=true&count_private=true&theme=github_dark&bg_color=00000000" />
    <source media="(prefers-color-scheme: light)" srcset="https://github-stats-extended.vercel.app/api?username=Moudjib16&show_icons=true&hide_border=true&count_private=true&theme=default&bg_color=00000000" />
    <img alt="GitHub stats" height="165" src="https://github-stats-extended.vercel.app/api?username=Moudjib16&show_icons=true&hide_border=true&count_private=true&theme=default&bg_color=00000000" />
  </picture>
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://streak-stats.demolab.com?user=Moudjib16&hide_border=true&theme=github_dark&background=00000000&v=2" />
    <source media="(prefers-color-scheme: light)" srcset="https://streak-stats.demolab.com?user=Moudjib16&hide_border=true&theme=default&background=00000000&v=2" />
    <img alt="GitHub streak" height="165" src="https://streak-stats.demolab.com?user=Moudjib16&hide_border=true&theme=default&background=00000000&v=2" />
  </picture>
</p>

---

## Let's Connect

<p align="center">
  Building in security, infrastructure, systems, or full-stack engineering—or just want to talk tech? Reach out on <a href="https://www.linkedin.com/in/abdelmoudjib-zerrougue-56a1aa260/">LinkedIn</a> or email <a href="mailto:zerrouguemoudjib@gmail.com">zerrouguemoudjib@gmail.com</a>.
</p>
