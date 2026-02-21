
import { ClinicalCase, MedicalAdvisory } from '../types/clinical-types';

export const mockClinicalCases: ClinicalCase[] = [
    {
        id: 'case-101',
        ashaId: 'user-5',
        ashaName: 'Lakshmi Devi',
        village: 'Majuli Central',
        ward: 'Ward 4',
        symptomCluster: [
            { symptom: 'High Fever', count: 12, percentage: 85, severity: 'high', trend7d: 'rising' },
            { symptom: 'Dehydration', count: 4, percentage: 28, severity: 'high', trend7d: 'rising' },
            { symptom: 'Skin Rash', count: 2, percentage: 14, severity: 'moderate', trend7d: 'stable' },
            { symptom: 'Body Ache', count: 9, percentage: 64, severity: 'moderate', trend7d: 'rising' },
        ],
        totalPatients: 14,
        ageDistribution: { '0-5': 2, '6-18': 4, '19-60': 6, '60+': 2 },
        genderDistribution: { male: 6, female: 8, other: 0 },
        durationDays: 4,
        severityScore: 78,
        priority: 'high',
        status: 'pending',
        reportedAt: new Date(Date.now() - 86400000).toISOString(),
        location: { lat: 26.95, lng: 94.15 },
        outbreakProbability: 82,
        environmentalFactors: {
            rainfall: 'high',
            season: 'Post-Monsoon',
            waterSource: 'Open Well (Contamination Risk)',
            sanitationScore: 45,
        },
        aiInsights: 'Cluster shows 85% high fever pattern with rising dehydration. Stagnant water + post-monsoon season creates ideal vector breeding. High probability of Dengue/Viral outbreak. Immediate intervention recommended.',
        linkedReportIds: ['RPT-401', 'RPT-403', 'RPT-407'],
    },
    {
        id: 'case-102',
        ashaId: 'user-9',
        ashaName: 'Meera Das',
        village: 'Sector 7',
        ward: 'Ward 2',
        symptomCluster: [
            { symptom: 'Persistent Cough', count: 25, percentage: 92, severity: 'moderate', trend7d: 'rising' },
            { symptom: 'Mild Fever', count: 8, percentage: 32, severity: 'low', trend7d: 'stable' },
            { symptom: 'Breathlessness', count: 3, percentage: 11, severity: 'high', trend7d: 'rising' },
        ],
        totalPatients: 27,
        ageDistribution: { '0-5': 12, '6-18': 10, '19-60': 5, '60+': 0 },
        genderDistribution: { male: 15, female: 12, other: 0 },
        durationDays: 7,
        severityScore: 45,
        priority: 'medium',
        status: 'under_review',
        reportedAt: new Date(Date.now() - 172800000).toISOString(),
        outbreakProbability: 38,
        environmentalFactors: {
            rainfall: 'low',
            season: 'Winter',
            waterSource: 'Piped Water (Safe)',
            sanitationScore: 72,
        },
        aiInsights: 'Seasonal respiratory spike detected. Mostly affecting children < 12. Viral origin likely. Monitor for escalation.',
        linkedReportIds: ['RPT-412'],
    },
    {
        id: 'case-103',
        ashaId: 'user-5',
        ashaName: 'Lakshmi Devi',
        village: 'Kothapeta',
        ward: 'Ward 1',
        symptomCluster: [
            { symptom: 'Diarrhea', count: 18, percentage: 90, severity: 'high', trend7d: 'rising' },
            { symptom: 'Vomiting', count: 14, percentage: 70, severity: 'high', trend7d: 'rising' },
            { symptom: 'Stomach Cramps', count: 10, percentage: 50, severity: 'moderate', trend7d: 'stable' },
            { symptom: 'Mild Fever', count: 6, percentage: 30, severity: 'low', trend7d: 'stable' },
        ],
        totalPatients: 20,
        ageDistribution: { '0-5': 5, '6-18': 7, '19-60': 6, '60+': 2 },
        genderDistribution: { male: 9, female: 11, other: 0 },
        durationDays: 2,
        severityScore: 88,
        priority: 'critical',
        status: 'pending',
        reportedAt: new Date(Date.now() - 21600000).toISOString(), // 6 hours ago
        location: { lat: 26.92, lng: 94.18 },
        outbreakProbability: 91,
        environmentalFactors: {
            rainfall: 'high',
            season: 'Post-Monsoon',
            waterSource: 'River Water (High Risk)',
            sanitationScore: 28,
        },
        aiInsights: 'URGENT: 90% diarrhea with 70% vomiting indicates acute waterborne outbreak. Water source contamination suspected. Matches Cholera/Gastroenteritis pattern. Immediate response needed.',
        linkedReportIds: ['RPT-420', 'RPT-421', 'RPT-422'],
    },
    {
        id: 'case-104',
        ashaId: 'user-12',
        ashaName: 'Priya Kumari',
        village: 'Nilpur',
        ward: 'Ward 6',
        symptomCluster: [
            { symptom: 'Headache', count: 8, percentage: 53, severity: 'low', trend7d: 'stable' },
            { symptom: 'Mild Cold', count: 12, percentage: 80, severity: 'low', trend7d: 'declining' },
            { symptom: 'Body Ache', count: 5, percentage: 33, severity: 'low', trend7d: 'stable' },
        ],
        totalPatients: 15,
        ageDistribution: { '0-5': 1, '6-18': 3, '19-60': 8, '60+': 3 },
        genderDistribution: { male: 7, female: 8, other: 0 },
        durationDays: 3,
        severityScore: 22,
        priority: 'low',
        status: 'advisory_issued',
        reportedAt: new Date(Date.now() - 259200000).toISOString(),
        outbreakProbability: 8,
        environmentalFactors: {
            rainfall: 'low',
            season: 'Winter',
            waterSource: 'Borewell (Safe)',
            sanitationScore: 80,
        },
        aiInsights: 'Routine seasonal cold. No outbreak pattern detected. Standard precautions sufficient.',
        linkedReportIds: ['RPT-415'],
    },
];

