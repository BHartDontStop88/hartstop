// HartStop – Placeholder Nursing Data

export type Difficulty = 'Easy' | 'Medium' | 'Hard';
export type QuestionStatus = 'unanswered' | 'correct' | 'incorrect' | 'flagged';

export interface NursingCategory {
  id: string;
  name: string;
  shortName: string;
  icon: string;
  color: string;
  totalQuestions: number;
  completed: number;
  correct: number;
  description: string;
}

export interface AnswerOption {
  id: string;
  label: string;
  text: string;
}

export interface NursingQuestion {
  id: string;
  categoryId: string;
  difficulty: Difficulty;
  status: QuestionStatus;
  stem: string;
  options: AnswerOption[];
  correctAnswerId: string;
  rationale: string;
  rationaleOptions: Record<string, string>;
  concepts: string[];
  systemBody: string;
}

export interface Flashcard {
  id: string;
  deckId: string;
  front: string;
  back: string;
  tags: string[];
  mastered: boolean;
}

export interface FlashcardDeck {
  id: string;
  title: string;
  description: string;
  icon: string;
  color: string;
  totalCards: number;
  masteredCards: number;
  dueCards: number;
}

export interface DailyScore {
  date: string;
  score: number;
  questionsAttempted: number;
}

// ─────────────────────────────────────────────
// CATEGORIES
// ─────────────────────────────────────────────
export const CATEGORIES: NursingCategory[] = [
  {
    id: 'pharmacology',
    name: 'Pharmacology',
    shortName: 'Pharm',
    icon: 'pill',
    color: '#A371F7',
    totalQuestions: 145,
    completed: 78,
    correct: 61,
    description: 'Drug classes, mechanisms, side effects, and nursing implications',
  },
  {
    id: 'med-surg',
    name: 'Medical-Surgical',
    shortName: 'Med-Surg',
    icon: 'hospital',
    color: '#2F81F7',
    totalQuestions: 210,
    completed: 102,
    correct: 74,
    description: 'Adult health nursing across major body systems',
  },
  {
    id: 'pediatrics',
    name: 'Pediatrics',
    shortName: 'Peds',
    icon: 'baby',
    color: '#3FB950',
    totalQuestions: 98,
    completed: 45,
    correct: 38,
    description: 'Child health, growth & development, pediatric conditions',
  },
  {
    id: 'ob-gyn',
    name: 'Obstetrics & Women\'s Health',
    shortName: 'OB/GYN',
    icon: 'human-female',
    color: '#F78166',
    totalQuestions: 87,
    completed: 30,
    correct: 22,
    description: 'Maternal-newborn nursing, prenatal care, labor & delivery',
  },
  {
    id: 'mental-health',
    name: 'Mental Health',
    shortName: 'Mental',
    icon: 'brain',
    color: '#D29922',
    totalQuestions: 76,
    completed: 40,
    correct: 29,
    description: 'Psychiatric conditions, therapeutic communication, psychopharmacology',
  },
  {
    id: 'fundamentals',
    name: 'Fundamentals',
    shortName: 'Fundamentals',
    icon: 'clipboard-text',
    color: '#58A6FF',
    totalQuestions: 120,
    completed: 88,
    correct: 72,
    description: 'Basic nursing skills, safety, infection control, documentation',
  },
  {
    id: 'leadership',
    name: 'Leadership & Management',
    shortName: 'Leadership',
    icon: 'account-group',
    color: '#EC6547',
    totalQuestions: 65,
    completed: 20,
    correct: 14,
    description: 'Delegation, prioritization, staffing, ethical & legal issues',
  },
  {
    id: 'community',
    name: 'Community Health',
    shortName: 'Community',
    icon: 'earth',
    color: '#56D364',
    totalQuestions: 55,
    completed: 15,
    correct: 11,
    description: 'Epidemiology, health promotion, home care, public health',
  },
];

