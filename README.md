# 🌍 MedX — African Union AI Healthcare Platform

> **"Making healthcare accessible, fast, and reliable for everyone across Africa."**  
> *Developed for the **African Union — AI for All Hackathon** (AYAB-DRR · Stellenbosch University · Anna Lindh Foundation · Co-funded by the European Union)*

---

## 📌 Executive Summary

**MedX** is an AI-powered healthcare ecosystem engineered to serve as an individual's first safe medical touchpoint. By uniting **Google Gemini artificial intelligence** grounded in **World Health Organization (WHO)** and **Africa CDC** clinical guidelines with certified telemedicine consultations, digital e-prescriptions, and an integrated e-pharmacy network, MedX tackles pressing public health and Disaster Risk Reduction (DRR) challenges across the 54 African Union Member States.

---

## 🌟 Core Pillars & Innovations

### 1. 🩺 MedX AI Clinical Assistant & Triage
- **WHO & Africa CDC Grounded Guidance**: Trained and structured on verified clinical protocols for African public health priorities:
  - **Falciparum Malaria**: First-line Artemisinin Combination Therapy (ACT) regimens, rapid diagnostic test (RDT) interpretation, and cerebral malaria triage.
  - **Mpox (Monkeypox Clade I & II)**: 5-stage synchronous lesion progression analysis (macules $\rightarrow$ papules $\rightarrow$ vesicles $\rightarrow$ pustules $\rightarrow$ crusts), strict isolation protocols, and PCR swab guidance.
  - **Cholera & Acute Watery Diarrhea**: WHO Plan B moderate dehydration rehydration formula ($75\text{ mL/kg}$ over 4 hours), zinc supplementation, and Plan C emergency IV fluid triage.
  - **Schistosomiasis (Bilharzia)**: Standardized Praziquantel dosing ($40\text{ mg/kg}$), terminal hematuria diagnostic screening, and freshwater snail exposure awareness.
  - **Yellow Fever & Dengue**: Critical warning signs of plasma leakage and strict contraindication alerts for NSAIDs/Aspirin.
  - **Tuberculosis (TB)**: WHO DOTS 6-month regimen and GeneXpert rapid molecular testing guidelines.
- **🚨 Red-Flag Emergency Triage Detector**: Automatically flags life-threatening symptoms (convulsions, lethargy, severe respiratory distress, cyanosis, blackwater fever) and provides immediate access to emergency call lines across African nations (123 Egypt, 999 Kenya, 112 Pan-African).
- **📶 Offline Clinical Triage Engine**: Fallback rule engine that provides verified medical protocols and emergency actions even when remote clinics experience intermittent or zero internet connectivity.

### 2. 👨‍⚕️ Online Doctor Tele-Consultations
- Real-time directory and booking system for verified medical specialists across Egypt and Africa.
- Specialty filters: Infectious Diseases, Tropical Medicine, Cardiology, Pediatrics, Neurology, Dermatology, and more.

### 3. 📝 Standardized Digital Prescriptions (e-Rx)
- Structured digital prescription generation reducing handwriting ambiguity and counterfeit drug hazards.
- Instant digital transfer to licensed partner pharmacies and PDF download for patients.

### 4. 💊 Integrated E-Pharmacy & Diagnostic Network
- Seamless catalog for Over-The-Counter (OTC) health supplies and prescription-required medications.
- Direct search for licensed pharmacies, medical analysis laboratories, and radiology centers.

---

## 👥 Social Impact & Inclusion

MedX is designed with universal accessibility at its heart:
- **Remote & Rural Communities**: Overcomes geographic barriers, bringing specialized clinical knowledge to underserved regions.
- **Women & Families**: Confidential, culturally sensitive maternal, neonatal, and reproductive health guidance.
- **Children**: WHO IMCI (Integrated Management of Childhood Illness) triage for pediatric acute fever, dehydration, and malnutrition.
- **Elderly & People with Disabilities**: Minimizes arduous physical travel through remote consultations and digital prescription refills.

---

## 🛠️ Technology Stack

| Layer | Technology |
|---|---|
| **Frontend Framework** | React 19 + Vite |
| **Styling & Design** | Tailwind CSS 4 + Lucide Icons + FontAwesome |
| **Artificial Intelligence** | Google Gemini 2.5 Flash via `@google/genai` |
| **State & Navigation** | React Router DOM 7 |
| **Touch & Carousel** | Swiper |
| **Offline Architecture** | Client-Side WHO Clinical Triage Engine |

---

## 🔄 Live Demo Workflow

$$\text{Patient Symptom Check} \xrightarrow{\text{MedX AI}} \text{Clinical Triage} \xrightarrow{\text{Specialist Referral}} \text{Doctor Consultation} \xrightarrow{\text{Digital e-Rx}} \text{E-Pharmacy Delivery}$$

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v18 or higher recommended)
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/MohamedAttaMohamed/MedX-Africa-Union-App.git

# Navigate into project directory
cd MedX-Africa-Union-App

# Install dependencies
npm install

# Start local development server
npm run dev
```

The application will be live at:  
👉 **`http://localhost:5173/`**

### Building for Production

```bash
npm run build
```

---

## 👨‍💻 Hackathon Team

- **Mohamed Atta** — Team Lead & AI Specialist (`mohamedatta8921@gmail.com`)
- **Omar Tammam** — Software Quality & Full Stack Engineer
- **Zyad Youssef** — Software Engineer
- **Farag Sherif** — Frontend Developer
- **Amira Ragab** — UI/UX Designer
- **Moatasem** — Backend Developer

---

## 📄 License & Acknowledgements

Developed as part of the **African Union — AI for All Hackathon**. Special thanks to:
- African Youth Advisory Board on Disaster Risk Reduction (AYAB-DRR)
- Stellenbosch University
- Anna Lindh Foundation
- The European Union
