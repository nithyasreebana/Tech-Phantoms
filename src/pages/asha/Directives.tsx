
import AIMS_Inbox from '../../components/feature/AIMS_Inbox';

export default function AshaDirectives() {
    return (
        <div className="space-y-6 p-4 animate-in fade-in duration-500 pb-24">
            <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-100 mb-6 flex justify-between items-center">
                <div>
                    <h1 className="text-xl font-bold text-slate-900">Official Directives</h1>
                    <p className="text-xs text-slate-500 mt-1 uppercase tracking-widest font-black opacity-60">District Command Center</p>
                </div>
                <div className="w-10 h-10 bg-gov-blue/10 rounded-full flex items-center justify-center text-gov-blue">
                    <i className="ri-government-fill text-xl"></i>
                </div>
            </div>

            <AIMS_Inbox />
        </div>
    );
}
