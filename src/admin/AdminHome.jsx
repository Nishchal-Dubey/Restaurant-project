import React, { useEffect, useState } from 'react';
import api from '../services/api';

const AdminHome = () => {
  const [stats, setStats] = useState({
    users: 0,
    products: 0,
    orders: 0,
    messages: 0,
    pendingOrders: 0,
    deliveredOrders: 0,
    orderValue: 0
  });

  const [recentOrders, setRecentOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      setError('');

      const results = await Promise.allSettled([
        api.get('/users'),
        api.get('/products'),
        api.get('/orders'),
        api.get('/messages')
      ]);

      const [usersResult, productsResult, ordersResult, messagesResult] =
        results;

      const users =
        usersResult.status === 'fulfilled'
          ? usersResult.value.data.users || []
          : [];

      const products =
        productsResult.status === 'fulfilled'
          ? productsResult.value.data.products || []
          : [];

      const orders =
        ordersResult.status === 'fulfilled'
          ? ordersResult.value.data.orders || []
          : [];

      const messages =
        messagesResult.status === 'fulfilled'
          ? messagesResult.value.data || []
          : [];

      const pendingOrders = orders.filter(
        order => order.status === 'pending'
      ).length;

      const deliveredOrders = orders.filter(
        order => order.status === 'delivered'
      ).length;

      const orderValue = orders
        .filter(order => order.status !== 'cancelled')
        .reduce(
          (total, order) => total + Number(order.total || 0),
          0
        );

      setStats({
        users: users.length,
        products: products.length,
        orders: orders.length,
        messages: messages.length,
        pendingOrders,
        deliveredOrders,
        orderValue
      });

      const sortedOrders = [...orders].sort(
        (a, b) =>
          new Date(b.createdAt) - new Date(a.createdAt)
      );

      setRecentOrders(sortedOrders.slice(0, 5));

      if (results.some(result => result.status === 'rejected')) {
        setError(
          'Some dashboard information could not be loaded. Please refresh.'
        );
      }

    } catch (err) {
      console.error('Dashboard Error:', err);
      setError('Unable to load dashboard information.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const formatPrice = (price) => {
    return Number(price).toLocaleString('en-IN');
  };

  const formatDate = (date) => {
    if (!date) return 'N/A';

    return new Date(date).toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    });
  };

  const getStatusClass = (status) => {
    switch (status) {
      case 'delivered':
        return 'bg-success';

      case 'pending':
        return 'bg-warning text-dark';

      case 'confirmed':
        return 'bg-primary';

      case 'preparing':
        return 'bg-info text-dark';

      case 'cancelled':
        return 'bg-danger';

      default:
        return 'bg-secondary';
    }
  };

  const dashboardCards = [
    {
      title: 'Total Users',
      value: stats.users,
      icon: 'bi-people-fill',
      color: '#0d6efd',
      background: '#e7f1ff'
    },
    {
      title: 'Total Products',
      value: stats.products,
      icon: 'bi-basket-fill',
      color: '#198754',
      background: '#e8f5ee'
    },
    {
      title: 'Total Orders',
      value: stats.orders,
      icon: 'bi-cart-check-fill',
      color: '#fd7e14',
      background: '#fff0e3'
    },
    {
      title: 'Total Messages',
      value: stats.messages,
      icon: 'bi-envelope-fill',
      color: '#6f42c1',
      background: '#f0eaff'
    }
  ];

  if (loading) {
    return (
      <div className="container-fluid py-5 text-center">
        <div className="spinner-border text-primary"></div>
        <p className="mt-3">Loading Admin Dashboard...</p>
      </div>
    );
  }

  return (
    <div className="container-fluid p-3 p-md-4">

      {/* Header */}
      <div className="d-flex justify-content-between align-items-center flex-wrap gap-3 mb-4">

        <div>
          <h2 className="fw-bold mb-1">
            Admin Dashboard
          </h2>

          <p className="text-muted mb-0">
            Welcome back! Here's what's happening with your restaurant.
          </p>
        </div>

        <button
          className="btn btn-outline-primary"
          onClick={fetchDashboardData}
        >
          <i className="bi bi-arrow-clockwise me-2"></i>
          Refresh Dashboard
        </button>

      </div>

      {/* Error Message */}
      {error && (
        <div className="alert alert-warning">
          <i className="bi bi-exclamation-triangle me-2"></i>
          {error}
        </div>
      )}

      {/* Statistics Cards */}
      <div className="row g-4 mb-4">

        {dashboardCards.map((card, index) => (
          <div className="col-12 col-sm-6 col-xl-3" key={index}>

            <div className="card border-0 shadow-sm h-100">
              <div className="card-body p-4">

                <div className="d-flex justify-content-between align-items-center">

                  <div>
                    <p className="text-muted mb-2">
                      {card.title}
                    </p>

                    <h3 className="fw-bold mb-0">
                      {card.value}
                    </h3>
                  </div>

                  <div
                    className="rounded-circle d-flex justify-content-center align-items-center"
                    style={{
                      width: '55px',
                      height: '55px',
                      backgroundColor: card.background,
                      color: card.color,
                      fontSize: '24px'
                    }}
                  >
                    <i className={`bi ${card.icon}`}></i>
                  </div>

                </div>

              </div>
            </div>

          </div>
        ))}

      </div>

      {/* Order Statistics */}
      <div className="row g-4 mb-4">

        <div className="col-md-4">
          <div className="card border-0 shadow-sm h-100">
            <div className="card-body p-4">
              <p className="text-muted mb-2">
                Pending Orders
              </p>

              <h3 className="fw-bold text-warning mb-0">
                {stats.pendingOrders}
              </h3>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card border-0 shadow-sm h-100">
            <div className="card-body p-4">
              <p className="text-muted mb-2">
                Delivered Orders
              </p>

              <h3 className="fw-bold text-success mb-0">
                {stats.deliveredOrders}
              </h3>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card border-0 shadow-sm h-100">
            <div className="card-body p-4">
              <p className="text-muted mb-2">
                Total Order Value
              </p>

              <h3 className="fw-bold text-primary mb-0">
                ₹{formatPrice(stats.orderValue)}
              </h3>

              <small className="text-muted">
                Excluding cancelled orders
              </small>
            </div>
          </div>
        </div>

      </div>

      {/* Recent Orders */}
      <div className="card border-0 shadow-sm">

        <div className="card-header bg-white py-3 d-flex justify-content-between align-items-center">

          <h5 className="fw-bold mb-0">
            <i className="bi bi-clock-history me-2"></i>
            Recent Orders
          </h5>

          <span className="badge bg-primary">
            Latest 5
          </span>

        </div>

        <div className="card-body p-0">

          {recentOrders.length === 0 ? (

            <div className="text-center py-5">
              <i className="bi bi-cart-x fs-1 text-muted"></i>

              <p className="text-muted mt-2 mb-0">
                No orders available yet.
              </p>
            </div>

          ) : (

            <div className="table-responsive">

              <table className="table table-hover align-middle mb-0">

                <thead className="table-light">
                  <tr>
                    <th>Order ID</th>
                    <th>Customer</th>
                    <th>Date</th>
                    <th>Amount</th>
                    <th>Payment</th>
                    <th>Status</th>
                  </tr>
                </thead>

                <tbody>

                  {recentOrders.map(order => (

                    <tr key={order._id}>

                      <td>
                        <small className="fw-semibold">
                          #{order._id.slice(-6).toUpperCase()}
                        </small>
                      </td>

                      <td>
                        <div className="fw-semibold">
                          {order.name || order.user?.name || 'Customer'}
                        </div>

                        <small className="text-muted">
                          {order.email || order.user?.email || ''}
                        </small>
                      </td>

                      <td>
                        {formatDate(order.createdAt)}
                      </td>

                      <td className="fw-semibold">
                        ₹{formatPrice(order.total)}
                      </td>

                      <td>
                        {order.payment?.toUpperCase() || 'N/A'}
                      </td>

                      <td>
                        <span
                          className={`badge ${getStatusClass(order.status)}`}
                        >
                          {order.status || 'Unknown'}
                        </span>
                      </td>

                    </tr>

                  ))}

                </tbody>

              </table>

            </div>

          )}

        </div>
      </div>

      {/* Footer */}
      <div className="text-center mt-4 text-muted">
        <small>
          Restaurant Admin Panel
        </small>
      </div>

    </div>
  );
};

export default AdminHome;