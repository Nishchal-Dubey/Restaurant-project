
import React from 'react';
import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from './AuthContext';

const Register = () => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting }
  } = useForm();

  const navigate = useNavigate();
  const { register: registerUser } = useAuth();

  const onSubmit = async (data) => {
    try {
      await registerUser(
        data.name.trim(),
        data.email.trim(),
        data.password
      );

      alert('Registration successful! Please login.');

      // Redirect to Login page after registration
      navigate('/', { replace: true });

    } catch (error) {
      console.error('Registration error:', error);

      const message =
        error.response?.data?.message ||
        'Registration failed. Please try again.';

      alert(message);
    }
  };

  return (
    <div className="d-flex justify-content-center align-items-center vh-100 bg-light">
      <div className="card p-4 shadow" style={{ width: '50%' }}>

        <h2 className="text-center mb-4">Register</h2>

        <form onSubmit={handleSubmit(onSubmit)}>

          {/* Name */}
          <input
            type="text"
            {...register('name', {
              required: 'Name is required',
              minLength: {
                value: 2,
                message: 'Name must contain at least 2 characters'
              },
              maxLength: {
                value: 50,
                message: 'Name cannot exceed 50 characters'
              }
            })}
            placeholder="Name"
            className="form-control mb-2"
          />

          {errors.name && (
            <small className="text-danger">
              {errors.name.message}
            </small>
          )}

          {/* Email */}
          <input
            type="email"
            {...register('email', {
              required: 'Email is required',
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: 'Enter a valid email address'
              }
            })}
            placeholder="Email"
            className="form-control mb-2"
          />

          {errors.email && (
            <small className="text-danger">
              {errors.email.message}
            </small>
          )}

          {/* Password */}
          <input
            type="password"
            {...register('password', {
              required: 'Password is required',
              minLength: {
                value: 6,
                message: 'Password must contain at least 6 characters'
              }
            })}
            placeholder="Password"
            className="form-control mb-2"
          />

          {errors.password && (
            <small className="text-danger">
              {errors.password.message}
            </small>
          )}

          <button
            type="submit"
            className="btn btn-success w-100 mb-2"
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Registering...' : 'Register'}
          </button>

        </form>

        <div className="text-center">
          <span>Already have an account? </span>

          <Link
            to="/"
            className="btn btn-outline-primary btn-sm"
          >
            Login
          </Link>
        </div>

      </div>
    </div>
  );
};

export default Register;
