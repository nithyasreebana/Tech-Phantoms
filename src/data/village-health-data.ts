
export interface SymptomCounts {
  fever: number;
  diarrhea: number;
  vomiting: number;
  skinIssues: number;
  respiratory: number;
}

export interface WaterQuality {
  unsafeSources: number;
  contaminationType: 'None' | 'Bacterial' | 'Chemical' | 'Viral';
  action: string;
}

export interface AshaWorker {
  name: string;
  lastVisit: string;
  casesReported: number;
  contact: string;
}

export interface VillageHealthData {
  id: string;
  name: string;
  district: string;
  population: number;
  households: number;
  waterSources: string[];
  riskLevel: 'Low' | 'Moderate' | 'High' | 'Critical';
  riskScore: number;
  symptoms: SymptomCounts;
  waterQuality: WaterQuality;
  earlyWarning: {
    alert: string;
    severity: 'Low' | 'Medium' | 'High' | 'Critical';
  } | null;
  ashaWorker: AshaWorker;
  recommendedActions: string[];
  lastUpdated: string;
  trend: 'increasing' | 'decreasing' | 'stable';
}

export const villageHealthDatabase: Record<string, VillageHealthData> = {
  'majuli': {
    id: 'majuli',
    name: 'Majuli',
    district: 'Jorhat', // Example district
    population: 1250,
    households: 240,
    waterSources: ['River', 'Tube Well'],
    riskLevel: 'Critical',
    riskScore: 85,
    symptoms: {
      fever: 45,
      diarrhea: 30,
      vomiting: 12,
      skinIssues: 8,
      respiratory: 5
    },
    waterQuality: {
      unsafeSources: 2,
      contaminationType: 'Bacterial',
      action: 'Boil water before drinking. Chlorine tablets distributed.'
    },
    earlyWarning: {
      alert: 'High Risk of Cholera Outbreak',
      severity: 'Critical'
    },
    ashaWorker: {
      name: 'Smt. Anjali Devi',
      lastVisit: '2023-10-25',
      casesReported: 15,
      contact: '9876543210'
    },
    recommendedActions: [
      'Immediate medical camp required',
      'Water purification drive',
      'Door-to-door screening for dehydration'
    ],
    lastUpdated: new Date().toISOString(),
    trend: 'increasing'
  },
  'bishnupur': {
    id: 'bishnupur',
    name: 'Bishnupur',
    district: 'Bankura', // Example
    population: 980,
    households: 180,
    waterSources: ['Pond', 'Well'],
    riskLevel: 'Moderate',
    riskScore: 45,
    symptoms: {
      fever: 12,
      diarrhea: 5,
      vomiting: 2,
      skinIssues: 15,
      respiratory: 3
    },
    waterQuality: {
      unsafeSources: 1,
      contaminationType: 'Chemical',
      action: 'Avoid using Pond water for cooking.'
    },
    earlyWarning: {
      alert: 'Rising Skin Infection Cases',
      severity: 'Medium'
    },
    ashaWorker: {
      name: 'Smt. Rita Ghosh',
      lastVisit: '2023-10-26',
      casesReported: 8,
      contact: '9876543211'
    },
    recommendedActions: [
      'Dermatological camp suggested',
      'Water testing for arsenic/fluoride',
      'Hygiene awareness campaign'
    ],
    lastUpdated: new Date().toISOString(),
    trend: 'stable'
  },
  'garmur': {
    id: 'garmur',
    name: 'Garmur',
    district: 'Jorhat',
    population: 850,
    households: 160,
    waterSources: ['Tap Water', 'Well'],
    riskLevel: 'Low',
    riskScore: 12,
    symptoms: {
      fever: 2,
      diarrhea: 1,
      vomiting: 0,
      skinIssues: 1,
      respiratory: 0
    },
    waterQuality: {
      unsafeSources: 0,
      contaminationType: 'None',
      action: 'Maintain current hygiene standards.'
    },
    earlyWarning: null,
    ashaWorker: {
      name: 'Smt. Mina Das',
      lastVisit: '2023-10-27',
      casesReported: 1,
      contact: '9876543212'
    },
    recommendedActions: [
      'Routine observation',
      'Mosquito control measures (preventative)'
    ],
    lastUpdated: new Date().toISOString(),
    trend: 'decreasing'
  },
  'kamalabari': {
    id: 'kamalabari',
    name: 'Kamalabari',
    district: 'Jorhat',
    population: 1500,
    households: 310,
    waterSources: ['River', 'Tap Water'],
    riskLevel: 'High',
    riskScore: 65,
    symptoms: {
      fever: 35,
      diarrhea: 8,
      vomiting: 5,
      skinIssues: 2,
      respiratory: 18
    },
    waterQuality: {
      unsafeSources: 1,
      contaminationType: 'Viral',
      action: 'Isolate symptomatic cases.'
    },
    earlyWarning: {
      alert: 'Viral Fever Spreading',
      severity: 'High'
    },
    ashaWorker: {
      name: 'Smt. Purnima Saikia',
      lastVisit: '2023-10-24',
      casesReported: 22,
      contact: '9876543213'
    },
    recommendedActions: [
      'Fever clinic setup',
      'Fogging and vector control',
      'School health checkup'
    ],
    lastUpdated: new Date().toISOString(),
    trend: 'increasing'
  },
  // Mock data for automatically generated villages in DistrictRiskMap
  ...Array.from({ length: 20 }, (_, i) => {
    const id = `v-${i}`;
    const riskScore = Math.floor(Math.random() * 100);
    let riskLevel: 'Low' | 'Moderate' | 'High' | 'Critical' = 'Low';
    if (riskScore > 80) riskLevel = 'Critical';
    else if (riskScore > 60) riskLevel = 'High';
    else if (riskScore > 40) riskLevel = 'Moderate';

    return {
      id,
      name: `Village Sector ${String.fromCharCode(65 + i)}`,
      district: 'Hyderabad', // Defaulting to Hyderabad for the mock
      population: 500 + Math.floor(Math.random() * 1000),
      households: 100 + Math.floor(Math.random() * 200),
      waterSources: ['Borewell', 'Tank'],
      riskLevel,
      riskScore,
      symptoms: {
        fever: Math.floor(Math.random() * 20),
        diarrhea: Math.floor(Math.random() * 15),
        vomiting: Math.floor(Math.random() * 10),
        skinIssues: Math.floor(Math.random() * 5),
        respiratory: Math.floor(Math.random() * 8)
      },
      waterQuality: {
        unsafeSources: Math.floor(Math.random() * 3),
        contaminationType: Math.random() > 0.7 ? 'Bacterial' : 'None',
        action: Math.random() > 0.7 ? 'Chlorinate water sources' : 'Monitor quality'
      },
      earlyWarning: riskScore > 60 ? {
        alert: riskScore > 80 ? 'Outbreak Imminent' : 'High Risk Area',
        severity: riskScore > 80 ? 'Critical' : 'High'
      } : null,
      ashaWorker: {
        name: `ASHA Worker ${i + 1}`,
        lastVisit: new Date(Date.now() - Math.floor(Math.random() * 7 * 24 * 60 * 60 * 1000)).toISOString().split('T')[0],
        casesReported: Math.floor(Math.random() * 10),
        contact: '9999999999'
      },
      recommendedActions: riskScore > 60 ? ['Deploy Medical Team', 'Check Water Sources'] : ['Routine Checkup'],
      lastUpdated: new Date().toISOString(),
      trend: Math.random() > 0.5 ? 'increasing' : 'stable'
    };
  }).reduce((acc: any, curr) => { acc[curr.id] = curr; return acc; }, {}),

  // Real Mandal data for Hyderabad
  'HIMAYATHNAGAR': {
    id: 'HIMAYATHNAGAR', name: 'Himayathnagar', district: 'HYDERABAD', population: 24500, households: 5200,
    waterSources: ['Municipal Tap', 'Tanker'], riskLevel: 'Moderate', riskScore: 48,
    symptoms: { fever: 124, diarrhea: 45, vomiting: 22, skinIssues: 12, respiratory: 34 },
    waterQuality: { unsafeSources: 4, contaminationType: 'Bacterial', action: 'Clean water tanks' },
    earlyWarning: null, ashaWorker: { name: 'K. Lakshmi', lastVisit: '2023-11-01', casesReported: 12, contact: '9000011111' },
    recommendedActions: ['Water tank sanitization drive'], lastUpdated: new Date().toISOString(), trend: 'stable'
  },
  'SECUNDERABAD': {
    id: 'SECUNDERABAD', name: 'Secunderabad', district: 'HYDERABAD', population: 45000, households: 9800,
    waterSources: ['Municipal Tap'], riskLevel: 'High', riskScore: 72,
    symptoms: { fever: 312, diarrhea: 110, vomiting: 54, skinIssues: 28, respiratory: 67 },
    waterQuality: { unsafeSources: 12, contaminationType: 'Chemical', action: 'Test industrial runoff' },
    earlyWarning: { alert: 'High Contamination Risk', severity: 'High' },
    ashaWorker: { name: 'M. Sridevi', lastVisit: '2023-11-02', casesReported: 45, contact: '9000022222' },
    recommendedActions: ['Industrial zone inspection', 'Health checkup camp'], lastUpdated: new Date().toISOString(), trend: 'increasing'
  },
  'AMBERPET': {
    id: 'AMBERPET', name: 'Amberpet', district: 'HYDERABAD', population: 32000, households: 6500,
    waterSources: ['Municipal Tap'], riskLevel: 'Low', riskScore: 24,
    symptoms: { fever: 45, diarrhea: 12, vomiting: 5, skinIssues: 2, respiratory: 18 },
    waterQuality: { unsafeSources: 0, contaminationType: 'None', action: 'Routine monitoring' },
    earlyWarning: null, ashaWorker: { name: 'T. Swapna', lastVisit: '2023-11-03', casesReported: 4, contact: '9000033333' },
    recommendedActions: ['Routine hygiene awareness'], lastUpdated: new Date().toISOString(), trend: 'decreasing'
  },
  // Nalgonda Mandals
  'ALAIR': {
    id: 'ALAIR', name: 'Alair', district: 'NALGONDA', population: 18500, households: 3800,
    waterSources: ['Borewell', 'Tank'], riskLevel: 'High', riskScore: 78,
    symptoms: { fever: 145, diarrhea: 67, vomiting: 34, skinIssues: 12, respiratory: 25 },
    waterQuality: { unsafeSources: 3, contaminationType: 'Bacterial', action: 'Borewell chlorination required' },
    earlyWarning: { alert: 'Increasing Water-borne cases', severity: 'High' },
    ashaWorker: { name: 'P. Aruna', lastVisit: '2023-11-04', casesReported: 28, contact: '9100011111' },
    recommendedActions: ['Emergency water testing', 'Chlorination drive'], lastUpdated: new Date().toISOString(), trend: 'increasing'
  },
  'ANUMULA': {
    id: 'ANUMULA', name: 'Anumula', district: 'NALGONDA', population: 22000, households: 4500,
    waterSources: ['River Inlet', 'Borewell'], riskLevel: 'Critical', riskScore: 92,
    symptoms: { fever: 210, diarrhea: 124, vomiting: 56, skinIssues: 18, respiratory: 12 },
    waterQuality: { unsafeSources: 5, contaminationType: 'Viral', action: 'Hepatitis outbreak warning issued' },
    earlyWarning: { alert: 'Critical Outbreak Risk', severity: 'Critical' },
    ashaWorker: { name: 'G. Saritha', lastVisit: '2023-11-05', casesReported: 62, contact: '9100022222' },
    recommendedActions: ['Deploy rapid response team', 'Mass immunization', 'Water safety alert'], lastUpdated: new Date().toISOString(), trend: 'increasing'
  },
  'BHONGIR': {
    id: 'BHONGIR', name: 'Bhongir', district: 'NALGONDA', population: 35000, households: 7200,
    waterSources: ['Municipal Supply', 'Well'], riskLevel: 'Moderate', riskScore: 54,
    symptoms: { fever: 88, diarrhea: 32, vomiting: 15, skinIssues: 45, respiratory: 22 },
    waterQuality: { unsafeSources: 2, contaminationType: 'Chemical', action: 'Monitor fluoride levels' },
    earlyWarning: null, ashaWorker: { name: 'V. Ramanamma', lastVisit: '2023-11-06', casesReported: 15, contact: '9100033333' },
    recommendedActions: ['Fluoride testing in wells'], lastUpdated: new Date().toISOString(), trend: 'stable'
  },
  'ATMAKUR (M)': {
    id: 'ATMAKUR (M)', name: 'Atmakur (M)', district: 'NALGONDA', population: 15000, households: 3100,
    waterSources: ['Borewell'], riskLevel: 'Low', riskScore: 28,
    symptoms: { fever: 34, diarrhea: 12, vomiting: 4, skinIssues: 8, respiratory: 15 },
    waterQuality: { unsafeSources: 1, contaminationType: 'None', action: 'Routine monitoring' },
    earlyWarning: null, ashaWorker: { name: 'K. Kavitha', lastVisit: '2023-11-07', casesReported: 5, contact: '9100044444' },
    recommendedActions: ['Routine health screening'], lastUpdated: new Date().toISOString(), trend: 'stable'
  },
  'VALIGONDA': {
    id: 'VALIGONDA', name: 'Valigonda', district: 'NALGONDA', population: 19000, households: 4200,
    waterSources: ['River', 'Well'], riskLevel: 'High', riskScore: 68,
    symptoms: { fever: 112, diarrhea: 48, vomiting: 25, skinIssues: 15, respiratory: 30 },
    waterQuality: { unsafeSources: 3, contaminationType: 'Bacterial', action: 'River water treatment recommended' },
    earlyWarning: { alert: 'Bacterial Contamination Detected', severity: 'High' },
    ashaWorker: { name: 'S. Rajani', lastVisit: '2023-11-08', casesReported: 22, contact: '9100055555' },
    recommendedActions: ['Water purification tablets distribution'], lastUpdated: new Date().toISOString(), trend: 'increasing'
  }
};

