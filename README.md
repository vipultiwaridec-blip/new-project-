<img width="1600" height="685" alt="WhatsApp Image 2027-01-02 at 8 33 49 PM" src="https://github.com/user-attachments/assets/a896fe30-39f3-41df-ba7b-0215a126b2ee" />


<div align="center">

<img src="./media-generation-wide-github-readme-banner-dark-0-614fcf58-f5a9-48f8-8c82-dc1f94957823.webp" width="100%" alt="SWMS — Smart Waste Management System"/>

<img src="https://readme-typing-svg.demolab.com?font=Fira+Code&weight=600&size=22&pause=1000&color=2E7D32&center=true&vCenter=true&width=700&lines=Most+waste+apps+stop+at+%22complaint+submitted.%22;SWMS+closes+the+loop.;Report+%E2%86%92+Assign+%E2%86%92+Fix+with+proof+%E2%86%92+Resident+confirms" alt="Typing SVG"/>

<br/>

![Google AI Studio](https://img.shields.io/badge/Google%20AI%20Studio-Built%20With-4285F4?style=for-the-badge&logo=google&logoColor=white)
![Gemini](https://img.shields.io/badge/Gemini%20API-AI%20Powered-8E75B2?style=for-the-badge&logo=googlegemini&logoColor=white)
![Firebase](https://img.shields.io/badge/Firebase-Backend-FFCA28?style=for-the-badge&logo=firebase&logoColor=black)
![Firestore](https://img.shields.io/badge/Cloud%20Firestore-Database-FF6F00?style=for-the-badge&logo=firebase&logoColor=white)
![Google Maps](https://img.shields.io/badge/Google%20Maps-Platform-34A853?style=for-the-badge&logo=googlemaps&logoColor=white)
![Status](https://img.shields.io/badge/Status-Working%20MVP-2E7D32?style=for-the-badge)

<br/>

### ♻️ Report → Assign → Fix with proof → Resident confirms → Prevent the next one

**By [Vipul Tiwari](https://github.com/vipultiwaridec-blip)** · Founding Member & Organizer, GDG on Campus
Dr. Virendra Swarup Institute of Computer Studies, Kanpur

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:AEEA00,50:2E7D32,100:1B5E20&height=90&section=footer" width="100%" alt="footer wave"/>

</div>

---

## 📖 Table of Contents

- [The Problem](#-the-problem)
- [Our Solution — Close the Whole Loop](#-our-solution--close-the-whole-loop)
- [What Makes It Different](#-what-makes-it-different)
- [Features](#-features)
- [How It Works — Architecture](#-how-it-works--architecture)
- [Tech Stack — Google Only](#-tech-stack--google-only)
- [User Roles](#-user-roles)
- [QR Dustbin — The Main Feature](#-qr-dustbin--the-main-feature)
- [AI — Suggests, Human Decides](#-ai--suggests-human-decides)
- [Automation](#-automation)
- [Security & Privacy](#-security--privacy)
- [Data Model](#-data-model)
- [Run It Locally](#-run-it-locally)
- [Testing](#-testing)
- [Honest Limits](#-honest-limits)
- [Roadmap](#-roadmap)
- [License](#-license)

---

## 🚨 The Problem

Cities, colleges, residential societies and public places produce a lot of waste every day — and collection is still managed by hand. The result:

- 🗑️ **Overflowing bins** nobody notices until they become a health hazard
- 🚛 **Missed or late pickups** with no record and no accountability
- 🔀 **Poor segregation** — wet, dry and hazardous waste mixed together
- 📵 **No easy way to report** a problem, and no way to see whether it was fixed
- 📊 **No central data** for admins — hotspots stay invisible, patterns stay hidden

> **The core issue is a broken feedback loop.** After a report, nothing visible happens: nobody is clearly responsible, there is no proof of the fix, nothing escalates when it is late, and the same spot keeps overflowing without anyone noticing the pattern. When people never see results, they stop reporting.

---

## 🔄 Our Solution — Close the Whole Loop

Every report is pinned to a place, assigned to a worker, and closed **only** with photo proof and the resident's confirmation. The history of each place shows admins where problems keep coming back — so they can *prevent* them instead of only reacting.

```mermaid
flowchart LR
  A["📸 Resident reports<br/>photo + GPS pin"] --> B["👤 Admin assigns<br/>a worker + deadline"]
  B --> C["🧹 Worker fixes it<br/>and adds an after-photo"]
  C --> D{"🙋 Resident<br/>confirms?"}
  D -- "Fixed" --> E["✅ Case closed"]
  D -- "Not fixed" --> B
  E --> F["📍 Place history<br/>hotspots + risk"]
  F --> G["🛡️ Admin prevents<br/>the next problem"]
```

⏰ **Late case?** It is flagged and escalated automatically: **Admin → Supervisor → Higher Authority**. Nobody has to chase anyone on the phone.

---

## ⭐ What Makes It Different

| Typical complaint app | SWMS |
|---|---|
| Stops at "complaint submitted" | Follows the case to the fix, the proof and the resident's confirmation |
| Admin marks "resolved" with one click | **Cannot close** without the worker's after-photo |
| Nothing happens when it is late | Automatic overdue flag + two-level escalation |
| Shows single tickets | **Place-level history**: hotspots + next-day risk score per location |
| No role for the worker | Worker / driver view with tasks, duties and trips |
| AI decides the category | AI only **suggests**; a person always decides |
| Photos are public | Private photos, time-limited links, GPS metadata stripped |
| One app per organisation | One system, many organisations, data fully separated |

> *Swachhata reports the problem. SWMS closes the loop — with proof, confirmation, and prevention.*

---

## ✨ Features

### Six core features

| # | Feature | What it does |
|---|---|---|
| 1 | 🔐 **Registration & login** | Email + password; each role lands on its own home screen |
| 2 | 📸 **Report waste issues** | Photo, GPS pin (draggable), waste category; AI suggests the category |
| 3 | 🚛 **Waste pickup request** | Choose a date and time slot; scheduled → collected / missed / refused |
| 4 | 🧾 **Complaint tracking** | Timeline, before/after photos, feedback, reopen within a short window |
| 5 | 📊 **Admin dashboard** | Counts, map, hotspots, overdue cases, worker performance |
| 6 | 🌱 **Waste awareness** | Segregation guide in **English and Hindi**, with a source for every item |

### Extra features

- ⏰ **Deadlines + automatic escalation** for every case
- 🚨 **Missed pickup automatically creates** a linked complaint
- 🔳 **QR codes on bins and locations** for one-scan reporting *(main feature)*
- 🛰️ **Vehicle trips** with arrival estimate + approved dumping-site verification
- 🔥 **Hotspot risk score** per place (labelled as a prediction from sample data)
- 🏅 **Points and badges** for verified reports (no cash, just recognition)
- 🏢 **Multi-organisation** — a city ward and a residential society in the demo, data kept separate
- 🤖 **SWMS assistant** for in-app help

---

## 🏗️ How It Works — Architecture

```mermaid
flowchart LR
  U["📱 Phone / 💻 Browser"] --> APP["Google AI Studio app<br/>screens + server code"]
  APP --> AUTH["Firebase Authentication<br/>login"]
  APP --> DB[("Cloud Firestore<br/>data + access rules")]
  APP --> ST[("Cloud Storage for Firebase<br/>private photos")]
  APP --> AI["Gemini API<br/>category suggestion"]
  JOBS["Cloud Scheduler + Functions<br/>overdue · escalation · risk"] --> DB
  U --> MAP["Google Maps Platform<br/>maps + GPS"]
```

- 🔒 **The database decides who can see what.** Firestore security rules enforce role + organisation access — a user only ever receives the rows their role allows. Not just hidden in the UI; blocked at the data layer.
- 🧩 **Every case change goes through one checked path** that validates role, organisation and allowed status change, and writes the timeline + notifications in the same step.
- ⏱️ **Scheduled jobs** run every 15 minutes (overdue, escalation, missed pickups) and daily (hotspot risk, performance).

---

## 🛠️ Tech Stack — Google Only

> **This can be developed with the help of only Google Technologies.**

| Tool | Used for | Why |
|---|---|---|
| **Google AI Studio** | Building the full-stack app | Fastest path from prompt to working app |
| **Gemini API** | Waste category suggestion + SWMS assistant | AI that suggests, never decides alone |
| **Firebase Authentication** | Login, sessions, password reset | Built in, secure by default |
| **Cloud Firestore** | Database + security rules | Real-time data, access enforced by rules |
| **Cloud Storage for Firebase** | Private photos, time-limited links | Photos of homes and streets stay private |
| **Cloud Functions** | Case logic, notifications, checks | Server-side truth, no UI-only rules |
| **Cloud Scheduler** | Overdue / escalation / risk jobs | Automation without a human watching |
| **Google Maps Platform** | Maps, GPS pins, hotspots | Accurate location for every report |
| **Firebase Hosting / Cloud Run** | Deployment with HTTPS | Phone camera and GPS need HTTPS |

---

## 👥 User Roles

| Role | What they do |
|---|---|
| 🙋 **Resident** | Reports issues, requests pickups, confirms fixes, earns points & badges |
| 🧹 **Worker / Driver** | Sees today's duties and tasks, uploads after-photos, runs vehicle trips |
| 👤 **Admin** | Assigns workers + deadlines, watches dashboard, map, hotspots, performance |
| 🧭 **Supervisor** | Handles escalations, area-level reports |
| 🏛️ **Higher Authority** | City-wide view, hotspot policy, prevention planning |

```mermaid
flowchart TB
    R[🙋 Resident<br/>Report · Confirm · Earn points] -->|complaint| A[👤 Admin<br/>Assign · Deadlines · Dashboard]
    A -->|assign| W[🧹 Worker / Driver<br/>Tasks · After-photo]
    W -->|after-photo| R
    A -. overdue .-> S[🧭 Supervisor<br/>Escalations]
    S -. unresolved .-> H[🏛️ Higher Authority<br/>City view · Hotspots]
```

---

## 🔳 QR Dustbin — The Main Feature

Every dustbin gets its own identity. No typing addresses, no "near the big tree" directions.

```mermaid
flowchart TD
    A[Resident sees overflowing dustbin] --> B[📷 Scan QR code on dustbin]
    B --> C[Dustbin identity + location<br/>auto-filled]
    C --> D[Take photo]
    D --> E[Gemini suggests waste type + severity]
    E --> F[Submit complaint]
    F --> G[Complaint linked to dustbin history]
    G --> H{Same dustbin,<br/>repeated complaints?}
    H -- Yes --> I[🔥 Hotspot flagged<br/>extra pickup scheduled]
    H -- No --> J[Normal resolution loop]
```

**Why it matters:** the dustbin's own history becomes data. A bin that overflows every Monday stops being a surprise — it becomes a schedule change.

---

## 🤖 AI — Suggests, Human Decides

```mermaid
flowchart LR
    P[📸 Waste photo] --> AI[Gemini API<br/>suggests category + severity]
    AI --> H{Human decides}
    H --> FINAL[✅ Final category saved]
    AI -. unavailable .-> MANUAL[✍️ Manual category choice<br/>app still works]
```

AI speeds up reporting; it never has the final word. If the AI is unavailable, the app falls back to manual choice — reporting never stops.

---

## ⚙️ Automation

```mermaid
flowchart LR
    CRON[⏰ Every 15 minutes] --> O[Overdue check]
    CRON --> ESC[Escalation]
    CRON --> MP[Missed pickups]
    DAILY[🌙 Daily] --> RISK[Hotspot risk score]
    DAILY --> PERF[Worker performance]
    O & ESC & MP & RISK & PERF --> DB[(Cloud Firestore)]
```

- **Overdue** cases flag themselves — no admin has to remember
- **Escalation** climbs Admin → Supervisor → Higher Authority on its own
- **Missed pickup** becomes a complaint automatically, linked to the schedule
- **Hotspot risk** is recalculated daily from place history

---

## 🔒 Security & Privacy

- 🔐 **Role + organisation access** enforced by Firestore security rules, not just the UI
- 🖼️ **Private photos** with time-limited links — never public URLs
- 📍 **GPS metadata stripped** from uploaded images
- 🚫 **No case closes** without after-photo + resident confirmation
- 🏢 **Organisation data fully separated** — one ward never sees another's cases
- 🤖 **AI suggests, human decides** — no silent automated decisions on people

---

## 🗄️ Data Model

```mermaid
erDiagram
    ORGANISATION ||--o{ USER : has
    ORGANISATION ||--o{ DUSTBIN : owns
    USER ||--o{ COMPLAINT : reports
    DUSTBIN ||--o{ COMPLAINT : "reported at"
    COMPLAINT ||--o{ TIMELINE_EVENT : has
    COMPLAINT ||--o{ PHOTO : has
    ORGANISATION ||--o{ PICKUP_SCHEDULE : runs
    USER ||--o{ REWARD : earns
```

Complaint lifecycle:

```mermaid
stateDiagram-v2
    [*] --> Pending: Resident reports
    Pending --> Assigned: Admin assigns worker
    Assigned --> InProgress: Worker starts
    InProgress --> Resolved: After-photo uploaded
    Resolved --> Closed: Resident confirms
    Resolved --> Assigned: Resident rejects
    Assigned --> Escalated: Deadline missed
    Escalated --> Assigned: Supervisor reassigns
    Closed --> [*]
```

---

## 🚀 Run It Locally

> Built with **Google AI Studio** — open the project there, connect your Firebase project, and deploy to Firebase Hosting / Cloud Run.

1. Create a Firebase project (Authentication, Firestore, Storage enabled)
2. Add your **Gemini API** key in AI Studio settings
3. Enable **Google Maps Platform** for maps and GPS
4. Deploy — HTTPS is required for phone camera + GPS

> ⚠️ Never commit API keys or passwords to the repository. Use environment variables / secret manager, and restrict keys in Google Cloud Console.

---

## 🧪 Testing

```mermaid
flowchart TB
    E2E[🎭 End-to-end<br/>Full report → fix → confirm story]
    SCHEMA[🗄️ Schema tests<br/>Database rules · lifecycle · access]
    UNIT[🧪 Unit tests<br/>Analytics · CSV · photo handling]
    E2E --> SCHEMA --> UNIT
```

Access rules and the full case story are tested, not just screens.

---

## ⚠️ Honest Limits

- Runs on **sample data**; not yet tested with a real municipality or society
- The risk score and performance flags are simple statistics on sample data, not validated predictions
- Photos support a review; they do not prove that a problem was solved
- Phone GPS can be faked; distance checks raise warnings, not proof
- Deadlines and limits shown are demo settings, not official service standards

---

## 🗺️ Roadmap

- [ ] Real municipality / society pilot with live data
- [ ] WhatsApp reporting for residents without the app
- [ ] Hindi voice reporting
- [ ] Route optimisation for collection vehicles
- [ ] Public cleanliness scoreboard per ward
- [ ] IoT fill-level sensors on QR dustbins

---

## 📄 License

© 2027 Vipul Tiwari. All rights reserved. Shared for review and hackathon evaluation; no reuse without written permission.

---

<div align="center">

**♻️ SWMS — because a complaint is not closed until the resident says it is.**

*Built by Vipul Tiwari · Founding Member & Organizer, GDG on Campus · Kanpur, India*

</div>