// ─────────────────────────────────────────────
// QUESTIONS
// ─────────────────────────────────────────────
export const QUESTIONS: NursingQuestion[] = [
  // PHARMACOLOGY
  {
    id: 'q1',
    categoryId: 'pharmacology',
    difficulty: 'Medium',
    status: 'correct',
    stem: 'A nurse is preparing to administer digoxin 0.125 mg orally to a client with heart failure. Before administering this medication, which assessment is the priority?',
    options: [
      { id: 'A', label: 'A', text: 'Measure the client\'s urine output for the past 8 hours' },
      { id: 'B', label: 'B', text: 'Obtain the client\'s apical pulse for 1 full minute' },
      { id: 'C', label: 'C', text: 'Assess the client\'s blood pressure in both arms' },
      { id: 'D', label: 'D', text: 'Review the client\'s most recent serum potassium level' },
    ],
    correctAnswerId: 'B',
    rationale: 'Before administering digoxin, the nurse must assess the apical pulse for 1 full minute. Digoxin slows the heart rate, and the drug should be withheld if the apical pulse is below 60 bpm (or per facility policy). This is the priority safety check.',
    rationaleOptions: {
      A: 'Urine output is important to monitor in a client with heart failure, but it is not the priority assessment before digoxin administration.',
      B: 'CORRECT — The apical pulse must be measured for 1 full minute before giving digoxin. Hold if pulse <60 bpm (or per provider order).',
      C: 'Blood pressure assessment is not the priority before administering digoxin, though hemodynamic status should be considered.',
      D: 'Hypokalemia increases digoxin toxicity risk, so potassium levels are important to monitor, but the apical pulse is the immediate pre-administration priority.',
    },
    concepts: ['Cardiac glycosides', 'Medication safety', 'Pre-administration assessment'],
    systemBody: 'Cardiovascular',
  },
  {
    id: 'q2',
    categoryId: 'pharmacology',
    difficulty: 'Hard',
    status: 'incorrect',
    stem: 'A client is receiving warfarin (Coumadin) for atrial fibrillation. The client\'s INR is 4.8. Which action should the nurse take FIRST?',
    options: [
      { id: 'A', label: 'A', text: 'Administer vitamin K (phytonadione) as ordered' },
      { id: 'B', label: 'B', text: 'Hold the next scheduled dose and notify the provider' },
      { id: 'C', label: 'C', text: 'Prepare to administer fresh frozen plasma' },
      { id: 'D', label: 'D', text: 'Increase monitoring of the client for bleeding' },
    ],
    correctAnswerId: 'B',
    rationale: 'An INR of 4.8 is supratherapeutic (therapeutic range for atrial fibrillation is 2.0–3.0). The immediate action is to hold the next dose and notify the provider. The provider will then determine next steps, which may include vitamin K administration.',
    rationaleOptions: {
      A: 'Vitamin K may be indicated, but this requires a provider order and would not be the FIRST independent nursing action.',
      B: 'CORRECT — Holding the next dose of warfarin and notifying the provider is the first priority when INR is supratherapeutic.',
      C: 'Fresh frozen plasma is used for active life-threatening bleeding; it would not be the first action here.',
      D: 'Monitoring for bleeding is appropriate, but the nurse must first hold the dose and contact the provider.',
    },
    concepts: ['Anticoagulants', 'INR monitoring', 'Medication safety'],
    systemBody: 'Hematologic',
  },
  {
    id: 'q3',
    categoryId: 'pharmacology',
    difficulty: 'Easy',
    status: 'unanswered',
    stem: 'A nurse is educating a client who has been prescribed metformin for type 2 diabetes. Which statement by the client indicates a need for further teaching?',
    options: [
      { id: 'A', label: 'A', text: '"I should take this medication with food to reduce stomach upset."' },
      { id: 'B', label: 'B', text: '"I should stop taking this medication if I need to have a CT scan with contrast dye."' },
      { id: 'C', label: 'C', text: '"I may experience low blood sugar frequently with this medication."' },
      { id: 'D', label: 'D', text: '"I should monitor my kidney function while taking this medication."' },
    ],
    correctAnswerId: 'C',
    rationale: 'Metformin does not commonly cause hypoglycemia (low blood sugar) when used alone, because it does not stimulate insulin secretion. This statement indicates a need for further teaching.',
    rationaleOptions: {
      A: 'Correct client statement — metformin should be taken with food to minimize GI side effects like nausea.',
      B: 'Correct client statement — metformin should be held before contrast dye procedures due to risk of lactic acidosis.',
      C: 'INCORRECT statement (needs correction) — metformin rarely causes hypoglycemia as monotherapy. This requires further teaching.',
      D: 'Correct client statement — metformin is contraindicated in renal impairment; kidney function should be monitored.',
    },
    concepts: ['Biguanides', 'Diabetes management', 'Client education'],
    systemBody: 'Endocrine',
  },

  // MED-SURG
  {
    id: 'q4',
    categoryId: 'med-surg',
    difficulty: 'Medium',
    status: 'correct',
    stem: 'A client post-operative day 1 following a right total hip replacement is demonstrating early signs of deep vein thrombosis (DVT). Which assessment finding supports this complication?',
    options: [
      { id: 'A', label: 'A', text: 'Coolness and pallor of the right lower extremity' },
      { id: 'B', label: 'B', text: 'Unilateral calf swelling, warmth, and tenderness in the right leg' },
      { id: 'C', label: 'C', text: 'Bilateral pitting edema of the lower extremities' },
      { id: 'D', label: 'D', text: 'Sudden onset of sharp right hip pain with movement' },
    ],
    correctAnswerId: 'B',
    rationale: 'Classic signs of DVT include unilateral calf swelling, warmth, redness, and tenderness in the affected extremity. Hip replacement surgery significantly increases DVT risk due to venous stasis and vascular injury.',
    rationaleOptions: {
      A: 'Coolness and pallor suggest arterial insufficiency, not DVT (which causes venous obstruction leading to warmth and redness).',
      B: 'CORRECT — Unilateral calf swelling, warmth, and tenderness are hallmark signs of DVT, especially post-orthopedic surgery.',
      C: 'Bilateral edema is more consistent with heart failure or hypoalbuminemia, not localized DVT.',
      D: 'Hip pain with movement is expected post-surgery and is not specific to DVT.',
    },
    concepts: ['DVT', 'Post-operative complications', 'Orthopedic nursing'],
    systemBody: 'Musculoskeletal',
  },
  {
    id: 'q5',
    categoryId: 'med-surg',
    difficulty: 'Hard',
    status: 'unanswered',
    stem: 'A nurse is caring for a client with COPD who is experiencing an exacerbation. Arterial blood gas (ABG) results show: pH 7.28, PaCO₂ 58 mmHg, HCO₃ 26 mEq/L, PaO₂ 56 mmHg. How should the nurse interpret these results?',
    options: [
      { id: 'A', label: 'A', text: 'Respiratory acidosis with metabolic compensation' },
      { id: 'B', label: 'B', text: 'Metabolic acidosis with respiratory compensation' },
      { id: 'C', label: 'C', text: 'Uncompensated respiratory acidosis' },
      { id: 'D', label: 'D', text: 'Combined respiratory and metabolic acidosis' },
    ],
    correctAnswerId: 'A',
    rationale: 'pH 7.28 (acidotic), PaCO₂ 58 (elevated = respiratory cause), HCO₃ 26 (slightly elevated = renal compensation). This indicates respiratory acidosis with partial metabolic compensation — consistent with COPD where CO₂ retention is chronic.',
    rationaleOptions: {
      A: 'CORRECT — Acidic pH, elevated CO₂ (respiratory cause), slightly elevated HCO₃ (kidney compensating by retaining bicarbonate).',
      B: 'Metabolic acidosis would show low HCO₃, not elevated CO₂ as the primary problem.',
      C: 'Uncompensated would show normal HCO₃; here HCO₃ is slightly elevated indicating partial compensation.',
      D: 'Combined would show both elevated CO₂ and low HCO₃; the HCO₃ here is elevated, not low.',
    },
    concepts: ['ABG interpretation', 'COPD', 'Acid-base balance'],
    systemBody: 'Respiratory',
  },

  // FUNDAMENTALS
  {
    id: 'q6',
    categoryId: 'fundamentals',
    difficulty: 'Easy',
    status: 'correct',
    stem: 'A nurse is preparing to change a client\'s wound dressing. To maintain sterile technique, which action is appropriate?',
    options: [
      { id: 'A', label: 'A', text: 'Reach across the sterile field to hand supplies to another nurse' },
      { id: 'B', label: 'B', text: 'Place sterile items 1 inch (2.5 cm) within the sterile field border' },
      { id: 'C', label: 'C', text: 'Wear sterile gloves and face away when coughing or sneezing' },
      { id: 'D', label: 'D', text: 'Consider an item contaminated if its sterility is in doubt' },
    ],
    correctAnswerId: 'D',
    rationale: 'A fundamental principle of sterile technique is: "When in doubt, throw it out." Any item whose sterility is uncertain must be considered contaminated and discarded.',
    rationaleOptions: {
      A: 'Crossing over the sterile field violates sterile technique and contaminates the field.',
      B: 'The 1-inch border of a sterile field is considered contaminated; sterile items must be placed within the interior, not near the border.',
      C: 'When coughing or sneezing, the nurse should step away from the field and cover their mouth — facing away while wearing sterile gloves is insufficient.',
      D: 'CORRECT — "When in doubt, throw it out" is a core principle of surgical/sterile asepsis.',
    },
    concepts: ['Sterile technique', 'Infection control', 'Wound care'],
    systemBody: 'Integumentary',
  },

  // PEDIATRICS
  {
    id: 'q7',
    categoryId: 'pediatrics',
    difficulty: 'Medium',
    status: 'unanswered',
    stem: 'A 3-year-old is brought to the emergency department with inspiratory stridor, a "seal-bark" cough, and low-grade fever. Which condition does the nurse suspect, and what is the priority intervention?',
    options: [
      { id: 'A', label: 'A', text: 'Epiglottitis — prepare for immediate intubation' },
      { id: 'B', label: 'B', text: 'Croup (laryngotracheobronchitis) — administer cool mist or racemic epinephrine as ordered' },
      { id: 'C', label: 'C', text: 'Bronchiolitis — administer bronchodilator therapy' },
      { id: 'D', label: 'D', text: 'Asthma — establish IV access and administer corticosteroids' },
    ],
    correctAnswerId: 'B',
    rationale: 'The "seal-bark" cough, inspiratory stridor, and low-grade fever are classic signs of croup (laryngotracheobronchitis), most common in children aged 6 months–3 years. Treatment includes cool mist humidity, corticosteroids, and racemic epinephrine for severe cases.',
    rationaleOptions: {
      A: 'Epiglottitis presents with high fever, drooling, and tripod positioning — not a seal-bark cough. Intubation is needed but is not the priority here.',
      B: 'CORRECT — Classic croup presentation. Cool mist, corticosteroids (dexamethasone), and racemic epinephrine are standard treatments.',
      C: 'Bronchiolitis primarily affects infants <2 years with wheezing, not inspiratory stridor or seal-bark cough.',
      D: 'Asthma causes expiratory wheezing, not the inspiratory stridor pattern seen in upper airway obstruction.',
    },
    concepts: ['Croup', 'Respiratory distress', 'Pediatric emergencies'],
    systemBody: 'Respiratory',
  },

  // LEADERSHIP
  {
    id: 'q8',
    categoryId: 'leadership',
    difficulty: 'Medium',
    status: 'unanswered',
    stem: 'A charge nurse must prioritize client care assignments. Which client should the nurse assess FIRST?',
    options: [
      { id: 'A', label: 'A', text: 'A client post-op day 2 requesting pain medication rated 5/10' },
      { id: 'B', label: 'B', text: 'A client with new-onset confusion and oxygen saturation 88% on room air' },
      { id: 'C', label: 'C', text: 'A client with chronic heart failure reporting 2 lb weight gain over 2 days' },
      { id: 'D', label: 'D', text: 'A client asking when their discharge paperwork will be ready' },
    ],
    correctAnswerId: 'B',
    rationale: 'Acute-onset confusion combined with oxygen saturation of 88% represents an acute change in condition indicating a potential airway/respiratory emergency. This is the highest priority using the ABCs of triage.',
    rationaleOptions: {
      A: 'Moderate pain requires timely attention but is not immediately life-threatening.',
      B: 'CORRECT — Acute confusion + SpO₂ 88% indicates hypoxemia. This is a potential airway emergency requiring immediate assessment.',
      C: 'Weight gain in heart failure requires assessment, but this has been occurring over 2 days — not an immediate emergency.',
      D: 'Discharge planning is an administrative task that can be delegated or deferred.',
    },
    concepts: ['Prioritization', 'Triage', 'Safety'],
    systemBody: 'Multisystem',
  },

  // MENTAL HEALTH
  {
    id: 'q9',
    categoryId: 'mental-health',
    difficulty: 'Medium',
    status: 'correct',
    stem: 'A nurse is speaking with a client who says, "I feel like everyone would be better off without me." Which response by the nurse is most appropriate?',
    options: [
      { id: 'A', label: 'A', text: '"I\'m sure your family loves you and needs you here."' },
      { id: 'B', label: 'B', text: '"Are you having thoughts of harming yourself or ending your life?"' },
      { id: 'C', label: 'C', text: '"That\'s a very common feeling. You\'ll feel better soon."' },
      { id: 'D', label: 'D', text: '"Let me call your family so they can come be with you."' },
    ],
    correctAnswerId: 'B',
    rationale: 'The nurse must directly assess for suicidal ideation using clear, direct questioning. Research shows that directly asking about suicidal thoughts does not increase risk and allows timely intervention.',
    rationaleOptions: {
      A: 'This response is reassuring but dismisses the client\'s feelings and does not assess for safety.',
      B: 'CORRECT — Direct, clear suicide risk assessment is the priority. Directly asking about suicidal ideation is safe evidence-based practice.',
      C: 'Minimizing feelings with "you\'ll feel better soon" shuts down communication and is not therapeutic.',
      D: 'Calling family before assessing the client\'s immediate safety is inappropriate.',
    },
    concepts: ['Suicide risk assessment', 'Therapeutic communication', 'Mental health safety'],
    systemBody: 'Behavioral',
  },

  // OB-GYN
  {
    id: 'q10',
    categoryId: 'ob-gyn',
    difficulty: 'Hard',
    status: 'unanswered',
    stem: 'A laboring client at 38 weeks gestation has a blood pressure of 162/110 mmHg, 3+ proteinuria, severe headache, and visual disturbances. The provider orders magnesium sulfate IV. What is the nurse\'s priority assessment during magnesium sulfate administration?',
    options: [
      { id: 'A', label: 'A', text: 'Monitor urine output hourly and maintain ≥25–30 mL/hr' },
      { id: 'B', label: 'B', text: 'Assess deep tendon reflexes and respiratory rate every hour' },
      { id: 'C', label: 'C', text: 'Obtain fetal heart rate monitoring every 4 hours' },
      { id: 'D', label: 'D', text: 'Check serum magnesium levels every 4 hours' },
    ],
    correctAnswerId: 'B',
    rationale: 'Magnesium toxicity first manifests as loss of deep tendon reflexes (DTRs), then respiratory depression, then cardiac arrest. Hourly assessment of DTRs and respiratory rate is the priority to detect early toxicity. Loss of patellar reflex indicates toxicity threshold.',
    rationaleOptions: {
      A: 'Urine output monitoring is important (magnesium is excreted by kidneys), but it is not the priority assessment for toxicity.',
      B: 'CORRECT — Assess DTRs and respiratory rate q1h. Loss of patellar reflex (DTR) is the first sign of magnesium toxicity. Antidote: calcium gluconate.',
      C: 'Continuous fetal monitoring is standard, but q4h is insufficient in active labor with severe preeclampsia.',
      D: 'Serum magnesium levels are monitored, but clinical assessment of DTRs and respirations is more immediate for toxicity detection.',
    },
    concepts: ['Preeclampsia', 'Magnesium sulfate', 'Obstetric emergencies'],
    systemBody: 'Reproductive',
  },
];

