import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import api from '../utils/api';
import BookCard from '../components/BookCard';
import Loading from '../components/Loading';
import ErrorMessage from '../components/ErrorMessage';
import { FiSearch, FiFilter, FiX, FiGrid, FiList, FiCommand, FiActivity, FiTerminal, FiDatabase, FiArrowRight, FiSliders, FiMinus, FiHash, FiShoppingBag, FiLayers, FiZap, FiTarget } from 'react-icons/fi';

const Books = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [books, setBooks] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [totalPages, setTotalPages] = useState(1);
  const [currentPage, setCurrentPage] = useState(1);
  const [viewMode, setViewMode] = useState('grid');
  const [showFilters, setShowFilters] = useState(false);
  const [stats, setStats] = useState({ totalBooks: 0, totalCategories: 0 });

  const [filters, setFilters] = useState({
    search: searchParams.get('search') || '',
    category: searchParams.get('category') || '',
    minPrice: '',
    maxPrice: '',
    sort: '-createdAt',
  });

  const fetchBooks = async () => {
    try {
      setLoading(true);
      const params = new URLSearchParams({
        page: currentPage,
        limit: 12,
        ...Object.fromEntries(Object.entries(filters).filter(([_, v]) => v)),
      });
      const response = await api.get(`/books?${params}`);
      setBooks(response.data.data);
      setTotalPages(response.data.pages);
    } catch (err) {
      setError('Database link interrupted.');
    } finally {
      setLoading(false);
    }
  };

  const fetchInitialData = async () => {
    try {
      const [catRes, statsRes] = await Promise.all([
        api.get('/categories'),
        api.get('/books/stats')
      ]);
      setCategories(catRes.data.data);
      setStats({
        totalBooks: statsRes.data?.data?.books || 0,
        totalCategories: catRes.data.data.length
      });
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchInitialData();
  }, []);

  useEffect(() => {
    fetchBooks();
  }, [currentPage, filters]);

  const handleFilterChange = (key, value) => {
    setFilters({ ...filters, [key]: value });
    setCurrentPage(1);
  };

  return (
    <div className="min-h-screen bg-aura pt-40 pb-40 px-6 lg:px-12">
      <div className="max-w-[1700px] mx-auto space-y-24">

        {/* --- ARCHITECTURAL HEADER: COLLECTION CORE --- */}
        <header className="relative group">
          <div className="flex flex-col lg:flex-row items-end justify-between gap-12 pb-24 border-b-2 border-slate-950">
            <div className="space-y-12 max-w-4xl">
              <div className="flex items-center gap-6">
                <div className="w-16 h-16 bg-slate-950 rounded-[1.5rem] flex items-center justify-center text-white shadow-2xl group-hover:rotate-[45deg] transition-all duration-700">
                  <FiLayers size={32} />
                </div>
                <div>
                  <p className="text-[10px] font-black text-indigo-500 uppercase tracking-[0.5em] leading-none mb-2">SYSTEM REGISTRY / CLASSIFIED</p>
                  <h1 className="text-7xl md:text-[8rem] font-black text-slate-950 italic tracking-tighter uppercase leading-[0.7] transition-all duration-1000 group-hover:tracking-normal">
                    The <br /> <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-rose-500">Collection.</span>
                  </h1>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                <p className="text-xl font-medium text-slate-500 italic leading-relaxed">
                  "Accessing the full archive of modern menswear. Every piece is validated against the Aura Protocol for silhouette excellence and textile complexity."
                </p>
                <div className="flex items-center gap-12">
                  <div className="space-y-2">
                    <p className="text-4xl font-black italic tracking-tighter text-slate-950">{stats.totalBooks.toLocaleString()}</p>
                    <p className="text-[9px] font-black text-slate-400 uppercase tracking-[0.3em]">TOTAL_SKUS_INDEXED</p>
                  </div>
                  <div className="w-px h-12 bg-slate-200"></div>
                  <div className="space-y-2">
                    <p className="text-4xl font-black italic tracking-tighter text-slate-950">{stats.totalCategories}</p>
                    <p className="text-[9px] font-black text-slate-400 uppercase tracking-[0.3em]">ACTIVE_DROP_LINES</p>
                  </div>
                </div>
              </div>
            </div>

            {/* View Control / Display Node */}
            <div className="flex items-center gap-4 bg-white/50 backdrop-blur-2xl p-2.5 rounded-[2.5rem] border border-slate-200 shadow-xl group/controls">
              <button onClick={() => setViewMode('grid')} className={`flex items-center gap-3 px-8 py-4 rounded-[2rem] transition-all duration-500 font-black text-[10px] uppercase tracking-widest ${viewMode === 'grid' ? 'bg-slate-950 text-white shadow-2xl' : 'text-slate-400 hover:text-slate-950 hover:bg-white'}`}>
                <FiGrid size={18} /> Grid_View
              </button>
              <button onClick={() => setViewMode('list')} className={`flex items-center gap-3 px-8 py-4 rounded-[2rem] transition-all duration-500 font-black text-[10px] uppercase tracking-widest ${viewMode === 'list' ? 'bg-slate-950 text-white shadow-2xl' : 'text-slate-400 hover:text-slate-950 hover:bg-white'}`}>
                <FiList size={18} /> List_Scan
              </button>
            </div>
          </div>
        </header>

        {/* --- DYNAMIC PARAMETER INTERFACE --- */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">

          {/* SEARCH COMMAND MODULE */}
          <div className="lg:col-span-8 relative group">
            <div className="absolute left-10 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-indigo-600 transition-colors pointer-events-none">
              <FiSearch size={24} />
            </div>
            <input
              type="text"
              placeholder="SCAN ARCHIVE: BRAND, CATEGORY, OR STYLE_ID..."
              className="w-full pl-24 pr-12 py-10 bg-white border-2 border-slate-100 rounded-[3.5rem] shadow-[0_40px_80px_-20px_rgba(0,0,0,0.05)] text-sm font-black text-slate-950 placeholder-slate-200 focus:border-indigo-600 focus:bg-white transition-all duration-700 outline-none uppercase tracking-widest leading-none italic"
              value={filters.search}
              onChange={(e) => handleFilterChange('search', e.target.value)}
            />
            <div className="absolute right-10 top-1/2 -translate-y-1/2 flex items-center gap-4 opacity-20 hidden md:flex">
              <span className="px-3 py-1 bg-slate-100 rounded-lg text-[10px] font-black flex items-center gap-2"><FiCommand size={10} /> SCAN</span>
            </div>
          </div>

          {/* FILTER TOGGLE & SORT NODE */}
          <div className="lg:col-span-4 flex items-center gap-6">
            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`flex-1 group flex items-center justify-center gap-4 py-10 rounded-[3.5rem] text-[10px] font-black uppercase tracking-[0.4em] transition-all duration-700 border-2 ${showFilters ? 'bg-indigo-600 text-white border-indigo-600 shadow-2xl shadow-indigo-600/30 rotate-1' : 'bg-white border-slate-100 text-slate-950 hover:border-slate-400 hover:-translate-y-1'}`}
            >
              <FiSliders className={showFilters ? 'animate-spin-slow' : ''} />
              {showFilters ? 'SYNC_ACTIVE' : 'ADJUST_FILTERS'}
            </button>
            <div className="flex-1 relative group">
              <select
                className="w-full py-10 pr-12 pl-10 bg-slate-950 text-white rounded-[3.5rem] text-[10px] font-black uppercase tracking-widest outline-none appearance-none cursor-pointer hover:bg-indigo-600 transition-all duration-700 shadow-2xl italic"
                value={filters.sort}
                onChange={(e) => handleFilterChange('sort', e.target.value)}
              >
                <option value="-createdAt">NEW_STATUS</option>
                <option value="-ratings.average">TOP_RATED</option>
                <option value="price">PRICE_LOW</option>
                <option value="-price">PRICE_HIGH</option>
              </select>
              <FiTarget className="absolute right-10 top-1/2 -translate-y-1/2 text-indigo-400 group-hover:text-white pointer-events-none transition-colors" size={16} />
            </div>
          </div>
        </div>

        {/* --- COLLAPSIBLE SYSTEM PARAMETERS --- */}
        {showFilters && (
          <div className="bg-white p-16 rounded-[5rem] border-2 border-slate-950 shadow-2xl animate-fadeIn relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-2 bg-indigo-600"></div>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-12 relative z-10">
              <div className="space-y-6">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.5em] flex items-center gap-3">
                  <FiHash size={12} /> DROP_CATEGORY
                </label>
                <select
                  className="w-full p-8 bg-slate-50 border-none rounded-[2.5rem] text-[11px] font-black uppercase tracking-widest outline-none focus:ring-4 focus:ring-indigo-100 transition-all italic"
                  value={filters.category}
                  onChange={(e) => handleFilterChange('category', e.target.value)}
                >
                  <option value="">ALL_CATEGORIES</option>
                  {categories.map(c => <option key={c._id} value={c.slug}>{c.name}</option>)}
                </select>
              </div>
              <div className="space-y-6">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.5em] flex items-center gap-3">
                  <FiZap size={12} /> VALUE_CEILING
                </label>
                <div className="relative">
                  <span className="absolute left-8 top-1/2 -translate-y-1/2 text-slate-400 font-black italic text-xs">₹</span>
                  <input
                    type="number"
                    placeholder="MAX_VAL"
                    className="w-full p-8 pl-14 bg-slate-50 border-none rounded-[2.5rem] text-[11px] font-black outline-none focus:ring-4 focus:ring-indigo-100 transition-all"
                    value={filters.maxPrice}
                    onChange={(e) => handleFilterChange('maxPrice', e.target.value)}
                  />
                </div>
              </div>
              <div className="md:col-span-2 flex items-end justify-end pt-8">
                <button
                  onClick={() => setFilters({ search: '', category: '', minPrice: '', maxPrice: '', sort: '-createdAt' })}
                  className="group flex items-center gap-4 px-12 py-8 bg-rose-500/10 text-rose-600 rounded-[2.5rem] text-[10px] font-black uppercase tracking-[0.4em] hover:bg-rose-500 hover:text-white transition-all duration-700"
                >
                  <FiX className="group-hover:rotate-90 transition-transform" /> RESET_ALL_CONSTRAINTS
                </button>
              </div>
            </div>
          </div>
        )}

        {/* --- REGISTRY STATUS / PRODUCTS GRID --- */}
        <section className="relative">
          {loading ? (
            <div className="py-60 flex flex-col items-center justify-center space-y-8 animate-pulse">
              <div className="w-24 h-24 border-4 border-slate-200 border-t-indigo-600 rounded-full animate-spin"></div>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.5em]">SYNCING_REGISTRY...</p>
            </div>
          ) : books.length === 0 ? (
            <div className="py-60 text-center bg-white rounded-[5rem] border-4 border-dashed border-slate-100 flex flex-col items-center justify-center space-y-12 animate-fadeIn">
              <div className="w-32 h-32 bg-slate-50 rounded-full flex items-center justify-center text-slate-200 shadow-inner">
                <FiActivity size={64} className="animate-pulse-soft" />
              </div>
              <div className="space-y-4">
                <h3 className="text-5xl font-black text-slate-950 italic uppercase tracking-tighter">NULL_SET_DETECTED.</h3>
                <p className="text-slate-400 font-medium text-lg italic tracking-tight">No artifacts matching the current protocol parameters were found in the archive.</p>
              </div>
              <button
                onClick={() => setFilters({ search: '', category: '', minPrice: '', maxPrice: '', sort: '-createdAt' })}
                className="px-16 py-8 bg-slate-950 text-white rounded-[2.5rem] font-black text-[10px] uppercase tracking-[0.5em] shadow-2xl hover:bg-indigo-600 transition-all duration-700"
              >
                INITIALIZE_GLOBAL_REFRESH
              </button>
            </div>
          ) : (
            <div className="space-y-40">
              <div className={`grid ${viewMode === 'grid' ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4' : 'grid-cols-1'} gap-12 lg:gap-16`}>
                {books.map((book, idx) => (
                  <div key={book._id} className="animate-fadeIn hover-lift" style={{ animationDelay: `${idx * 100}ms` }}>
                    <BookCard book={book} />
                    <div className="mt-6 flex items-center justify-between opacity-40 group-hover:opacity-100 transition-opacity">
                      <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest leading-none">OBJECT_ID: {book._id.slice(-8)}</p>
                      <div className="h-px flex-1 bg-slate-100 mx-6"></div>
                      <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest leading-none">{new Date(book.createdAt).toLocaleDateString()}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* --- PAGINATION PROTOCOL: OVERSIZED --- */}
              {totalPages > 1 && (
                <div className="flex flex-col md:flex-row items-center justify-between gap-12 py-20 border-t border-slate-950">
                  <div className="space-y-2">
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.5em]">SYSTEM_NAVIGATION_LOG</p>
                    <h4 className="text-3xl font-black text-slate-950 italic uppercase tracking-tighter leading-none">Page Index <span className="text-indigo-600">{currentPage}</span> of {totalPages}</h4>
                  </div>

                  <div className="flex items-center gap-6">
                    <button
                      onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                      disabled={currentPage === 1}
                      className="px-12 py-6 bg-white border-2 border-slate-950 rounded-[2.5rem] text-[10px] font-black uppercase tracking-[0.4em] text-slate-950 hover:bg-slate-950 hover:text-white transition-all duration-700 disabled:opacity-20 disabled:border-slate-100 shadow-2xl group"
                    >
                      <FiMinus className="inline-block mr-4 group-hover:-translate-x-2 transition-transform" /> PREV_BLOCK
                    </button>

                    <div className="hidden lg:flex items-center gap-4">
                      {Array.from({ length: totalPages }, (_, i) => i + 1).map(n => (
                        <button
                          key={n}
                          onClick={() => setCurrentPage(n)}
                          className={`w-16 h-16 rounded-[1.5rem] text-xs font-black transition-all duration-700 ${currentPage === n ? 'bg-indigo-600 text-white shadow-2xl rotate-3' : 'bg-white text-slate-400 hover:bg-slate-50 border border-slate-100'}`}
                        >
                          {n < 10 ? `0${n}` : n}
                        </button>
                      ))}
                    </div>

                    <button
                      onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                      disabled={currentPage === totalPages}
                      className="px-12 py-6 bg-slate-950 text-white rounded-[2.5rem] text-[10px] font-black uppercase tracking-[0.4em] hover:bg-indigo-600 transition-all duration-700 disabled:opacity-50 shadow-2xl group"
                    >
                      NEXT_BLOCK <FiArrowRight className="inline-block ml-4 group-hover:translate-x-2 transition-transform" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </section>
      </div>

      <style jsx>{`
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-spin-slow {
          animation: spin-slow 15s linear infinite;
        }
      `}</style>
    </div>
  );
};

export default Books;
