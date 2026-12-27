import React, { useState } from 'react';
import { useCart } from './CartContext';
import { useOrder } from './OrderContext';
import { useAuth } from './AuthContext';
import { useNavigate } from 'react-router-dom';

const Checkout = () => {
  const { cart, totalAmount, clearCart } = useCart();
  const { addOrder } = useOrder();
  const { user, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: user?.name || '',
    phone: '',
    email: user?.email || '',
    address: '',
    city: '',
    state: '',
    pincode: '',
    payment: 'cod'
  });

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const formatPrice = (price) => {
    return Number(price || 0).toLocaleString('en-IN', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    });
  };

  const getImagePath = (image) => {
    if (!image) return '';

    if (
      image.startsWith('http://') ||
      image.startsWith('https://') ||
      image.startsWith('/')
    ) {
      return image;
    }

    return `/${image}`;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!isAuthenticated) {
      navigate('/');
      return;
    }

    if (!cart || cart.length === 0) {
      setError('Your cart is empty. Please add items before checkout.');
      return;
    }

    if (!/^[0-9]{10}$/.test(formData.phone)) {
      setError('Please enter a valid 10-digit mobile number.');
      return;
    }

    if (!/^[0-9]{6}$/.test(formData.pincode)) {
      setError('Please enter a valid 6-digit pincode.');
      return;
    }

    if (
      !formData.name.trim() ||
      !formData.address.trim() ||
      !formData.city.trim() ||
      !formData.state.trim()
    ) {
      setError('Please fill in all delivery details.');
      return;
    }

    const orderData = {
      name: formData.name.trim(),
      phone: formData.phone,
      address: [
        formData.address.trim(),
        formData.city.trim(),
        formData.state.trim(),
        formData.pincode
      ].join(', '),
      payment: formData.payment,
      cart: cart.map((item) => ({
        id: item.id,
        title: item.title,
        image: item.image,
        price: Number(
          String(item.price || 0).replace(/[^\d.]/g, '')
        ),
        quantity: Number(item.quantity || 1)
      }))
    };

    try {
      setSubmitting(true);

      // Save order in MongoDB through backend
      await addOrder(orderData);

      // Clear cart only after successful order
      clearCart();

      alert('Your order has been placed successfully!');

      // Redirect to customer order history
      navigate('/home/orders', { replace: true });

    } catch (err) {
      console.error('Checkout error:', err);

      setError(
        err.response?.data?.message ||
        'Unable to place your order. Please try again.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="container my-5 text-center">
        <div className="alert alert-warning">
          Please login to continue with checkout.
        </div>

        <button
          className="btn btn-primary"
          onClick={() => navigate('/')}
        >
          Login
        </button>
      </div>
    );
  }

  if (!cart || cart.length === 0) {
    return (
      <div className="container my-5 text-center">
        <div className="card shadow-sm border-0">
          <div className="card-body py-5">
            <h4>Your cart is empty</h4>

            <p className="text-muted">
              Add some delicious food before checkout.
            </p>

            <button
              className="btn btn-primary"
              onClick={() => navigate('/home/shop')}
            >
              Continue Shopping
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container my-5">
      <h2 className="text-center text-primary mb-4">
        Checkout
      </h2>

      <div className="row g-4">

        {/* DELIVERY DETAILS */}
        <div className="col-lg-7">
          <div className="card shadow-sm border-0">
            <div className="card-body p-4">
              <h4 className="mb-4">
                Delivery Information
              </h4>

              {error && (
                <div className="alert alert-danger">
                  {error}
                </div>
              )}

              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label className="form-label">
                    Full Name
                  </label>

                  <input
                    type="text"
                    name="name"
                    className="form-control"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="row">
                  <div className="col-md-6 mb-3">
                    <label className="form-label">
                      Phone Number
                    </label>

                    <input
                      type="tel"
                      name="phone"
                      className="form-control"
                      value={formData.phone}
                      onChange={handleChange}
                      maxLength="10"
                      pattern="[0-9]{10}"
                      placeholder="10-digit mobile number"
                      required
                    />
                  </div>

                  <div className="col-md-6 mb-3">
                    <label className="form-label">
                      Email Address
                    </label>

                    <input
                      type="email"
                      name="email"
                      className="form-control"
                      value={formData.email}
                      readOnly
                    />
                  </div>
                </div>

                <div className="mb-3">
                  <label className="form-label">
                    Complete Address
                  </label>

                  <textarea
                    name="address"
                    className="form-control"
                    rows="3"
                    value={formData.address}
                    onChange={handleChange}
                    placeholder="House number, street, area..."
                    required
                  />
                </div>

                <div className="row">
                  <div className="col-md-4 mb-3">
                    <label className="form-label">
                      City
                    </label>

                    <input
                      type="text"
                      name="city"
                      className="form-control"
                      value={formData.city}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="col-md-4 mb-3">
                    <label className="form-label">
                      State
                    </label>

                    <input
                      type="text"
                      name="state"
                      className="form-control"
                      value={formData.state}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="col-md-4 mb-3">
                    <label className="form-label">
                      Pincode
                    </label>

                    <input
                      type="text"
                      name="pincode"
                      className="form-control"
                      value={formData.pincode}
                      onChange={handleChange}
                      maxLength="6"
                      pattern="[0-9]{6}"
                      required
                    />
                  </div>
                </div>

                <hr />

                <h5 className="mb-3">
                  Payment Method
                </h5>

                <div className="form-check mb-2">
                  <input
                    className="form-check-input"
                    type="radio"
                    name="payment"
                    id="cod"
                    value="cod"
                    checked={formData.payment === 'cod'}
                    onChange={handleChange}
                  />

                  <label
                    className="form-check-label"
                    htmlFor="cod"
                  >
                    Cash on Delivery
                  </label>
                </div>

                <div className="form-check mb-4">
                  <input
                    className="form-check-input"
                    type="radio"
                    name="payment"
                    id="online"
                    value="online"
                    checked={formData.payment === 'online'}
                    onChange={handleChange}
                  />

                  <label
                    className="form-check-label"
                    htmlFor="online"
                  >
                    Online Payment
                  </label>
                </div>

                <button
                  type="submit"
                  className="btn btn-primary btn-lg w-100"
                  disabled={submitting}
                >
                  {submitting
                    ? 'Placing Order...'
                    : `Place Order - ₹${formatPrice(totalAmount)}`}
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* ORDER SUMMARY */}
        <div className="col-lg-5">
          <div className="card shadow-sm border-0">
            <div className="card-body p-4">
              <h4 className="mb-4">
                Order Summary
              </h4>

              {cart.map((item, index) => {
                const price = Number(
                  String(item.price || 0).replace(/[^\d.]/g, '')
                );

                const quantity = Number(item.quantity || 1);

                return (
                  <div
                    key={item.id || index}
                    className="d-flex justify-content-between align-items-center mb-3"
                  >
                    <div className="d-flex align-items-center gap-3">
                      {item.image && (
                        <img
                          src={getImagePath(item.image)}
                          alt={item.title}
                          style={{
                            width: '55px',
                            height: '55px',
                            objectFit: 'cover',
                            borderRadius: '6px'
                          }}
                        />
                      )}

                      <div>
                        <strong>{item.title}</strong>

                        <div className="text-muted small">
                          ₹{formatPrice(price)} × {quantity}
                        </div>
                      </div>
                    </div>

                    <strong>
                      ₹{formatPrice(price * quantity)}
                    </strong>
                  </div>
                );
              })}

              <hr />

              <div className="d-flex justify-content-between mb-2">
                <span>Subtotal</span>

                <strong>
                  ₹{formatPrice(totalAmount)}
                </strong>
              </div>

              <div className="d-flex justify-content-between mb-2">
                <span>Delivery Charges</span>

                <strong className="text-success">
                  FREE
                </strong>
              </div>

              <hr />

              <div className="d-flex justify-content-between fs-5">
                <strong>Total</strong>

                <strong className="text-primary">
                  ₹{formatPrice(totalAmount)}
                </strong>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Checkout;