import { createContext, useContext, useEffect, useState, useCallback } from 'react';
import toast from 'react-hot-toast';
import { wishlistApi } from '../api/wishlistApi';
import { useAuth } from './AuthContext';

const WishlistContext = createContext(null);
const GUEST_WISHLIST_KEY = 'ifeco_guest_wishlist';

const readGuestWishlist = () => {
  try {
    return JSON.parse(localStorage.getItem(GUEST_WISHLIST_KEY)) || [];
  } catch {
    return [];
  }
};
const writeGuestWishlist = (items) => localStorage.setItem(GUEST_WISHLIST_KEY, JSON.stringify(items));

export const WishlistProvider = ({ children }) => {
  const { user } = useAuth();
  const [items, setItems] = useState([]);

  const refresh = useCallback(async () => {
    if (!user) {
      setItems(readGuestWishlist());
      return;
    }
    try {
      const { data } = await wishlistApi.get();
      setItems(data.wishlist);
    } catch {
      // fail silently
    }
  }, [user]);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const isWishlisted = (productId) => items.some((p) => p._id === productId);

  const toggleWishlist = async (product) => {
    const already = isWishlisted(product._id);

    if (!user) {
      let guestItems = readGuestWishlist();
      guestItems = already
        ? guestItems.filter((p) => p._id !== product._id)
        : [...guestItems, product];
      writeGuestWishlist(guestItems);
      setItems(guestItems);
      toast.success(already ? 'Removed from wishlist' : 'Added to wishlist');
      return;
    }

    try {
      if (already) {
        const { data } = await wishlistApi.remove(product._id);
        setItems(data.wishlist);
        toast.success('Removed from wishlist');
      } else {
        const { data } = await wishlistApi.add(product._id);
        setItems(data.wishlist);
        toast.success('Added to wishlist');
      }
    } catch (err) {
      toast.error(err.response?.data?.message || 'Could not update wishlist');
    }
  };

  return (
    <WishlistContext.Provider value={{ items, isWishlisted, toggleWishlist, refresh }}>
      {children}
    </WishlistContext.Provider>
  );
};

export const useWishlist = () => {
  const ctx = useContext(WishlistContext);
  if (!ctx) throw new Error('useWishlist must be used within WishlistProvider');
  return ctx;
};
