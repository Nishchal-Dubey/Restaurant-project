
import React, {
  createContext,
  useContext,
  useEffect,
  useState
} from 'react';

const WishlistContext = createContext(null);

export const WishlistProvider = ({ children }) => {

  // Restore wishlist from localStorage
  const [wishlist, setWishlist] = useState(() => {
    try {
      const savedWishlist = localStorage.getItem('restaurant_wishlist');

      return savedWishlist ? JSON.parse(savedWishlist) : [];
    } catch (error) {
      console.error('Unable to restore wishlist:', error);
      return [];
    }
  });

  // Save wishlist whenever it changes
  useEffect(() => {
    localStorage.setItem(
      'restaurant_wishlist',
      JSON.stringify(wishlist)
    );
  }, [wishlist]);

  // Add item to wishlist
  const addToWishlist = (item) => {
    if (!item || item.id == null) {
      console.error('Invalid wishlist item:', item);
      return;
    }

    setWishlist((previousWishlist) => {
      const exists = previousWishlist.some(
        (wishlistItem) =>
          String(wishlistItem.id) === String(item.id)
      );

      if (exists) {
        return previousWishlist;
      }

      return [...previousWishlist, item];
    });
  };

  // Remove item
  const removeFromWishlist = (id) => {
    setWishlist((previousWishlist) =>
      previousWishlist.filter(
        (item) => String(item.id) !== String(id)
      )
    );
  };

  // Clear wishlist
  const clearWishlist = () => {
    setWishlist([]);
    localStorage.removeItem('restaurant_wishlist');
  };

  // Check whether an item is in wishlist
  const isInWishlist = (id) => {
    return wishlist.some(
      (item) => String(item.id) === String(id)
    );
  };

  return (
    <WishlistContext.Provider
      value={{
        wishlist,
        addToWishlist,
        removeFromWishlist,
        clearWishlist,
        isInWishlist
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
};

// Custom hook
export const useWishlist = () => {
  const context = useContext(WishlistContext);

  if (!context) {
    throw new Error(
      'useWishlist must be used inside WishlistProvider'
    );
  }

  return context;
};
