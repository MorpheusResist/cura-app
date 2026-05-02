export interface ActionStep {
  id: string;
  text: string;
  icon: string;
}

export interface ActionSection {
  title: string;
  steps: ActionStep[];
}

export interface PersonalizedPlan {
  sections: ActionSection[];
}

export const UNIVERSAL_PLAN: PersonalizedPlan = {
  sections: [
    {
      title: "In the next 24 hours",
      steps: [
        { id: "u24_1", text: "Get a printed or written copy of the diagnosis report from the hospital before you leave. You are legally entitled to this.", icon: "FileText" },
        { id: "u24_2", text: "Don't make any major treatment decisions today. You have time. This day is for understanding, not deciding.", icon: "Clock" },
        { id: "u24_3", text: "Write down the full name of the doctor who gave the diagnosis and the hospital's oncology department number.", icon: "User" },
        { id: "u24_4", text: "If you haven't eaten, eat something. Your family needs you present and steady.", icon: "Coffee" },
      ],
    },
    {
      title: "In the next 3 days",
      steps: [
        { id: "u3d_1", text: "Find out if your hospital has a dedicated oncology department or if you need a referral.", icon: "Hospital" },
        { id: "u3d_2", text: "Research whether a second opinion is standard for this cancer type — for most Stage 3 and 4 diagnoses, it is.", icon: "Search" },
        { id: "u3d_3", text: "Start a WhatsApp group with your closest family members so information flows clearly to everyone.", icon: "MessageCircle" },
        { id: "u3d_4", text: "Check your health insurance policy documents — call your insurer and ask specifically about cancer treatment coverage.", icon: "Shield" },
      ],
    },
    {
      title: "In the next 7 days",
      steps: [
        { id: "u7d_1", text: "Ask the hospital's social worker (most major hospitals have one) about financial assistance programs.", icon: "HeartHandshake" },
        { id: "u7d_2", text: "Check your eligibility for Ayushman Bharat PMJAY — it covers up to ₹5 lakh per year for cancer treatment.", icon: "IndianRupee" },
        { id: "u7d_3", text: "Prepare for your next oncologist appointment using the Questions screen in this app.", icon: "HelpCircle" },
        { id: "u7d_4", text: "It is okay to feel everything you are feeling right now. You are not falling apart — you are responding to something enormous.", icon: "Smile" },
      ],
    },
  ],
};

export const BREAST_STAGE_2_PLAN: PersonalizedPlan = {
  sections: [
    {
      title: "In the next 24 hours",
      steps: [
        { id: "b2_24_1", text: "Ensure you have the full pathology report. Ask specifically for the ER/PR and HER2 status – these define your treatment.", icon: "FileCheck" },
        { id: "b2_24_2", text: "Rest. Stage 2 is very treatable, but your mind needs space to process this news.", icon: "Moon" },
        { id: "b2_24_3", text: "Identify a 'Lead Caregiver' in the family who will handle hospital logistics so you can focus on health.", icon: "Users" },
      ],
    },
    {
      title: "In the next 3 days",
      steps: [
        { id: "b2_3d_1", text: "Book a consultation with a Breast Surgeon. In Stage 2, surgery is often the first major discussion.", icon: "Stethoscope" },
        { id: "b2_3d_2", text: "Ask the doctor if 'Neoadjuvant' (before surgery) therapy is an option for you.", icon: "FlaskConical" },
        { id: "b2_3d_3", text: "Check if you need further scans like a PET-CT or MRI to finalize the staging.", icon: "Activity" },
      ],
    },
    {
      title: "In the next 7 days",
      steps: [
        { id: "b2_7d_1", text: "Discuss fertility preservation if you are in the child-bearing age group – this must happen before treatment starts.", icon: "Baby" },
        { id: "b2_7d_2", text: "Meet with a nutritionist. High-protein, home-cooked Indian meals will be your best friend during recovery.", icon: "Apple" },
      ],
    },
  ],
};

