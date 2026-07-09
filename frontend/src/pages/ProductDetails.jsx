import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Heart, Minus, Plus, ShieldCheck, Truck, RefreshCw } from 'lucide-react';
import toast from 'react-hot-toast';
import { productApi } from '../api/productApi';
import { userApi } from '../api/userApi';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useAuth } from '../context/AuthContext';
import StarRating from '../components/ui/StarRating';
import Loader from '../components/ui/Loader';
import ProductGrid from '../components/product/ProductGrid';
import { formatNaira, formatDate } from '../utils/format';

const TABS = ['Description', 'Ingredients', 'How to Use', 'Reviews'];

const ProductDetails = () => {
  const { slug } = useParams();
  const [product, setProduct] = useState(null);
  const [related, setRelated] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeImage, setActiveImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('Description');
  const [reviewForm, setReviewForm] = useState({ rating: 5, comment: '' });
  const [submittingReview, setSubmittingReview] = useState(false);

  const { addItem } = useCart();
  const { isWishlisted, toggleWishlist } = useWishlist();
  const { user } = useAuth();

  useEffect(() => {
    let active = true;
    setLoading(true);
    setActiveImage(0);
    setQuantity(1);
    setActiveTab('Description');

    Promise.all([productApi.getOne(slug), productApi.getRelated(slug)])
      .then(([productRes, relatedRes]) => {
        if (!active) return;
        setProduct(productRes.data.product);
        setRelated(relatedRes.data.products);
        if (user) userApi.trackRecentlyViewed(productRes.data.product._id).catch(() => {});
      })
      .catch(() => {})
      .finally(() => active && setLoading(false));

    return () => {
      active = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [slug]);

  if (loading) return <Loader label="Loading product" />;
  if (!product) {
    return (
      <div className="container-page py-24 text-center">
        <h2 className="font-display text-3xl mb-4">Product not found</h2>
        <Link to="/shop" className="btn-primary">Back to Shop</Link>
      </div>
    );
  }

  const wishlisted = isWishlisted(product._id);

  const submitReview = async (e) => {
    e.preventDefault();
    if (!user) {
      toast.error('Please sign in to leave a review');
      return;
    }
    setSubmittingReview(true);
    try {
      await productApi.createReview(product._id, reviewForm);
      toast.success('Thank you for your review!');
      const { data } = await productApi.getOne(slug);
      setProduct(data.product);
      setReviewForm({ rating: 5, comment: '' });
    } catch (err) {
      toast.error(err.response?.data?.message || 'Could not submit review');
    } finally {
      setSubmittingReview(false);
    }
  };

  return (
    <div className="container-page py-14">
      <nav className="text-xs text-ink/40 mb-10 flex items-center gap-2">
        <Link to="/" className="hover:text-ink">Home</Link> /
        <Link to="/shop" className="hover:text-ink">Shop</Link> /
        <span className="text-ink/70">{product.name}</span>
      </nav>

      <div className="grid lg:grid-cols-2 gap-14">
        <div>
          <div className="aspect-square bg-bone/30 overflow-hidden mb-4">
            <img src={product.images[activeImage]} alt={product.name} className="h-full w-full object-cover" />
          </div>
          {product.images.length > 1 && (
            <div className="flex gap-3">
              {product.images.map((img, i) => (
                <button
                  key={img + i}
                  onClick={() => setActiveImage(i)}
                  className={`h-20 w-20 overflow-hidden border ${i === activeImage ? 'border-ink' : 'border-ink/10'}`}
                >
                  <img src={img} alt="" className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div>
          <p className="eyebrow mb-3">{product.category}</p>
          <h1 className="font-display text-4xl sm:text-5xl text-ink leading-tight">{product.name}</h1>
          <div className="flex items-center gap-3 mt-4">
            <StarRating rating={product.rating} showValue />
            <span className="text-ink/40 text-sm">({product.numReviews} reviews)</span>
          </div>

          <div className="flex items-baseline gap-3 mt-6">
            {product.discountPrice ? (
              <>
                <span className="text-3xl font-display text-ink">{formatNaira(product.discountPrice)}</span>
                <span className="text-lg text-ink/35 line-through">{formatNaira(product.price)}</span>
              </>
            ) : (
              <span className="text-3xl font-display text-ink">{formatNaira(product.price)}</span>
            )}
          </div>

          <p className="text-ink/60 leading-relaxed mt-6 max-w-lg">{product.shortDescription}</p>

          <div className="flex flex-wrap gap-2 mt-6">
            {product.skinType.map((s) => (
              <span key={s} className="label-chip">{s} Skin</span>
            ))}
          </div>

          <div className="flex items-center gap-4 mt-10">
            <div className="inline-flex items-center border border-ink/15">
              <button onClick={() => setQuantity((q) => Math.max(1, q - 1))} className="h-12 w-12 flex items-center justify-center text-ink/60 hover:text-ink">
                <Minus size={14} />
              </button>
              <span className="w-12 text-center">{quantity}</span>
              <button onClick={() => setQuantity((q) => Math.min(product.stock, q + 1))} className="h-12 w-12 flex items-center justify-center text-ink/60 hover:text-ink">
                <Plus size={14} />
              </button>
            </div>
            <button
              onClick={() => addItem(product, quantity)}
              disabled={product.stock === 0}
              className="btn-primary flex-1 !py-4 disabled:opacity-40"
            >
              {product.stock === 0 ? 'Out of Stock' : 'Add to Bag'}
            </button>
            <button
              onClick={() => toggleWishlist(product)}
              aria-label="Toggle wishlist"
              className="h-[52px] w-[52px] flex items-center justify-center border border-ink/15 hover:border-ink shrink-0"
            >
              <Heart size={18} className={wishlisted ? 'fill-amber text-amber' : 'text-ink/60'} />
            </button>
          </div>
          {product.stock > 0 && product.stock <= 8 && (
            <p className="text-xs text-amber-dark mt-3">Only {product.stock} left in stock</p>
          )}

          <div className="grid grid-cols-3 gap-4 mt-10 pt-8 border-t border-ink/10">
            <div className="flex flex-col items-center text-center gap-2">
              <Truck size={18} className="text-ink/50" strokeWidth={1.5} />
              <span className="text-[11px] text-ink/50">Free shipping over ₦50k</span>
            </div>
            <div className="flex flex-col items-center text-center gap-2">
              <RefreshCw size={18} className="text-ink/50" strokeWidth={1.5} />
              <span className="text-[11px] text-ink/50">30-day returns</span>
            </div>
            <div className="flex flex-col items-center text-center gap-2">
              <ShieldCheck size={18} className="text-ink/50" strokeWidth={1.5} />
              <span className="text-[11px] text-ink/50">Dermatologist tested</span>
            </div>
          </div>
        </div>
      </div>

      {/* TABS */}
      <div className="mt-24">
        <div className="flex gap-8 border-b border-ink/10 overflow-x-auto">
          {TABS.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`pb-4 text-sm uppercase tracking-widest2 whitespace-nowrap border-b-2 transition-colors ${
                activeTab === tab ? 'border-amber text-ink' : 'border-transparent text-ink/40 hover:text-ink/70'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="py-10 max-w-3xl">
          {activeTab === 'Description' && (
            <div>
              <p className="text-ink/70 leading-relaxed">{product.description}</p>
              <div className="flex flex-wrap gap-2 mt-6">
                {product.benefits.map((b) => (
                  <span key={b} className="label-chip">{b}</span>
                ))}
              </div>
            </div>
          )}
          {activeTab === 'Ingredients' && (
            <ul className="grid sm:grid-cols-2 gap-3">
              {product.ingredients.map((ing) => (
                <li key={ing} className="text-sm text-ink/70 border-b border-ink/5 pb-2">{ing}</li>
              ))}
            </ul>
          )}
          {activeTab === 'How to Use' && <p className="text-ink/70 leading-relaxed">{product.usage}</p>}
          {activeTab === 'Reviews' && (
            <div>
              {product.reviews.length === 0 && (
                <p className="text-ink/50 mb-8">No reviews yet. Be the first to share your thoughts.</p>
              )}
              <div className="space-y-6 mb-10">
                {product.reviews.map((r) => (
                  <div key={r._id} className="border-b border-ink/5 pb-6">
                    <div className="flex items-center justify-between">
                      <span className="font-medium text-ink">{r.name}</span>
                      <span className="text-xs text-ink/40">{formatDate(r.createdAt)}</span>
                    </div>
                    <StarRating rating={r.rating} size={12} />
                    <p className="text-ink/60 mt-2 text-sm leading-relaxed">{r.comment}</p>
                  </div>
                ))}
              </div>

              <form onSubmit={submitReview} className="space-y-4 max-w-md">
                <h4 className="font-display text-xl">Write a review</h4>
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <button type="button" key={n} onClick={() => setReviewForm((f) => ({ ...f, rating: n }))}>
                      <StarRating rating={n <= reviewForm.rating ? 5 : 0} size={20} />
                    </button>
                  ))}
                </div>
                <textarea
                  required
                  rows={4}
                  value={reviewForm.comment}
                  onChange={(e) => setReviewForm((f) => ({ ...f, comment: e.target.value }))}
                  placeholder="Share your experience with this product..."
                  className="w-full border border-ink/15 bg-transparent p-4 text-sm outline-none focus:border-ink"
                />
                <button type="submit" disabled={submittingReview} className="btn-primary">
                  {submittingReview ? 'Submitting...' : 'Submit Review'}
                </button>
              </form>
            </div>
          )}
        </div>
      </div>

      {related.length > 0 && (
        <div className="mt-24">
          <h3 className="font-display text-3xl mb-10">You may also like</h3>
          <ProductGrid products={related} />
        </div>
      )}
    </div>
  );
};

export default ProductDetails;
