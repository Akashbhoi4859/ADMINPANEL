import { Link } from 'react-router-dom';
import { FiGithub, FiTwitter, FiInstagram, FiLinkedin, FiMail, FiPhone, FiMapPin, FiArrowUp, FiShoppingBag, FiGlobe, FiCommand, FiActivity, FiLayers, FiMinus } from 'react-icons/fi';
import { useAuth } from '../context/AuthContext';

const Footer = () => {
  const { isAdmin } = useAuth();
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-slate-950 text-white pt-40 pb-20 overflow-hidden rounded-t-[5rem] lg:rounded-t-[8rem]">
      {/* Decorative background elements - Studio Style */}
      <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')]"></div>
      <div className="absolute top-0 right-0 p-40 opacity-[0.03] select-none pointer-events-none">
        <FiShoppingBag size={500} />
      </div>

      <div className="max-w-[1600px] mx-auto px-10 relative z-10">

        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-20 border-b border-white/5 pb-32">

          {/* Brand Identity / Manifesto */}
          <div className="lg:col-span-5 space-y-12">
            <Link to="/" className="flex items-center gap-6 group">
              <div className="p-4 rounded-[2rem] bg-indigo-600 shadow-2xl shadow-indigo-600/30 group-hover:rotate-[22.5deg] transition-all duration-700">
                <FiShoppingBag className="text-white" size={32} />
              </div>
              <div className="flex flex-col">
                <span className="text-4xl font-black italic tracking-tighter uppercase leading-[0.75] mb-2">
                  Aura <span className="text-indigo-500">.</span> Studio
                </span>
                <span className="text-[10px] font-black text-slate-500 uppercase tracking-[0.5em]">Modern Vogue Collective</span>
              </div>
            </Link>

            <p className="text-slate-400 text-xl font-medium leading-relaxed max-w-lg italic">
              "We do not follow trends; we define the architectural integrity of modern menswear. Every artifact in our collective is a testament to the intersection of craft and identity."
            </p>

            <div className="flex items-center gap-10">
              <div className="space-y-2">
                <p className="text-[10px] font-black uppercase tracking-widest text-indigo-500">AURA HUB BERLIN</p>
                <p className="text-slate-500 text-xs font-bold uppercase tracking-tighter">Schönhauser Allee 12, 10119</p>
              </div>
              <div className="w-px h-10 bg-white/5"></div>
              <div className="space-y-2">
                <p className="text-[10px] font-black uppercase tracking-widest text-indigo-500">AURA HUB TOKYO</p>
                <p className="text-slate-500 text-xs font-bold uppercase tracking-tighter">3-12-8 Jingumae, Shibuya-ku</p>
              </div>
            </div>
          </div>

          {/* Navigation Matrix */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-16">

            {/* Collection Matrix */}
            <div className="space-y-10">
              <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-white flex items-center gap-3">
                <FiLayers size={12} className="text-indigo-500" /> COLLECTION
              </h4>
              <ul className="space-y-6">
                {[
                  { name: 'Full Registry', path: '/books' },
                  { name: 'Priority Drops', path: '/featured' },
                  { name: 'Outerwear Lab', path: '/books?category=outerwear' },
                  { name: 'Textile Study', path: '/about' }
                ].map((item) => (
                  <li key={item.name}>
                    <Link to={item.path} className="group flex items-center gap-4 text-slate-400 hover:text-white transition-all duration-500">
                      <span className="text-[10px] font-black uppercase tracking-widest group-hover:translate-x-2 transition-transform">{item.name}</span>
                      <FiArrowUp className="rotate-90 opacity-0 group-hover:opacity-100 transition-all text-indigo-500" size={10} />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* System Protocol */}
            <div className="space-y-10">
              <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-white flex items-center gap-3">
                <FiCommand size={12} className="text-indigo-500" /> PROTOCOL
              </h4>
              <ul className="space-y-6">
                {[
                  { name: 'Member Sync', path: '/login' },
                  { name: 'Join Collective', path: '/register' },
                  { name: 'Privacy Layer', path: '#' },
                  { name: 'Terms of Use', path: '#' }
                ].map((item) => (
                  <li key={item.name}>
                    <Link to={item.path} className="group flex items-center gap-4 text-slate-400 hover:text-white transition-all duration-500">
                      <span className="text-[10px] font-black uppercase tracking-widest group-hover:translate-x-2 transition-transform">{item.name}</span>
                      <FiMinus className="opacity-0 group-hover:opacity-100 transition-all text-indigo-500" size={10} />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Social Channels */}
            <div className="space-y-10">
              <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-white flex items-center gap-3">
                <FiGlobe size={12} className="text-indigo-500" /> CHANNELS
              </h4>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { icon: <FiGithub size={20} />, name: 'GitHub' },
                  { icon: <FiTwitter size={20} />, name: 'X.COM' },
                  { icon: <FiInstagram size={20} />, name: 'INSTA' },
                  { icon: <FiLinkedin size={20} />, name: 'LINKED' }
                ].map((social, idx) => (
                  <a key={idx} href="#" className="flex flex-col items-center justify-center gap-4 p-6 bg-white/5 border border-white/5 rounded-3xl hover:bg-white/10 hover:border-indigo-500/50 transition-all group">
                    <span className="text-slate-400 group-hover:text-indigo-500 group-hover:scale-110 transition-all">{social.icon}</span>
                    <span className="text-[8px] font-black text-slate-500 group-hover:text-white tracking-[0.2em]">{social.name}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar: System Metadata */}
        <div className="pt-20 flex flex-col md:flex-row justify-between items-center gap-12">
          <div className="flex flex-col md:flex-row items-center gap-12 text-center md:text-left">
            <div className="space-y-2">
              <p className="text-[9px] font-black text-slate-600 uppercase tracking-widest">VERSION CONTROL</p>
              <p className="text-xs font-bold text-slate-400">AURA_STUDIO_V9.0.4_RELEASE</p>
            </div>
            <div className="space-y-2">
              <p className="text-[9px] font-black text-slate-600 uppercase tracking-widest">ENCRYPTION STATUS</p>
              <p className="text-xs font-bold text-slate-400">256-BIT_LAYER_ACTIVE</p>
            </div>
          </div>

          <div className="flex flex-col items-center md:items-end gap-6">
            <button
              onClick={scrollToTop}
              className="group flex items-center gap-6 px-12 py-6 rounded-[2rem] bg-white text-slate-950 font-black text-[10px] uppercase tracking-[0.4em] hover:bg-indigo-600 hover:text-white transition-all duration-700 shadow-2xl"
            >
              <span>Reset To Peak</span>
              <FiArrowUp className="group-hover:-translate-y-2 transition-transform" size={16} />
            </button>
            <p className="text-[10px] font-black uppercase tracking-[0.5em] text-slate-700">
              &copy; {new Date().getFullYear()} AURA STUDIO. ALL RIGHTS RESERVED.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
