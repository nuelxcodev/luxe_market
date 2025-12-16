import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Twitter, Facebook, Mail, ArrowRight } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-zinc-950 text-white pt-24 pb-12 border-t border-zinc-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-16">
          <div className="col-span-1 md:col-span-4">
             <Link to="/" className="text-3xl font-bold tracking-tighter text-white">
              LUXE<span className="text-brand-600">.</span>
            </Link>
            <p className="mt-6 text-zinc-500 text-sm leading-relaxed max-w-sm">
              We define modern luxury through exceptional design and uncompromising quality. Join the movement.
            </p>
          </div>
          
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-xs font-bold text-white uppercase tracking-widest mb-6">Collections</h3>
            <ul className="space-y-4">
              <li><Link to="/products" className="text-zinc-500 hover:text-brand-600 transition-colors text-sm">Latest Drops</Link></li>
              <li><Link to="/products" className="text-zinc-500 hover:text-brand-600 transition-colors text-sm">Best Sellers</Link></li>
              <li><Link to="/products" className="text-zinc-500 hover:text-brand-600 transition-colors text-sm">Accessories</Link></li>
            </ul>
          </div>

          <div className="col-span-1 md:col-span-2">
            <h3 className="text-xs font-bold text-white uppercase tracking-widest mb-6">Service</h3>
            <ul className="space-y-4">
              <li><Link to="#" className="text-zinc-500 hover:text-brand-600 transition-colors text-sm">Contact</Link></li>
              <li><Link to="#" className="text-zinc-500 hover:text-brand-600 transition-colors text-sm">Shipping</Link></li>
              <li><Link to="#" className="text-zinc-500 hover:text-brand-600 transition-colors text-sm">Returns</Link></li>
            </ul>
          </div>

          <div className="col-span-1 md:col-span-4">
            <h3 className="text-xs font-bold text-white uppercase tracking-widest mb-6">Newsletter</h3>
            <p className="text-zinc-500 text-sm mb-4">Subscribe for exclusive access.</p>
            <div className="flex border-b border-zinc-800 pb-2">
                <input type="email" placeholder="Email Address" className="bg-transparent border-none text-white text-sm w-full focus:ring-0 px-0 placeholder-zinc-600" />
                <button className="text-brand-600 hover:text-white transition-colors"><ArrowRight className="h-5 w-5" /></button>
            </div>
            <div className="flex space-x-6 mt-10">
              <a href="#" className="text-zinc-500 hover:text-brand-600 transition-colors"><Instagram className="h-5 w-5" /></a>
              <a href="#" className="text-zinc-500 hover:text-brand-600 transition-colors"><Twitter className="h-5 w-5" /></a>
              <a href="#" className="text-zinc-500 hover:text-brand-600 transition-colors"><Facebook className="h-5 w-5" /></a>
            </div>
          </div>
        </div>
        <div className="pt-8 border-t border-zinc-900 flex flex-col md:flex-row justify-between items-center text-zinc-600 text-xs">
          <p>&copy; {new Date().getFullYear()} LuxeMarket Inc.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-zinc-400">Privacy Policy</a>
            <a href="#" className="hover:text-zinc-400">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;