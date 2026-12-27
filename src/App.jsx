import React from 'react';

import {
  createBrowserRouter,
  RouterProvider,
  Outlet,
  Navigate
} from 'react-router-dom';

// CONTEXT PROVIDERS
import { AuthProvider } from './Components/AuthContext';
import { CartProvider } from './Components/CartContext';
import { WishlistProvider } from './Components/WishlistContext';
import { OrderProvider } from './Components/OrderContext';

// ROUTE PROTECTION
import PrivateRoute from './Components/PrivateRoute';

// USER COMPONENTS
import Navbar from './Components/Navbar';
import Carousel from './Components/Carousel';
import RestaurantIntro from './Components/RestaurantIntro';
import HeroSection from './Components/HeroSection';
import SpecialitySection from './Components/SpecialitySection';
import TestimonialSlider from './Components/TestimonialSlider';
import ReservationForm from './Components/ReservationForm';
import ExcellenceSection from './Components/ExcellenceSection';
import Footer from './Components/Footer';
import Footer2 from './Components/Footer2';
import AboutRestaurantInfo from './Components/AboutRestaurantInfo';
import MissionVision from './Components/MissionVision';
import FoodGallery from './Components/FoodGallery';
import ContactSection from './Components/ContactSection';
import MapSection from './Components/MapSection';
import FoodItem from './Components/FoodItem';
import ProductDetail from './Components/ProductDetail';
import Wishlist from './Components/Wishlist';
import Cart from './Components/Cart';
import Checkout from './Components/Checkout';
import Order from './Components/Order';
import ChangePassword from './Components/ChangePassword';

// AUTH COMPONENTS
import Login from './Components/Login';
import Register from './Components/Register';

// ADMIN COMPONENTS
import AdminLayout from './admin/AdminLayout';
import AdminHome from './admin/AdminHome';
import Products from './admin/Products';
import AdminMessage from './admin/AdminMessage';
import AdminOrders from './admin/AdminOrders';
import AdminUsers from './admin/AdminUsers';

// USER LAYOUT
const MainLayout = () => (
  <>
    <Navbar />
    <Outlet />
    <Footer />
    <Footer2 />
  </>
);

// HOME PAGE
const HomePage = () => (
  <>
    <Carousel />
    <RestaurantIntro />
    <HeroSection />
    <SpecialitySection />
    <TestimonialSlider />
    <ExcellenceSection />
  </>
);

// ABOUT PAGE
const AboutPage = () => (
  <>
    <Carousel />
    <AboutRestaurantInfo />
    <MissionVision />
  </>
);

// GALLERY PAGE
const Gallery = () => (
  <>
    <Carousel />
    <FoodGallery />
  </>
);

// SHOP PAGE
const ShopPage = () => (
  <>
    <Carousel />
    <FoodItem />
  </>
);

// CONTACT PAGE
const Contact = () => (
  <>
    <Carousel />
    <ContactSection />
    <ReservationForm />
    <MapSection />
  </>
);

// ROUTER CONFIGURATION
const router = createBrowserRouter([

  // LOGIN PAGE
  {
    path: '/',
    element: <Login />
  },

  // REGISTER PAGE
  {
    path: '/register',
    element: <Register />
  },

  // CUSTOMER ROUTES
  {
    path: '/home',
    element: (
      <PrivateRoute>
        <MainLayout />
      </PrivateRoute>
    ),
    children: [
      {
        index: true,
        element: <HomePage />
      },
      {
        path: 'about',
        element: <AboutPage />
      },
      {
        path: 'gallery',
        element: <Gallery />
      },
      {
        path: 'shop',
        element: <ShopPage />
      },
      {
        path: 'contact',
        element: <Contact />
      },
      {
        path: 'product/:id',
        element: <ProductDetail />
      },
      {
        path: 'wishlist',
        element: <Wishlist />
      },
      {
        path: 'cart',
        element: <Cart />
      },
      {
        path: 'checkout',
        element: <Checkout />
      },
      {
        path: 'orders',
        element: <Order />
      },
      {
        path: 'change-password',
        element: <ChangePassword />
      }
    ]
  },

  // ADMIN ROUTES
  {
    path: '/admin',
    element: (
      <PrivateRoute requiredRole="admin">
        <AdminLayout />
      </PrivateRoute>
    ),
    children: [
      {
        index: true,
        element: <Navigate to="adminhome" replace />
      },
      {
        path: 'adminhome',
        element: <AdminHome />
      },
      {
        path: 'products',
        element: <Products />
      },
      {
        path: 'orders',
        element: <AdminOrders />
      },
      {
        path: 'messages',
        element: <AdminMessage />
      },
      {
        path: 'users',
        element: <AdminUsers />
      },
      {
        path: 'change-password',
        element: <ChangePassword />
      }
    ]
  },

  // NOT FOUND
  {
    path: '*',
    element: (
      <div className="container text-center my-5">
        <h2>404 - Page Not Found</h2>
        <p>The page you are looking for does not exist.</p>

        <a href="/" className="btn btn-primary">
          Back to Login
        </a>
      </div>
    )
  }

]);

// MAIN APP
const App = () => {
  return (
    <AuthProvider>
      <CartProvider>
        <WishlistProvider>
          <OrderProvider>
            <RouterProvider router={router} />
          </OrderProvider>
        </WishlistProvider>
      </CartProvider>
    </AuthProvider>
  );
};

export default App;