export const mockMedicalAdvisories: MedicalAdvisory[] = [
    {
        id: 'adv-201',
        caseId: 'case-101',
        doctorId: 'doc-001',
        doctorName: 'Dr. Ramesh Kumar',
        phcName: 'Majuli Block PHC',
        severity: 'orange',
        identifiedDisease: 'Suspected Dengue Outbreak',
        summary: 'A significant spike in high fever cases with dehydration indicates a Dengue-like viral pattern. Immediate community precautions required.',
        immediateAction: 'All households must eliminate stagnant water immediately. High-fever patients to be referred to PHC within 24 hours.',
        recommendedMedicalSteps: [
            'Increase hydration using ORS',
            'Paracetamol only for fever (Avoid Ibuprofen/Aspirin)',
            'Monitor for warning signs like bleeding or severe abdominal pain',
            'Platelet monitoring for confirmed cases',
        ],
        preventiveMeasures: [
            'Empty all stagnant water containers',
            'Use mosquito nets even during daytime',
            'Wear full-sleeve clothing',
            'Apply mosquito repellent cream',
        ],
        householdGuidelines: [
            'Check for larvae in flower pots and coolers',
            'Report any fresh fever cases to ASHA immediately',
            'Keep patients hydrated with ORS, coconut water',
            'Do not self-medicate with antibiotics',
        ],
        whenToVisitPhc: 'If high fever persists >3 days, any sign of bleeding, severe abdominal pain, persistent vomiting, or excessive fatigue',
        durationOfPrecaution: '14 Days',
        followUpInDays: 3,
        issuedAt: new Date(Date.now() - 3600000).toISOString(),
        isApproved: true,
        sentToAsha: true,
        ashaAcknowledgedAt: new Date(Date.now() - 1800000).toISOString(),
        communityAlertSentAt: new Date(Date.now() - 900000).toISOString(),
        communityDeliveryRate: 89,
        communityResponseRate: 62,
        followUpStatus: 'pending',
        traceId: 'RPT-401 → case-101 → adv-201 → CA-501',
    },
    {
        id: 'adv-202',
        caseId: 'case-104',
        doctorId: 'doc-001',
        doctorName: 'Dr. Ramesh Kumar',
        phcName: 'Majuli Block PHC',
        severity: 'green',
        identifiedDisease: 'Seasonal Common Cold',
        summary: 'Routine winter cold cases. No outbreak indicators. Standard home care is sufficient.',
        immediateAction: 'Rest, warm fluids, and standard cold medication. No PHC referral needed unless symptoms worsen.',
        recommendedMedicalSteps: [
            'Rest and warm fluids',
            'Paracetamol for body ache',
            'Steam inhalation for nasal congestion',
        ],
        preventiveMeasures: [
            'Wash hands frequently',
            'Cover mouth while coughing',
            'Stay warm during cold hours',
        ],
        householdGuidelines: [
            'Ensure warm clothing for elderly and children',
            'Prepare warm soups and drinks',
        ],
        whenToVisitPhc: 'Only if fever exceeds 102°F or symptoms persist beyond 5 days',
        durationOfPrecaution: '5 Days',
        followUpInDays: 7,
        issuedAt: new Date(Date.now() - 86400000).toISOString(),
        isApproved: true,
        sentToAsha: true,
        ashaAcknowledgedAt: new Date(Date.now() - 72000000).toISOString(),
        communityAlertSentAt: new Date(Date.now() - 64800000).toISOString(),
        communityDeliveryRate: 95,
        communityResponseRate: 78,
        followUpStatus: 'improvement',
        traceId: 'RPT-415 → case-104 → adv-202 → CA-502',
    },
];

