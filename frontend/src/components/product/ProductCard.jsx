import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';
import { motion } from 'framer-motion';
import StarRating from '../ui/StarRating';
import { formatNaira } from '../../utils/format';
import { useWishlist } from '../../context/WishlistContext';
import { useCart } from '../../context/CartContext';

const ProductCard = ({ product, index = 0 }) => {
  const { isWishlisted, toggleWishlist } = useWishlist();
  const { addItem } = useCart();
  const wishlisted = isWishlisted(product._id);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.5, delay: (index % 4) * 0.06, ease: [0.22, 1, 0.36, 1] }}
      className="group relative"
    >
      <Link to={`/product/${product.slug}`} className="block">
        <div className="relative overflow-hidden bg-bone/30 aspect-square">
          <img
            src={product.images[0]}
            alt={product.name}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-[900ms] ease-silk group-hover:scale-[1.06]"
          />
          {product.discountPrice && (
            <span className="absolute top-3 left-3 label-chip bg-parchment">Save {Math.round((1 - product.discountPrice / product.price) * 100)}%</span>
          )}
          <button
            type="button"
            aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
            onClick={(e) => {
              e.preventDefault();
              toggleWishlist(product);
            }}
            className="absolute top-3 right-3 h-9 w-9 flex items-center justify-center bg-parchment/90 backdrop-blur-sm transition-colors hover:bg-parchment"
          >
            <Heart size={15} className={wishlisted ? 'fill-amber text-amber' : 'text-ink/60'} />
          </button>
          <div className="absolute inset-x-0 bottom-0 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-silk">
            <button
              type="button"
              onClick={(e) => {
                e.preventDefault();
                addItem(product, 1);
              }}
              className="w-full bg-ink text-parchment text-xs uppercase tracking-widest2 py-3 hover:bg-amber hover:text-ink transition-colors"
            >
              Add to bag
            </button>
          </div>
        </div>
        <div className="pt-4">
          <p className="text-[11px] uppercase tracking-widest2 text-ink/40">{product.category}</p>
          <h3 className="font-display text-xl text-ink mt-1 leading-snug">{product.name}</h3>
          <div className="mt-1.5"><StarRating rating={product.rating} size={12} /></div>
          <div className="mt-2 flex items-baseline gap-2">
            {product.discountPrice ? (
              <>
                <span className="text-ink font-medium">{formatNaira(product.discountPrice)}</span>
                <span className="text-ink/35 line-through text-sm">{formatNaira(product.price)}</span>
              </>
            ) : (
              <span className="text-ink font-medium">{formatNaira(product.price)}</span>
            )}
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

export default ProductCard;
