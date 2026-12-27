
import React, {
  createContext,
  useContext,
  useEffect,
  useState
} from 'react';

const CartContext = createContext(null);

export const CartProvider = ({ children }) => {

  // Restore cart after page refresh
  const [cart, setCart] = useState(() => {
    try {
      const savedCart = localStorage.getItem('restaurant_cart');
      return savedCart ? JSON.parse(savedCart) : [];
    } catch (error) {
      console.error('Unable to restore cart:', error);
      return [];
    }
  });

  // Save cart whenever it changes
  useEffect(() => {
    localStorage.setItem('restaurant_cart', JSON.stringify(cart));
  }, [cart]);

  // Add item to cart
  const addToCart = (item) => {
    if (!item || item.id == null || !item.title) {
      console.error('Invalid cart item:', item);
      return;
    }

    setCart((previousCart) => {
      const existingItem = previousCart.find(
        (cartItem) => String(cartItem.id) === String(item.id)
      );

      if (existingItem) {
        return previousCart.map((cartItem) =>
          String(cartItem.id) === String(item.id)
            ? {
                ...cartItem,
                quantity: Number(cartItem.quantity || 1) + 1
              }
            : cartItem
        );
      }

      return [
        ...previousCart,
        {
          ...item,
          quantity: 1
        }
      ];
    });
  };

  // Remove item
  const removeFromCart = (id) => {
    setCart((previousCart) =>
      previousCart.filter(
        (item) => String(item.id) !== String(id)
      )
    );
  };

  // Update quantity
  const updateQuantity = (id, quantity) => {
    const parsedQuantity = Number(quantity);

    if (!Number.isInteger(parsedQuantity) || parsedQuantity < 1) {
      return;
    }

    setCart((previousCart) =>
      previousCart.map((item) =>
        String(item.id) === String(id)
          ? { ...item, quantity: parsedQuantity }
          : item
      )
    );
  };

  // Clear cart
  const clearCart = () => {
    setCart([]);
    localStorage.removeItem('restaurant_cart');
  };

  // Calculate total
  const totalAmount = cart.reduce((total, item) => {
    const price = Number(
      String(item.price).replace(/[^\d.]/g, '')
    );

    return total + price * Number(item.quantity || 1);
  }, 0);

  // Total item quantity
  const cartCount = cart.reduce(
    (total, item) => total + Number(item.quantity || 1),
    0
  );

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        clearCart,
        updateQuantity,
        totalAmount,
        cartCount
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

// Custom hook
export const useCart = () => {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error('useCart must be used inside CartProvider');
  }

  return context;
};
