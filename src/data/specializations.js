export const specializations = [
  {
    id: 'general-physician',
    name: 'General Physician',
    description: 'Everyday illnesses, fevers, colds and preventive care.',
    keywords: ['fever', 'cough', 'cold', 'flu', 'viral', 'infection', 'body pain', 'weakness', 'stomach', 'diarrhea', 'vomit', 'throat', 'general'],
  },
  {
    id: 'cardiologist',
    name: 'Cardiologist',
    description: 'Heart conditions, blood pressure and cardiac care.',
    keywords: ['heart', 'chest pain', 'bp', 'blood pressure', 'palpitation', 'cardiac', 'cholesterol'],
  },
  {
    id: 'dermatologist',
    name: 'Dermatologist',
    description: 'Skin, hair, and nail conditions and treatments.',
    keywords: ['skin', 'acne', 'rash', 'itch', 'pimple', 'dandruff', 'hair', 'eczema', 'psoriasis', 'allergy skin'],
  },
  {
    id: 'pediatrician',
    name: 'Pediatrician',
    description: 'Health care for infants, children and teens.',
    keywords: ['child', 'kid', 'baby', 'infant', 'newborn', 'pediatric', 'vaccination'],
  },
  {
    id: 'dentist',
    name: 'Dentist',
    description: 'Teeth, gums and oral health care.',
    keywords: ['teeth', 'tooth', 'gum', 'dental', 'cavity', 'toothache', 'mouth', 'jaw', 'braces'],
  },
  {
    id: 'orthopedic',
    name: 'Orthopedic',
    description: 'Bones, joints, muscles and spine care.',
    keywords: ['bone', 'joint', 'knee', 'back pain', 'spine', 'fracture', 'sprain', 'muscle', 'shoulder', 'ankle', 'ortho'],
  },
  {
    id: 'neurologist',
    name: 'Neurologist',
    description: 'Brain, spine, and nervous system conditions.',
    keywords: ['brain', 'headache', 'migraine', 'seizure', 'memory', 'dizzy', 'dizziness', 'tremor', 'numbness', 'neuro'],
  },
  {
    id: 'gynecologist',
    name: 'Gynecologist',
    description: 'Women\u2019s health, pregnancy and reproductive care.',
    keywords: ['pregnancy', 'menstrual', 'period', 'women', 'reproductive', 'pcos', 'gynecology', 'womb', 'uterus'],
  },
];

export const getSpecializationById = (id) => specializations.find((s) => s.id === id);

export const getAllSpecializationNames = () => specializations.map((s) => s.name);

export const getSpecializationByKeyword = (text) => {
  const input = text.toLowerCase();
  let best = null;
  let bestScore = 0;
  for (const spec of specializations) {
    let score = 0;
    for (const kw of spec.keywords) {
      if (input.includes(kw)) score += kw.length > 6 ? 2 : 1;
    }
    if (score > bestScore) {
      bestScore = score;
      best = spec;
    }
  }
  return best || specializations[0];
};
