import React, { useEffect, useState } from 'react';
import api from '../services/api';

const initialForm = {
  title: '',
  price: '',
  image: '',
  category: 'Food',
  description: '',
  isAvailable: true
};

const Products = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [saving, setSaving] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(initialForm);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      setError('');

      const response = await api.get('/products');
      setProducts(response.data.products || []);
    } catch (err) {
      setError(
        err.response?.data?.message || 'Failed to load products'
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setForm(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  // Open Add Product Form
  const openAddForm = () => {
    setEditingId(null);
    setForm(initialForm);
    setShowForm(true);
  };

  // Open Edit Product Form
  const handleEdit = (product) => {
    setEditingId(product._id);

    setForm({
      title: product.title || '',
      price: product.price ?? '',
      image: product.image || '',
      category: product.category || 'Food',
      description: product.description || '',
      isAvailable: product.isAvailable !== false
    });

    setShowForm(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Add or Update Product
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setSaving(true);

      const productData = {
        ...form,
        price: Number(form.price)
      };

      if (editingId) {
        await api.put(`/products/${editingId}`, productData);
        alert('Product updated successfully!');
      } else {
        await api.post('/products', productData);
        alert('Product added successfully!');
      }

      setForm(initialForm);
      setEditingId(null);
      setShowForm(false);

      await fetchProducts();

    } catch (err) {
      console.error('Save Product Error:', err);

      alert(
        err.response?.data?.message ||
        'Failed to save product'
      );
    } finally {
      setSaving(false);
    }
  };

  // Cancel Form
  const handleCancel = () => {
    setForm(initialForm);
    setEditingId(null);
    setShowForm(false);
  };

  // Delete Product
  const handleDelete = async (id, title) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete ${title}?`
    );

    if (!confirmed) return;

    try {
      await api.delete(`/products/${id}`);

      setProducts(prev =>
        prev.filter(product => product._id !== id)
      );

      alert('Product deleted successfully!');
    } catch (err) {
      console.error('Delete Product Error:', err);

      alert(
        err.response?.data?.message ||
        'Failed to delete product'
      );
    }
  };

  if (loading) {
    return (
      <div className="container mt-4 text-center">
        <div className="spinner-border text-primary"></div>
        <p className="mt-2">Loading products...</p>
      </div>
    );
  }

  return (
    <div className="container-fluid mt-4">

      {/* Header */}
      <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-3">

        <div>
          <h2 className="fw-bold">Manage Products</h2>
          <p className="text-muted mb-0">
            Total Products: {products.length}
          </p>
        </div>

        <div className="d-flex gap-2">

          <button
            className="btn btn-outline-primary"
            onClick={fetchProducts}
          >
            <i className="bi bi-arrow-clockwise me-2"></i>
            Refresh
          </button>

          <button
            className="btn btn-primary"
            onClick={openAddForm}
          >
            <i className="bi bi-plus-lg me-2"></i>
            Add Product
          </button>

        </div>
      </div>

      {/* Add / Edit Form */}
      {showForm && (
        <div className="card shadow-sm mb-4">

          <div className="card-header bg-dark text-white">
            <h5 className="mb-0">
              {editingId ? 'Edit Product' : 'Add New Product'}
            </h5>
          </div>

          <div className="card-body">

            <form onSubmit={handleSubmit}>
              <div className="row g-3">

                {/* Product Name */}
                <div className="col-md-6">
                  <label className="form-label">
                    Product Name
                  </label>

                  <input
                    type="text"
                    name="title"
                    className="form-control"
                    value={form.title}
                    onChange={handleChange}
                    required
                    minLength="2"
                    maxLength="100"
                  />
                </div>

                {/* Price */}
                <div className="col-md-6">
                  <label className="form-label">
                    Price (₹)
                  </label>

                  <input
                    type="number"
                    name="price"
                    className="form-control"
                    value={form.price}
                    onChange={handleChange}
                    min="0"
                    step="0.01"
                    required
                  />
                </div>

                {/* Image */}
                <div className="col-md-6">
                  <label className="form-label">
                    Image Path
                  </label>

                  <input
                    type="text"
                    name="image"
                    className="form-control"
                    placeholder="/food-image.jpg"
                    value={form.image}
                    onChange={handleChange}
                    required
                  />

                  <small className="text-muted">
                    Image public folder mein honi chahiye.
                  </small>
                </div>

                {/* Category */}
                <div className="col-md-6">
                  <label className="form-label">
                    Category
                  </label>

                  <input
                    type="text"
                    name="category"
                    className="form-control"
                    value={form.category}
                    onChange={handleChange}
                  />
                </div>

                {/* Description */}
                <div className="col-12">
                  <label className="form-label">
                    Description
                  </label>

                  <textarea
                    name="description"
                    className="form-control"
                    rows="3"
                    value={form.description}
                    onChange={handleChange}
                  />
                </div>

                {/* Availability */}
                <div className="col-12">
                  <div className="form-check">

                    <input
                      type="checkbox"
                      name="isAvailable"
                      className="form-check-input"
                      id="isAvailable"
                      checked={form.isAvailable}
                      onChange={handleChange}
                    />

                    <label
                      className="form-check-label"
                      htmlFor="isAvailable"
                    >
                      Product Available
                    </label>

                  </div>
                </div>

                {/* Image Preview */}
                {form.image && (
                  <div className="col-12">

                    <label className="form-label">
                      Image Preview
                    </label>

                    <div>
                      <img
                        src={form.image}
                        alt="Product preview"
                        style={{
                          width: '120px',
                          height: '100px',
                          objectFit: 'cover',
                          borderRadius: '8px'
                        }}
                      />
                    </div>

                  </div>
                )}

                {/* Buttons */}
                <div className="col-12 d-flex gap-2">

                  <button
                    type="submit"
                    className="btn btn-success"
                    disabled={saving}
                  >
                    {saving
                      ? 'Saving...'
                      : editingId
                        ? 'Update Product'
                        : 'Save Product'}
                  </button>

                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={handleCancel}
                    disabled={saving}
                  >
                    Cancel
                  </button>

                </div>

              </div>
            </form>

          </div>
        </div>
      )}

      {/* Error */}
      {error && (
        <div className="alert alert-danger">
          {error}
        </div>
      )}

      {/* Products Table */}
      {products.length === 0 ? (

        <div className="alert alert-info">
          No products found.
        </div>

      ) : (

        <div className="table-responsive">

          <table className="table table-bordered table-hover align-middle">

            <thead className="table-dark">
              <tr>
                <th>#</th>
                <th>Image</th>
                <th>Product Name</th>
                <th>Category</th>
                <th>Price</th>
                <th>Availability</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>

              {products.map((product, index) => (

                <tr key={product._id}>

                  <td>{index + 1}</td>

                  <td>
                    <img
                      src={product.image}
                      alt={product.title}
                      style={{
                        width: '65px',
                        height: '55px',
                        objectFit: 'cover',
                        borderRadius: '6px'
                      }}
                    />
                  </td>

                  <td className="fw-semibold">
                    {product.title}
                  </td>

                  <td>
                    {product.category || 'Food'}
                  </td>

                  <td>
                    ₹{Number(product.price).toLocaleString('en-IN')}
                  </td>

                  <td>
                    <span
                      className={`badge ${
                        product.isAvailable
                          ? 'bg-success'
                          : 'bg-secondary'
                      }`}
                    >
                      {product.isAvailable
                        ? 'Available'
                        : 'Unavailable'}
                    </span>
                  </td>

                  <td>
                    <div className="d-flex gap-2">

                      <button
                        className="btn btn-sm btn-warning"
                        onClick={() => handleEdit(product)}
                      >
                        <i className="bi bi-pencil-square me-1"></i>
                        Edit
                      </button>

                      <button
                        className="btn btn-sm btn-danger"
                        onClick={() =>
                          handleDelete(product._id, product.title)
                        }
                      >
                        <i className="bi bi-trash me-1"></i>
                        Delete
                      </button>

                    </div>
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

export default Products;