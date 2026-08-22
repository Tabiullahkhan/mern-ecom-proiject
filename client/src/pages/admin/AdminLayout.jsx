import { Link, Outlet, useLocation } from 'react-router-dom';

const AdminLayout = () => {
  const location = useLocation();

  const linkClass = (path) =>
    `block px-4 py-2.5 rounded-md text-sm font-medium transition-colors ${
      location.pathname === path
        ? 'bg-[#1B2A4A] text-white'
        : 'text-[#334155] hover:bg-[#1B2A4A]/5'
    }`;

  return (
    <div className="max-w-6xl mx-auto px-6 py-10 flex flex-col md:flex-row gap-8 min-h-[70vh]">
      <aside className="md:w-56 flex-shrink-0">
        <h3 className="font-display font-bold text-[#1B2A4A] text-lg mb-4">Admin Panel</h3>
        <nav className="flex md:flex-col gap-2">
          <Link to="/admin/products" className={linkClass('/admin/products')}>
            Products
          </Link>
          <Link to="/admin/orders" className={linkClass('/admin/orders')}>
            Orders
          </Link>
        </nav>
      </aside>
      <main className="flex-1 min-w-0">
        <Outlet />
      </main>
    </div>
  );
};

export default AdminLayout;