/**
 * MedX African Union Health Knowledge Base & Emergency Triage Engine
 * Grounded on World Health Organization (WHO) and Africa CDC clinical guidelines.
 */

export const AFRICAN_DISEASE_PROTOCOLS = {
  malaria: {
    id: "malaria",
    title: "Falciparum Malaria",
    name_ar: "الملاريا المنجلية",
    category: "Vector-Borne Disease",
    badge: "High Endemic Priority",
    transmission: "Female Anopheles mosquito bite",
    incubation: "7 to 30 days",
    firstLineTreatment: "Artemisinin-based Combination Therapy (ACT): Artemether-Lumefantrine (AL) or Artesunate-Amodiaquine (ASAQ)",
    diagnostics: "Rapid Diagnostic Test (RDT) for Pf-HRP2 / Pan-pLDH antigen; Giemsa-stained thick and thin blood smears",
    keySymptoms: [
      "Paroxysmal high fever with rigor/chills and profuse sweating",
      "Severe headache and generalized arthralgia/myalgia",
      "Nausea, vomiting, and abdominal discomfort",
      "Mild anemia and splenomegaly"
    ],
    redFlags: [
      "Impaired consciousness or coma (Cerebral Malaria)",
      "Repeated generalized convulsions (>2 episodes in 24h)",
      "Severe respiratory distress or deep acidotic breathing",
      "Severe jaundice with macroscopic hemoglobinuria (Blackwater fever)",
      "Circulatory collapse / shock (algid malaria) with systolic BP < 80 mmHg",
      "Spontaneous bleeding (coagulopathy/DIC)"
    ],
    emergencyAction: "Immediate hospitalization required. Initiate IV/IM Artesunate 2.4 mg/kg body weight at 0h, 12h, and 24h, then once daily until oral therapy can be tolerated.",
    whoReference: "WHO Guidelines for Malaria (2023 Update) & Africa CDC Malaria Elimination Framework"
  },
  mpox: {
    id: "mpox",
    title: "Mpox (Clade I & II)",
    name_ar: "جدري القردة",
    category: "Zoonotic / Contact Viral Infection",
    badge: "PHEIC Public Health Emergency",
    transmission: "Close direct physical/skin-to-skin contact, droplet, or contaminated fomites",
    incubation: "5 to 21 days (mean 6-13 days)",
    firstLineTreatment: "Supportive symptomatic therapy (analgesia, skin barrier care, secondary bacterial infection prevention with topical/oral antibiotics). Antivirals (Tecovirimat/TPOXX) indicated for severe disease or immunocompromised individuals.",
    diagnostics: "Real-time PCR of swab samples from active skin lesion exudate, roof, or crust",
    keySymptoms: [
      "Systemic prodrome: fever, intense asthenia, back pain, and myalgia",
      "Pronounced lymphadenopathy (submandibular, cervical, or inguinal - distinguishing hallmark from smallpox/varicella)",
      "Synchronous rash spreading centrifugally (face, palms, soles, mucosal membranes)"
    ],
    lesionStages: [
      { stage: "Macules", desc: "Flat, discolored base lesions lasting 1-2 days" },
      { stage: "Papules", desc: "Firm, raised lesions lasting 1-2 days" },
      { stage: "Vesicles", desc: "Raised lesions filled with clear fluid lasting 1-2 days" },
      { stage: "Pustules", desc: "Tense, deep-seated lesions filled with yellowish purulent fluid, lasting 5-7 days" },
      { stage: "Crusts / Scabs", desc: "Lesions dry, crust over, and flake off; infectious period ends when scabs completely shed" }
    ],
    redFlags: [
      "Secondary bacterial superinfection / cellulitis or necrotizing fasciitis",
      "Corneal lesions causing ocular pain or visual impairment",
      "Severe dysphagia or airway compromise due to pharyngeal lesions",
      "Encephalitis or altered mental status",
      "Sepsis signs with persistent hypothermia/tachycardia"
    ],
    emergencyAction: "Strict droplet & contact isolation. Urgent clinical referral. Avoid unroofing lesions.",
    whoReference: "WHO Global Strategic Preparedness and Response Plan for Mpox (2024)"
  },
  cholera: {
    id: "cholera",
    title: "Cholera & Acute Watery Diarrhea",
    name_ar: "الكوليرا والإسهال المائي الحاد",
    category: "Enteric Waterborne Epidemic",
    badge: "Emergency Outbreak Protocol",
    transmission: "Ingestion of food or water contaminated with Vibrio cholerae O1/O139",
    incubation: "2 hours to 5 days",
    firstLineTreatment: "Immediate aggressive rehydration: WHO Reduced Osmolarity Oral Rehydration Salts (ORS) + Zinc sulphate (for children) + single-dose Azithromycin (1 g) or Doxycycline (300 mg) for severe cases.",
    orsCalculation: "WHO Plan B moderate dehydration rehydration formula: Patient Weight (kg) × 75 mL administered over 4 hours. E.g., for a 20 kg child: 20 × 75 = 1,500 mL ORS in 4 hours.",
    keySymptoms: [
      "Sudden onset profuse, painless 'rice-water' stool",
      "Effortless vomiting without prior nausea",
      "Rapid dehydration, sunken eyes, loss of skin turgor ('tenting')",
      "Severe muscle cramps due to potassium and electrolyte depletion"
    ],
    redFlags: [
      "Plan C Severe Dehydration: Lethargy, stupor, or unconsciousness",
      "Absent or thready radial pulse with cold, clammy extremities",
      "Inability to drink or severe fluid loss exceeding oral intake",
      "Anuria (no urine output for > 6 hours)"
    ],
    emergencyAction: "Immediate IV access with Ringer's Lactate (Plan C: 100 mL/kg divided: 30 mL/kg in 30 min, then 70 mL/kg over 2.5h for adults). Keep warm.",
    whoReference: "WHO Cholera Outbreak Clinical Management Guidelines & Global Task Force on Cholera Control (GTFCC)"
  },
  schistosomiasis: {
    id: "schistosomiasis",
    title: "Schistosomiasis (Bilharzia)",
    name_ar: "البلهارسيا",
    category: "Neglected Tropical Disease (NTD)",
    badge: "Widespread African Endemic",
    transmission: "Skin contact with freshwater infested with cercariae larvae released by Biomphalaria / Bulinus freshwater snails",
    incubation: "2 to 12 weeks for acute; chronic manifestations develop over months/years",
    firstLineTreatment: "Praziquantel 40 mg/kg body weight as a single oral dose (or split into two doses taken with food 4-6 hours apart). For S. japonicum: 60 mg/kg in 2-3 divided doses.",
    diagnostics: "Urine filtration microscopy for Schistosoma haematobium eggs (terminal spine); Kato-Katz thick smear for S. mansoni eggs (lateral spine); circulating cathodic antigen (CCA) urine test.",
    keySymptoms: [
      "Terminal painless microscopic or macroscopic hematuria (blood in urine)",
      "Dysuria, suprapubic discomfort, or chronic pelvic pain",
      "Chronic abdominal pain, intermittent diarrhea, hepatosplenomegaly",
      "Katayama syndrome (acute fever, cough, urticaria weeks after exposure)"
    ],
    redFlags: [
      "Portal hypertension with hematemesis (esophageal variceal bleeding)",
      "Hydronephrosis or renal failure secondary to obstructive uropathy",
      "Squamous cell carcinoma of the urinary bladder from chronic irritation",
      "Severe cachexia and growth stunting in children"
    ],
    emergencyAction: "Upper GI bleed requires urgent blood transfusion and endoscopic banding. Chronic cases require Praziquantel plus urological/hepatology referral.",
    whoReference: "WHO Guidelines on Control and Elimination of Human Schistosomiasis (2022)"
  },
  yellowFever: {
    id: "yellowFever",
    title: "Yellow Fever",
    name_ar: "الحمى الصفراء",
    category: "Arboviral Hemorrhagic Disease",
    badge: "Mandatory Vaccine Protocol",
    transmission: "Bite of infected Aedes or Haemagogus mosquitoes",
    incubation: "3 to 6 days",
    firstLineTreatment: "Supportive intensive care (hemodynamic support, fresh frozen plasma, oxygenation). CAUTION: Strictly avoid Aspirin, Ibuprofen, and NSAIDs due to severe platelet dysfunction and bleeding hemorrhage risk.",
    keySymptoms: [
      "Acute phase: high fever, shivers, severe frontal headache, backache, nausea",
      "Faget's sign (relative bradycardia despite high fever)",
      "Toxic phase (15% of patients): reappearance of high fever, deep jaundice, oliguria"
    ],
    redFlags: [
      "Hematemesis (coffee-ground vomiting / 'vomito negro')",
      "Petechiae, purpura, or spontaneous mucosal hemorrhage",
      "Hepatorenal syndrome with severe jaundice and complete anuria",
      "Delirium, stupor, and metabolic coma"
    ],
    emergencyAction: "Transfer immediately to tertiary ICU. Single-dose 17D vaccination gives lifelong immunity for prevention.",
    whoReference: "WHO EYE Strategy (Eliminate Yellow Fever Epidemics 2026)"
  },
  tuberculosis: {
    id: "tuberculosis",
    title: "Tuberculosis (Pulmonary & Extrapulmonary)",
    name_ar: "السل الرئوي",
    category: "Airborne Mycobacterial Disease",
    badge: "WHO Priority Epidemic",
    transmission: "Airborne droplet nuclei from persons with active pulmonary TB",
    incubation: "Weeks to lifetime (latent infection activation)",
    firstLineTreatment: "WHO DOTS Regimen: 2 months intensive phase with 4 drugs (Isoniazid, Rifampicin, Pyrazinamide, Ethambutol [HRZE]), followed by 4 months continuation phase with 2 drugs (Isoniazid and Rifampicin [HR]).",
    diagnostics: "Rapid molecular testing with GeneXpert MTB/RIF (detects Mycobacterium tuberculosis and Rifampicin resistance in <2 hours); sputum smear microscopy; chest radiography.",
    keySymptoms: [
      "Chronic cough persisting for more than 2-3 weeks",
      "Hemoptysis (coughing up blood or blood-streaked sputum)",
      "Unexplained night sweats, low-grade evening fevers",
      "Significant unintentional weight loss and progressive fatigue"
    ],
    redFlags: [
      "Massive life-threatening hemoptysis (>200 mL blood)",
      "Severe respiratory failure with oxygen saturation < 90%",
      "TB Meningitis (persistent neck stiffness, confusion, cranial nerve palsies)",
      "Tuberculous pericarditis with cardiac tamponade"
    ],
    emergencyAction: "Immediate infection control with negative pressure or ventilated isolation. Urgent GeneXpert testing and DOTS clinic enrollment.",
    whoReference: "WHO Consolidated Guidelines on Tuberculosis (2024)"
  }
};

