import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-[#1B2A4A] text-white mt-20">
      <div className="max-w-6xl mx-auto px-6 py-12 grid grid-cols-2 md:grid-cols-4 gap-8">
        <div className="col-span-2 md:col-span-1">
          <h3 className="font-display font-extrabold text-xl mb-3">
            Mark<span className="text-[#F5A623]">et</span>
          </h3>
          <p className="text-white/50 text-sm leading-relaxed">
            Straightforward shopping — real prices, verified reviews, no surprises at checkout.
          </p>
        </div>

        <div>
          <h4 className="font-mono text-xs uppercase tracking-widest text-white/40 mb-4">
            Shop
          </h4>
          <ul className="space-y-2 text-sm text-white/70">
            <li><Link to="/" className="hover:text-[#F5A623] transition-colors">All Products</Link></li>
            <li><Link to="/cart" className="hover:text-[#F5A623] transition-colors">Cart</Link></li>
            <li><Link to="/orders" className="hover:text-[#F5A623] transition-colors">Order History</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-mono text-xs uppercase tracking-widest text-white/40 mb-4">
            Support
          </h4>
          <ul className="space-y-2 text-sm text-white/70">
            <li><span className="hover:text-[#F5A623] transition-colors cursor-pointer">Shipping Info</span></li>
            <li><span className="hover:text-[#F5A623] transition-colors cursor-pointer">Returns & Refunds</span></li>
            <li><span className="hover:text-[#F5A623] transition-colors cursor-pointer">Contact Us</span></li>
          </ul>
        </div>

        <div>
          <h4 className="font-mono text-xs uppercase tracking-widest text-white/40 mb-4">
            Account
          </h4>
          <ul className="space-y-2 text-sm text-white/70">
            <li><Link to="/login" className="hover:text-[#F5A623] transition-colors">Login</Link></li>
            <li><Link to="/register" className="hover:text-[#F5A623] transition-colors">Register</Link></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="max-w-6xl mx-auto px-6 py-5 flex flex-col sm:flex-row justify-between items-center gap-2 text-xs text-white/40 font-mono">
          <span>© {new Date().getFullYear()} Market. All rights reserved.</span>
          <span>Built with the MERN stack</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;