import { useState, useEffect } from 'react';
import api from '../utils/api';
import BookCard from '../components/BookCard';
import Loading from '../components/Loading';
import { FiStar, FiArrowRight, FiTarget, FiZap, FiShoppingBag, FiLayers } from 'react-icons/fi';
import { Link } from 'react-router-dom';

const Featured = () => {
    const [featuredBooks, setFeaturedBooks] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchFeatured();
    }, []);

    const fetchFeatured = async () => {
        try {
            const response = await api.get('/books?featured=true');
            setFeaturedBooks(response.data?.data || []);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    if (loading) return <div className="h-screen flex items-center justify-center bg-[#fbfbfb]"><Loading size="lg" /></div>;

    return (
        <div className="min-h-screen bg-white pt-40 pb-40 px-6 lg:px-12">
            <div className="max-w-7xl mx-auto space-y-32">

                {/* Header: Simplified Elegance */}
                <header className="flex flex-col md:flex-row items-end justify-between gap-12 border-b border-slate-100 pb-16">
                    <div className="space-y-6">
                        <div className="inline-flex items-center gap-4 px-6 py-2 bg-slate-950 text-white rounded-full text-[10px] font-bold uppercase tracking-[0.4em]">
                            <FiStar size={12} className="text-yellow-400 fill-current" /> Priority Selection
                        </div>
                        <h1 className="text-6xl md:text-8xl font-black text-slate-950 tracking-tighter italic uppercase leading-none">
                            Elite <br /> <span className="text-slate-200">Validation.</span>
                        </h1>
                    </div>
                    <p className="text-slate-400 font-medium text-xl max-w-xs text-right italic leading-none lowercase">
                        / / products currently identified as the standard of modern menswear.
                    </p>
                </header>

                {/* Grid: Clean and Spacious */}
                {featuredBooks.length === 0 ? (
                    <div className="py-40 text-center space-y-12 bg-slate-50 rounded-[4rem] border border-slate-100">
                        <FiTarget className="mx-auto text-slate-200" size={64} />
                        <div className="space-y-4">
                            <h2 className="text-3xl font-black italic uppercase tracking-tighter">Null Drop Detected.</h2>
                            <p className="text-slate-400 font-medium italic">No items currently hold the featured status.</p>
                        </div>
                        <Link to="/books" className="premium-button inline-flex items-center gap-4 mx-auto">
                            Explore Registry <FiArrowRight />
                        </Link>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-16">
                        {featuredBooks.map((book) => (
                            <div key={book._id} className="animate-fade-in group">
                                <BookCard book={book} />
                                <div className="mt-8 flex items-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-700">
                                    <span className="w-12 h-px bg-slate-950"></span>
                                    <p className="text-[8px] font-bold text-slate-400 uppercase tracking-widest">ID_REG: {book._id.slice(-8)}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {/* Contextual CTA */}
                <section className="py-32 bg-slate-950 text-white rounded-[4rem] text-center space-y-12 relative overflow-hidden group">
                    <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.05]"></div>
                    <FiLayers className="absolute top-10 right-10 text-slate-700 w-32 h-32 rotate-12 group-hover:rotate-45 transition-transform duration-1000" />

                    <div className="space-y-6 relative z-10">
                        <h2 className="text-4xl md:text-6xl font-black italic uppercase tracking-tighter leading-none">Access the <br /> Full Register.</h2>
                        <p className="text-slate-400 font-medium text-xl max-w-xl mx-auto leading-relaxed">
                            Discover the complete collection of modern essentials and architectural silhouettes.
                        </p>
                    </div>

                    <div className="relative z-10">
                        <Link to="/books" className="px-16 py-8 bg-white text-slate-950 rounded-full font-bold text-sm uppercase tracking-widest hover:scale-105 transition-transform shadow-2xl inline-flex items-center gap-6">
                            View All Artifacts <FiArrowRight />
                        </Link>
                    </div>
                </section>
            </div>
        </div>
    );
};

export default Featured;