// ─────────────────────────────────────────────
// FLASHCARD DECKS
// ─────────────────────────────────────────────
export const FLASHCARD_DECKS: FlashcardDeck[] = [
  {
    id: 'drug-classes',
    title: 'Drug Classes & Mechanisms',
    description: 'Beta-blockers, ACE inhibitors, diuretics, antibiotics & more',
    icon: 'pill',
    color: '#A371F7',
    totalCards: 48,
    masteredCards: 22,
    dueCards: 12,
  },
  {
    id: 'lab-values',
    title: 'Critical Lab Values',
    description: 'Normal ranges, panic values, and nursing implications',
    icon: 'test-tube',
    color: '#2F81F7',
    totalCards: 35,
    masteredCards: 18,
    dueCards: 8,
  },
  {
    id: 'sata-tips',
    title: 'SATA Strategies',
    description: 'Select All That Apply tips, tricks, and practice items',
    icon: 'format-list-checks',
    color: '#3FB950',
    totalCards: 25,
    masteredCards: 10,
    dueCards: 6,
  },
  {
    id: 'safety-priority',
    title: 'Safety & Priority',
    description: 'ABCs, Maslow\'s, delegation rules, and NCLEX priority frameworks',
    icon: 'shield-check',
    color: '#D29922',
    totalCards: 30,
    masteredCards: 14,
    dueCards: 9,
  },
  {
    id: 'disease-process',
    title: 'Disease Processes',
    description: 'Pathophysiology, clinical manifestations, and nursing care',
    icon: 'heart-pulse',
    color: '#F85149',
    totalCards: 60,
    masteredCards: 25,
    dueCards: 18,
  },
];

