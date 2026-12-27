import React from 'react';
import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from './AuthContext';

const Login = () => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting }
  } = useForm();

  const navigate = useNavigate();
  const { login } = useAuth();

  const onSubmit = async (data) => {
    try {
      const response = await login(data.email, data.password);

      const user = response.user;

      if (user.role === 'admin') {
        navigate('/admin/adminhome', { replace: true });
      } else {
        navigate('/home', { replace: true });
      }

    } catch (error) {
      console.error('Login error:', error);

      const message =
        error.response?.data?.message ||
        'Login failed. Please check your email and password.';

      alert(message);
    }
  };

  return (
    <div className="d-flex justify-content-center align-items-center vh-100 bg-light">
      <div
        className="card p-4 shadow"
        style={{
          width: '50%',
          maxWidth: '450px',
          minWidth: '300px'
        }}
      >
        <h2 className="text-center mb-4">Login</h2>

        <form onSubmit={handleSubmit(onSubmit)}>

          <div className="mb-3">
            <input
              type="email"
              {...register('email', {
                required: 'Email is required'
              })}
              placeholder="Email"
              className="form-control"
            />

            {errors.email && (
              <small className="text-danger">
                {errors.email.message}
              </small>
            )}
          </div>

          <div className="mb-3">
            <input
              type="password"
              {...register('password', {
                required: 'Password is required'
              })}
              placeholder="Password"
              className="form-control"
            />

            {errors.password && (
              <small className="text-danger">
                {errors.password.message}
              </small>
            )}
          </div>

          <button
            type="submit"
            className="btn btn-primary w-100 mb-3"
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Logging in...' : 'Login'}
          </button>

        </form>

        <div className="text-center">
          <span>Don't have an account? </span>

          <Link
            to="/register"
            className="btn btn-outline-secondary btn-sm"
          >
            Register
          </Link>
        </div>

      </div>
    </div>
  );
};

export default Login;