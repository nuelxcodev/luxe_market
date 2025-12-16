import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, Star, Heart, Eye, Image as ImageIcon } from 'lucide-react';
import { Product } from '../types';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();
  const [isLoaded, setIsLoaded] = useState(false);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault(); 
    addToCart(product);
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    toggleWishlist(product);
  };

  const isWishlisted = isInWishlist(product.id);
  const originalPrice = product.price * 1.2;

  return (
    <Link to={`/product/${product.id}`} className="group relative block h-full">
      {/* Image Container */}
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-zinc-100 dark:bg-zinc-800 rounded-lg">
        
        {/* Loading Placeholder */}
        <div className={`absolute inset-0 bg-zinc-100 dark:bg-zinc-800 animate-pulse flex items-center justify-center transition-opacity duration-500 z-0 ${isLoaded ? 'opacity-0' : 'opacity-100'}`}>
             <ImageIcon className="w-8 h-8 text-zinc-300 dark:text-zinc-600" />
        </div>

        <img
          src={product.image}
          alt={product.title}
          loading="lazy"
          onLoad={() => setIsLoaded(true)}
          className={`h-full w-full object-cover object-center transition-all duration-700 ease-out group-hover:scale-110 relative z-10 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}
        />
        
        {/* Overlay for contrast on hover */}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 dark:group-hover:bg-black/20 transition-colors duration-300 z-20 pointer-events-none" />

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-2 z-30">
            {product.rating.rate > 4.5 && (
                <span className="bg-white dark:bg-zinc-900 text-zinc-900 dark:text-white text-[10px] font-bold px-3 py-1 uppercase tracking-widest rounded-sm shadow-sm">
                    Hot
                </span>
            )}
            <span className="bg-brand-600 text-white text-[10px] font-bold px-3 py-1 uppercase tracking-widest rounded-sm shadow-sm">
                -20%
            </span>
        </div>

        {/* Side Action Buttons (Wishlist/QuickView) */}
        <div className="absolute top-3 right-3 flex flex-col gap-2 opacity-100 sm:opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-0 sm:translate-x-4 group-hover:translate-x-0 z-30">
            <button 
                onClick={handleWishlist}
                className={`p-2.5 rounded-full shadow-lg transition-colors duration-200 ${
                    isWishlisted 
                    ? 'bg-brand-600 text-white' 
                    : 'bg-white dark:bg-zinc-900 text-zinc-900 dark:text-white hover:bg-brand-600 hover:text-white dark:hover:bg-brand-600'
                }`}
            >
                <Heart size={18} strokeWidth={isWishlisted ? 0 : 1.5} className={isWishlisted ? 'fill-white' : ''} />
            </button>
             <button className="p-2.5 bg-white dark:bg-zinc-900 text-zinc-900 dark:text-white rounded-full shadow-lg hover:bg-brand-600 hover:text-white dark:hover:bg-brand-600 transition-colors duration-200 delay-75 hidden sm:block">
                <Eye size={18} strokeWidth={1.5} />
            </button>
        </div>

        {/* Catchy Floating Add to Cart Button */}
        <div className="absolute bottom-4 left-4 right-4 translate-y-8 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 cubic-bezier(0.4, 0, 0.2, 1) z-30 hidden sm:block">
            <button 
                onClick={handleAddToCart}
                className="w-full bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 py-3.5 rounded-lg shadow-xl font-bold text-xs uppercase tracking-[0.15em] hover:bg-brand-600 dark:hover:bg-brand-200 dark:hover:text-brand-900 transition-colors flex items-center justify-center gap-2 transform active:scale-95 duration-100"
            >
                Add to Cart
            </button>
        </div>
      </div>

      {/* Product Info */}
      <div className="mt-4 space-y-1.5">
        {/* Rating Stars */}
        <div className="flex items-center gap-0.5">
             {[...Array(5)].map((_, i) => (
                <Star 
                    key={i} 
                    size={14} 
                    className={`${i < Math.round(product.rating.rate) ? 'text-zinc-900 dark:text-white fill-zinc-900 dark:fill-white' : 'text-zinc-300 dark:text-zinc-700'}`} 
                />
             ))}
        </div>
        
        <h3 className="text-base font-semibold text-zinc-900 dark:text-white truncate pr-2 group-hover:text-brand-600 transition-colors font-display">{product.title}</h3>
        
        <div className="flex items-center gap-3">
            <p className="text-sm font-bold text-zinc-900 dark:text-white">${product.price.toFixed(2)}</p>
            <p className="text-xs font-medium text-zinc-400 line-through">${originalPrice.toFixed(2)}</p>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;