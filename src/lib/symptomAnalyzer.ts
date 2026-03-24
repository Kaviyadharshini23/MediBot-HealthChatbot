export interface Condition {
  name: string;
  probability: number;
  severity: "low" | "moderate" | "high" | "critical";
  description: string;
  precautions: string[];
  remedies: string[];
  consultDoctor: boolean;
  emergency: boolean;
}

export interface AnalysisResult {
  conditions: Condition[];
  followUpQuestions: string[];
  healthTip: string;
}

interface SymptomData {
  keywords: string[];
  conditions: Condition[];
  followUps: string[];
}

const symptomDatabase: SymptomData[] = [
  {
    keywords: ["headache", "head pain", "head hurts", "migraine", "head ache"],
    conditions: [
      {
        name: "Tension Headache",
        probability: 0.65,
        severity: "low",
        description: "A common type of headache often caused by stress, poor posture, or eye strain.",
        precautions: ["Rest in a quiet, dark room", "Stay hydrated", "Limit screen time"],
        remedies: ["Over-the-counter pain relievers (ibuprofen, acetaminophen)", "Apply cold or warm compress to forehead", "Gentle neck stretches"],
        consultDoctor: false,
        emergency: false,
      },
      {
        name: "Migraine",
        probability: 0.25,
        severity: "moderate",
        description: "A neurological condition causing intense, throbbing headaches often with nausea and light sensitivity.",
        precautions: ["Avoid bright lights and loud noises", "Maintain regular sleep schedule", "Identify and avoid triggers"],
        remedies: ["Rest in dark room", "Stay hydrated", "Over-the-counter migraine medication"],
        consultDoctor: true,
        emergency: false,
      },
    ],
    followUps: ["How long have you had this headache?", "Do you experience nausea or sensitivity to light?", "Is the pain on one side or both sides?"],
  },
  {
    keywords: ["fever", "temperature", "hot", "chills", "shivering"],
    conditions: [
      {
        name: "Viral Infection",
        probability: 0.6,
        severity: "moderate",
        description: "A common infection caused by viruses, often presenting with fever, body aches, and fatigue.",
        precautions: ["Rest adequately", "Stay hydrated", "Avoid close contact with others"],
        remedies: ["Drink plenty of fluids", "Take acetaminophen for fever", "Get plenty of rest"],
        consultDoctor: true,
        emergency: false,
      },
      {
        name: "Common Cold",
        probability: 0.3,
        severity: "low",
        description: "A mild viral infection of the upper respiratory tract.",
        precautions: ["Wash hands frequently", "Cover mouth when coughing", "Rest well"],
        remedies: ["Warm fluids", "Steam inhalation", "Honey and lemon tea"],
        consultDoctor: false,
        emergency: false,
      },
    ],
    followUps: ["What is your temperature reading?", "How long have you had the fever?", "Do you have any other symptoms like cough or body aches?"],
  },
  {
    keywords: ["cough", "coughing", "throat", "sore throat", "throat pain"],
    conditions: [
      {
        name: "Upper Respiratory Infection",
        probability: 0.55,
        severity: "low",
        description: "An infection affecting the nose, throat, and airways.",
        precautions: ["Avoid cold drinks", "Cover mouth while coughing", "Stay hydrated"],
        remedies: ["Warm salt water gargle", "Honey and ginger tea", "Steam inhalation"],
        consultDoctor: false,
        emergency: false,
      },
      {
        name: "Pharyngitis",
        probability: 0.3,
        severity: "moderate",
        description: "Inflammation of the pharynx (throat), causing pain and discomfort.",
        precautions: ["Avoid irritants like smoke", "Rest your voice", "Stay hydrated"],
        remedies: ["Warm fluids", "Throat lozenges", "Salt water gargle"],
        consultDoctor: true,
        emergency: false,
      },
    ],
    followUps: ["Is your cough dry or producing mucus?", "Do you have difficulty swallowing?", "How long have you had these symptoms?"],
  },
  {
    keywords: ["stomach", "nausea", "vomiting", "belly", "abdominal", "tummy"],
    conditions: [
      {
        name: "Gastritis",
        probability: 0.5,
        severity: "moderate",
        description: "Inflammation of the stomach lining, causing pain, nausea, and discomfort.",
        precautions: ["Avoid spicy and acidic foods", "Eat small, frequent meals", "Avoid alcohol"],
        remedies: ["Antacids", "Bland diet (rice, bananas, toast)", "Ginger tea"],
        consultDoctor: true,
        emergency: false,
      },
      {
        name: "Food Poisoning",
        probability: 0.35,
        severity: "moderate",
        description: "Illness caused by consuming contaminated food or water.",
        precautions: ["Stay hydrated with ORS", "Avoid solid foods initially", "Rest"],
        remedies: ["Oral rehydration solution", "Bland foods when ready", "Probiotics"],
        consultDoctor: true,
        emergency: false,
      },
    ],
    followUps: ["When did the symptoms start?", "Have you eaten anything unusual recently?", "Do you have diarrhea as well?"],
  },
  {
    keywords: ["chest pain", "chest", "heart", "breathing difficulty", "breathless", "shortness of breath"],
    conditions: [
      {
        name: "Possible Cardiac Event",
        probability: 0.4,
        severity: "critical",
        description: "Chest pain can indicate a serious cardiac condition requiring immediate medical attention.",
        precautions: ["Call emergency services immediately", "Do not exert yourself", "Chew aspirin if available and not allergic"],
        remedies: ["Seek immediate emergency medical care", "Do not attempt self-treatment"],
        consultDoctor: true,
        emergency: true,
      },
      {
        name: "Anxiety/Panic Attack",
        probability: 0.35,
        severity: "moderate",
        description: "Intense anxiety can cause chest tightness, rapid heartbeat, and breathing difficulty.",
        precautions: ["Practice deep breathing", "Find a calm environment", "Ground yourself"],
        remedies: ["Deep breathing exercises", "Progressive muscle relaxation", "Talk to someone you trust"],
        consultDoctor: true,
        emergency: false,
      },
    ],
    followUps: ["Is the pain sharp or dull?", "Does the pain radiate to your arm or jaw?", "Are you experiencing any dizziness?"],
  },
  {
    keywords: ["tired", "fatigue", "exhausted", "weak", "no energy", "sleepy"],
    conditions: [
      {
        name: "General Fatigue",
        probability: 0.5,
        severity: "low",
        description: "Persistent tiredness that can be caused by poor sleep, stress, or nutritional deficiencies.",
        precautions: ["Maintain a regular sleep schedule", "Exercise moderately", "Eat balanced meals"],
        remedies: ["Get 7-9 hours of sleep", "Stay hydrated", "Consider iron-rich foods"],
        consultDoctor: false,
        emergency: false,
      },
      {
        name: "Anemia",
        probability: 0.25,
        severity: "moderate",
        description: "A condition where you lack enough healthy red blood cells to carry oxygen.",
        precautions: ["Eat iron-rich foods", "Take vitamin C to improve absorption", "Avoid tea/coffee with meals"],
        remedies: ["Iron supplements (with doctor advice)", "Leafy green vegetables", "Red meat or lentils"],
        consultDoctor: true,
        emergency: false,
      },
    ],
    followUps: ["How long have you been feeling this way?", "Are you getting enough sleep?", "Do you have any dietary restrictions?"],
  },
  {
    keywords: ["rash", "skin", "itching", "itchy", "hives", "bumps"],
    conditions: [
      {
        name: "Allergic Reaction",
        probability: 0.5,
        severity: "moderate",
        description: "Skin reaction triggered by allergens such as food, medication, or environmental factors.",
        precautions: ["Identify and avoid allergens", "Don't scratch the affected area", "Keep the area clean"],
        remedies: ["Antihistamines", "Calamine lotion", "Cool compress"],
        consultDoctor: true,
        emergency: false,
      },
      {
        name: "Contact Dermatitis",
        probability: 0.35,
        severity: "low",
        description: "Skin inflammation caused by direct contact with an irritant or allergen.",
        precautions: ["Avoid the irritant", "Wear protective clothing", "Keep skin moisturized"],
        remedies: ["Hydrocortisone cream", "Moisturizer", "Cool bath with oatmeal"],
        consultDoctor: false,
        emergency: false,
      },
    ],
    followUps: ["Where is the rash located?", "Did you use any new products recently?", "Is the rash spreading?"],
  },
  {
    keywords: ["back pain", "back", "spine", "lower back", "backache"],
    conditions: [
      {
        name: "Muscle Strain",
        probability: 0.6,
        severity: "low",
        description: "Overstretching or tearing of muscles in the back, commonly from improper lifting or sudden movement.",
        precautions: ["Avoid heavy lifting", "Maintain good posture", "Use proper lifting techniques"],
        remedies: ["Rest", "Ice and heat therapy", "Gentle stretching"],
        consultDoctor: false,
        emergency: false,
      },
      {
        name: "Herniated Disc",
        probability: 0.2,
        severity: "moderate",
        description: "A condition where a spinal disc pushes out, potentially pressing on nerves.",
        precautions: ["Avoid bending and twisting", "Maintain core strength", "Sleep on a firm mattress"],
        remedies: ["Physical therapy exercises", "Anti-inflammatory medication", "Hot/cold therapy"],
        consultDoctor: true,
        emergency: false,
      },
    ],
    followUps: ["Where exactly is the pain?", "Does the pain radiate to your legs?", "Did you lift anything heavy recently?"],
  },
  {
    keywords: ["cancer", "tumor", "tumour", "lump", "malignant", "oncology"],
    conditions: [
      {
        name: "Possible Cancer Warning Signs",
        probability: 0.3,
        severity: "critical",
        description: "Cancer is a group of diseases involving abnormal cell growth with the potential to spread. Early detection is key to successful treatment.",
        precautions: [
          "Schedule a comprehensive medical checkup immediately",
          "Do not delay — early detection saves lives",
          "Maintain a healthy lifestyle with balanced diet and exercise",
          "Avoid tobacco and limit alcohol consumption",
          "Get regular screenings (mammogram, colonoscopy, Pap smear, PSA test)",
        ],
        remedies: [
          "Consult an oncologist for proper diagnosis",
          "Get recommended screening tests (blood tests, imaging, biopsy)",
          "Follow medical professional's guidance for treatment options",
          "Seek emotional and psychological support",
        ],
        consultDoctor: true,
        emergency: true,
      },
    ],
    followUps: [
      "Have you noticed any unexplained lumps or swelling?",
      "Have you experienced unexplained weight loss recently?",
      "Do you have a family history of cancer?",
    ],
  },
  {
    keywords: ["weight loss", "losing weight", "unexplained weight"],
    conditions: [
      {
        name: "Unexplained Weight Loss",
        probability: 0.4,
        severity: "high",
        description: "Losing weight without trying can be a symptom of various conditions including cancer, diabetes, thyroid issues, or digestive disorders.",
        precautions: [
          "Track your weight regularly",
          "Maintain a food diary",
          "Get blood tests done (CBC, thyroid, blood sugar)",
          "Do not ignore persistent weight loss of more than 5% in 6-12 months",
        ],
        remedies: [
          "Consult a doctor for thorough evaluation",
          "Eat nutrient-dense meals",
          "Get comprehensive blood work done",
        ],
        consultDoctor: true,
        emergency: false,
      },
    ],
    followUps: [
      "How much weight have you lost and over what period?",
      "Has your appetite changed?",
      "Do you have any other symptoms like fatigue or night sweats?",
    ],
  },
  {
    keywords: ["lump", "swelling", "growth", "mass", "node", "swollen lymph"],
    conditions: [
      {
        name: "Abnormal Lump or Growth",
        probability: 0.35,
        severity: "high",
        description: "Lumps can be benign (non-cancerous) or malignant (cancerous). Any new, persistent, or growing lump should be evaluated by a doctor.",
        precautions: [
          "Do not ignore any new or growing lumps",
          "Perform regular self-examinations (breast, testicular)",
          "Note any changes in size, shape, or tenderness",
          "Seek medical evaluation promptly",
        ],
        remedies: [
          "Get imaging tests (ultrasound, CT, MRI) as recommended",
          "A biopsy may be needed for definitive diagnosis",
          "Follow up with a specialist based on location of the lump",
        ],
        consultDoctor: true,
        emergency: false,
      },
    ],
    followUps: [
      "Where is the lump located?",
      "How long have you had it?",
      "Is it painful, hard, or growing in size?",
    ],
  },
  {
    keywords: ["blood in stool", "blood in urine", "bleeding", "blood cough", "bloody"],
    conditions: [
      {
        name: "Unexplained Bleeding",
        probability: 0.4,
        severity: "critical",
        description: "Unexplained bleeding from any body opening can be a sign of cancer or other serious conditions and needs urgent medical attention.",
        precautions: [
          "Seek medical attention immediately",
          "Note the color, amount, and frequency of bleeding",
          "Do not take blood-thinning medication without doctor advice",
        ],
        remedies: [
          "Visit a doctor or emergency room urgently",
          "Get diagnostic tests (endoscopy, colonoscopy, imaging)",
          "Do not self-treat — professional evaluation is essential",
        ],
        consultDoctor: true,
        emergency: true,
      },
    ],
    followUps: [
      "Where is the bleeding coming from?",
      "How long has this been happening?",
      "Are you taking any medications like blood thinners?",
    ],
  },
  {
    keywords: ["night sweats", "sweating at night", "excessive sweating"],
    conditions: [
      {
        name: "Night Sweats",
        probability: 0.35,
        severity: "moderate",
        description: "Persistent night sweats can be associated with infections, hormonal changes, or in some cases, lymphoma or other cancers.",
        precautions: [
          "Keep your bedroom cool",
          "Avoid spicy food and alcohol before bed",
          "Track the frequency and severity",
        ],
        remedies: [
          "Consult a doctor if persistent for more than 2 weeks",
          "Get blood tests to rule out infections or hormonal issues",
          "Wear breathable sleepwear",
        ],
        consultDoctor: true,
        emergency: false,
      },
    ],
    followUps: [
      "How often do you experience night sweats?",
      "Do you also have fever or weight loss?",
      "Are you on any medications?",
    ],
  },
];

