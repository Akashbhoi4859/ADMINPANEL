import { FiShoppingBag, FiShield, FiGlobe, FiTarget, FiHash, FiCpu, FiUsers, FiHexagon, FiScissors, FiArrowRight, FiCommand, FiActivity, FiMinus } from 'react-icons/fi';
import { Link } from 'react-router-dom';

const About = () => {
    const architects = [
        { id: 1, name: 'Marco Rossi', role: 'Head of Design', img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=600' },
        { id: 2, name: 'Lucas Chen', role: 'Creative Director', img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=600' },
        { id: 3, name: 'Elena Vance', role: 'Textile Engineer', img: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=600' },
        { id: 4, name: 'David Gandy', role: 'Brand Strategist', img: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=600' },
    ];

    return (
        <div className="min-h-screen bg-aura pt-40 pb-40 px-6 lg:px-12">

            <div className="max-w-[1500px] mx-auto space-y-40">

                {/* --- CINEMATIC MANIFESTO --- */}
                <section className="relative">
                    <div className="flex flex-col lg:flex-row items-center gap-24">
                        <div className="lg:w-2/3 space-y-12">
                            <div className="inline-flex items-center gap-4 bg-slate-950 text-white px-8 py-3 rounded-full shadow-2xl">
                                <FiShield className="animate-pulse text-indigo-400" size={16} />
                                <span className="text-[10px] font-black uppercase tracking-[0.5em]">Studio_Protocol_v9.0</span>
                            </div>

                            <h1 className="text-7xl lg:text-[10rem] font-black text-slate-950 tracking-tighter italic uppercase leading-[0.75] mix-blend-difference transition-all duration-1000">
                                The <br /> <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-rose-500">Architects</span> <br /> of Identity.
                            </h1>

                            <div className="max-w-2xl space-y-8">
                                <p className="text-2xl font-medium text-slate-600 italic leading-relaxed">
                                    "Aura Studio is not a retailer. We are a textile laboratory and design collective dedicated to the absolute reconstruction of the masculine silhouette."
                                </p>
                                <div className="h-px w-24 bg-indigo-600"></div>
                                <p className="text-slate-500 font-medium leading-relaxed">
                                    Established in Berlin and expanded globally, our mission centers on the preservation of artisanal craft through modern textile engineering. We cross-reference historical tailoring with futuristic silhouettes to create garments that serve as components of a higher visual narrative.
                                </p>
                            </div>
                        </div>

                        <div className="lg:w-1/3 relative group">
                            <div className="aspect-[4/5] bg-slate-950 rounded-[4rem] overflow-hidden rotate-3 group-hover:rotate-0 transition-transform duration-1000 shadow-2xl relative">
                                <img
                                    src="https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?auto=format&fit=crop&q=80&w=1000"
                                    className="w-full h-full object-cover opacity-40 group-hover:scale-110 transition-transform duration-[2000ms]"
                                    alt="Atelier"
                                />
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <FiHexagon className="text-white/20 w-48 h-48 animate-spin-slow" />
                                </div>
                                <div className="absolute bottom-12 left-12 text-white/40 font-black text-[10px] uppercase tracking-[0.5em] flex items-center gap-4">
                                    <FiMinus /> CORE_DESIGN_NODE
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* --- STUDIO PILLARS: SYSTEMATIC --- */}
                <section className="grid grid-cols-1 md:grid-cols-3 gap-12">
                    {[
                        {
                            code: "001_LOGIC",
                            title: "Design Logic",
                            desc: "Our selection protocol filters for structural integrity and textile density. We do not acknowledge seasonal trends; we index only the timeless."
                        },
                        {
                            code: "002_RATIO",
                            title: "Silhouette Ratio",
                            desc: "Every cut is mathematically validated against the golden ratio. Our garments are engineered to harmonize with the human biological frame."
                        },
                        {
                            code: "003_SYNC",
                            title: "Global Grid",
                            desc: "Connecting style hubs from Berlin to Tokyo. Our logistics protocol ensures the safe transit of artifacts with zero aesthetic compromise."
                        }
                    ].map((pillar, idx) => (
                        <div key={idx} className="p-16 rounded-[4rem] bg-white border border-slate-100 shadow-[0_40px_100px_-30px_rgba(0,0,0,0.05)] hover-lift group">
                            <div className="flex justify-between items-start mb-12">
                                <div className="w-16 h-16 rounded-[1.5rem] bg-slate-50 flex items-center justify-center text-indigo-600 transition-all duration-700 group-hover:bg-slate-950 group-hover:text-white group-hover:rotate-12">
                                    <FiActivity size={24} />
                                </div>
                                <span className="text-[10px] font-black text-slate-200 uppercase tracking-widest leading-none">{pillar.code}</span>
                            </div>
                            <h3 className="text-3xl font-black text-slate-950 italic uppercase tracking-tighter mb-6 group-hover:text-indigo-600 transition-colors">{pillar.title}</h3>
                            <p className="text-slate-500 font-medium leading-relaxed italic">"{pillar.desc}"</p>
                        </div>
                    ))}
                </section>

                {/* --- NUMERICAL VALIDATION --- */}
                <section className="py-24 bg-slate-950 rounded-[5rem] text-white relative overflow-hidden shadow-2xl">
                    <div className="absolute top-0 right-0 p-40 opacity-[0.03] select-none pointer-events-none">
                        <FiCommand size={400} />
                    </div>
                    <div className="relative z-10 grid grid-cols-2 md:grid-cols-4 gap-16 text-center">
                        {[
                            { val: "99.8%", label: "QC_ACCURACY" },
                            { val: "125K", label: "INDEXED_SKUS" },
                            { val: "48H", label: "SYNC_PROTOCOL" },
                            { val: "204", label: "ACTIVE_NODES" }
                        ].map((stat, i) => (
                            <div key={i} className="space-y-4">
                                <h3 className="text-6xl font-black italic tracking-tighter mix-blend-overlay">{stat.val}</h3>
                                <p className="text-[10px] font-black uppercase tracking-[0.5em] text-indigo-400">{stat.label}</p>
                            </div>
                        ))}
                    </div>
                </section>

                {/* --- THE VISIONARIES: STUDIO ARCHITECTS --- */}
                <section className="space-y-24">
                    <div className="flex flex-col md:flex-row items-end justify-between gap-8">
                        <div className="space-y-4">
                            <span className="text-[10px] font-black text-indigo-500 uppercase tracking-[0.5em]">OPERATIONAL CORE</span>
                            <h2 className="text-6xl md:text-8xl font-black text-slate-950 italic tracking-tighter uppercase leading-none">System <br /> <span className="text-slate-300">Architects.</span></h2>
                        </div>
                        <p className="text-slate-400 font-medium max-w-sm text-right italic">
                            The collective mind responsible for the design protocol and aesthetic validation of every Aura artifact.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
                        {architects.map((arc) => (
                            <div key={arc.id} className="group hover-lift">
                                <div className="aspect-[3/4] rounded-[3.5rem] bg-slate-950 overflow-hidden relative grayscale hover:grayscale-0 transition-all duration-1000 shadow-2xl border border-white/5">
                                    <img
                                        src={arc.img}
                                        alt={arc.name}
                                        className="w-full h-full object-cover transition-transform duration-[2000ms] group-hover:scale-125 opacity-60 group-hover:opacity-100"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-80 transition-opacity"></div>
                                    <div className="absolute bottom-10 left-10 space-y-2 translate-y-4 group-hover:translate-y-0 transition-transform duration-700">
                                        <p className="text-2xl font-black uppercase italic tracking-tighter leading-none text-white">{arc.name}</p>
                                        <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-indigo-400">{arc.role}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* --- JOIN THE STUDIO CTA --- */}
                <section className="relative py-40 text-center space-y-16">
                    <h2 className="text-4xl lg:text-7xl font-black text-slate-950 italic uppercase tracking-tighter leading-none mx-auto max-w-4xl">
                        Interested in joining the <br /> <span className="text-indigo-600">Aura Research Lab?</span>
                    </h2>
                    <div className="flex flex-col md:flex-row items-center justify-center gap-8">
                        <Link to="/register" className="premium-pill flex items-center gap-4 group">
                            Request Accreditation <FiArrowRight className="group-hover:translate-x-3 transition-transform" />
                        </Link>
                        <Link to="/books" className="px-12 py-6 bg-white text-slate-950 border-2 border-slate-950 rounded-[2rem] font-black text-[10px] uppercase tracking-[0.4em] hover:bg-slate-950 hover:text-white transition-all duration-700">
                            View Register
                        </Link>
                    </div>
                </section>

            </div>

            <style jsx>{`
                @keyframes spin-slow {
                    from { transform: rotate(0deg); }
                    to { transform: rotate(360deg); }
                }
                .animate-spin-slow {
                    animation: spin-slow 20s linear infinite;
                }
            `}</style>
        </div>
    );
};

export default About;
