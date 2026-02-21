import { useState } from 'react';
import AshaLayout from '../../components/layout/AshaLayout';

export default function WeeklyReport() {
    const [reportData, setReportData] = useState({
        weekStart: '',
        weekEnd: '',
        householdsVisited: '',
        casesIdentified: '',
        waterSourcesChecked: '',
        medicinesDistributed: '',
        meetingsHeld: '',
        issuesFlagged: ''
    });

    return (
        <AshaLayout title="Weekly Progress Report" showBack backPath="/asha/dashboard">
            <div className="p-4 md:p-8 max-w-3xl mx-auto w-full">
                <div className="bg-white rounded-3xl border border-gray-100 p-6 md:p-8 shadow-sm space-y-6 animate-fadeIn">
                    <h2 className="text-xl font-bold text-navy flex items-center gap-2">
                        <i className="ri-file-chart-line text-purple-500"></i>
                        Weekly Summary Submission
                    </h2>

                    <div className="grid grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Week Start</label>
                            <input type="date" className="w-full p-4 bg-gray-50 rounded-2xl border border-gray-100 font-bold text-navy outline-none focus:border-purple-500 transition-all" />
                        </div>
                        <div className="space-y-2">
                            <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Week End</label>
                            <input type="date" className="w-full p-4 bg-gray-50 rounded-2xl border border-gray-100 font-bold text-navy outline-none focus:border-purple-500 transition-all" />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Households Visited</label>
                            <input type="number" className="w-full p-4 bg-gray-50 rounded-2xl border border-gray-100 font-bold text-navy outline-none focus:border-purple-500 transition-all" placeholder="0" />
                        </div>
                        <div className="space-y-2">
                            <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Suspect Cases Found</label>
                            <input type="number" className="w-full p-4 bg-gray-50 rounded-2xl border border-gray-100 font-bold text-navy outline-none focus:border-purple-500 transition-all" placeholder="0" />
                        </div>
                        <div className="space-y-2">
                            <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Water Sources Tested</label>
                            <input type="number" className="w-full p-4 bg-gray-50 rounded-2xl border border-gray-100 font-bold text-navy outline-none focus:border-purple-500 transition-all" placeholder="0" />
                        </div>
                        <div className="space-y-2">
                            <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Medicines Distributed</label>
                            <input type="text" className="w-full p-4 bg-gray-50 rounded-2xl border border-gray-100 font-bold text-navy outline-none focus:border-purple-500 transition-all" placeholder="e.g. 50 ORS Packets" />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Critical Issues / Blockers</label>
                        <textarea rows={3} className="w-full p-4 bg-gray-50 rounded-2xl border border-gray-100 font-medium text-navy outline-none focus:border-purple-500 transition-all resize-none" placeholder="Shortage of supplies, resistance from community..."></textarea>
                    </div>

                    <button className="w-full py-4 bg-navy text-white rounded-xl font-bold shadow-lg hover:shadow-xl transition-all">Submit Weekly Report</button>
                </div>
            </div>
        </AshaLayout>
    );
}
