import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../utils/api';
import BookCard from '../components/BookCard';
import Loading from '../components/Loading';
import { FiArrowRight, FiArrowDown, FiTruck, FiShield, FiShoppingBag, FiLayers, FiZap, FiArrowUpRight, FiMinus } from 'react-icons/fi';
import { useAuth } from '../context/AuthContext';

const Home = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [featuredBooks, setFeaturedBooks] = useState([]);
  const [bestSellers, setBestSellers] = useState([]);
  const [newArrivals, setNewArrivals] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchHomeData();
  }, []);

  const fetchHomeData = async () => {
    try {
      setLoading(true);
      const [featRes, bestRes, newRes] = await Promise.all([
        api.get('/books?featured=true&limit=4'),
        api.get('/books?bestSeller=true&limit=4'),
        api.get('/books?sort=-createdAt&limit=4')
      ]);
      setFeaturedBooks(featRes.data?.data || []);
      setBestSellers(bestRes.data?.data || []);
      setNewArrivals(newRes.data?.data || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="h-screen flex items-center justify-center bg-[#fbfbfb]"><Loading size="lg" /></div>;

  return (
    <div className="min-h-screen bg-[#fbfbfb]">

      {/* Hero Section v2: High-End Split Experience */}
      <section className="relative h-screen min-h-[800px] flex items-center pt-24 overflow-hidden border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 w-full grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-32 h-full py-16">

          {/* Hero Left Content */}
          <div className="lg:col-span-6 flex flex-col justify-center space-y-12 animate-slide-up">
            <div className="inline-flex items-center gap-3 px-6 py-2 bg-slate-50 border border-slate-100 rounded-full text-[10px] font-bold text-slate-500 uppercase tracking-[0.3em]">
              <span className="w-1.5 h-1.5 bg-slate-900 rounded-full animate-ping"></span> Live Drop / 2024 Collection
            </div>

            <div className="relative">
              <h1 className="text-7xl md:text-9xl font-black text-slate-950 leading-[0.8] tracking-tighter uppercase relative z-10 transition-all duration-700 hover:tracking-normal group">
                The <br /> Modern <br /> <span className="text-slate-200">Silhouette</span>
                <span className="absolute -bottom-4 left-0 w-32 h-2 bg-slate-950/5 group-hover:w-full transition-all duration-1000 origin-left"></span>
              </h1>
            </div>

            <p className="text-xl text-slate-500 font-medium leading-relaxed max-w-lg italic">
              "We don't follow trends; we define the structural discipline of menswear. A collection built on architectural intent and elite craftsmanship."
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-6">
              <Link to="/books" className="w-full sm:w-auto px-12 py-6 bg-slate-950 text-white rounded-full font-bold text-sm tracking-widest hover:bg-slate-800 transition-all hover:scale-[1.05] shadow-2xl active:scale-[0.98] flex items-center justify-center gap-4">
                Explore Collection <FiArrowRight />
              </Link>
              <Link to="/about" className="text-sm font-bold text-slate-400 group flex items-center gap-3 hover:text-slate-950 transition-colors">
                Our Story <FiArrowUpRight className="group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>

            {/* Micro Stats */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-12 pt-16 border-t border-slate-100">
              <div className="space-y-1">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Global Sync</p>
                <p className="text-2xl font-black italic tracking-tighter text-slate-950">204 Nodes</p>
              </div>
              <div className="space-y-1">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Design Ver</p>
                <p className="text-2xl font-black italic tracking-tighter text-slate-950">Tier-1 Elite</p>
              </div>
            </div>
          </div>

          {/* Hero Right Visuals */}
          <div className="lg:col-span-6 lg:h-full relative hidden lg:block animate-fade-in" style={{ animationDelay: '0.4s' }}>
            <div className="absolute top-0 right-0 w-full h-[110%] flex gap-6">
              <div className="flex-1 space-y-6 translate-y-20">
                <div className="aspect-[3/4] rounded-[3rem] overflow-hidden bg-slate-200 shadow-2xl group relative">
                  <img
                    src="https://images.unsplash.com/photo-1593032465175-481ac7f401a0?q=80&w=800"
                    className="w-full h-full object-cover transition-transform duration-[2000ms] group-hover:scale-110"
                    alt="Fashion Art 1"
                  />
                  <div className="absolute inset-x-0 bottom-0 p-8 hero-gradient">
                    <p className="text-[10px] font-bold text-slate-950 uppercase tracking-widest">AURA SOURCE_01</p>
                  </div>
                </div>
              </div>
              <div className="flex-1 space-y-6">
                <div className="aspect-[3/4] rounded-[3rem] overflow-hidden bg-slate-200 shadow-2xl group relative border-8 border-white">
                  <img
                    src="https://images.unsplash.com/photo-1550991152-713702456363?q=80&w=800"
                    className="w-full h-full object-cover transition-transform duration-[2000ms] group-hover:scale-110"
                    alt="Fashion Art 2"
                  />
                  <div className="absolute inset-x-0 bottom-0 p-8 hero-gradient">
                    <p className="text-[10px] font-bold text-slate-950 uppercase tracking-widest leading-none">CORE FABRIC.TECH</p>
                  </div>
                </div>
                <div className="aspect-[4/3] rounded-[3rem] overflow-hidden bg-slate-900 flex flex-col justify-end p-10 text-white relative group">
                  <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10"></div>
                  <FiShoppingBag className="absolute top-10 right-10 text-slate-700 w-16 h-16" />
                  <h3 className="text-3xl font-black italic tracking-tighter uppercase leading-none">Seasonal <br /> Validation</h3>
                  <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mt-6">Protocol_v7_Final_Release</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Floating Indicator */}
        <div className="absolute bottom-10 left-12 hidden lg:flex items-center gap-6 animate-fade-in" style={{ animationDelay: '1s' }}>
          <span className="w-px h-12 bg-slate-200"></span>
          <p className="text-[8px] font-bold text-slate-400 uppercase tracking-[0.5em] vertical-rl">Scroll to explore</p>
        </div>
      </section>

      {/* Section 02: Values - Clean Grid */}
      <section className="py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-16">
          {[
            { title: "Architectural Cut", desc: "Every garment is structurally engineered for the modern biological frame.", icon: <FiLayers size={32} /> },
            { title: "Technical Textile", desc: "Sourcing high GSM weaves that provide both thermal integrity and drape.", icon: <FiZap size={32} /> },
            { title: "Global Fulfillment", desc: "Authenticated transit protocol to style nodes across the planet.", icon: <FiTruck size={32} /> }
          ].map((v, i) => (
            <div key={i} className="space-y-8 group hover-subtle">
              <div className="w-16 h-16 bg-slate-950 text-white rounded-3xl flex items-center justify-center shadow-xl group-hover:rotate-6 transition-transform">
                {v.icon}
              </div>
              <h3 className="text-3xl font-black italic tracking-tighter uppercase text-slate-950">{v.title}</h3>
              <p className="text-slate-400 font-medium text-lg leading-snug">{v.desc}</p>
              <div className="h-0.5 w-12 bg-slate-100 group-hover:w-full transition-all duration-700"></div>
            </div>
          ))}
        </div>
      </section>

      {/* Section 03: Featured Drops - Premium Grid */}
      <section className="py-40 bg-white border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-end justify-between gap-12 mb-32">
            <div className="space-y-6">
              <div className="w-12 h-1 bg-slate-950 rounded-full"></div>
              <h2 className="text-6xl md:text-8xl font-black text-slate-950 tracking-tighter italic uppercase leading-none">Curated <br /> <span className="text-slate-200">Artifacts.</span></h2>
            </div>
            <div className="flex flex-col items-end gap-6 text-right">
              <p className="text-slate-400 font-medium text-xl max-w-xs leading-none lowercase italic text-right">
                / / selection of validated styles currently in the collective.
              </p>
              <Link to="/books" className="px-10 py-5 border-2 border-slate-950 text-slate-950 rounded-full font-bold text-xs uppercase tracking-widest hover:bg-slate-950 hover:text-white transition-all shadow-xl shadow-slate-900/5 group">
                Full Catalog <FiArrowRight className="inline-block ml-4 group-hover:translate-x-2 transition-transform" />
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-16">
            {featuredBooks.map((book) => (
              <div key={book._id} className="animate-fade-in group">
                <BookCard book={book} />
                <div className="mt-8 h-px bg-slate-50 group-hover:bg-slate-950 transition-colors duration-700"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 04: The Manifesto - Big Text */}
      <section className="py-60 text-center relative overflow-hidden bg-[#fbfbfb]">
        <div className="absolute inset-0 flex items-center justify-center opacity-[0.02] select-none pointer-events-none">
          <h2 className="text-[40vw] font-black uppercase tracking-tighter">AURA</h2>
        </div>
        <div className="max-w-4xl mx-auto space-y-20 relative z-10 px-6">
          <div className="inline-block p-1 bg-slate-100 rounded-full animate-pulse-soft">
            <div className="px-6 py-2 bg-white rounded-full text-[10px] font-bold text-slate-500 uppercase tracking-widest border border-slate-100 italic">Core Philosophy</div>
          </div>
          <h2 className="text-4xl md:text-7xl font-bold text-slate-950 tracking-tighter leading-tight uppercase italic">
            "We provide the <span className="text-slate-300">components</span> <br /> for your personal <br /> visual narrative."
          </h2>
          <div className="flex items-center justify-center gap-10">
            <div className="w-12 h-px bg-slate-400"></div>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.5em]">Aura Research Labs / Berlin</p>
            <div className="w-12 h-px bg-slate-400"></div>
          </div>
        </div>
      </section>

      {/* Section 05: Joined Collective CTA */}
      <section className="py-40 bg-slate-950 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.05]"></div>
        <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center space-y-16 relative z-10">
          <h2 className="text-7xl md:text-[8rem] font-black italic uppercase tracking-tighter leading-none">Sync with <br /> the Studio.</h2>
          <p className="text-slate-400 font-medium text-2xl max-w-xl mx-auto leading-relaxed">
            Join the member registry for prioritized acquisition status and private studio access.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-8 pt-12">
            <Link to="/register" className="w-full sm:w-auto px-16 py-8 bg-white text-slate-950 rounded-full font-bold text-sm uppercase tracking-widest hover:scale-105 transition-transform shadow-2xl flex items-center justify-center gap-6 group">
              Identify Member <FiArrowRight className="group-hover:translate-x-3 transition-transform" />
            </Link>
            <Link to="/login" className="text-xs font-bold uppercase tracking-[0.4em] text-slate-500 hover:text-white transition-colors">
              Existing Protocol Access
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Home;