export const QUICK_PROMPTS = [
  {
    id: "malaria-act",
    title: "Suspected Malaria & ACT Regimen",
    icon: "🦟",
    category: "Malaria Protocol",
    query: "What is the recommended first-line Artemisinin Combination Therapy (ACT) and rapid diagnostic protocol for suspected Falciparum malaria according to WHO guidelines?"
  },
  {
    id: "mpox-staging",
    title: "Mpox Lesion Staging & Isolation",
    icon: "🔬",
    category: "Mpox Response",
    query: "What are the clinical stages of Mpox skin lesions from macules to scabs, and what are the strict isolation guidelines to prevent household transmission?"
  },
  {
    id: "cholera-ors",
    title: "WHO 75 mL/kg Cholera Rehydration",
    icon: "💧",
    category: "Emergency Triage",
    query: "Explain how to calculate and administer the WHO Plan B rehydration formula (75 mL/kg over 4 hours) for moderate cholera dehydration, including zinc dosing for children."
  },
  {
    id: "bilharzia-treatment",
    title: "Schistosomiasis Symptoms & Praziquantel",
    icon: "🌊",
    category: "Endemic Health",
    query: "What are the clinical signs of urinary and intestinal Schistosomiasis (Bilharzia), and what is the standard Praziquantel dosing regimen (40 mg/kg)?"
  },
  {
    id: "lab-interpreter",
    title: "African Lab Test Results Interpretation",
    icon: "🧪",
    category: "Diagnostics",
    query: "How do I interpret a positive Pf-HRP2 Malaria Rapid Diagnostic Test, CBC with thrombocytopenia, and elevated CRP in an African clinical setting?"
  },
  {
    id: "pediatric-triage",
    title: "Pediatric Acute Fever & Malnutrition",
    icon: "👶",
    category: "Child Health",
    query: "What are the WHO IMCI (Integrated Management of Childhood Illness) red flags for a child under 5 with high fever, lethargy, or signs of severe acute malnutrition?"
  }
];