// Disease similarity database for AI matching
export const diseasePatternsDB = [
    { disease: 'Dengue', symptoms: ['High Fever', 'Body Ache', 'Skin Rash', 'Dehydration', 'Bleeding'], seasonality: 'Monsoon/Post-Monsoon', vector: 'Aedes mosquito' },
    { disease: 'Malaria', symptoms: ['High Fever', 'Chills', 'Sweating', 'Body Ache', 'Headache'], seasonality: 'Monsoon', vector: 'Anopheles mosquito' },
    { disease: 'Cholera', symptoms: ['Diarrhea', 'Vomiting', 'Dehydration', 'Stomach Cramps'], seasonality: 'Post-Monsoon', vector: 'Contaminated Water' },
    { disease: 'Gastroenteritis', symptoms: ['Diarrhea', 'Vomiting', 'Mild Fever', 'Stomach Cramps'], seasonality: 'All', vector: 'Contaminated Food/Water' },
    { disease: 'Influenza', symptoms: ['Persistent Cough', 'Mild Fever', 'Body Ache', 'Headache'], seasonality: 'Winter', vector: 'Airborne' },
    { disease: 'Typhoid', symptoms: ['High Fever', 'Stomach Cramps', 'Headache', 'Diarrhea'], seasonality: 'Monsoon', vector: 'Contaminated Water/Food' },
];

export interface IndividualReport {
    id: string;
    caseId: string;
    patientName: string;
    age: number;
    gender: 'M' | 'F' | 'O';
    symptoms: string[];
    severity: 'low' | 'moderate' | 'high' | 'critical';
    daysSinceOnset: number;
    reportedAt: string;
    status: 'pending' | 'reviewed' | 'action_taken';
}

export const mockIndividualReports: IndividualReport[] = [
    // Reports for case-101 (High Fever Cluster)
    { id: 'RPT-401', caseId: 'case-101', patientName: 'Rohan Sharma', age: 45, gender: 'M', symptoms: ['High Fever', 'Body Ache'], severity: 'high', daysSinceOnset: 3, reportedAt: new Date(Date.now() - 86400000).toISOString(), status: 'pending' },
    { id: 'RPT-403', caseId: 'case-101', patientName: 'Priya Das', age: 32, gender: 'F', symptoms: ['High Fever', 'Dehydration'], severity: 'moderate', daysSinceOnset: 2, reportedAt: new Date(Date.now() - 82000000).toISOString(), status: 'pending' },
    { id: 'RPT-407', caseId: 'case-101', patientName: 'Amit Verma', age: 12, gender: 'M', symptoms: ['High Fever', 'Skin Rash'], severity: 'high', daysSinceOnset: 4, reportedAt: new Date(Date.now() - 80000000).toISOString(), status: 'action_taken' },

    // Reports for case-103 (Diarrhea Cluster)
    { id: 'RPT-420', caseId: 'case-103', patientName: 'Suresh Reddy', age: 5, gender: 'M', symptoms: ['Diarrhea', 'Vomiting'], severity: 'critical', daysSinceOnset: 1, reportedAt: new Date(Date.now() - 20000000).toISOString(), status: 'pending' },
    { id: 'RPT-421', caseId: 'case-103', patientName: 'Meena Kumari', age: 28, gender: 'F', symptoms: ['Stomach Cramps', 'Mild Fever'], severity: 'moderate', daysSinceOnset: 2, reportedAt: new Date(Date.now() - 18000000).toISOString(), status: 'pending' },
    { id: 'RPT-422', caseId: 'case-103', patientName: 'Rahul Singh', age: 62, gender: 'M', symptoms: ['Diarrhea', 'Severe Dehydration'], severity: 'critical', daysSinceOnset: 1, reportedAt: new Date(Date.now() - 15000000).toISOString(), status: 'pending' },
];
