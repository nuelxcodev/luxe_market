import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Trash2, Plus, Minus, ArrowRight } from 'lucide-react';
import { useCart } from '../context/CartContext';

const Cart: React.FC = () => {
  const { cartItems, removeFromCart, updateQuantity, getCartTotal } = useCart();
  const navigate = useNavigate();

  const total = getCartTotal();
  const shipping = total > 150 ? 0 : 15;
  const tax = total * 0.08;
  const finalTotal = total + shipping + tax;

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-4">
        <h2 className="text-3xl font-bold text-zinc-900 dark:text-white mb-4 tracking-tight">Your cart is empty</h2>
        <p className="text-zinc-500 dark:text-zinc-400 mb-8 font-light">Explore our collection to find your next essential.</p>
        <Link
          to="/products"
          className="px-10 py-3 bg-brand-600 hover:bg-brand-700 text-white font-medium text-sm uppercase tracking-widest transition-colors"
        >
          Start Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 min-h-screen">
      <h1 className="text-3xl font-bold text-zinc-900 dark:text-white mb-10 tracking-tight">Shopping Bag</h1>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
        {/* Cart Items */}
        <div className="lg:col-span-8">
          <ul className="divide-y divide-zinc-200 dark:divide-zinc-800 border-t border-b border-zinc-200 dark:border-zinc-800">
            {cartItems.map((item) => (
              <li key={`${item.id}-${item.selectedSize}-${item.selectedColor}`} className="py-8 flex flex-col sm:flex-row gap-6">
                <div className="flex-shrink-0 w-24 h-32 bg-zinc-100 dark:bg-zinc-800 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover object-center"
                  />
                </div>

                <div className="flex-1 flex flex-col justify-between">
                  <div className="flex justify-between">
                    <div>
                        <h3 className="text-lg font-medium text-zinc-900 dark:text-white">
                        <Link to={`/product/${item.id}`}>{item.title}</Link>
                        </h3>
                         <div className="mt-1 text-sm text-zinc-500 dark:text-zinc-400 space-x-4">
                            {item.selectedColor && <span>Color: {item.selectedColor}</span>}
                            {item.selectedSize && <span>Size: {item.selectedSize}</span>}
                        </div>
                    </div>
                    <p className="text-lg font-medium text-zinc-900 dark:text-white">${(item.price * item.quantity).toFixed(2)}</p>
                  </div>
                  

                  <div className="flex items-center justify-between mt-4">
                    <div className="flex items-center border border-zinc-300 dark:border-zinc-700">
                        <button 
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="p-2 text-zinc-600 dark:text-zinc-400 hover:text-brand-600 dark:hover:text-brand-500 disabled:opacity-50"
                            disabled={item.quantity <= 1}
                        >
                            <Minus className="h-3 w-3" />
                        </button>
                        <span className="px-4 py-1 text-zinc-900 dark:text-white text-sm font-medium">{item.quantity}</span>
                        <button 
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="p-2 text-zinc-600 dark:text-zinc-400 hover:text-brand-600 dark:hover:text-brand-500"
                        >
                            <Plus className="h-3 w-3" />
                        </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => removeFromCart(item.id)}
                      className="text-sm font-medium text-zinc-400 hover:text-brand-600 transition-colors flex items-center uppercase tracking-wider text-xs"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-4">
          <div className="bg-zinc-50 dark:bg-dark-surface p-8 sticky top-24 border border-zinc-100 dark:border-zinc-800">
            <h2 className="text-lg font-bold text-zinc-900 dark:text-white mb-6 uppercase tracking-widest">Summary</h2>
            
            <dl className="space-y-4 text-sm text-zinc-600 dark:text-zinc-400">
              <div className="flex justify-between">
                <dt>Subtotal</dt>
                <dd className="font-medium text-zinc-900 dark:text-white">${total.toFixed(2)}</dd>
              </div>
              <div className="flex justify-between">
                <dt>Shipping</dt>
                <dd className="font-medium text-zinc-900 dark:text-white">
                    {shipping === 0 ? <span className="text-brand-600">Free</span> : `$${shipping.toFixed(2)}`}
                </dd>
              </div>
              <div className="flex justify-between">
                <dt>Estimated Tax</dt>
                <dd className="font-medium text-zinc-900 dark:text-white">${tax.toFixed(2)}</dd>
              </div>
              
              <div className="border-t border-zinc-200 dark:border-zinc-700 pt-4 flex justify-between items-center mt-6">
                <dt className="text-base font-bold text-zinc-900 dark:text-white">Total</dt>
                <dd className="text-xl font-bold text-brand-600">${finalTotal.toFixed(2)}</dd>
              </div>
            </dl>

            <button
                onClick={() => {
                    navigate('/checkout');
                }}
                className="w-full mt-8 bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 py-4 px-4 flex items-center justify-center text-sm font-bold uppercase tracking-widest hover:bg-brand-600 dark:hover:bg-brand-200 dark:hover:text-brand-900 transition-all"
            >
                Checkout <ArrowRight className="ml-2 h-4 w-4" />
            </button>
            
            <p className="mt-6 text-[10px] text-zinc-400 text-center uppercase tracking-widest">
                Secured by Stripe
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;