export const FLASHCARDS: Flashcard[] = [
  // Drug Classes deck
  { id: 'fc1', deckId: 'drug-classes', front: 'Beta-Blockers (-olol drugs)', back: 'Block β-adrenergic receptors\n\n• ↓ Heart rate\n• ↓ Blood pressure\n• ↓ Myocardial contractility\n\nNursing: Hold if HR <60 bpm. Monitor for bronchospasm (contraindicated in asthma).', tags: ['cardiovascular', 'pharmacology'], mastered: true },
  { id: 'fc2', deckId: 'drug-classes', front: 'ACE Inhibitors (-pril drugs)', back: 'Block angiotensin-converting enzyme\n\n• ↓ BP, protect kidneys in DM\n• Classic side effect: DRY cough\n• Never use in pregnancy (teratogenic)\n\nMonitor: K⁺ (hyperkalemia risk), renal function', tags: ['cardiovascular', 'pharmacology'], mastered: false },
  { id: 'fc3', deckId: 'drug-classes', front: 'Loop Diuretics (Furosemide)', back: 'Block Na-K-2Cl in loop of Henle\n\n• Powerful diuresis\n• Loss of K⁺, Na⁺, Mg²⁺\n\nNursing:\n✓ Weigh daily\n✓ Monitor electrolytes\n✓ "Low, Slow, Mellow" — avoid hypokalemia', tags: ['renal', 'pharmacology'], mastered: false },

  // Lab Values deck
  { id: 'fc4', deckId: 'lab-values', front: 'Normal Potassium (K⁺)', back: 'Normal: 3.5 – 5.0 mEq/L\n\nHypokalemia (<3.5): Muscle weakness, dysrhythmias, constipation\n\nHyperkalemia (>5.0): Peaked T-waves, bradycardia, cardiac arrest\n\nPanic value: <2.5 or >6.5 mEq/L', tags: ['electrolytes', 'lab values'], mastered: true },
  { id: 'fc5', deckId: 'lab-values', front: 'Normal INR (on warfarin)', back: 'Therapeutic: 2.0 – 3.0\n(For mechanical heart valves: 2.5–3.5)\n\n• >3.0 = supratherapeutic → hold dose\n• Antidote: Vitamin K (phytonadione)\n• For atrial fibrillation treatment', tags: ['hematology', 'anticoagulation'], mastered: true },
  { id: 'fc6', deckId: 'lab-values', front: 'Troponin I (Cardiac)', back: 'Normal: <0.04 ng/mL\n\n• Rises in 3–4 hours after MI\n• Peaks at 18–24 hours\n• Returns to normal in 10–14 days\n\nMost specific cardiac biomarker for myocardial infarction', tags: ['cardiac', 'lab values'], mastered: false },

  // SATA Tips
  { id: 'fc7', deckId: 'sata-tips', front: 'SATA Strategy: True/False Method', back: 'Treat each answer option independently as True or False:\n\n1. Read the stem carefully\n2. Evaluate EACH option alone\n3. Go back to basics — think safety first\n4. "If in doubt, leave it out" — unless clearly true\n\nRemember: 1 correct, 2 correct, or all 5 can be correct!', tags: ['test-taking', 'strategy'], mastered: true },

  // Safety & Priority
  { id: 'fc8', deckId: 'safety-priority', front: 'Delegation: RN Cannot Delegate', back: 'RNs CANNOT delegate:\n\n• Assessment / reassessment\n• Nursing diagnosis\n• Care planning\n• Client teaching\n• Evaluation of outcomes\n• Invasive procedures\n\nMemonic: "Assessment, Teaching, Evaluation" — ALWAYS the RN!', tags: ['delegation', 'leadership'], mastered: false },
  { id: 'fc9', deckId: 'safety-priority', front: 'Priority Framework: ABCs + Safety', back: 'Priority Order:\n1. Airway\n2. Breathing\n3. Circulation\n4. Safety/Neurological\n5. Comfort\n\nThen apply Maslow\'s hierarchy for stable clients.\n\nACTUAL vs. POTENTIAL — always address actual problems first!', tags: ['priority', 'NCLEX strategy'], mastered: true },

  // Disease Processes
  { id: 'fc10', deckId: 'disease-process', front: 'Heart Failure (Left-Sided)', back: 'Left ventricle fails → fluid backs into LUNGS\n\nSigns: Pulmonary edema, dyspnea, orthopnea, pink frothy sputum, crackles\n\nTreatment:\n• Diuretics (furosemide)\n• ACE inhibitors\n• Beta-blockers\n• Sodium restriction (<2g/day)', tags: ['cardiovascular', 'pathophysiology'], mastered: false },
];

