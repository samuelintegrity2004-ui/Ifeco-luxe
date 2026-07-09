import { useWishlist } from '../context/WishlistContext';
import ProductGrid from '../components/product/ProductGrid';
import EmptyState from '../components/ui/EmptyState';

const Wishlist = () => {
  const { items } = useWishlist();

  if (items.length === 0) {
    return (
      <EmptyState
        title="Your wishlist is empty"
        description="Save the products you're loving for later — they'll be waiting right here."
        actionLabel="Discover Products"
        actionTo="/shop"
      />
    );
  }

  return (
    <div className="container-page py-14">
      <h1 className="font-display text-4xl text-ink mb-12">Your Wishlist</h1>
      <ProductGrid products={items} />
    </div>
  );
};

export default Wishlist;
