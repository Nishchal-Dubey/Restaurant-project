import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

import { useWishlist } from './WishlistContext';
import { useCart } from './CartContext';
import api from '../services/api';

import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';

export default function FoodItem() {
  const { addToWishlist, isInWishlist } = useWishlist();
  const { addToCart } = useCart();

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        setError('');

        const response = await api.get('/products');

        setProducts(
          (response.data.products || []).filter(
            product => product.isAvailable !== false
          )
        );
      } catch (err) {
        console.error('Fetch Products Error:', err);

        setError(
          err.response?.data?.message ||
          'Unable to load products. Please try again.'
        );
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const formatPrice = (price) => {
    return Number(price).toLocaleString('en-IN');
  };

  const handleWishlistClick = (product) => {
    if (isInWishlist(product._id)) {
      alert(`${product.title} is already in your wishlist.`);
      return;
    }

    addToWishlist({
      ...product,
      id: product._id
    });

    alert(`${product.title} added to wishlist!`);
  };

  const handleCartClick = (product) => {
    addToCart({
      ...product,
      id: product._id
    });

    alert(`${product.title} added to cart!`);
  };

  if (loading) {
    return (
      <section className="py-5 text-center bg-light">
        <div className="container">
          <div className="spinner-border text-primary"></div>
          <p className="mt-3">Loading delicious food...</p>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="py-5 text-center bg-light">
        <div className="container">
          <div className="alert alert-danger">
            {error}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-5 text-center bg-light">
      <div className="container">

        <h2 className="mb-4 fw-bold">
          SHOP BEST SELLERS
        </h2>

        {products.length === 0 ? (
          <div className="alert alert-info">
            No products available right now.
          </div>
        ) : (
          <div className="row g-4">

            {products.map((product) => (
              <div
                key={product._id}
                className="col-12 col-sm-6 col-md-4"
              >
                <div className="card shadow-sm h-100 position-relative">

                  <div
                    className="position-absolute top-0 start-0 m-2 px-2 py-1 fw-bold fs-6 text-white rounded"
                    style={{
                      backgroundColor: 'rgba(0, 0, 0, 0.6)',
                      zIndex: 1
                    }}
                  >
                    ₹{formatPrice(product.price)}/-
                  </div>

                  <div
                    className="overflow-hidden"
                    style={{ height: '250px' }}
                  >
                    <img
                      src={product.image}
                      className="card-img-top w-100 h-100"
                      alt={product.title}
                      style={{ objectFit: 'cover' }}
                    />
                  </div>

                  <div className="px-3 pt-3 pb-1">
                    <h5 className="text-uppercase fw-semibold">
                      {product.title}
                    </h5>
                  </div>

                  <div
                    className="d-flex justify-content-around py-3 rounded-bottom"
                    style={{ backgroundColor: '#ff6f61' }}
                  >
                    <Link
                      to={`/home/product/${product._id}`}
                      className="btn btn-link text-white fs-5"
                      title="View Product"
                      aria-label={`View ${product.title}`}
                    >
                      <i className="bi bi-eye-fill"></i>
                    </Link>

                    <button
                      type="button"
                      className="btn btn-link text-white fs-5"
                      title="Add to Wishlist"
                      aria-label={`Add ${product.title} to wishlist`}
                      onClick={() => handleWishlistClick(product)}
                    >
                      <i
                        className={
                          isInWishlist(product._id)
                            ? 'bi bi-heart-fill text-danger'
                            : 'bi bi-heart-fill'
                        }
                      ></i>
                    </button>

                    <button
                      type="button"
                      className="btn btn-link text-white fs-5"
                      title="Add to Cart"
                      aria-label={`Add ${product.title} to cart`}
                      onClick={() => handleCartClick(product)}
                    >
                      <i className="bi bi-cart-plus-fill"></i>
                    </button>
                  </div>

                </div>
              </div>
            ))}

          </div>
        )}

      </div>
    </section>
  );
}