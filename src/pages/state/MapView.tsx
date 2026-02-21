import StateMap from '../../components/maps/StateMap';

export default function StateMapView() {
    return (
        <div className="space-y-6 animate-in fade-in duration-500">
            <div>
                <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">Telangana Health Surveillance Map</h2>
                <p className="text-sm text-slate-500 mt-1 italic">Real-time district-level health metrics and risk mapping</p>
            </div>
            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-1 overflow-hidden" style={{ height: 'calc(100vh - 180px)' }}>
                <StateMap />
            </div>
        </div>
    );
}
