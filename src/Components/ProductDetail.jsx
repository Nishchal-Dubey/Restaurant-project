import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';

import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';

import { useWishlist } from './WishlistContext';
import { useCart } from './CartContext';
import api from '../services/api';

export default function ProductDetail() {
  const { id } = useParams();

  const { addToWishlist, isInWishlist } = useWishlist();
  const { addToCart } = useCart();

  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        setError('');

        const response = await api.get(`/products/${id}`);

        setProduct(response.data.product);
      } catch (err) {
        console.error('Fetch Product Error:', err);

        setError(
          err.response?.data?.message ||
          'Unable to load product details.'
        );
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  const formatPrice = (price) => {
    return Number(price).toLocaleString('en-IN');
  };

  const handleAddToWishlist = () => {
    if (isInWishlist(product._id)) {
      alert('Product is already in your wishlist.');
      return;
    }

    addToWishlist({
      ...product,
      id: product._id
    });

    alert(`${product.title} added to wishlist!`);
  };

  const handleAddToCart = () => {
    const cartProduct = {
      ...product,
      id: product._id
    };

    for (let i = 0; i < quantity; i++) {
      addToCart(cartProduct);
    }

    alert(`${product.title} added to cart!`);
  };

  const handleQuantityChange = (value) => {
    const parsedValue = Number(value);

    if (
      Number.isInteger(parsedValue) &&
      parsedValue >= 1 &&
      parsedValue <= 99
    ) {
      setQuantity(parsedValue);
    }
  };

  if (loading) {
    return (
      <div className="container text-center py-5">
        <div className="spinner-border text-warning"></div>
        <p className="mt-3">Loading product details...</p>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="container text-center py-5">
        <h2>Product not found</h2>

        <p className="text-muted">
          {error || 'This product is not available.'}
        </p>
      </div>
    );
  }

  if (product.isAvailable === false) {
    return (
      <div className="container text-center py-5">
        <h2>{product.title}</h2>
        <p className="text-danger">
          This product is currently unavailable.
        </p>
      </div>
    );
  }

  return (
    <div className="container py-5">
      <div className="row align-items-center">

        {/* Product Image */}
        <div className="col-md-6 text-center mb-4 mb-md-0">
          <img
            src={product.image}
            alt={product.title}
            className="img-fluid rounded shadow-sm"
            style={{
              maxWidth: '400px',
              width: '100%',
              objectFit: 'cover'
            }}
          />
        </div>

        {/* Product Information */}
        <div className="col-md-6">

          <h3 className="text-warning">
            {product.title}
          </h3>

          <h5 className="mb-3 text-dark">
            ₹{formatPrice(product.price)}/-
          </h5>

          <p className="text-muted">
            {product.description ||
              'Enjoy this delicious food from our restaurant.'}
          </p>

          {product.category && (
            <p>
              <strong>Category:</strong> {product.category}
            </p>
          )}

          {/* Quantity */}
          <div className="mb-3">
            <label className="form-label fw-semibold">
              Quantity
            </label>

            <div className="d-flex align-items-center">

              <button
                type="button"
                className="btn btn-outline-secondary"
                disabled={quantity <= 1}
                onClick={() =>
                  setQuantity(previous => previous - 1)
                }
              >
                -
              </button>

              <input
                type="number"
                min="1"
                max="99"
                value={quantity}
                onChange={(event) =>
                  handleQuantityChange(event.target.value)
                }
                className="form-control text-center mx-2"
                style={{ width: '80px' }}
              />

              <button
                type="button"
                className="btn btn-outline-secondary"
                disabled={quantity >= 99}
                onClick={() =>
                  setQuantity(previous => previous + 1)
                }
              >
                +
              </button>

            </div>
          </div>

          {/* Total Price */}
          <h5 className="mb-4">
            Total: ₹{formatPrice(product.price * quantity)}
          </h5>

          {/* Actions */}
          <div className="d-flex align-items-center gap-3 flex-wrap">

            <button
              type="button"
              className="btn btn-outline-danger"
              onClick={handleAddToWishlist}
            >
              <i className="bi bi-heart me-2"></i>

              {isInWishlist(product._id)
                ? 'Wishlisted'
                : 'Wishlist'}
            </button>

            <button
              type="button"
              className="btn btn-warning"
              onClick={handleAddToCart}
            >
              <i className="bi bi-cart-fill me-2"></i>
              Add to Cart
            </button>

          </div>

        </div>
      </div>
    </div>
  );
}