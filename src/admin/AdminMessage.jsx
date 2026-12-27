import React, { useEffect, useState } from 'react';
import api from '../services/api';

const AdminMessages = () => {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchMessages = async () => {
    try {
      setLoading(true);
      setError('');

      const response = await api.get('/messages');

      setMessages(
        Array.isArray(response.data) ? response.data : []
      );

    } catch (err) {
      console.error('Fetch Messages Error:', err);

      setError(
        err.response?.data?.message ||
        'Unable to load messages. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMessages();
  }, []);

  // Loading
  if (loading) {
    return (
      <div className="container py-5 text-center">
        <div className="spinner-border text-primary"></div>
        <p className="mt-3">Loading messages...</p>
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
          onClick={fetchMessages}
        >
          <i className="bi bi-arrow-clockwise me-2"></i>
          Retry
        </button>
      </div>
    );
  }

  return (
    <div className="container-fluid py-4">

      {/* Header */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="fw-bold">User Messages</h2>
          <p className="text-muted mb-0">
            View messages received from restaurant customers.
          </p>
        </div>

        <span className="badge bg-primary fs-6">
          Total Messages: {messages.length}
        </span>
      </div>

      {/* Messages Table */}
      {messages.length === 0 ? (
        <div className="alert alert-info text-center py-4">
          <i className="bi bi-envelope-open fs-2 d-block mb-2"></i>
          No messages found.
        </div>
      ) : (
        <div className="table-responsive shadow-sm rounded">

          <table className="table table-bordered table-hover align-middle mb-0">

            <thead className="table-dark">
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Message</th>
                <th>Sent At</th>
              </tr>
            </thead>

            <tbody>
              {messages.map((msg) => (
                <tr key={msg._id}>

                  <td className="fw-semibold">
                    {msg.name || 'N/A'}
                  </td>

                  <td>
                    <a href={`mailto:${msg.email}`}>
                      {msg.email}
                    </a>
                  </td>

                  <td>
                    {msg.phone || 'N/A'}
                  </td>

                  <td style={{ minWidth: '250px', maxWidth: '400px' }}>
                    <div style={{ whiteSpace: 'pre-wrap' }}>
                      {msg.message || 'N/A'}
                    </div>
                  </td>

                  <td style={{ minWidth: '170px' }}>
                    {msg.createdAt
                      ? new Date(msg.createdAt).toLocaleString()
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

export default AdminMessages;