// Add more plans as needed...
export const PLANS: Record<string, PersonalizedPlan> = {
  "Breast Cancer_Stage 2": BREAST_STAGE_2_PLAN,
  // Mapping for others will fall back to Universal
};

export const QUESTIONS = [
  {
    category: "Understanding the Diagnosis",
    questions: [
      { id: "q1_1", text: "What is the exact stage of the cancer and what does it mean practically?" },
      { id: "q1_2", text: "Has the cancer spread to other parts of the body? How do you know?" },
      { id: "q1_3", text: "What type of cancer cells are these and does that affect treatment?" },
    ],
  },
  {
    category: "Understanding Treatment",
    questions: [
      { id: "q2_1", text: "What is the recommended treatment plan and why this plan specifically?" },
      { id: "q2_2", text: "What are the alternatives to this treatment plan?" },
      { id: "q2_3", text: "How much time do we have before starting treatment — is this urgent?" },
      { id: "q2_4", text: "Is this hospital equipped to deliver this treatment or should we seek a referral?" },
    ],
  },
  {
    category: "Understanding Practicalities",
    questions: [
      { id: "q3_1", text: "How will treatment affect daily life — work, school, travel?" },
      { id: "q3_2", text: "What support services does this hospital offer — nutritionist, counselor, social worker?" },
      { id: "q3_3", text: "Are there clinical trials we should know about for this cancer type?" },
    ],
  },
  {
    category: "Understanding Costs",
    questions: [
      { id: "q4_1", text: "What is the estimated total cost of the treatment plan?" },
      { id: "q4_2", text: "Which parts of treatment does insurance typically cover?" },
      { id: "q4_3", text: "Is there a hospital social worker we can speak to about financial assistance?" },
    ],
  },
];

export const RIGHTS = [
  {
    id: "r1",
    title: "Right to Medical Records",
    short: "You have the legal right to receive a copy of all medical records and reports.",
    full: "Every patient has the legal right to receive a copy of all medical records, test reports, diagnosis documents, and treatment history. The hospital cannot refuse this. If they do, cite the Clinical Establishments Act, 2010.",
  },
  {
    id: "r2",
    title: "Right to a Second Opinion",
    short: "No hospital can prevent you from seeking a second opinion.",
    full: "You have the absolute right to seek a second opinion from any other doctor or hospital. No hospital can prevent this or penalize you for it. Your records must be given to you for this purpose.",
  },
  {
    id: "r3",
    title: "Right to Informed Consent",
    short: "No procedure can begin without your written informed consent.",
    full: "No treatment, surgery, or procedure can begin without your written informed consent. You must be explained the procedure, its risks, alternatives, and your right to refuse — in a language you understand.",
  },
  {
    id: "r4",
    title: "Right to Ayushman Bharat",
    short: "Eligible families get up to ₹5 lakh/year for cancer treatment.",
    full: "If eligible, Ayushman Bharat PMJAY covers up to ₹5 lakh per year for cancer treatment at any empanelled hospital. You can check eligibility at pmjay.gov.in or call 14555.",
  },
  {
    id: "r5",
    title: "Right to Refuse Treatment",
    short: "You can refuse any treatment at any time.",
    full: "You have the right to refuse any treatment at any time. This must be documented and respected. You can change your mind. No one can force treatment on you.",
  },
  {
    id: "r6",
    title: "Right to Dignity",
    short: "You must be treated with dignity regardless of your background.",
    full: "Every patient has the right to be treated with dignity, to have their privacy protected, and to not be discriminated against based on income, caste, religion, or any other factor.",
  },
];

export const MESSAGES = [
  "You showed up today. That matters.",
  "One step at a time. You're doing it.",
  "It's okay to not have all the answers today.",
  "Take a deep breath. You are doing enough.",
  "Focus on the next hour, not the next year.",
  "You are the strength your family needs, but it's okay to lean on others too.",
  "Small steps forward are still progress.",
];