// ─────────────────────────────────────────────
// PERFORMANCE DATA
// ─────────────────────────────────────────────
export const DAILY_SCORES: DailyScore[] = [
  { date: 'Mar 19', score: 62, questionsAttempted: 25 },
  { date: 'Mar 20', score: 58, questionsAttempted: 30 },
  { date: 'Mar 21', score: 65, questionsAttempted: 20 },
  { date: 'Mar 22', score: 71, questionsAttempted: 35 },
  { date: 'Mar 23', score: 68, questionsAttempted: 25 },
  { date: 'Mar 24', score: 74, questionsAttempted: 40 },
  { date: 'Mar 25', score: 72, questionsAttempted: 30 },
  { date: 'Mar 26', score: 78, questionsAttempted: 45 },
  { date: 'Mar 27', score: 75, questionsAttempted: 25 },
  { date: 'Mar 28', score: 80, questionsAttempted: 50 },
  { date: 'Mar 29', score: 77, questionsAttempted: 35 },
  { date: 'Mar 30', score: 83, questionsAttempted: 40 },
  { date: 'Mar 31', score: 81, questionsAttempted: 30 },
  { date: 'Apr 1', score: 85, questionsAttempted: 20 },
];

export const CATEGORY_ACCURACY = [
  { category: 'Fundamentals', accuracy: 82, questions: 88 },
  { category: 'Pharmacology', accuracy: 78, questions: 78 },
  { category: 'Med-Surg', accuracy: 73, questions: 102 },
  { category: 'Pediatrics', accuracy: 84, questions: 45 },
  { category: 'Mental Health', accuracy: 72, questions: 40 },
  { category: 'OB/GYN', accuracy: 73, questions: 30 },
  { category: 'Leadership', accuracy: 70, questions: 20 },
  { category: 'Community', accuracy: 73, questions: 15 },
];

export const USER_PROFILE = {
  name: 'Brandon Hart',
  initials: 'BH',
  examDate: 'May 15, 2026',
  daysUntilExam: 44,
  dailyGoal: 25,
  questionsToday: 20,
  streak: 7,
  totalQuestionsAnswered: 418,
  averageScore: 76,
  totalStudyHours: 34,
  readinessPercent: 73,
};
