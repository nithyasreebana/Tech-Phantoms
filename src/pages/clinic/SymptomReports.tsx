import React, { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import DoctorLayout from '../../components/layout/DoctorLayout';
import { mockClinicalCases, mockIndividualReports, diseasePatternsDB, IndividualReport } from '../../mocks/clinical-mock-data';
import { ClinicalCase } from '../../types/clinical-types';

export default function SymptomReports() {
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();
    const initialFilter = searchParams.get('filter') as 'all' | 'pending' | 'critical' || 'all';

    const [selectedCase, setSelectedCase] = useState<ClinicalCase | null>(null);
    const [caseFilter, setCaseFilter] = useState<'all' | 'pending' | 'critical'>(initialFilter);
    const [searchTerm, setSearchTerm] = useState('');

    // Modal State
    const [isAdvisoryModalOpen, setIsAdvisoryModalOpen] = useState(false);
    const [selectedPatient, setSelectedPatient] = useState<IndividualReport | null>(null);
    const [advisoryNote, setAdvisoryNote] = useState('');

    const filteredCases = mockClinicalCases.filter(c => {
        const matchesFilter =
            caseFilter === 'pending' ? c.status === 'pending' :
                caseFilter === 'critical' ? (c.priority === 'critical' || c.priority === 'high') :
                    true;

        const matchesSearch =
            c.village.toLowerCase().includes(searchTerm.toLowerCase()) ||
            c.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
            c.ashaName.toLowerCase().includes(searchTerm.toLowerCase());

        return matchesFilter && matchesSearch;
    });

    const individualReports = selectedCase
        ? mockIndividualReports.filter(r => r.caseId === selectedCase.id)
        : [];

    const getSeverityColor = (level: string) => {
        switch (level) {
            case 'red': case 'critical': return { bg: 'bg-red-50', text: 'text-red-700', border: 'border-red-200', dot: 'bg-red-500' };
            case 'orange': case 'high': return { bg: 'bg-orange-50', text: 'text-orange-700', border: 'border-orange-200', dot: 'bg-orange-500' };
            case 'yellow': case 'medium': return { bg: 'bg-amber-50', text: 'text-amber-700', border: 'border-amber-200', dot: 'bg-amber-500' };
            default: return { bg: 'bg-emerald-50', text: 'text-emerald-700', border: 'border-emerald-200', dot: 'bg-emerald-500' };
        }
    };

    const getMatchingDiseases = (c: ClinicalCase) => {
        const caseSymptoms = c.symptomCluster.map(s => s.symptom);
        return diseasePatternsDB.map(d => {
            const matchCount = d.symptoms.filter(s => caseSymptoms.includes(s)).length;
            const matchPct = Math.round((matchCount / d.symptoms.length) * 100);
            return { ...d, matchPct };
        }).filter(d => d.matchPct > 0).sort((a, b) => b.matchPct - a.matchPct);
    };

    const handleOpenAdvisory = (patient: IndividualReport) => {
        setSelectedPatient(patient);
        setAdvisoryNote('');
        setIsAdvisoryModalOpen(true);
    };

    const handleSubmitAdvisory = () => {
        if (!selectedPatient) return;
        // logic to send advisory
        alert(`Advisory sent for patient: ${selectedPatient.patientName} to ASHA ${selectedCase?.ashaName}`);
        setIsAdvisoryModalOpen(false);
        setSelectedPatient(null);
    };

    return (
        <DoctorLayout title="Symptom Reports Review">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-[calc(100vh-140px)]">

                {/* Left Sidebar: ASHA Reports List */}
                <div className="lg:col-span-4 xl:col-span-3 flex flex-col h-full bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                    <div className="p-4 border-b border-slate-100 flex flex-col gap-3">
                        <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest pl-1">ASHA Reports</h3>
                        <div className="relative">
                            <i className="ri-search-line absolute left-3 top-2.5 text-slate-400"></i>
                            <input
                                type="text"
                                placeholder="Search village, ID..."
                                className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 transition-all placeholder:text-slate-400"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </div>
                        <div className="flex bg-slate-100 p-1 rounded-lg">
                            {(['all', 'pending', 'critical'] as const).map(f => (
                                <button key={f} onClick={() => setCaseFilter(f)}
                                    className={`flex-1 px-2 py-1.5 text-[10px] font-bold rounded-md transition-all capitalize ${caseFilter === f ? 'bg-white text-teal-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}>
                                    {f}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="flex-1 overflow-y-auto divide-y divide-slate-50">
                        {filteredCases.map(c => {
                            const sc = getSeverityColor(c.priority);
                            return (
                                <div key={c.id} onClick={() => setSelectedCase(c)}
                                    className={`p-4 cursor-pointer transition-all hover:bg-slate-50 relative group ${selectedCase?.id === c.id ? 'bg-teal-50/50' : ''}`}>
                                    {selectedCase?.id === c.id && <div className="absolute left-0 top-0 bottom-0 w-1 bg-teal-600"></div>}
                                    <div className="flex justify-between items-start mb-1.5">
                                        <span className="text-[10px] font-mono text-slate-400 group-hover:text-teal-600 transition-colors">{c.id}</span>
                                        <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold uppercase ${sc.bg} ${sc.text}`}>
                                            {c.priority}
                                        </span>
                                    </div>
                                    <h4 className={`font-bold text-sm ${selectedCase?.id === c.id ? 'text-teal-900' : 'text-slate-900'}`}>{c.village}</h4>
                                    <p className="text-[11px] text-slate-500 mt-0.5">{c.ashaName} • {c.totalPatients} patients</p>
                                    <div className="flex items-center justify-between mt-3">
                                        <div className="flex items-center gap-1.5">
                                            <div className={`w-1.5 h-1.5 rounded-full ${sc.dot}`}></div>
                                            <span className="text-[10px] font-bold text-slate-400">{c.severityScore}% risk</span>
                                        </div>
                                        <span className="text-[9px] text-slate-400">{new Date(c.reportedAt).toLocaleDateString()}</span>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* Main Content: Detail View */}
                <div className="lg:col-span-8 xl:col-span-9 h-full overflow-y-auto rounded-2xl border border-slate-200 bg-white shadow-sm custom-scrollbar relative">
                    {selectedCase ? (
                        <div className="p-6 md:p-8 space-y-8 animate-in fade-in slide-in-from-right-4 duration-300">

                            {/* Cluster Overview Header */}
                            <div className="flex flex-col md:flex-row justify-between items-start gap-4 pb-6 border-b border-slate-100">
                                <div>
                                    <div className="flex items-center gap-3 mb-2">
                                        <h2 className="text-2xl font-black text-slate-900">{selectedCase.village} <span className="text-lg font-medium text-slate-400">Cluster Report</span></h2>
                                        {selectedCase.outbreakProbability > 60 && (
                                            <span className="px-3 py-1 bg-red-100 text-red-600 text-[10px] font-bold uppercase rounded-full animate-pulse border border-red-200">
                                                High Outbreak Risk
                                            </span>
                                        )}
                                    </div>
                                    <div className="flex items-center gap-4 text-xs text-slate-500 font-medium">
                                        <span className="flex items-center gap-1"><i className="ri-user-star-line"></i> ASHA: {selectedCase.ashaName}</span>
                                        <span className="w-1 h-1 rounded-full bg-slate-300"></span>
                                        <span className="flex items-center gap-1"><i className="ri-calendar-line"></i> {new Date(selectedCase.reportedAt).toLocaleDateString()}</span>
                                    </div>
                                </div>
                                <button className="px-4 py-2 bg-slate-900 text-white text-xs font-bold rounded-xl hover:bg-slate-800 transition-colors flex items-center gap-2">
                                    <i className="ri-broadcast-line"></i> Broadcast Cluster Advisory
                                </button>
                            </div>

                            {/* AI Insights (Compact) */}
                            <div className="bg-gradient-to-r from-slate-50 to-white rounded-xl p-4 border border-slate-200 flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
                                <div className="flex-1">
                                    <div className="flex items-center gap-2 mb-1 text-teal-600">
                                        <i className="ri-brain-line"></i>
                                        <span className="text-[10px] font-bold uppercase tracking-widest">AI Analysis</span>
                                    </div>
                                    <p className="text-xs text-slate-600 font-medium leading-relaxed">
                                        {selectedCase.aiInsights}
                                    </p>
                                </div>
                                <div className="flex gap-2">
                                    {getMatchingDiseases(selectedCase)[0] && (
                                        <div className="bg-teal-50 px-3 py-1.5 rounded-lg border border-teal-100 text-teal-700 text-xs font-bold text-center">
                                            <span className="block opacity-50 text-[9px] uppercase">Diagnosis</span>
                                            {getMatchingDiseases(selectedCase)[0].disease}
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* Individual Patients List */}
                            <div className="space-y-4">
                                <div className="flex items-center justify-between">
                                    <h3 className="text-sm font-bold text-slate-800 flex items-center gap-2">
                                        <i className="ri-group-line text-blue-600"></i> Individual Patient Reports
                                    </h3>
                                    <span className="bg-slate-100 text-slate-600 text-[10px] px-2 py-0.5 rounded-full font-bold">{individualReports.length} Cases</span>
                                </div>

                                <div className="rounded-xl border border-slate-200 overflow-hidden bg-white shadow-sm">
                                    <table className="w-full text-left text-xs">
                                        <thead className="bg-slate-50 border-b border-slate-100 text-slate-400 font-bold uppercase tracking-wider">
                                            <tr>
                                                <th className="px-5 py-3">Patient Name</th>
                                                <th className="px-5 py-3">Age/Gender</th>
                                                <th className="px-5 py-3">Symptoms</th>
                                                <th className="px-5 py-3">Severity</th>
                                                <th className="px-5 py-3">Status</th>
                                                <th className="px-5 py-3 text-right">Action</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-slate-50">
                                            {individualReports.map((report) => {
                                                const sc = getSeverityColor(report.severity);
                                                return (
                                                    <tr key={report.id} className="hover:bg-slate-50/50 transition-colors">
                                                        <td className="px-5 py-3 font-bold text-slate-700">
                                                            {report.patientName}
                                                            <div className="text-[9px] text-slate-400 font-normal font-mono">{report.id}</div>
                                                        </td>
                                                        <td className="px-5 py-3 text-slate-600">{report.age}Y / {report.gender}</td>
                                                        <td className="px-5 py-3 text-slate-600">
                                                            <div className="flex flex-wrap gap-1">
                                                                {report.symptoms.map((s, i) => (
                                                                    <span key={i} className="px-1.5 py-0.5 bg-slate-100 rounded text-[10px]">{s}</span>
                                                                ))}
                                                            </div>
                                                        </td>
                                                        <td className="px-5 py-3">
                                                            <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold uppercase ${sc.bg} ${sc.text}`}>
                                                                {report.severity}
                                                            </span>
                                                        </td>
                                                        <td className="px-5 py-3">
                                                            <span className={`text-[10px] font-bold uppercase ${report.status === 'pending' ? 'text-amber-500' : 'text-emerald-500'}`}>
                                                                {report.status.replace('_', ' ')}
                                                            </span>
                                                        </td>
                                                        <td className="px-5 py-3 text-right">
                                                            <button
                                                                onClick={() => handleOpenAdvisory(report)}
                                                                className="px-3 py-1.5 bg-white border border-teal-200 text-teal-700 font-bold rounded-lg hover:bg-teal-50 transition-colors shadow-sm"
                                                            >
                                                                Send Advisory
                                                            </button>
                                                        </td>
                                                    </tr>
                                                );
                                            })}
                                            {individualReports.length === 0 && (
                                                <tr>
                                                    <td colSpan={6} className="px-5 py-8 text-center text-slate-400">
                                                        No individual data uploaded for this cluster yet.
                                                    </td>
                                                </tr>
                                            )}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>
                    ) : (
                        <div className="h-full flex flex-col items-center justify-center text-center p-12 text-slate-400">
                            <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mb-6">
                                <i className="ri-file-search-line text-3xl opacity-50"></i>
                            </div>
                            <h3 className="text-xl font-bold text-slate-700">Select an ASHA Report Filter</h3>
                            <p className="max-w-xs mt-2 text-sm">Choose a cluster from the left to view individual patient breakdowns.</p>
                        </div>
                    )}

                    {/* Advisory Modal */}
                    {isAdvisoryModalOpen && selectedPatient && (
                        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                            <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm transition-opacity" onClick={() => setIsAdvisoryModalOpen(false)}></div>
                            <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden animate-in fade-in zoom-in-95 duration-200">
                                <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center bg-slate-50">
                                    <div>
                                        <h3 className="font-bold text-slate-800">Send Patient Advisory</h3>
                                        <p className="text-xs text-slate-500">For {selectedPatient.patientName} (ID: {selectedPatient.id})</p>
                                    </div>
                                    <button onClick={() => setIsAdvisoryModalOpen(false)} className="text-slate-400 hover:text-slate-600">
                                        <i className="ri-close-line text-xl"></i>
                                    </button>
                                </div>
                                <div className="p-6 space-y-4">
                                    <div className="bg-yellow-50 p-3 rounded-lg border border-yellow-100 flex gap-3">
                                        <i className="ri-alert-line text-yellow-600 mt-0.5"></i>
                                        <div className="text-xs text-yellow-800">
                                            <p className="font-bold">Symptoms: {selectedPatient.symptoms.join(', ')}</p>
                                            <p className="mt-1">Reported {selectedPatient.daysSinceOnset} days ago. Severity: {selectedPatient.severity}</p>
                                        </div>
                                    </div>

                                    <div>
                                        <label className="block text-xs font-bold text-slate-700 mb-1.5 uppercase">Doctor's Instructions</label>
                                        <textarea
                                            className="w-full p-3 bg-white border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-teal-500 outline-none resize-none h-32"
                                            placeholder="Enter medical advice, medication instructions, or referral details for ASHA..."
                                            value={advisoryNote}
                                            onChange={(e) => setAdvisoryNote(e.target.value)}
                                        ></textarea>
                                    </div>

                                    <div className="flex gap-2">
                                        <label className="flex items-center gap-2 p-2 border border-slate-200 rounded-lg cursor-pointer hover:bg-slate-50 flex-1">
                                            <input type="checkbox" className="accent-teal-600" />
                                            <span className="text-xs font-bold text-slate-600">Prescribe Meds</span>
                                        </label>
                                        <label className="flex items-center gap-2 p-2 border border-slate-200 rounded-lg cursor-pointer hover:bg-slate-50 flex-1">
                                            <input type="checkbox" className="accent-red-600" />
                                            <span className="text-xs font-bold text-slate-600">Urgent Referral</span>
                                        </label>
                                    </div>
                                </div>
                                <div className="px-6 py-4 bg-slate-50 border-t border-slate-100 flex justify-end gap-3">
                                    <button onClick={() => setIsAdvisoryModalOpen(false)} className="px-4 py-2 text-slate-500 text-sm font-bold hover:bg-slate-200 rounded-lg transition-colors">Cancel</button>
                                    <button onClick={handleSubmitAdvisory} className="px-6 py-2 bg-teal-600 text-white text-sm font-bold rounded-lg hover:bg-teal-700 shadow-lg shadow-teal-500/20 transition-all">
                                        Send to ASHA
                                    </button>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </DoctorLayout>
    );
}
