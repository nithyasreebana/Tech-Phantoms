export default function SystemOverview() {
    const pillars = [
        {
            step: '01',
            icon: 'ri-database-2-line',
            title: 'Multimodal Data Collection',
            description: 'Health reports from community members and ASHA workers, plus real-time water quality monitoring data from villages.',
        },
        {
            step: '02',
            icon: 'ri-brain-line',
            title: 'AI-Powered Pattern Detection',
            description: 'Advanced algorithms analyze incoming data to detect abnormal health patterns and potential outbreaks before they spread.',
        },
        {
            step: '03',
            icon: 'ri-notification-3-line',
            title: 'Automated Early Warnings',
            description: 'When risks are identified, the system triggers alerts via SMS, WhatsApp, and voice calls to communities and health workers.',
        },
        {
            step: '04',
            icon: 'ri-government-line',
            title: 'Authority Decision Support',
            description: 'Local and state health authorities receive critical insights to coordinate rapid response and preventive interventions.',
        },
    ];

    return (
        <section id="overview" className="py-24 bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 text-white overflow-hidden relative">
            {/* Background glow */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-teal-500/10 to-transparent" />
                <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-500/10 rounded-full blur-[100px]" />
            </div>

            <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
                <div className="grid lg:grid-cols-2 gap-16 items-start">
                    {/* Left */}
                    <div>
                        <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 border border-white/20 rounded-full mb-6">
                            <i className="ri-information-line text-teal-300" />
                            <span className="text-sm font-semibold text-white/80 uppercase tracking-wider">Concept &amp; Solution</span>
                        </div>
                        <h2 className="text-4xl lg:text-5xl font-bold mb-6 leading-tight">
                            How the Early Warning System{' '}
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-300 to-cyan-300">
                                Protects Communities
                            </span>
                        </h2>
                        <p className="text-lg text-white/65 leading-relaxed mb-8">
                            Our platform bridges the gap between community reporting and government action, using artificial intelligence to provide a predictive shield against water-borne diseases.
                        </p>

                        <div className="bg-white/5 backdrop-blur-md rounded-2xl p-7 border border-white/10">
                            <h3 className="text-lg font-bold mb-3 flex items-center gap-3">
                                <i className="ri-shield-flash-line text-teal-300 text-2xl" />
                                The Core Objective
                            </h3>
                            <p className="text-white/65 leading-relaxed">
                                Shift from reactive health response to proactive disease prevention. By detecting "signals" in community health and water quality, we provide authorities a critical lead time of <strong className="text-teal-300">7–10 days</strong> before an outbreak occurs.
                            </p>
                        </div>
                    </div>

                    {/* Right — Pillars */}
                    <div className="grid gap-4">
                        {pillars.map((pillar, idx) => (
                            <div
                                key={idx}
                                className="group flex items-start gap-4 p-5 bg-white/5 hover:bg-white/10 rounded-2xl border border-white/10 hover:border-white/20 transition-all"
                            >
                                <div className="flex-shrink-0 flex flex-col items-center gap-1">
                                    <div className="w-12 h-12 bg-teal-500/20 group-hover:bg-teal-500/40 rounded-xl flex items-center justify-center transition-colors">
                                        <i className={`${pillar.icon} text-teal-300 text-2xl`} />
                                    </div>
                                    <span className="text-xs font-bold text-white/25 font-mono">{pillar.step}</span>
                                </div>
                                <div>
                                    <h4 className="text-base font-bold text-white mb-1.5">{pillar.title}</h4>
                                    <p className="text-sm text-white/60 leading-relaxed">{pillar.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
