import React, { useEffect, useState } from 'react';
import api from '../services/api';

const AdminOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        setLoading(true);
        setError('');

        const response = await api.get('/orders');

        setOrders(response.data.orders || []);

      } catch (err) {
        console.error('Fetch Orders Error:', err);

        setError(
          err.response?.data?.message ||
          'Unable to load orders. Please try again.'
        );
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  // Loading
  if (loading) {
    return (
      <div className="container py-5 text-center">
        <div className="spinner-border text-primary"></div>
        <p className="mt-3">Loading orders...</p>
      </div>
    );
  }

  // Error
  if (error) {
    return (
      <div className="container py-4">
        <div className="alert alert-danger">
          {error}
        </div>

        <button
          className="btn btn-primary"
          onClick={() => window.location.reload()}
        >
          Retry
        </button>
      </div>
    );
  }

  return (
    <div className="container-fluid py-4">

      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="fw-bold">All Orders</h2>
          <p className="text-muted mb-0">
            Manage and monitor customer orders.
          </p>
        </div>

        <span className="badge bg-primary fs-6">
          Total Orders: {orders.length}
        </span>
      </div>

      {orders.length === 0 ? (
        <div className="alert alert-info text-center py-4">
          <i className="bi bi-bag-x fs-2 d-block mb-2"></i>
          No orders found.
        </div>
      ) : (
        <div className="table-responsive shadow-sm rounded">
          <table className="table table-bordered table-hover align-middle mb-0">

            <thead className="table-dark">
              <tr>
                <th>Order ID</th>
                <th>Customer</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Address</th>
                <th>Items</th>
                <th>Total</th>
                <th>Payment</th>
                <th>Status</th>
                <th>Date</th>
              </tr>
            </thead>

            <tbody>
              {orders.map((order) => (
                <tr key={order._id}>

                  <td>
                    <small className="fw-semibold">
                      {order._id.slice(-8).toUpperCase()}
                    </small>
                  </td>

                  <td>{order.name || order.user?.name || 'N/A'}</td>

                  <td>{order.email || order.user?.email || 'N/A'}</td>

                  <td>{order.phone || 'N/A'}</td>

                  <td style={{ minWidth: '180px' }}>
                    {order.address || 'N/A'}
                  </td>

                  <td style={{ minWidth: '160px' }}>
                    {order.cart?.map((item, index) => (
                      <div key={index} className="small mb-1">
                        {item.title} × {item.quantity}
                      </div>
                    ))}
                  </td>

                  <td className="fw-bold text-success">
                    ₹{Number(order.total || 0).toFixed(2)}
                  </td>

                  <td>
                    <span className="badge bg-secondary">
                      {order.payment?.toUpperCase() || 'N/A'}
                    </span>
                  </td>

                  <td>
                    <span className="badge bg-warning text-dark">
                      {order.status || 'pending'}
                    </span>
                  </td>

                  <td>
                    {order.createdAt
                      ? new Date(order.createdAt).toLocaleString()
                      : 'N/A'}
                  </td>

                </tr>
              ))}
            </tbody>

          </table>
        </div>
      )}

    </div>
  );
};

export default AdminOrders;