export const EMERGENCY_HOTLINES = [
  { country: "Egypt", flag: "🇪🇬", number: "123", service: "Ambulance Emergency" },
  { country: "South Africa", flag: "🇿🇦", number: "112 / 10177", service: "National Medical Emergency" },
  { country: "Nigeria", flag: "🇳🇬", number: "112", service: "National Emergency toll-free" },
  { country: "Kenya", flag: "🇰🇪", number: "999 / 112", service: "National Police & Ambulance" },
  { country: "Ghana", flag: "🇬🇭", number: "112 / 193", service: "National Ambulance Service" },
  { country: "Ethiopia", flag: "🇪🇹", number: "907", service: "Medical Emergency Service" },
  { country: "Morocco", flag: "🇲🇦", number: "141 / 15", service: "SAMU Emergency Ambulance" },
  { country: "Universal African Union", flag: "🌍", number: "112", service: "Pan-African GSM Standard Emergency" }
];

/**
 * Offline Triage Evaluation Engine
 * Evaluates symptoms against known critical red flags and provides instant guidance
 * even without internet or when API latency occurs.
 */
export function evaluateOfflineTriage(query) {
  const q = query.toLowerCase();

  const redFlagKeywords = [
    "convulsion", "seizure", "unconscious", "coma", "passed out", "lethargic",
    "can't breathe", "cannot breathe", "gasping", "cyanosis", "blue lips",
    "coughing blood", "vomiting blood", "blackwater", "bloody vomit", "coffee ground",
    "stiff neck", "petechiae", "unresponsive", "shock", "extreme dehydration"
  ];

  const hasRedFlag = redFlagKeywords.some(keyword => q.includes(keyword));

  if (q.includes("malaria") || q.includes("mosquito") || (q.includes("chills") && q.includes("fever"))) {
    const proto = AFRICAN_DISEASE_PROTOCOLS.malaria;
    return {
      matched: true,
      disease: proto.title,
      isEmergency: hasRedFlag,
      summary: `**WHO Protocol for ${proto.title}**: First-line treatment is Artemisinin-based Combination Therapy (ACT), commonly Artemether-Lumefantrine. Diagnosis must be confirmed via Rapid Diagnostic Test (Pf-HRP2) or Giemsa blood smear.`,
      redFlags: proto.redFlags,
      action: hasRedFlag ? proto.emergencyAction : "Perform an immediate Malaria RDT. If positive, initiate oral ACT as prescribed by a licensed healthcare provider. Ensure adequate hydration.",
      guideline: proto.whoReference
    };
  }

  if (q.includes("mpox") || q.includes("monkeypox") || (q.includes("lesion") && q.includes("pustule"))) {
    const proto = AFRICAN_DISEASE_PROTOCOLS.mpox;
    return {
      matched: true,
      disease: proto.title,
      isEmergency: hasRedFlag,
      summary: `**WHO & Africa CDC Mpox Protocol**: Lesions evolve through 5 synchronous stages: Macules $\\rightarrow$ Papules $\\rightarrow$ Vesicles $\\rightarrow$ Pustules $\\rightarrow$ Crusts. Hallmark sign is pronounced lymphadenopathy.`,
      redFlags: proto.redFlags,
      action: hasRedFlag ? proto.emergencyAction : "Maintain strict isolation. Swab active lesions for PCR confirmation. Keep lesions clean and dry, avoid scratching to prevent secondary bacterial infection.",
      guideline: proto.whoReference
    };
  }

  if (q.includes("cholera") || q.includes("rice water") || (q.includes("watery diarrhea") && q.includes("vomit"))) {
    const proto = AFRICAN_DISEASE_PROTOCOLS.cholera;
    return {
      matched: true,
      disease: proto.title,
      isEmergency: hasRedFlag || q.includes("severe") || q.includes("can't drink"),
      summary: `**WHO Cholera Outbreak Guidelines**: Rehydration is lifesaving. In moderate dehydration (Plan B), administer Reduced Osmolarity ORS: Patient Weight (kg) × 75 mL over 4 hours. Provide Zinc supplementation for children under 5.`,
      redFlags: proto.redFlags,
      action: hasRedFlag ? proto.emergencyAction : "Immediately begin giving ORS in frequent small sips. If patient vomits, wait 10 minutes and continue more slowly. Seek clinical evaluation.",
      guideline: proto.whoReference
    };
  }

  if (q.includes("bilharzia") || q.includes("schistosoma") || q.includes("schistosomiasis") || q.includes("blood in urine")) {
    const proto = AFRICAN_DISEASE_PROTOCOLS.schistosomiasis;
    return {
      matched: true,
      disease: proto.title,
      isEmergency: hasRedFlag,
      summary: `**WHO Guidelines for Schistosomiasis**: Standard therapeutic agent is Praziquantel 40 mg/kg single dose taken with a meal. Key diagnostic finding is microscopic or macroscopic terminal hematuria.`,
      redFlags: proto.redFlags,
      action: hasRedFlag ? proto.emergencyAction : "Perform urine filtration or Kato-Katz stool exam. Obtain prescription for Praziquantel. Avoid swimming or washing in untreated freshwater bodies.",
      guideline: proto.whoReference
    };
  }

  return {
    matched: false,
    isEmergency: hasRedFlag,
    summary: hasRedFlag
      ? "⚠️ **CRITICAL RED FLAG SYMPTOMS DETECTED**: Your description indicates potential acute medical distress that requires immediate emergency evaluation."
      : "For any clinical symptoms, please proceed with professional clinical consultation. MedX provides educational guidance aligned with African Union public health standards.",
    redFlags: hasRedFlag ? ["Life-threatening symptoms requiring immediate emergency clinical evaluation"] : [],
    action: hasRedFlag
      ? "Call your local emergency number immediately or proceed directly to the nearest hospital casualty/emergency room."
      : "Schedule an online consultation with a certified physician or visit your nearest primary healthcare facility.",
    guideline: "Africa CDC & WHO Clinical Triage Safety Standards"
  };
}