export const generateMockHealthData = (id: string, name: string, district: string): VillageHealthData => {
  const riskScore = 20 + Math.floor(Math.random() * 60);
  let riskLevel: 'Low' | 'Moderate' | 'High' | 'Critical' = 'Low';
  if (riskScore > 80) riskLevel = 'Critical';
  else if (riskScore > 60) riskLevel = 'High';
  else if (riskScore > 40) riskLevel = 'Moderate';

  return {
    id,
    name,
    district,
    population: 15000 + Math.floor(Math.random() * 10000),
    households: 3000 + Math.floor(Math.random() * 2000),
    waterSources: ['Borewell', 'Local Supply'],
    riskLevel,
    riskScore,
    symptoms: {
      fever: 10 + Math.floor(Math.random() * 40),
      diarrhea: 5 + Math.floor(Math.random() * 20),
      vomiting: 2 + Math.floor(Math.random() * 10),
      skinIssues: 2 + Math.floor(Math.random() * 15),
      respiratory: 5 + Math.floor(Math.random() * 25)
    },
    waterQuality: {
      unsafeSources: Math.floor(Math.random() * 4),
      contaminationType: Math.random() > 0.8 ? 'Bacterial' : 'None',
      action: 'Routine monitoring'
    },
    earlyWarning: riskScore > 70 ? {
      alert: 'Increased risk of illness',
      severity: riskScore > 85 ? 'Critical' : 'High'
    } : null,
    ashaWorker: {
      name: 'P. Kavitha (Area In-charge)',
      lastVisit: new Date().toISOString().split('T')[0],
      casesReported: 5 + Math.floor(Math.random() * 10),
      contact: '91000' + Math.floor(100000 + Math.random() * 899999)
    },
    recommendedActions: ['Health camp scheduled', 'Water quality check'],
    lastUpdated: new Date().toISOString(),
    trend: riskScore > 50 ? 'increasing' : 'stable'
  };
};

export const getVillageHealth = (id: string, name?: string, district?: string): VillageHealthData => {
  if (villageHealthDatabase[id]) return villageHealthDatabase[id];
  return generateMockHealthData(id, name || id, district || 'NALGONDA');
};

export const getRiskBgColor = (level: string) => {
  switch (level) {
    case 'Critical': return '#fef2f2'; // red-50
    case 'High': return '#fff7ed';     // orange-50
    case 'Moderate': return '#fefce8'; // yellow-50
    case 'Low': return '#f0fdf4';      // green-50
    default: return '#f8fafc';         // slate-50
  }
};

export const getRiskBorderColor = (level: string) => {
  switch (level) {
    case 'Critical': return '#ef4444'; // red-500
    case 'High': return '#f97316';     // orange-500
    case 'Moderate': return '#eab308'; // yellow-500
    case 'Low': return '#22c55e';      // green-500
    default: return '#94a3b8';         // slate-400
  }
};
