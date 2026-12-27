import React from 'react';
import { Link } from 'react-router-dom';

import { useWishlist } from './WishlistContext';
import { useCart } from './CartContext';

const Wishlist = () => {
  const {
    wishlist,
    removeFromWishlist,
    clearWishlist
  } = useWishlist();

  const { addToCart } = useCart();

  const handleAddToCart = (product) => {
    addToCart(product);
    alert(`${product.title} added to cart!`);
  };

  const formatPrice = (price) => {
    const numericPrice = Number(
      String(price).replace(/[^\d.]/g, '')
    );

    return numericPrice.toLocaleString('en-IN', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    });
  };

  return (
    <div className="container py-5">

      <h2 className="mb-4 text-center">
        My Wishlist
      </h2>

      {wishlist.length === 0 ? (

        <div className="text-center py-5">
          <i className="bi bi-heart fs-1 text-muted"></i>

          <h5 className="mt-3">
            Your wishlist is empty.
          </h5>

          <Link to="/home/shop" className="btn btn-success mt-3">
            Explore Menu
          </Link>
        </div>

      ) : (

        <>

          <div className="row g-4">

            {wishlist.map((product) => (

              <div
                key={product.id}
                className="col-12 col-sm-6 col-md-4"
              >

                <div className="card h-100 shadow-sm">

                  {/* Product Image */}
                  <img
                    src={
                      product.image?.startsWith('/')
                        ? product.image
                        : `/${product.image}`
                    }
                    className="card-img-top"
                    alt={product.title}
                    style={{
                      height: '220px',
                      width: '100%',
                      objectFit: 'cover'
                    }}
                  />

                  {/* Product Details */}
                  <div className="card-body text-center">

                    <h5 className="fw-bold mt-2 mb-2">
                      {product.title}
                    </h5>

                    <p className="fw-bold mb-3">
                      ₹{formatPrice(product.price)}
                    </p>

                    {/* Action Buttons */}
                    <div className="d-flex justify-content-around my-2">

                      <Link
                        to={`/home/product/${product.id}`}
                        className="btn btn-outline-primary"
                        title="View product"
                      >
                        <i className="bi bi-eye"></i>
                      </Link>

                      <button
                        type="button"
                        className="btn btn-outline-warning"
                        onClick={() => handleAddToCart(product)}
                        title="Add to cart"
                      >
                        <i className="bi bi-cart-plus"></i>
                      </button>

                      <button
                        type="button"
                        className="btn btn-outline-danger"
                        onClick={() => removeFromWishlist(product.id)}
                        title="Remove from wishlist"
                      >
                        <i className="bi bi-x-lg"></i>
                      </button>

                    </div>

                  </div>

                </div>

              </div>

            ))}

          </div>

          {/* Bottom Buttons */}
          <div className="d-flex justify-content-between mt-5 flex-wrap gap-3">

            <button
              type="button"
              className="btn btn-outline-danger"
              onClick={() => {
                if (window.confirm('Clear your entire wishlist?')) {
                  clearWishlist();
                }
              }}
            >
              <i className="bi bi-trash me-2"></i>
              Clear All
            </button>

            <Link
              to="/home/shop"
              className="btn btn-success"
            >
              Continue Shopping
            </Link>

          </div>

        </>

      )}

    </div>
  );
};

export default Wishlist;