import { createContext, useContext, useEffect, useState, useCallback, useMemo } from 'react';
import toast from 'react-hot-toast';
import { cartApi } from '../api/cartApi';
import { useAuth } from './AuthContext';

const CartContext = createContext(null);

const GUEST_CART_KEY = 'ifeco_guest_cart';

const readGuestCart = () => {
  try {
    return JSON.parse(localStorage.getItem(GUEST_CART_KEY)) || [];
  } catch {
    return [];
  }
};

const writeGuestCart = (items) => {
  localStorage.setItem(GUEST_CART_KEY, JSON.stringify(items));
};

export const CartProvider = ({ children }) => {
  const { user } = useAuth();
  const [items, setItems] = useState([]); // normalized: [{ product, quantity }]
  const [couponCode, setCouponCode] = useState(null);
  const [loading, setLoading] = useState(false);

  const refreshCart = useCallback(async () => {
    if (!user) {
      setItems(readGuestCart());
      return;
    }
    setLoading(true);
    try {
      const { data } = await cartApi.get();
      setItems(data.cart.items.filter((i) => i.product));
      setCouponCode(data.cart.couponCode || null);
    } catch {
      // fail silently, cart just appears empty
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    refreshCart();
  }, [refreshCart]);

  const addItem = async (product, quantity = 1) => {
    if (!user) {
      const guestItems = readGuestCart();
      const existing = guestItems.find((i) => i.product._id === product._id);
      if (existing) {
        existing.quantity += quantity;
      } else {
        guestItems.push({ product, quantity });
      }
      writeGuestCart(guestItems);
      setItems([...guestItems]);
      toast.success(`${product.name} added to bag`);
      return;
    }
    try {
      const { data } = await cartApi.add(product._id, quantity);
      setItems(data.cart.items.filter((i) => i.product));
      toast.success(`${product.name} added to bag`);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Could not add to bag');
    }
  };

  const updateQuantity = async (productId, quantity) => {
    if (!user) {
      let guestItems = readGuestCart();
      if (quantity <= 0) {
        guestItems = guestItems.filter((i) => i.product._id !== productId);
      } else {
        const existing = guestItems.find((i) => i.product._id === productId);
        if (existing) existing.quantity = quantity;
      }
      writeGuestCart(guestItems);
      setItems([...guestItems]);
      return;
    }
    try {
      const { data } = await cartApi.update(productId, quantity);
      setItems(data.cart.items.filter((i) => i.product));
    } catch (err) {
      toast.error(err.response?.data?.message || 'Could not update bag');
    }
  };

  const removeItem = async (productId) => {
    if (!user) {
      const guestItems = readGuestCart().filter((i) => i.product._id !== productId);
      writeGuestCart(guestItems);
      setItems([...guestItems]);
      return;
    }
    try {
      const { data } = await cartApi.remove(productId);
      setItems(data.cart.items.filter((i) => i.product));
    } catch (err) {
      toast.error(err.response?.data?.message || 'Could not remove item');
    }
  };

  const clearCart = async () => {
    if (!user) {
      writeGuestCart([]);
      setItems([]);
      return;
    }
    try {
      await cartApi.clear();
      setItems([]);
      setCouponCode(null);
    } catch {
      // ignore
    }
  };

  const applyCoupon = async (code) => {
    if (!user) {
      toast.error('Please sign in to apply a coupon code');
      return;
    }
    try {
      const { data } = await cartApi.applyCoupon(code);
      setCouponCode(data.coupon.code);
      toast.success(`Coupon ${data.coupon.code} applied`);
      return data.coupon;
    } catch (err) {
      toast.error(err.response?.data?.message || 'Invalid coupon code');
    }
  };

  const itemCount = useMemo(() => items.reduce((acc, i) => acc + i.quantity, 0), [items]);

  const subtotal = useMemo(
    () =>
      items.reduce((acc, i) => {
        const price = i.product.discountPrice || i.product.price;
        return acc + price * i.quantity;
      }, 0),
    [items]
  );

  return (
    <CartContext.Provider
      value={{
        items,
        loading,
        itemCount,
        subtotal,
        couponCode,
        addItem,
        updateQuantity,
        removeItem,
        clearCart,
        applyCoupon,
        refreshCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
};
