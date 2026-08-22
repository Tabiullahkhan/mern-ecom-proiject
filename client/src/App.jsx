import { Routes, Route, Link } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import Home from './pages/Home';
import ProductDetail from './pages/ProductDetail';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import OrderSuccess from './pages/OrderSuccess';
import OrderHistory from './pages/OrderHistory';
import AdminLayout from './pages/admin/AdminLayout';
import AdminRoute from './components/AdminRoute';
import AdminProducts from './pages/admin/AdminProducts';
import AdminOrders from './pages/admin/AdminOrders';
import ProtectedRoute from './components/ProtectedRoute';
import NotFound from './pages/NotFound';
import { useAuth } from './context/AuthContext';
import { useCart } from './context/CartContext';
import Footer from './components/Footer';

function App() {
  const { user, logout, loading } = useAuth();
  const { itemCount } = useCart();

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-[#F7F7F5] font-body flex flex-col">
    <nav className="sticky top-0 z-50 bg-[#1B2A4A] text-white shadow-md">
  <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
    <Link to="/" className="font-display font-extrabold text-xl tracking-tight">
      Mark<span className="text-amber">et</span>
    </Link>

    <div className="flex items-center gap-6 text-sm font-medium">
      {user ? (
        <>
          <span className="text-white/70 hidden sm:inline">
            {user.name} <span className="text-amber">({user.role})</span>
          </span>
          <Link to="/cart" className="hover:text-amber transition-colors">
            Cart
            {itemCount > 0 && (
              <span className="ml-1 bg-amber text-navy text-xs font-bold px-1.5 py-0.5 rounded-full">
                {itemCount}
              </span>
            )}
          </Link>
          <Link to="/orders" className="hover:text-amber transition-colors">
            My Orders
          </Link>
          {user.role === 'admin' && (
            <Link to="/admin/products" className="hover:text-amber transition-colors">
              Admin
            </Link>
          )}
          <button
            onClick={logout}
            className="bg-white/10 hover:bg-white/20 px-3 py-1.5 rounded-md transition-colors"
          >
            Logout
          </button>
        </>
      ) : (
        <>
          <Link to="/login" className="hover:text-amber transition-colors">
            Login
          </Link>
          <Link
            to="/register"
            className="bg-amber text-navy font-semibold px-4 py-1.5 rounded-md hover:bg-amber/90 transition-colors"
          >
            Register
          </Link>
        </>
      )}
    </div>
  </div>
</nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/products/:id" element={<ProductDetail />} />
        <Route

        
          path="/cart"
          element={
            <ProtectedRoute>
              <Cart />
            </ProtectedRoute>
          }
        />
        <Route
          path="/checkout"
          element={
            <ProtectedRoute>
              <Checkout />
            </ProtectedRoute>
          }
        />
        <Route
          path="/order-success/:id"
          element={
            <ProtectedRoute>
              <OrderSuccess />
            </ProtectedRoute>
          }
        />
        <Route
          path="/orders"
          element={
            <ProtectedRoute>
              <OrderHistory />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin"
          element={
            <AdminRoute>
              <AdminLayout />
            </AdminRoute>
          }
        >
          <Route path="products" element={<AdminProducts />} />
          <Route path="orders" element={<AdminOrders />} />
        </Route>

        <Route path="*" element={<NotFound />} />
        
      </Routes>
      <Footer />
    </div>
  );
}

export default App;