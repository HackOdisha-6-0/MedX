<div align="center">
  <img src="./public/logo.png" alt="MedX logo" width="180"/>

# MedX

### African Union AI Healthcare Platform

**Accessible clinical guidance, telemedicine, prescriptions, and pharmacy discovery for Africa**

[![Live Demo](https://img.shields.io/badge/Live-Demo-2563eb?style=for-the-badge&logo=vercel)](https://mmmmmmmvvvvvvvvvvv.vercel.app)
[![Platform](https://img.shields.io/badge/Platform-Web-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://github.com/HackOdisha-6-0/MedX-Africa-Union-HackOdisha-6.0)

</div>

## About

MedX is an AI-powered healthcare platform developed for the African Union — AI for All Hackathon. It brings clinical triage, specialist discovery, digital prescriptions, and e-pharmacy services into one accessible experience.

MedX combines Google Gemini 2.5 Flash, structured guidance based on WHO and Africa CDC priorities, and an offline clinical triage engine for regions with limited connectivity.

> MedX provides preliminary guidance and does not replace in-person diagnosis or professional medical care.

## Technology Stack

### Frontend

![React](https://img.shields.io/badge/React-19-20232A?logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite-7-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38B2AC?logo=tailwindcss&logoColor=white)
![React Router](https://img.shields.io/badge/React_Router-7-CA4245?logo=reactrouter&logoColor=white)
![Swiper](https://img.shields.io/badge/Swiper-12-6332F6?logo=swiper&logoColor=white)

### AI and Data

![Google Gemini](https://img.shields.io/badge/Google_Gemini-4285F4?logo=googlegemini&logoColor=white)
![Axios](https://img.shields.io/badge/Axios-5A29E4?logo=axios&logoColor=white)
![WHO](https://img.shields.io/badge/WHO_Protocols-0093D5?logo=worldhealthorganization&logoColor=white)
![Africa CDC](https://img.shields.io/badge/Africa_CDC-FFD700)

| Area | Technologies |
|---|---|
| Frontend | React 19, Vite, Tailwind CSS 4, React Router 7 |
| AI | Google Gemini 2.5 Flash through `@google/genai` |
| UI | Lucide React, FontAwesome, Swiper |
| Data and Requests | Axios, browser state, local data |
| Offline Support | Client-side African disease protocol and red-flag triage engine |
| Clinical Guidance | WHO and Africa CDC protocols |

## Key Features

- AI clinical assistant and symptom triage
- WHO and Africa CDC grounded medical guidance
- Offline fallback for malaria, mpox, cholera, schistosomiasis, yellow fever, dengue, tuberculosis, and pediatric conditions
- Red-flag emergency detection and local emergency guidance
- Specialist and doctor discovery
- Tele-consultation workflows
- Standardized digital prescription generation
- E-pharmacy, laboratory, and radiology discovery
- Responsive, accessible African-focused interface

## Platform Flow

```text
Patient Symptoms
      |
      v
MedX AI Clinical Triage
      |
      v
Red-Flag or Standard Guidance
      |
      +------------------------+
      v                        v
Specialist Referral     Emergency Guidance
      |
      v
Doctor Consultation
      |
      v
Digital e-Prescription
      |
      v
E-Pharmacy, Laboratory, or Radiology
```

## Project Structure

```text
public/          Static public assets and MedX logo
src/
  assets/        Images and application logos
  Components/    Shared UI components
  Pages/         Patient, doctor, pharmacy, AI, and dashboard interfaces
  Routes.jsx     Application route definitions
  data/          Clinical protocol and offline triage data
```

## Getting Started

### Prerequisites

- Node.js 18 or newer
- npm

### Installation

```bash
git clone https://github.com/HackOdisha-6-0/MedX-Africa-Union-HackOdisha-6.0.git
cd MedX-Africa-Union-HackOdisha-6.0
npm install
cp .env.example .env
npm run dev
```

Open http://localhost:5173.

Set `VITE_GEMINI_API_KEY` in `.env` to enable live Google Gemini responses. If the API is unavailable or throttled, MedX continues with its offline clinical triage fallback.

### Production Build

```bash
npm run build
npm run preview
```

## Hackathon Team

- Mohamed Atta — Team Lead & AI Specialist
- Omar Tammam — Software Quality & Full Stack Engineer
- Zyad Youssef — Software Engineer
- Farag Sherif — Frontend Developer
- Amira Ragab — UI/UX Designer
- Moatasem — Backend Developer

## Acknowledgements

Developed for the African Union — AI for All Hackathon with support from:

- African Youth Advisory Board on Disaster Risk Reduction
- Stellenbosch University
- Anna Lindh Foundation
- European Union
