import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingBag } from 'lucide-react';
import { useWishlist } from '../context/WishlistContext';
import ProductCard from '../components/ProductCard';

const Wishlist: React.FC = () => {
  const { wishlistItems } = useWishlist();

  if (wishlistItems.length === 0) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-white dark:bg-dark-bg">
        <Heart className="w-16 h-16 text-zinc-200 dark:text-zinc-800 mb-6" />
        <h2 className="text-3xl font-bold text-zinc-900 dark:text-white mb-4 tracking-tight">Your Wishlist is Empty</h2>
        <p className="text-zinc-500 dark:text-zinc-400 mb-8 font-light max-w-md text-center">
          Tap the heart on any product to save it here for later. You haven't fallen in love with anything yet.
        </p>
        <Link
          to="/products"
          className="px-10 py-3 bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 font-bold text-sm uppercase tracking-widest hover:bg-brand-600 dark:hover:bg-zinc-200 transition-colors"
        >
          Explore Collection
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 min-h-screen">
      <div className="flex flex-col gap-10">
        <div className="text-center max-w-2xl mx-auto">
          <h1 className="text-4xl font-bold text-zinc-900 dark:text-white mb-4 tracking-tight">Your Wishlist</h1>
          <p className="text-zinc-500 dark:text-zinc-400 font-light">
            {wishlistItems.length} {wishlistItems.length === 1 ? 'item' : 'items'} saved for later.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12">
          {wishlistItems.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Wishlist;