const healthTips = [
  "💧 Stay hydrated! Aim to drink at least 8 glasses of water daily.",
  "🏃 Regular exercise for 30 minutes a day can significantly improve your health.",
  "🥗 A balanced diet rich in fruits and vegetables boosts your immune system.",
  "😴 Getting 7-9 hours of quality sleep is essential for your body to recover.",
  "🧘 Practicing mindfulness and deep breathing can reduce stress levels.",
  "🍎 An apple a day keeps the doctor away — eat seasonal fruits!",
  "🚶 Take short walks every hour if you have a sedentary lifestyle.",
  "🧴 Always wear sunscreen when going outdoors, even on cloudy days.",
  "💊 Never self-medicate. Always consult a healthcare professional.",
  "🤝 Social connections and strong relationships contribute to better health.",
];

export function analyzeSymptoms(message: string): AnalysisResult | null {
  const lowerMessage = message.toLowerCase();

  const matchedSymptoms = symptomDatabase.filter((symptom) =>
    symptom.keywords.some((keyword) => lowerMessage.includes(keyword))
  );

  if (matchedSymptoms.length === 0) return null;

  const allConditions: Condition[] = [];
  const allFollowUps: string[] = [];

  matchedSymptoms.forEach((symptom) => {
    allConditions.push(...symptom.conditions);
    allFollowUps.push(...symptom.followUps);
  });

  // Deduplicate and sort by probability
  const uniqueConditions = allConditions
    .filter((c, i, arr) => arr.findIndex((x) => x.name === c.name) === i)
    .sort((a, b) => b.probability - a.probability)
    .slice(0, 3);

  const uniqueFollowUps = [...new Set(allFollowUps)].slice(0, 3);

  return {
    conditions: uniqueConditions,
    followUpQuestions: uniqueFollowUps,
    healthTip: healthTips[Math.floor(Math.random() * healthTips.length)],
  };
}

export function getGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return "Good morning";
  if (hour < 17) return "Good afternoon";
  return "Good evening";
}

export function getRandomHealthTip(): string {
  return healthTips[Math.floor(Math.random() * healthTips.length)];
}

export const quickSymptoms = [
  "Headache",
  "Fever",
  "Cough",
  "Stomach pain",
  "Fatigue",
  "Back pain",
  "Skin rash",
  "Chest pain",
];
