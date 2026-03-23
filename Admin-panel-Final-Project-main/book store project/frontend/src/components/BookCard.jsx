import { Link } from 'react-router-dom';
import { FiHeart, FiShoppingCart, FiEye, FiArrowUpRight, FiMinus, FiStar } from 'react-icons/fi';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

const BookCard = ({ book }) => {
  const { addToCart } = useCart();
  const { addToWishlist, isInWishlist, removeFromWishlist } = useWishlist();
  const { isAuthenticated } = useAuth();

  const inWishlist = isInWishlist(book._id);

  const handleAddToCart = async (e) => {
    e.preventDefault();
    if (!isAuthenticated) return toast.error('Authentication Required');
    try {
      await addToCart(book._id, 1);
      toast.success('Style Indexed');
    } catch (error) {
      toast.error('Sync Error');
    }
  };

  const toggleWishlist = async (e) => {
    e.preventDefault();
    if (!isAuthenticated) return toast.error('Authentication Required');
    try {
      if (inWishlist) {
        await removeFromWishlist(book._id);
        toast.success('Released from Vault');
      } else {
        await addToWishlist(book._id);
        toast.success('Stored in Vault');
      }
    } catch (error) {
      toast.error('Sync Error');
    }
  };

  const discountPrice = book.discount > 0
    ? book.price * (1 - book.discount / 100)
    : book.price;

  return (
    <div className="group animate-fade-in relative">
      {/* Visual Container */}
      <div className="aspect-[3/4] rounded-[2.5rem] bg-slate-50 overflow-hidden relative shadow-2xl transition-all duration-700 group-hover:shadow-slate-900/10 group-hover:-translate-y-2 border border-slate-100">
        <img
          src={book.coverImage || 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=800'}
          className="w-full h-full object-cover transition-transform duration-[2000ms] group-hover:scale-110"
          alt={book.title}
        />

        {/* Floating Badges */}
        <div className="absolute top-6 left-6 flex flex-col gap-3 z-20">
          {book.discount > 0 && (
            <div className="px-4 py-2 bg-slate-950 text-white rounded-xl text-[8px] font-bold uppercase tracking-widest shadow-xl">
              -{book.discount}% OFF
            </div>
          )}
          {book.featured && (
            <div className="px-4 py-2 bg-white text-slate-950 rounded-xl text-[8px] font-bold uppercase tracking-widest shadow-xl flex items-center gap-2 border border-slate-100">
              <FiStar className="text-yellow-400 fill-current" size={8} /> FEATURED
            </div>
          )}
        </div>

        {/* Global Action Overlay */}
        <div className="absolute inset-x-6 bottom-6 flex items-center justify-between gap-4 translate-y-24 group-hover:translate-y-0 transition-transform duration-700 z-20">
          <button
            onClick={handleAddToCart}
            className="flex-1 py-4 bg-slate-950 text-white rounded-2xl font-bold text-[10px] uppercase tracking-widest hover:bg-slate-800 transition-colors shadow-2xl flex items-center justify-center gap-3 active:scale-95"
          >
            Add To Bag
          </button>
          <button
            onClick={toggleWishlist}
            className={`p-4 rounded-2xl transition-all duration-500 shadow-2xl active:scale-95 ${inWishlist ? 'bg-rose-500 text-white' : 'bg-white text-slate-950 hover:bg-slate-50'}`}
          >
            <FiHeart className={inWishlist ? 'fill-current' : ''} size={16} />
          </button>
        </div>

        {/* Quick View Button */}
        <Link
          to={`/books/${book._id}`}
          className="absolute top-6 right-6 p-4 bg-white/10 backdrop-blur-md rounded-2xl text-white opacity-0 group-hover:opacity-100 transition-opacity duration-700 z-20 shadow-2xl hover:bg-white hover:text-slate-950"
        >
          <FiEye size={16} />
        </Link>

        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
      </div>

      {/* Meta Container */}
      <div className="mt-8 space-y-3 px-2">
        <div className="flex items-center justify-between gap-4">
          <Link to={`/books/${book._id}`}>
            <h3 className="text-xl font-black italic tracking-tighter uppercase text-slate-950 hover:text-indigo-600 transition-colors leading-none truncate max-w-[200px]">
              {book.title}
            </h3>
          </Link>
          <p className="text-[10px] font-bold text-slate-300 uppercase tracking-widest">/ {book.author?.name?.split(' ')[0] || 'AURA'} /</p>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-baseline gap-4">
            <span className="text-2xl font-black italic tracking-tighter text-slate-950">₹{discountPrice.toLocaleString()}</span>
            {book.discount > 0 && <span className="text-xs font-bold text-slate-300 line-through">₹{book.price.toLocaleString()}</span>}
          </div>
          <div className="flex items-center gap-2">
            <span className="w-6 h-px bg-slate-100"></span>
            <p className="text-[8px] font-bold text-slate-400 uppercase tracking-widest">{book.stock} IN STOCK</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookCard;
