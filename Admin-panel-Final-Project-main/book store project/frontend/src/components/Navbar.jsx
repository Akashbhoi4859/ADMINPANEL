import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { FiShoppingCart, FiUser, FiLogOut, FiMenu, FiX, FiSearch, FiShoppingBag, FiLayers, FiActivity, FiArchive, FiGlobe } from 'react-icons/fi';
import { useState, useEffect } from 'react';

const Navbar = () => {
  const { user, logout, isAdmin } = useAuth();
  const { getCartItemsCount } = useCart();
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const cartItemsCount = getCartItemsCount();

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/books?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery('');
    }
  };

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 py-6 ${isScrolled ? 'bg-white/70 backdrop-blur-xl border-b border-slate-100 py-4 shadow-sm' : 'bg-transparent overflow-hidden'}`}>
      <div className="max-w-[1600px] mx-auto px-10 flex items-center justify-between h-12 relative z-50">

        {/* BRAND IDENTITY */}
        <div className="flex items-center gap-10">
          <Link to="/" className="flex items-center gap-4 group">
            <div className={`p-3 rounded-2xl transition-all duration-700 group-hover:rotate-[22.5deg] group-hover:scale-110 shadow-2xl ${isScrolled ? 'bg-slate-950 text-white' : 'bg-white text-slate-950 border border-slate-100'}`}>
              <FiShoppingBag size={22} className="animate-pulse-soft" />
            </div>
            <div className="flex flex-col">
              <span className="text-2xl font-black italic tracking-tighter uppercase leading-[0.75]">Aura <span className="text-slate-300">.</span> Studio</span>
              <p className={`text-[8px] font-bold uppercase tracking-[0.4em] mt-1 transition-colors ${isScrolled ? 'text-slate-400' : 'text-slate-950 opacity-40'}`}>Modern Vogue Collective</p>
            </div>
          </Link>

          {/* LIVE CONTEXT (Hidden on Mobile) */}
          <div className={`hidden xl:flex items-center gap-8 border-l pl-8 ${isScrolled ? 'border-slate-100' : 'border-slate-950/5'}`}>
            <div className="flex flex-col">
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none mb-1">Status</p>
              <p className="text-[8px] font-bold text-indigo-500 uppercase tracking-[0.3em] flex items-center gap-2">
                <span className="w-1 h-1 bg-indigo-500 rounded-full animate-ping"></span> Live Node
              </p>
            </div>
          </div>
        </div>

        {/* CENTRAL NAVIGATION MATRIX */}
        <div className={`hidden lg:flex items-center p-1 rounded-2xl transition-all duration-700 ${isScrolled ? 'bg-slate-100' : 'bg-white/10 backdrop-blur-md border border-white/20 shadow-inner'}`}>
          {(isAdmin ? [
            { label: 'Control', path: '/admin/dashboard' },
            { label: 'Register', path: '/admin/books' },
            { label: 'Shipments', path: '/admin/orders' },
            { label: 'Members', path: '/admin/users' }
          ] : [
            { label: 'Home', path: '/' },
            { label: 'Collection', path: '/books' },
            { label: 'Priority', path: '/featured' },
            { label: 'About', path: '/about' }
          ]).map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`px-8 py-3 rounded-xl text-[10px] font-black uppercase tracking-[0.3em] transition-all duration-500 relative group overflow-hidden ${location.pathname === link.path
                ? (isScrolled ? 'bg-slate-950 text-white shadow-xl shadow-slate-950/10' : 'bg-white text-slate-950 shadow-2xl')
                : (isScrolled ? 'text-slate-500 hover:text-slate-950 hover:bg-white' : 'text-slate-950/60 hover:text-slate-950 hover:bg-white/20')}`}
            >
              <span className="relative z-10">{link.label}</span>
              <div className={`absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-slate-950 transition-all duration-500 scale-0 group-hover:scale-100 ${location.pathname === link.path ? 'scale-0' : ''}`}></div>
            </Link>
          ))}
        </div>

        {/* PERIPHERAL ACTIONS */}
        <div className="flex items-center gap-6">
          <form onSubmit={handleSearch} className="hidden md:flex items-center relative group">
            <FiSearch className={`absolute left-5 transition-colors ${isScrolled ? 'text-slate-400' : 'text-slate-950'}`} size={16} />
            <input
              type="text"
              placeholder="SCAN ARCHIVE..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className={`pl-14 pr-4 py-3 rounded-2xl text-[10px] font-black tracking-widest w-40 focus:w-64 transition-all duration-1000 outline-none border-none ${isScrolled ? 'bg-slate-50 text-slate-950 placeholder-slate-300 focus:bg-white focus:shadow-2xl' : 'bg-white/10 text-slate-950 placeholder-slate-950/40 focus:bg-white/30 backdrop-blur-md'}`}
            />
          </form>

          <Link to="/cart" className={`relative p-3 rounded-2xl transition-all duration-500 group ${isScrolled ? 'hover:bg-slate-50 text-slate-900 border border-slate-100 shadow-sm' : 'bg-white/10 hover:bg-white/20 text-slate-950 backdrop-blur-md'}`}>
            <FiShoppingCart size={20} className="group-hover:translate-x-0.5 transition-transform" />
            {cartItemsCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-slate-950 text-white text-[9px] font-black w-5 h-5 flex items-center justify-center rounded-lg shadow-lg">
                {cartItemsCount}
              </span>
            )}
          </Link>

          {user ? (
            <div className="relative group/identity">
              <button className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all duration-700 overflow-hidden relative shadow-2xl ${isScrolled ? 'bg-slate-950 text-white' : 'bg-white text-slate-950 border border-slate-100 shadow-slate-900/5'}`}>
                {user.avatar ? <img src={user.avatar} className="w-full h-full object-cover" alt="" /> : <FiUser size={20} />}
              </button>

              <div className="absolute right-0 mt-6 w-72 bg-slate-950 text-white rounded-[3rem] p-10 shadow-[0_50px_100px_rgba(0,0,0,0.4)] border border-white/5 opacity-0 invisible group-hover/identity:opacity-100 group-hover/identity:visible transition-all duration-700 translate-y-10 group-hover/identity:translate-y-0 z-50 overflow-hidden">
                <div className="absolute top-0 right-0 p-12 opacity-[0.03] select-none pointer-events-none">
                  <FiUser size={150} />
                </div>
                <div className="relative z-10 space-y-10">
                  <div className="space-y-4">
                    <p className="text-[10px] font-black text-slate-500 uppercase tracking-[0.5em] leading-none mb-1 text-center">Authenticated Subject</p>
                    <h4 className="text-3xl font-black italic tracking-tighter uppercase leading-none text-center">{user.name.split(' ')[0]}</h4>
                  </div>
                  <div className="h-px bg-white/5"></div>
                  <div className="space-y-2">
                    <Link to="/profile" className="flex items-center gap-4 px-6 py-4 bg-white/5 rounded-2xl text-[9px] font-black uppercase tracking-widest hover:bg-white hover:text-slate-950 transition-all group">
                      <FiUser size={16} className="text-indigo-400 group-hover:scale-110 transition-transform" />
                      <span>Account Core</span>
                    </Link>
                    {isAdmin && (
                      <Link to="/admin/dashboard" className="flex items-center gap-4 px-6 py-4 bg-white/5 rounded-2xl text-[9px] font-black uppercase tracking-widest hover:bg-white hover:text-slate-950 transition-all group">
                        <FiArchive size={16} className="text-indigo-400 group-hover:rotate-12 transition-transform" />
                        <span>Admin Layer</span>
                      </Link>
                    )}
                    <button onClick={logout} className="w-full flex items-center gap-4 px-6 py-4 border border-rose-500/20 text-rose-500 rounded-2xl text-[9px] font-black uppercase tracking-widest hover:bg-rose-500 hover:text-white mt-4 transition-all">
                      <FiLogOut size={16} />
                      <span>Sign Out Protocol</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <Link to="/register" className={`px-10 py-4 rounded-2xl text-[10px] font-black uppercase tracking-[0.4em] transition-all duration-700 shadow-2xl shadow-slate-900/10 ${isScrolled ? 'bg-slate-950 text-white hover:bg-slate-800' : 'bg-white text-slate-950 hover:bg-slate-50 shadow-slate-900/20 shadow-[-10px_-10px_30px_rgba(255,255,255,0.5),10px_10px_30px_rgba(0,0,0,0.1)]'}`}>
              Identify
            </Link>
          )}

          {/* MOBILE TOGGLE */}
          <button
            className={`lg:hidden p-3 rounded-2xl transition-all ${isScrolled ? 'bg-slate-950 text-white' : 'bg-white shadow-xl'}`}
            onClick={() => setMobileMenuOpen(true)}
          >
            <FiMenu size={20} />
          </button>
        </div>
      </div>

      {/* MOBILE INTERFACE OVERLAY */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 bg-slate-950 z-[200] p-12 lg:hidden flex flex-col justify-between animate-fade-in text-white overflow-hidden">
          <div className="absolute top-0 right-0 p-40 opacity-[0.02] pointer-events-none select-none">
            <FiGlobe size={400} />
          </div>

          <div className="flex justify-between items-start relative z-10">
            <div className="space-y-2">
              <p className="text-[10px] font-black text-indigo-500 uppercase tracking-widest leading-none mb-1">Aura Studio Mobile Interface</p>
              <h2 className="text-5xl font-black italic tracking-tighter uppercase leading-none">System <br /> Menu.</h2>
            </div>
            <button onClick={() => setMobileMenuOpen(false)} className="p-5 rounded-full bg-white/5 hover:bg-white/10 transition-all">
              <FiX size={28} />
            </button>
          </div>

          <nav className="space-y-10 relative z-10">
            {(isAdmin ? ['Dashboard', 'Inventory', 'Orders', 'Members'] : ['Home', 'Collection', 'Priority', 'About']).map((link, i) => (
              <Link
                key={i}
                to={link === 'Home' ? '/' : link === 'Collection' ? '/books' : link === 'Priority' ? '/featured' : link === 'About' ? '/about' : `/admin/${link.toLowerCase()}`}
                onClick={() => setMobileMenuOpen(false)}
                className="block text-7xl font-black text-white/10 italic tracking-tighter uppercase leading-none transition-all hover:text-white hover:translate-x-6 active:text-indigo-500"
              >
                {link}<span className="text-white">.</span>
              </Link>
            ))}
          </nav>

          <div className="flex flex-col gap-8 pt-12 border-t border-white/5 relative z-10">
            <div className="flex justify-between text-[10px] font-black text-slate-500 uppercase tracking-widest italic">
              <span>Status: Online_Global</span>
              <span>Sync: Active</span>
            </div>
            {!user ? (
              <Link to="/login" className="w-full py-8 bg-white text-slate-950 rounded-[3rem] text-center text-[10px] font-black uppercase tracking-[0.5em] shadow-2xl hover:bg-indigo-600 hover:text-white transition-all" onClick={() => setMobileMenuOpen(false)}>Member Signature Required</Link>
            ) : (
              <button onClick={() => { logout(); setMobileMenuOpen(false); }} className="w-full py-8 border border-rose-500/20 text-rose-500 rounded-[3rem] text-[10px] font-black uppercase tracking-[0.5em] hover:bg-rose-500 hover:text-white transition-all">Deactivate Current Protocol</button>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
