// District boundary GeoJSON data for Telangana districts
// Centered on Hyderabad (17.385, 78.4867)

export interface DistrictAnalytics {
    districtName: string;
    totalCases: number;
    activeCases: number;
    recovered: number;
    waterContaminationAlerts: number;
    riskScore: number;
    lastUpdated: string;
}

import districtsJson from './telangana/districts.json';

// Enhanced mapping for all 33 districts
export const districtAnalyticsData: Record<string, DistrictAnalytics> = {
    'HYDERABAD': {
        districtName: 'HYDERABAD',
        totalCases: 1245,
        activeCases: 187,
        recovered: 1032,
        waterContaminationAlerts: 4,
        riskScore: 62,
        lastUpdated: new Date().toISOString(),
    },
    'RANGAREDDY': {
        districtName: 'RANGAREDDY',
        totalCases: 876,
        activeCases: 134,
        recovered: 721,
        waterContaminationAlerts: 6,
        riskScore: 71,
        lastUpdated: new Date().toISOString(),
    },
    'MEDCHAL_MALKAJGIRI': {
        districtName: 'MEDCHAL_MALKAJGIRI',
        totalCases: 654,
        activeCases: 98,
        recovered: 542,
        waterContaminationAlerts: 3,
        riskScore: 58,
        lastUpdated: new Date().toISOString(),
    },
    'WARANGAL': {
        districtName: 'WARANGAL',
        totalCases: 423,
        activeCases: 67,
        recovered: 342,
        waterContaminationAlerts: 8,
        riskScore: 82,
        lastUpdated: new Date().toISOString(),
    },
    'KARIMNAGAR': {
        districtName: 'KARIMNAGAR',
        totalCases: 312,
        activeCases: 45,
        recovered: 258,
        waterContaminationAlerts: 5,
        riskScore: 55,
        lastUpdated: new Date().toISOString(),
    },
    'KHAMMAM': {
        districtName: 'KHAMMAM',
        totalCases: 287,
        activeCases: 38,
        recovered: 241,
        waterContaminationAlerts: 7,
        riskScore: 74,
        lastUpdated: new Date().toISOString(),
    },
    'NIZAMABAD': {
        districtName: 'NIZAMABAD',
        totalCases: 198,
        activeCases: 29,
        recovered: 163,
        waterContaminationAlerts: 2,
        riskScore: 41,
        lastUpdated: new Date().toISOString(),
    },
    'NALGONDA': {
        districtName: 'NALGONDA',
        totalCases: 356,
        activeCases: 52,
        recovered: 294,
        waterContaminationAlerts: 9,
        riskScore: 78,
        lastUpdated: new Date().toISOString(),
    },
    'ADILABAD': {
        districtName: 'ADILABAD',
        totalCases: 145,
        activeCases: 18,
        recovered: 122,
        waterContaminationAlerts: 3,
        riskScore: 38,
        lastUpdated: new Date().toISOString(),
    },
    'MAHABUBNAGAR': {
        districtName: 'MAHABUBNAGAR',
        totalCases: 278,
        activeCases: 41,
        recovered: 229,
        waterContaminationAlerts: 6,
        riskScore: 67,
        lastUpdated: new Date().toISOString(),
    },
    'BHADRADRI KOTHAGUDEM': {
        districtName: 'BHADRADRI KOTHAGUDEM',
        totalCases: 310, activeCases: 40, recovered: 270, waterContaminationAlerts: 4, riskScore: 52, lastUpdated: new Date().toISOString()
    },
    'JAGTIAL': {
        districtName: 'JAGTIAL',
        totalCases: 215, activeCases: 32, recovered: 183, waterContaminationAlerts: 2, riskScore: 45, lastUpdated: new Date().toISOString()
    },
    'JANGAON': {
        districtName: 'JANGAON',
        totalCases: 180, activeCases: 25, recovered: 155, waterContaminationAlerts: 3, riskScore: 48, lastUpdated: new Date().toISOString()
    },
    'JAYASHANKAR BHUPALPALLY': {
        districtName: 'JAYASHANKAR BHUPALPALLY',
        totalCases: 140, activeCases: 15, recovered: 125, waterContaminationAlerts: 5, riskScore: 55, lastUpdated: new Date().toISOString()
    },
    'JOGULAMBA GADWAL': {
        districtName: 'JOGULAMBA GADWAL',
        totalCases: 220, activeCases: 28, recovered: 192, waterContaminationAlerts: 4, riskScore: 50, lastUpdated: new Date().toISOString()
    },
    'KAMAREDDY': {
        districtName: 'KAMAREDDY',
        totalCases: 195, activeCases: 24, recovered: 171, waterContaminationAlerts: 3, riskScore: 44, lastUpdated: new Date().toISOString()
    },
    'KOMARAM BHEEM ASIFABAD': {
        districtName: 'KOMARAM BHEEM ASIFABAD',
        totalCases: 120, activeCases: 12, recovered: 108, waterContaminationAlerts: 1, riskScore: 35, lastUpdated: new Date().toISOString()
    },
    'MAHABUBABAD': {
        districtName: 'MAHABUBABAD',
        totalCases: 205, activeCases: 30, recovered: 175, waterContaminationAlerts: 2, riskScore: 42, lastUpdated: new Date().toISOString()
    },
    'MANCHERIAL': {
        districtName: 'MANCHERIAL',
        totalCases: 240, activeCases: 35, recovered: 205, waterContaminationAlerts: 3, riskScore: 47, lastUpdated: new Date().toISOString()
    },
    'MEDAK': {
        districtName: 'MEDAK',
        totalCases: 230, activeCases: 33, recovered: 197, waterContaminationAlerts: 4, riskScore: 49, lastUpdated: new Date().toISOString()
    },
    'MULUGU': {
        districtName: 'MULUGU',
        totalCases: 110, activeCases: 10, recovered: 100, waterContaminationAlerts: 2, riskScore: 32, lastUpdated: new Date().toISOString()
    },
    'NAGARKURNOOL': {
        districtName: 'NAGARKURNOOL',
        totalCases: 210, activeCases: 29, recovered: 181, waterContaminationAlerts: 5, riskScore: 51, lastUpdated: new Date().toISOString()
    },
    'NARAYANPET': {
        districtName: 'NARAYANPET',
        totalCases: 165, activeCases: 22, recovered: 143, waterContaminationAlerts: 3, riskScore: 46, lastUpdated: new Date().toISOString()
    },
    'NIRMAL': {
        districtName: 'NIRMAL',
        totalCases: 190, activeCases: 26, recovered: 164, waterContaminationAlerts: 2, riskScore: 43, lastUpdated: new Date().toISOString()
    },
    'PEDDAPALLI': {
        districtName: 'PEDDAPALLI',
        totalCases: 225, activeCases: 31, recovered: 194, waterContaminationAlerts: 4, riskScore: 48, lastUpdated: new Date().toISOString()
    },
    'RAJANNA SIRCILLA': {
        districtName: 'RAJANNA SIRCILLA',
        totalCases: 185, activeCases: 25, recovered: 160, waterContaminationAlerts: 3, riskScore: 45, lastUpdated: new Date().toISOString()
    },
    'SANGAREDDY': {
        districtName: 'SANGAREDDY',
        totalCases: 540, activeCases: 75, recovered: 465, waterContaminationAlerts: 5, riskScore: 56, lastUpdated: new Date().toISOString()
    },
    'SIDDIPET': {
        districtName: 'SIDDIPET',
        totalCases: 420, activeCases: 60, recovered: 360, waterContaminationAlerts: 2, riskScore: 41, lastUpdated: new Date().toISOString()
    },
    'SURYAPET': {
        districtName: 'SURYAPET',
        totalCases: 340, activeCases: 48, recovered: 292, waterContaminationAlerts: 6, riskScore: 54, lastUpdated: new Date().toISOString()
    },
    'VIKARABAD': {
        districtName: 'VIKARABAD',
        totalCases: 250, activeCases: 38, recovered: 212, waterContaminationAlerts: 5, riskScore: 53, lastUpdated: new Date().toISOString()
    },
    'WANAPARTHY': {
        districtName: 'WANAPARTHY',
        totalCases: 195, activeCases: 27, recovered: 168, waterContaminationAlerts: 2, riskScore: 40, lastUpdated: new Date().toISOString()
    },
    'WARANGAL RURAL': {
        districtName: 'WARANGAL RURAL',
        totalCases: 220, activeCases: 34, recovered: 186, waterContaminationAlerts: 4, riskScore: 50, lastUpdated: new Date().toISOString()
    },
    'YADADRI BHUVANAGIRI': {
        districtName: 'YADADRI BHUVANAGIRI',
        totalCases: 280, activeCases: 42, recovered: 238, waterContaminationAlerts: 3, riskScore: 47, lastUpdated: new Date().toISOString()
    },
};

// Export district boundaries with mapped properties for compatibility
export const districtBoundaries: GeoJSON.FeatureCollection = {
    ...districtsJson,
    features: districtsJson.features.map((feature: any) => ({
        ...feature,
        properties: {
            ...feature.properties,
            DISTRICT: feature.properties.D_N, // Map D_N to DISTRICT for compatibility
            CODE: feature.properties.D_C,
            STATE: 'TELANGANA'
        }
    }))
} as any;


export function getRiskColor(score: number): string {
    if (score > 80) return '#e31a1c';
    if (score > 60) return '#fd8d3c';
    if (score > 40) return '#feb24c';
    return '#31a354';
}

export function getRiskLabel(score: number): string {
    if (score > 80) return 'Critical';
    if (score > 60) return 'High';
    if (score > 40) return 'Moderate';
    return 'Low';
}
