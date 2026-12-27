import React, { useEffect } from 'react';
import { useOrder } from './OrderContext';

const Orders = () => {
  const {
    orders,
    fetchMyOrders,
    loading,
    error
  } = useOrder();

  useEffect(() => {
    fetchMyOrders().catch((err) => {
      console.error('Unable to load orders:', err);
    });
  }, [fetchMyOrders]);

  const formatDate = (date) => {
    if (!date) return 'Date unavailable';

    return new Date(date).toLocaleString('en-IN', {
      dateStyle: 'medium',
      timeStyle: 'short'
    });
  };

  const formatPrice = (price) => {
    return Number(price || 0).toLocaleString('en-IN', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    });
  };

  const getImagePath = (image) => {
    if (!image) return null;

    if (image.startsWith('http://') || image.startsWith('https://')) {
      return image;
    }

    return image.startsWith('/') ? image : `/${image}`;
  };

  const getStatusClass = (status) => {
    const classes = {
      pending: 'bg-warning text-dark',
      confirmed: 'bg-info text-dark',
      preparing: 'bg-primary',
      delivered: 'bg-success',
      cancelled: 'bg-danger'
    };

    return classes[status] || 'bg-secondary';
  };

  if (loading) {
    return (
      <div className="container my-5 text-center">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
        <p className="mt-2">Loading your orders...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container my-5">
        <div className="alert alert-danger">
          {error}

          <button
            className="btn btn-sm btn-outline-danger ms-3"
            onClick={() => fetchMyOrders().catch(() => {})}
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  if (orders.length === 0) {
    return (
      <div className="container my-5 py-5 text-center">
        <div className="card shadow-sm">
          <div className="card-body py-5">
            <h4 className="text-muted">No orders placed yet.</h4>

            <p className="text-muted">
              Your placed orders will appear here.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container my-5">
      <h3 className="mb-4 text-primary">Your Orders</h3>

      {orders.map((order) => (
        <div
          key={order._id}
          className="card mb-4 shadow-sm border-0"
        >
          {/* Order Header */}
          <div className="card-header bg-light d-flex justify-content-between align-items-center flex-wrap gap-2">
            <div>
              <h5 className="mb-1">
                Order #{order._id}
              </h5>

              <small className="text-muted">
                Placed on: {formatDate(order.createdAt)}
              </small>
            </div>

            <span
              className={`badge ${getStatusClass(order.status)} text-uppercase`}
            >
              {order.status || 'pending'}
            </span>
          </div>

          <div className="card-body">
            {/* Order Summary */}
            <div className="row mb-3">
              <div className="col-md-6">
                <span className="badge bg-info text-dark me-2">
                  Total Amount
                </span>

                <strong>
                  ₹{formatPrice(order.total)}
                </strong>
              </div>

              <div className="col-md-6 text-md-end">
                <span className="badge bg-secondary me-2">
                  Payment Mode
                </span>

                <strong>
                  {order.payment === 'cod'
                    ? 'Cash on Delivery'
                    : 'Online Payment'}
                </strong>
              </div>
            </div>

            {/* Ordered Items */}
            <h6 className="border-bottom pb-2">
              Items Ordered
            </h6>

            <ul className="list-group mb-3">
              {(order.cart || []).map((item, index) => (
                <li
                  key={`${item.id || item.title}-${index}`}
                  className="list-group-item d-flex justify-content-between align-items-center flex-wrap gap-2"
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
                        Quantity: {item.quantity}
                      </div>
                    </div>
                  </div>

                  <strong>
                    ₹{formatPrice(
                      Number(item.price) * Number(item.quantity)
                    )}
                  </strong>
                </li>
              ))}
            </ul>

            {/* Customer and Address Details */}
            <div className="row mt-4">
              <div className="col-md-6">
                <h6 className="border-bottom pb-2">
                  Customer Details
                </h6>

                <div className="mb-2">
                  <strong>Name:</strong> {order.name}
                </div>

                <div className="mb-2">
                  <strong>Phone:</strong> {order.phone}
                </div>

                <div className="mb-2">
                  <strong>Email:</strong> {order.email}
                </div>
              </div>

              <div className="col-md-6">
                <h6 className="border-bottom pb-2">
                  Delivery Address
                </h6>

                <address>
                  {order.address}
                </address>
              </div>
            </div>
          </div>

          <div className="card-footer bg-light text-end">
            <small className="text-muted">
              Thank you for your order!
            </small>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Orders;