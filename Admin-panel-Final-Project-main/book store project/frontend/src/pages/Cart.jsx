import { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import Loading from '../components/Loading';
import { FiTrash2, FiPlus, FiMinus, FiShoppingBag, FiArrowRight, FiShield, FiMinusCircle, FiPlusCircle, FiActivity, FiDatabase, FiCommand } from 'react-icons/fi';
import toast from 'react-hot-toast';

const Cart = () => {
  const { isAuthenticated } = useAuth();
  const { cart, loading, updateCartItem, removeFromCart, fetchCart, getCartTotal } = useCart();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    fetchCart();
  }, [isAuthenticated]);

  const handleQuantityChange = async (itemId, newQuantity) => {
    if (newQuantity < 1) return;
    try {
      await updateCartItem(itemId, newQuantity);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to update block');
    }
  };

  const handleRemoveItem = async (itemId) => {
    try {
      await removeFromCart(itemId);
      toast.success('Artifact de-indexed from bag');
    } catch (error) {
      toast.error('De-indexing failed');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-aura">
        <Loading size="lg" />
      </div>
    );
  }

  if (!cart || !cart.items || cart.items.length === 0) {
    return (
      <div className="min-h-screen bg-aura flex items-center justify-center py-40">
        <div className="max-w-4xl mx-auto px-10 text-center space-y-12">
          <div className="relative inline-block">
            <div className="w-32 h-32 bg-slate-950 rounded-[3rem] flex items-center justify-center text-white mx-auto shadow-2xl relative z-10">
              <FiShoppingBag size={48} className="animate-pulse-soft" />
            </div>
            <div className="absolute -inset-4 border-2 border-dashed border-slate-200 rounded-[4rem] animate-spin-slow"></div>
          </div>
          <div className="space-y-4">
            <h2 className="text-5xl font-black text-slate-950 italic uppercase tracking-tighter">Bag_Manifest: Empty.</h2>
            <p className="text-slate-400 font-medium text-lg italic mt-4 max-w-md mx-auto">"There are no artifacts currently staged for acquisition. Standard catalog browsing is recommended."</p>
          </div>
          <Link
            to="/books"
            className="premium-pill inline-flex items-center gap-4 group"
          >
            Enter Collection <FiArrowRight className="group-hover:translate-x-3 transition-transform" />
          </Link>
        </div>
      </div>
    );
  }

  const subtotal = getCartTotal();
  const shipping = subtotal > 5000 ? 0 : 500; // Adjusted for premium store
  const tax = subtotal * 0.12;
  const total = subtotal + shipping + tax;

  return (
    <div className="min-h-screen bg-aura pt-40 pb-40 px-6 lg:px-12">
      <div className="max-w-[1500px] mx-auto space-y-24">

        {/* --- HEADER: SYNC STATUS --- */}
        <div className="flex flex-col lg:flex-row items-end justify-between gap-12 pb-16 border-b border-slate-950/10">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-4 bg-indigo-50 px-6 py-2.5 rounded-full border border-indigo-100">
              <FiActivity size={12} className="text-indigo-600 animate-pulse" />
              <span className="text-[10px] font-black text-indigo-900 uppercase tracking-[0.5em]">Staging_Interface / Active</span>
            </div>
            <h1 className="text-7xl lg:text-[9rem] font-black text-slate-950 italic tracking-tighter uppercase leading-[0.8] mix-blend-difference">
              Your <br /> <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-rose-500">Manifest.</span>
            </h1>
          </div>
          <div className="flex items-center gap-12 text-right">
            <div className="space-y-2">
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">ARTIFACTS_STAGED</p>
              <p className="text-5xl font-black italic tracking-tighter text-slate-950">{cart.items.length}</p>
            </div>
            <div className="w-px h-12 bg-slate-200"></div>
            <div className="space-y-2">
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">TOTAL_VALUATION</p>
              <p className="text-5xl font-black italic tracking-tighter text-indigo-600">₹{total.toLocaleString()}</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-20 items-start">

          {/* --- MANIFEST LIST: ARCHITECTURAL CARDS --- */}
          <div className="lg:col-span-8 space-y-8">
            {cart.items.map((item) => {
              const book = item.book;
              const price = book.discount > 0
                ? book.price * (1 - book.discount / 100)
                : book.price;
              const itemTotal = price * item.quantity;

              return (
                <div key={item._id} className="group relative bg-white rounded-[3.5rem] p-10 border border-slate-100 shadow-[0_40px_80px_-40px_rgba(0,0,0,0.05)] hover:border-slate-300 transition-all duration-700 overflow-hidden">
                  <div className="absolute top-0 right-0 p-20 opacity-[0.02] pointer-events-none select-none">
                    <FiDatabase size={200} />
                  </div>

                  <div className="flex flex-col md:flex-row gap-12 relative z-10">
                    {/* Artifact Visual */}
                    <div className="md:w-56 aspect-[3/4] rounded-[2rem] overflow-hidden bg-slate-50 relative group/img">
                      <img
                        src={book.coverImage || 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=800'}
                        alt={book.title}
                        className="w-full h-full object-cover transition-transform duration-[2000ms] group-hover/img:scale-110"
                      />
                      <div className="absolute inset-0 bg-slate-950/20 opacity-0 group-hover/img:opacity-100 transition-opacity"></div>
                    </div>

                    {/* Metadata & Operations */}
                    <div className="flex-1 flex flex-col justify-between py-2">
                      <div className="space-y-4">
                        <div className="flex justify-between items-start gap-4">
                          <div>
                            <Link to={`/books/${book._id}`}>
                              <h3 className="text-3xl font-black text-slate-950 italic uppercase tracking-tighter hover:text-indigo-600 transition-colors leading-none mb-3">
                                {book.title}
                              </h3>
                            </Link>
                            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-3">
                              <FiCommand className="text-indigo-500" /> REF: {book.author?.name || 'AURA_COLLECTIVE'}
                            </p>
                          </div>
                          <button
                            onClick={() => handleRemoveItem(item._id)}
                            className="p-4 bg-rose-50 text-rose-500 rounded-2xl hover:bg-rose-500 hover:text-white transition-all duration-500"
                          >
                            <FiTrash2 size={18} />
                          </button>
                        </div>

                        <div className="flex items-center gap-8 pt-4">
                          <div className="space-y-1">
                            <p className="text-[8px] font-black text-slate-300 uppercase tracking-[0.3em]">UNIT_VALUATION</p>
                            <p className="text-xl font-black text-slate-950 italic tracking-tighter">₹{price.toLocaleString()}</p>
                          </div>
                          <div className="w-px h-8 bg-slate-100"></div>
                          <div className="space-y-1">
                            <p className="text-[8px] font-black text-slate-300 uppercase tracking-[0.3em]">STOCK_STAMP</p>
                            <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">{book.stock > 0 ? 'AVAILABLE' : 'OUT_OF_NODES'}</p>
                          </div>
                        </div>
                      </div>

                      {/* Operation Bar */}
                      <div className="flex flex-col sm:flex-row items-center justify-between gap-8 pt-10 border-t border-slate-50">
                        <div className="flex items-center gap-6 bg-slate-50 p-2 rounded-[1.5rem] border border-slate-100">
                          <button
                            onClick={() => handleQuantityChange(item._id, item.quantity - 1)}
                            disabled={item.quantity <= 1}
                            className="w-10 h-10 flex items-center justify-center bg-white rounded-xl shadow-sm text-slate-400 hover:text-slate-950 disabled:opacity-30 transition-all"
                          >
                            <FiMinus size={14} />
                          </button>
                          <span className="text-sm font-black text-slate-950 w-8 text-center">{item.quantity < 10 ? `0${item.quantity}` : item.quantity}</span>
                          <button
                            onClick={() => handleQuantityChange(item._id, item.quantity + 1)}
                            disabled={item.quantity >= book.stock}
                            className="w-10 h-10 flex items-center justify-center bg-white rounded-xl shadow-sm text-slate-400 hover:text-slate-950 disabled:opacity-30 transition-all"
                          >
                            <FiPlus size={14} />
                          </button>
                        </div>

                        <div className="text-right space-y-1">
                          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">BLOCK_TOTAL</p>
                          <p className="text-3xl font-black text-indigo-600 italic tracking-tighter">₹{itemTotal.toLocaleString()}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* --- SETTLEMENT CORE: SLIDING SIDEBAR --- */}
          <div className="lg:col-span-4 lg:sticky top-40">
            <div className="bg-slate-950 text-white rounded-[4rem] p-12 space-y-12 shadow-[0_100px_150px_-50px_rgba(0,0,0,0.4)] relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(circle_at_100%_0%,rgba(99,102,241,0.1)_0%,transparent_50%)]"></div>
              <div className="absolute bottom-0 right-0 p-12 opacity-[0.03] pointer-events-none group-hover:opacity-10 transition-opacity duration-1000">
                <FiShield size={250} />
              </div>

              <div className="relative z-10 space-y-10">
                <div className="space-y-4 pb-10 border-b border-white/5">
                  <h2 className="text-4xl font-black italic uppercase tracking-tighter">Settlement <br /> Protocol.</h2>
                  <p className="text-[10px] font-black text-slate-500 uppercase tracking-[0.4em]">Valuation Summary / v9.0</p>
                </div>

                <div className="space-y-6">
                  <div className="flex justify-between items-center text-sm font-medium">
                    <span className="text-slate-500 uppercase tracking-widest">MANIFEST_VAL</span>
                    <span className="font-black italic">₹{subtotal.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center text-sm font-medium">
                    <span className="text-slate-500 uppercase tracking-widest">TRANSIT_FEE</span>
                    <span className={`${shipping === 0 ? 'text-emerald-500' : ''} font-black italic`}>{shipping === 0 ? 'WAVIED' : `₹${shipping.toLocaleString()}`}</span>
                  </div>
                  <div className="flex justify-between items-center text-sm font-medium">
                    <span className="text-slate-500 uppercase tracking-widest">PROTOCOL_TAX (12%)</span>
                    <span className="font-black italic">₹{tax.toLocaleString()}</span>
                  </div>

                  {subtotal < 5000 && (
                    <div className="bg-indigo-600/10 border border-indigo-600/20 p-6 rounded-3xl space-y-2">
                      <p className="text-[10px] font-black text-indigo-400 uppercase tracking-widest">ELIGIBILITY_GAP</p>
                      <p className="text-xs font-medium text-slate-300 italic leading-relaxed">Stage ₹{(5000 - subtotal).toLocaleString()} more for complimentary global transit.</p>
                    </div>
                  )}
                </div>

                <div className="pt-10 border-t border-white/5 space-y-10">
                  <div className="flex justify-between items-end">
                    <div className="space-y-1">
                      <p className="text-[10px] font-black text-indigo-500 uppercase tracking-[0.5em]">GRAND_TOTAL</p>
                      <p className="text-6xl font-black italic tracking-tighter text-white">₹{total.toLocaleString()}</p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <Link
                      to="/checkout"
                      className="block w-full py-8 bg-indigo-600 text-white text-center rounded-[2.5rem] font-black text-xs uppercase tracking-[0.4em] hover:bg-white hover:text-slate-950 transition-all duration-700 shadow-2xl shadow-indigo-600/20 group"
                    >
                      Execute_Acquisition <FiArrowRight className="inline-block ml-4 group-hover:translate-x-2 transition-transform" />
                    </Link>
                    <Link
                      to="/books"
                      className="block w-full text-center py-4 text-slate-500 hover:text-white text-[10px] font-black uppercase tracking-[0.3em] transition-colors"
                    >
                      Return_To_Search
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            {/* Security Proof */}
            <div className="mt-8 flex items-center justify-center gap-8 opacity-40 grayscale group-hover:grayscale-0 transition-all duration-700">
              <FiShield className="text-slate-400" size={24} />
              <div className="h-px w-20 bg-slate-200"></div>
              <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Aura_Secure_Tunnel_Active</p>
            </div>
          </div>
        </div>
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

export default Cart;
