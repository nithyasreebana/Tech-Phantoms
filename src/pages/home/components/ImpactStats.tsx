import { useEffect, useRef, useState } from 'react';

interface StatItem {
    value: string;
    numericEnd: number;
    suffix: string;
    label: string;
    sublabel: string;
    icon: string;
    color: string;
    bg: string;
}

function AnimatedCounter({ end, suffix, duration = 2000 }: { end: number; suffix: string; duration?: number }) {
    const [count, setCount] = useState(0);
    const ref = useRef<HTMLSpanElement>(null);
    const started = useRef(false);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting && !started.current) {
                    started.current = true;
                    const startTime = performance.now();
                    const tick = (now: number) => {
                        const elapsed = now - startTime;
                        const progress = Math.min(elapsed / duration, 1);
                        const eased = 1 - Math.pow(1 - progress, 3);
                        setCount(Math.round(eased * end));
                        if (progress < 1) requestAnimationFrame(tick);
                    };
                    requestAnimationFrame(tick);
                }
            },
            { threshold: 0.3 }
        );
        if (ref.current) observer.observe(ref.current);
        return () => observer.disconnect();
    }, [end, duration]);

    return <span ref={ref}>{count}{suffix}</span>;
}

export default function ImpactStats() {
    const stats: StatItem[] = [
        {
            value: '7–10',
            numericEnd: 10,
            suffix: '',
            label: 'Days Early Warning',
            sublabel: 'Before outbreak spreads',
            icon: 'ri-time-line',
            color: 'text-teal-300',
            bg: 'bg-teal-500/20',
        },
        {
            value: '5',
            numericEnd: 5,
            suffix: '',
            label: 'User Roles',
            sublabel: 'From community to state',
            icon: 'ri-team-line',
            color: 'text-blue-300',
            bg: 'bg-blue-500/20',
        },
        {
            value: '3',
            numericEnd: 3,
            suffix: '',
            label: 'Alert Channels',
            sublabel: 'SMS · WhatsApp · Voice',
            icon: 'ri-notification-3-line',
            color: 'text-orange-300',
            bg: 'bg-orange-500/20',
        },
        {
            value: '100',
            numericEnd: 100,
            suffix: '%',
            label: 'Offline Capable',
            sublabel: 'Works in low-connectivity areas',
            icon: 'ri-wifi-off-line',
            color: 'text-purple-300',
            bg: 'bg-purple-500/20',
        },
    ];

    return (
        <section className="py-20 bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 relative overflow-hidden">
            {/* Background glow */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-0 left-1/4 w-96 h-96 bg-teal-500/10 rounded-full blur-[100px]" />
                <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-[100px]" />
            </div>

            <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
                {/* Header */}
                <div className="text-center mb-14">
                    <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 border border-white/20 rounded-full mb-5">
                        <i className="ri-bar-chart-2-line text-teal-300" />
                        <span className="text-sm font-semibold text-white/80 uppercase tracking-wider">Impact at a Glance</span>
                    </div>
                    <h2 className="text-3xl lg:text-4xl font-bold text-white">
                        Built for Real-World Impact
                    </h2>
                    <p className="text-white/60 mt-3 text-lg max-w-2xl mx-auto">
                        Designed to save lives through speed, intelligence, and reach
                    </p>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
                    {stats.map((stat, i) => (
                        <div
                            key={i}
                            className="group bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-7 hover:bg-white/10 hover:border-white/20 transition-all hover:-translate-y-1"
                        >
                            <div className={`w-12 h-12 ${stat.bg} rounded-2xl flex items-center justify-center mb-5`}>
                                <i className={`${stat.icon} ${stat.color} text-2xl`} />
                            </div>
                            <div className={`text-4xl lg:text-5xl font-bold ${stat.color} mb-2 font-mono`}>
                                {stat.numericEnd > 10 ? (
                                    <AnimatedCounter end={stat.numericEnd} suffix={stat.suffix} />
                                ) : (
                                    stat.value
                                )}
                            </div>
                            <p className="text-white font-semibold text-base">{stat.label}</p>
                            <p className="text-white/45 text-sm mt-1">{stat.sublabel}</p>
                        </div>
                    ))}
                </div>

                {/* Bottom tagline */}
                <div className="mt-12 text-center">
                    <div className="inline-flex items-center gap-3 px-6 py-3 bg-gradient-to-r from-teal-500/20 to-blue-500/20 border border-teal-500/30 rounded-full">
                        <i className="ri-shield-flash-line text-teal-300 text-xl" />
                        <span className="text-white/80 text-sm font-medium">
                            Shifting India's healthcare from <strong className="text-white">reactive</strong> to <strong className="text-teal-300">predictive</strong>
                        </span>
                    </div>
                </div>
            </div>
        </section>
    );
}
