import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle, Lock } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { submitOrder } from '../services/api';
import { UserInfo } from '../types';

const Checkout: React.FC = () => {
  const { cartItems, getCartTotal, clearCart } = useCart();
  const navigate = useNavigate();
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [orderId, setOrderId] = useState('');

  const [formData, setFormData] = useState<UserInfo>({
    firstName: '',
    lastName: '',
    email: '',
    address: '',
    city: '',
    zip: '',
    cardName: '',
    cardNumber: '',
    expDate: '',
    cvv: ''
  });

  const total = getCartTotal();
  const shipping = total > 150 ? 0 : 15;
  const tax = total * 0.08;
  const finalTotal = total + shipping + tax;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);

    const response = await submitOrder({
      ...formData,
      items: cartItems,
      total: finalTotal
    });

    if (response.status === 'success') {
      setIsSuccess(true);
      setOrderId(response.orderId || '12345');
      clearCart();
    }
    setIsProcessing(false);
  };

  if (isSuccess) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-white dark:bg-dark-surface border border-zinc-100 dark:border-zinc-800 p-10 text-center shadow-2xl">
            <div className="w-20 h-20 bg-green-50 dark:bg-green-900/20 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle className="h-10 w-10 text-green-600 dark:text-green-500" />
            </div>
            <h2 className="text-3xl font-bold text-zinc-900 dark:text-white mb-2 tracking-tight">Confirmed</h2>
            <p className="text-zinc-500 dark:text-zinc-400 mb-8">
                Your order <span className="font-mono font-bold text-zinc-900 dark:text-white">#{orderId}</span> has been processed successfully.
            </p>
            <button
                onClick={() => navigate('/')}
                className="w-full py-4 bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 font-bold uppercase tracking-widest text-sm hover:bg-brand-600 dark:hover:bg-brand-200 transition-colors"
            >
                Continue Shopping
            </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-zinc-900 dark:text-white mb-10 text-center tracking-tight">Checkout</h1>
        
        <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Form Section */}
            <div className="lg:col-span-8 space-y-8">
                
                {/* Shipping Info */}
                <div className="bg-white dark:bg-dark-surface p-8 border border-zinc-200 dark:border-zinc-800">
                    <h2 className="text-lg font-bold text-zinc-900 dark:text-white mb-6 flex items-center uppercase tracking-widest">
                        <span className="w-6 h-6 bg-brand-600 text-white flex items-center justify-center text-xs mr-3">1</span>
                        Shipping
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-xs font-bold text-zinc-500 dark:text-zinc-400 mb-2 uppercase tracking-wide">First Name</label>
                            <input required name="firstName" value={formData.firstName} onChange={handleChange} className="w-full bg-zinc-50 dark:bg-zinc-900 border-zinc-200 dark:border-zinc-700 focus:border-brand-600 focus:ring-0 text-zinc-900 dark:text-white p-3" type="text" />
                        </div>
                        <div>
                            <label className="block text-xs font-bold text-zinc-500 dark:text-zinc-400 mb-2 uppercase tracking-wide">Last Name</label>
                            <input required name="lastName" value={formData.lastName} onChange={handleChange} className="w-full bg-zinc-50 dark:bg-zinc-900 border-zinc-200 dark:border-zinc-700 focus:border-brand-600 focus:ring-0 text-zinc-900 dark:text-white p-3" type="text" />
                        </div>
                        <div className="md:col-span-2">
                            <label className="block text-xs font-bold text-zinc-500 dark:text-zinc-400 mb-2 uppercase tracking-wide">Email</label>
                            <input required name="email" value={formData.email} onChange={handleChange} className="w-full bg-zinc-50 dark:bg-zinc-900 border-zinc-200 dark:border-zinc-700 focus:border-brand-600 focus:ring-0 text-zinc-900 dark:text-white p-3" type="email" />
                        </div>
                        <div className="md:col-span-2">
                            <label className="block text-xs font-bold text-zinc-500 dark:text-zinc-400 mb-2 uppercase tracking-wide">Address</label>
                            <input required name="address" value={formData.address} onChange={handleChange} className="w-full bg-zinc-50 dark:bg-zinc-900 border-zinc-200 dark:border-zinc-700 focus:border-brand-600 focus:ring-0 text-zinc-900 dark:text-white p-3" type="text" />
                        </div>
                        <div>
                            <label className="block text-xs font-bold text-zinc-500 dark:text-zinc-400 mb-2 uppercase tracking-wide">City</label>
                            <input required name="city" value={formData.city} onChange={handleChange} className="w-full bg-zinc-50 dark:bg-zinc-900 border-zinc-200 dark:border-zinc-700 focus:border-brand-600 focus:ring-0 text-zinc-900 dark:text-white p-3" type="text" />
                        </div>
                        <div>
                            <label className="block text-xs font-bold text-zinc-500 dark:text-zinc-400 mb-2 uppercase tracking-wide">ZIP Code</label>
                            <input required name="zip" value={formData.zip} onChange={handleChange} className="w-full bg-zinc-50 dark:bg-zinc-900 border-zinc-200 dark:border-zinc-700 focus:border-brand-600 focus:ring-0 text-zinc-900 dark:text-white p-3" type="text" />
                        </div>
                    </div>
                </div>

                {/* Payment Info */}
                <div className="bg-white dark:bg-dark-surface p-8 border border-zinc-200 dark:border-zinc-800">
                    <h2 className="text-lg font-bold text-zinc-900 dark:text-white mb-6 flex items-center uppercase tracking-widest">
                        <span className="w-6 h-6 bg-brand-600 text-white flex items-center justify-center text-xs mr-3">2</span>
                        Payment
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="md:col-span-2">
                            <label className="block text-xs font-bold text-zinc-500 dark:text-zinc-400 mb-2 uppercase tracking-wide">Cardholder Name</label>
                            <input required name="cardName" value={formData.cardName} onChange={handleChange} className="w-full bg-zinc-50 dark:bg-zinc-900 border-zinc-200 dark:border-zinc-700 focus:border-brand-600 focus:ring-0 text-zinc-900 dark:text-white p-3" type="text" />
                        </div>
                        <div className="md:col-span-2">
                            <label className="block text-xs font-bold text-zinc-500 dark:text-zinc-400 mb-2 uppercase tracking-wide">Card Number</label>
                            <div className="relative">
                                <input required name="cardNumber" value={formData.cardNumber} onChange={handleChange} maxLength={16} placeholder="0000 0000 0000 0000" className="w-full bg-zinc-50 dark:bg-zinc-900 border-zinc-200 dark:border-zinc-700 focus:border-brand-600 focus:ring-0 text-zinc-900 dark:text-white p-3 pl-10" type="text" />
                                <Lock className="absolute left-3 top-3 h-4 w-4 text-zinc-400" />
                            </div>
                        </div>
                        <div>
                            <label className="block text-xs font-bold text-zinc-500 dark:text-zinc-400 mb-2 uppercase tracking-wide">Expiry</label>
                            <input required name="expDate" value={formData.expDate} onChange={handleChange} placeholder="MM/YY" className="w-full bg-zinc-50 dark:bg-zinc-900 border-zinc-200 dark:border-zinc-700 focus:border-brand-600 focus:ring-0 text-zinc-900 dark:text-white p-3" type="text" />
                        </div>
                        <div>
                            <label className="block text-xs font-bold text-zinc-500 dark:text-zinc-400 mb-2 uppercase tracking-wide">CVV</label>
                            <input required name="cvv" value={formData.cvv} onChange={handleChange} maxLength={3} className="w-full bg-zinc-50 dark:bg-zinc-900 border-zinc-200 dark:border-zinc-700 focus:border-brand-600 focus:ring-0 text-zinc-900 dark:text-white p-3" type="text" />
                        </div>
                    </div>
                </div>
            </div>

            {/* Summary Section */}
            <div className="lg:col-span-4">
                <div className="bg-white dark:bg-dark-surface p-8 border border-zinc-200 dark:border-zinc-800 sticky top-24">
                    <h3 className="text-lg font-bold text-zinc-900 dark:text-white mb-6 uppercase tracking-widest">Order Summary</h3>
                    <div className="space-y-4 mb-6">
                        {cartItems.map(item => (
                            <div key={`${item.id}-${item.selectedSize}`} className="flex justify-between text-sm">
                                <span className="text-zinc-600 dark:text-zinc-400 truncate w-2/3">{item.quantity}x {item.title}</span>
                                <span className="font-medium text-zinc-900 dark:text-white">${(item.price * item.quantity).toFixed(2)}</span>
                            </div>
                        ))}
                    </div>
                    <div className="border-t border-zinc-100 dark:border-zinc-700 pt-6 space-y-2 text-sm">
                        <div className="flex justify-between text-zinc-500 dark:text-zinc-400">
                            <span>Subtotal</span>
                            <span>${total.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between text-zinc-500 dark:text-zinc-400">
                            <span>Shipping</span>
                            <span>{shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}</span>
                        </div>
                        <div className="flex justify-between text-zinc-500 dark:text-zinc-400">
                            <span>Tax</span>
                            <span>${tax.toFixed(2)}</span>
                        </div>
                         <div className="flex justify-between text-lg font-bold text-zinc-900 dark:text-white pt-4">
                            <span>Total</span>
                            <span>${finalTotal.toFixed(2)}</span>
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={isProcessing}
                        className="w-full mt-8 bg-brand-600 text-white py-4 px-4 font-bold uppercase tracking-widest text-sm hover:bg-brand-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-500 transition-all disabled:opacity-70 disabled:cursor-not-allowed flex justify-center items-center"
                    >
                        {isProcessing ? (
                             <>Processing...</>
                        ) : (
                            <>Pay ${finalTotal.toFixed(2)}</>
                        )}
                    </button>
                </div>
            </div>
        </form>
      </div>
    </div>
  );
};

export default Checkout;