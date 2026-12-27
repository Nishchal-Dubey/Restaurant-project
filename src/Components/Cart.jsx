import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from './CartContext';
import { useAuth } from './AuthContext';

const Cart = () => {
  const {
    cart,
    removeFromCart,
    clearCart,
    updateQuantity,
    totalAmount,
    cartCount
  } = useCart();

  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const formatPrice = (price) => {
    return Number(price || 0).toLocaleString('en-IN', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    });
  };

  // Handle product image paths
  const getImagePath = (image) => {
    if (!image) return '/placeholder-food.png';

    if (
      image.startsWith('http://') ||
      image.startsWith('https://') ||
      image.startsWith('/')
    ) {
      return image;
    }

    return `/${image}`;
  };

  const proceedToCheckout = () => {
    if (!isAuthenticated) {
      navigate('/');
      return;
    }

    navigate('/home/checkout');
  };

  return (
    <div className="container my-5">

      <h2 className="mb-4 text-center">My Cart</h2>

      {cart.length === 0 ? (

        <div className="text-center py-5">
          <h4 className="text-muted">
            Your cart is empty.
          </h4>

          <Link
            to="/home/shop"
            className="btn btn-primary mt-3"
          >
            Explore Menu
          </Link>
        </div>

      ) : (

        <>
          <div className="text-center mb-4">
            <span className="badge bg-primary fs-6">
              Total Items: {cartCount}
            </span>
          </div>

          <div className="row g-4">

            {cart.map((item, index) => {
              const price = Number(
                String(item.price || 0).replace(/[^\d.]/g, '')
              );

              const quantity = Number(item.quantity || 1);

              return (
                <div
                  key={item.id || index}
                  className="col-md-4"
                >
                  <div className="card h-100 shadow-sm">

                    <img
                      src={getImagePath(item.image)}
                      className="card-img-top"
                      alt={item.title || 'Food item'}
                      onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src = '/placeholder-food.png';
                      }}
                      style={{
                        height: '200px',
                        objectFit: 'cover'
                      }}
                    />

                    <div className="card-body d-flex flex-column">

                      <h5 className="text-center mb-3">
                        {item.title}
                      </h5>

                      <p className="text-center text-muted">
                        Price: ₹{formatPrice(price)}
                      </p>

                      <p className="text-center fw-semibold">
                        Subtotal: ₹{formatPrice(price * quantity)}
                      </p>

                      {/* Quantity Controls */}
                      <div className="d-flex justify-content-center align-items-center mb-3">

                        <button
                          type="button"
                          className="btn btn-outline-secondary btn-sm me-2"
                          disabled={quantity <= 1}
                          onClick={() =>
                            updateQuantity(item.id, quantity - 1)
                          }
                        >
                          -
                        </button>

                        <span className="fw-bold">
                          {quantity}
                        </span>

                        <button
                          type="button"
                          className="btn btn-outline-secondary btn-sm ms-2"
                          onClick={() =>
                            updateQuantity(item.id, quantity + 1)
                          }
                        >
                          +
                        </button>

                      </div>

                      <button
                        type="button"
                        className="btn btn-danger mt-auto"
                        onClick={() => removeFromCart(item.id)}
                      >
                        Remove
                      </button>

                    </div>
                  </div>
                </div>
              );
            })}

          </div>

          {/* Cart Summary */}
          <div className="card shadow-sm mt-5">
            <div className="card-body text-center">

              <h4 className="mb-4">
                Total Amount: ₹{formatPrice(totalAmount)}
              </h4>

              <div className="d-flex justify-content-center gap-3 flex-wrap">

                <Link
                  to="/home/shop"
                  className="btn btn-outline-primary"
                >
                  Continue Shopping
                </Link>

                <button
                  type="button"
                  className="btn btn-success"
                  onClick={proceedToCheckout}
                >
                  Proceed to Checkout
                </button>

                <button
                  type="button"
                  className="btn btn-warning"
                  onClick={() => {
                    if (window.confirm('Clear all items from cart?')) {
                      clearCart();
                    }
                  }}
                >
                  Clear Cart
                </button>

              </div>

            </div>
          </div>

        </>
      )}

    </div>
  );
};

export default Cart;