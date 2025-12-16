import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { 
    ArrowRight, Truck, ShieldCheck, RefreshCw, 
    Clock, MoveRight, Instagram, ArrowUpRight 
} from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { fetchProducts } from '../services/api';
import { Product } from '../types';

// Simple Countdown Timer Component
const CountdownTimer = () => {
    const [timeLeft, setTimeLeft] = useState({ hours: 12, minutes: 45, seconds: 0 });

    useEffect(() => {
        const timer = setInterval(() => {
            setTimeLeft(prev => {
                if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
                if (prev.minutes > 0) return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
                if (prev.hours > 0) return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
                return { hours: 23, minutes: 59, seconds: 59 }; // Reset loop
            });
        }, 1000);
        return () => clearInterval(timer);
    }, []);

    const TimeUnit = ({ value, label }: { value: number, label: string }) => (
        <div className="flex flex-col items-center mx-2 sm:mx-4">
            <div className="bg-white/10 backdrop-blur-sm border border-white/20 text-white text-xl sm:text-3xl font-bold w-12 h-12 sm:w-16 sm:h-16 flex items-center justify-center rounded-lg shadow-lg mb-2">
                {value.toString().padStart(2, '0')}
            </div>
            <span className="text-[10px] uppercase tracking-widest text-white/80">{label}</span>
        </div>
    );

    return (
        <div className="flex justify-center mt-8">
            <TimeUnit value={timeLeft.hours} label="Hours" />
            <span className="text-2xl font-bold text-white/50 mt-2">:</span>
            <TimeUnit value={timeLeft.minutes} label="Mins" />
            <span className="text-2xl font-bold text-white/50 mt-2">:</span>
            <TimeUnit value={timeLeft.seconds} label="Secs" />
        </div>
    );
};

const Home: React.FC = () => {
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadProducts = async () => {
      const data = await fetchProducts();
      // Get varied products for the grid
      setFeaturedProducts([data[0], data[2], data[4], data[1]]); 
      setLoading(false);
    };
    loadProducts();
  }, []);

  const brands = [
    "GUCCI", "LOUIS VUITTON", "PRADA", "HERMÈS", 
    "CARTIER", "ROLEX", "CHANEL", "BURBERRY", "DIOR", 
    "SAINT LAURENT", "FENDI", "BALENCIAGA"
  ];

  const socialImages = [
    "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=400",
    "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&q=80&w=400",
    "https://images.unsplash.com/photo-1529139574466-a302d2052574?auto=format&fit=crop&q=80&w=400",
    "https://images.unsplash.com/photo-1550614000-4b9519e09eb3?auto=format&fit=crop&q=80&w=400",
    "https://images.unsplash.com/photo-1532453288672-3a27e9be9efd?auto=format&fit=crop&q=80&w=400",
    "https://images.unsplash.com/photo-1487222477894-8943e31ef7b2?auto=format&fit=crop&q=80&w=400"
  ];

  return (
    <div className="min-h-screen overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative h-[90vh] bg-zinc-950 flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
           <img
            src="https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&q=80&w=2070"
            alt="Fashion Model"
            className="w-full h-full object-cover opacity-60 dark:opacity-40 animate-slow-pan"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/20 to-transparent"></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full mt-20">
          <div className="max-w-3xl animate-slide-up">
            <div className="flex items-center gap-4 mb-6">
                 <div className="h-1 w-12 bg-brand-600"></div>
                 <span className="text-white/80 text-xs font-bold tracking-[0.2em] uppercase">Est. 2025</span>
            </div>
            <h1 className="text-5xl md:text-8xl font-bold text-white leading-[0.9] tracking-tighter mb-8 font-display">
              Elevate Your <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-zinc-400">Everyday.</span>
            </h1>
            <p className="text-lg text-zinc-300 mb-10 max-w-lg font-light leading-relaxed">
              Curated essentials for the modern connoisseur. Discover our new collection of premium craftsmanship.
            </p>
            <div className="flex flex-col sm:flex-row gap-5">
              <Link
                to="/products"
                className="group relative px-10 py-4 bg-brand-600 text-white font-bold hover:bg-brand-700 transition-all tracking-widest text-xs uppercase overflow-hidden shadow-lg shadow-brand-900/20"
              >
                <span className="relative z-10 flex items-center gap-2">
                    Shop Collection <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </span>
              </Link>
              <Link
                to="/products"
                className="group relative px-10 py-4 bg-white text-zinc-950 font-bold hover:bg-zinc-200 transition-all tracking-widest text-xs uppercase overflow-hidden"
              >
                <span className="relative z-10 flex items-center gap-2">
                    View Lookbook
                </span>
              </Link>
            </div>
          </div>
        </div>
        
        {/* Scroll indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/50 animate-bounce">
            <ArrowRight className="w-6 h-6 rotate-90" />
        </div>
      </section>

      {/* Brands Ticker */}
      <div className="bg-zinc-50 dark:bg-zinc-900 border-b border-zinc-200 dark:border-zinc-800 overflow-hidden py-10">
        <div className="max-w-7xl mx-auto px-6">
            <p className="text-center text-[10px] font-bold uppercase tracking-widest text-zinc-400 mb-8">Trusted by world-class teams</p>
            <div className="flex flex-wrap justify-center gap-10 md:gap-20 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
                {brands.map((brand, idx) => (
                    <span key={idx} className="text-xl md:text-3xl font-display font-bold text-zinc-800 dark:text-zinc-200 cursor-default hover:text-brand-600 transition-colors">
                        {brand}
                    </span>
                ))}
            </div>
        </div>
      </div>

      {/* Intro Text Section */}
      <section className="py-24 bg-white dark:bg-dark-bg">
          <div className="max-w-4xl mx-auto px-4 text-center">
              <h2 className="text-sm font-bold text-brand-600 uppercase tracking-widest mb-6">The Philosophy</h2>
              <p className="text-2xl md:text-5xl font-display leading-tight text-zinc-900 dark:text-white font-medium">
                  "We believe that true luxury lies in the details. It is not just about the object, but the story it tells."
              </p>
              <div className="mt-10">
                  <Link to="/products" className="inline-flex items-center text-sm font-bold uppercase tracking-widest text-zinc-900 dark:text-white border-b-2 border-brand-600 pb-1 hover:text-brand-600 transition-all">
                      Read Our Story
                  </Link>
              </div>
          </div>
      </section>

       {/* Detailed Content / Narrative Section */}
       <section className="py-24 bg-zinc-50 dark:bg-zinc-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
                <div className="space-y-8">
                    <h2 className="text-3xl md:text-4xl font-bold font-display text-zinc-900 dark:text-white leading-tight">
                        Craftsmanship that stands the test of time.
                    </h2>
                    <div className="space-y-6 text-zinc-600 dark:text-zinc-400 font-light leading-relaxed">
                        <p>
                            In an era of fast fashion and disposable technology, we stand for something different. 
                            Our curation process is rigorous, focusing on products that blend form and function 
                            seamlessly. We believe that the objects you surround yourself with should not only 
                            serve a purpose but also inspire you.
                        </p>
                        <p>
                            From the hand-stitched leather of our travel bags to the precision engineering 
                            of our audio equipment, every item in our collection tells a story of dedication, 
                            passion, and mastery. We partner with artisans and innovative brands who share our 
                            commitment to sustainability and ethical production.
                        </p>
                        <p>
                            When you choose LuxeMarket, you are not just buying a product; you are investing 
                            in a legacy of quality. Join us in celebrating the art of living well.
                        </p>
                    </div>
                     <Link to="/products" className="inline-block px-8 py-3 border border-zinc-900 dark:border-white text-zinc-900 dark:text-white font-bold uppercase tracking-widest text-xs hover:bg-zinc-900 hover:text-white dark:hover:bg-white dark:hover:text-zinc-900 transition-all">
                       Explore Our Heritage
                    </Link>
                </div>
                {/* Fixed Masonry Layout - No Transforms, uses Margin for stability */}
                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-4">
                         <img src="https://images.unsplash.com/photo-1537832816519-689ad163238b?auto=format&fit=crop&q=80&w=800" className="w-full aspect-[3/4] object-cover rounded-lg shadow-xl" alt="Craftsmanship 1" />
                         <img src="https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&q=80&w=800" className="w-full aspect-square object-cover rounded-lg shadow-xl" alt="Craftsmanship 2" />
                    </div>
                    <div className="space-y-4 mt-12">
                        <img src="https://images.unsplash.com/photo-1560769629-975ec94e6a86?auto=format&fit=crop&q=80&w=800" className="w-full aspect-square object-cover rounded-lg shadow-xl" alt="Craftsmanship 3" />
                         <img src="https://images.unsplash.com/photo-1606293926075-69a00dbfde81?auto=format&fit=crop&q=80&w=800" className="w-full aspect-[3/4] object-cover rounded-lg shadow-xl" alt="Craftsmanship 4" />
                    </div>
                </div>
            </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="bg-white dark:bg-zinc-900 py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
                <div>
                    <h2 className="text-3xl font-bold text-zinc-900 dark:text-white tracking-tight font-display">New Arrivals</h2>
                    <p className="text-zinc-500 dark:text-zinc-400 mt-2 text-sm">Freshly curated for this season.</p>
                </div>
                <Link to="/products" className="group flex items-center text-zinc-900 dark:text-white font-bold text-xs transition-colors uppercase tracking-widest hover:text-brand-600">
                    View All <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Link>
            </div>

            {loading ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12">
                    {[1,2,3,4].map(i => (
                        <div key={i} className="animate-pulse">
                            <div className="bg-zinc-200 dark:bg-zinc-800 aspect-[3/4] w-full mb-4 rounded-lg"></div>
                            <div className="h-4 bg-zinc-200 dark:bg-zinc-800 rounded w-3/4 mb-2"></div>
                            <div className="h-4 bg-zinc-200 dark:bg-zinc-800 rounded w-1/4"></div>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12">
                    {featuredProducts.map((product, idx) => (
                        <div key={product.id} className="animate-fade-in" style={{ animationDelay: `${idx * 100}ms` }}>
                            <ProductCard product={product} />
                        </div>
                    ))}
                </div>
            )}
        </div>
      </section>

      {/* Deal of the Week - COLORFUL BOLD SECTION */}
      <section className="bg-brand-600 text-white py-24 relative overflow-hidden">
          {/* Subtle texture overlay */}
          <div className="absolute inset-0 opacity-10 pattern-dots"></div>
          
          <div className="relative max-w-7xl mx-auto px-4 text-center z-10">
              <span className="inline-block py-1 px-3 border border-white/40 rounded-full bg-white/10 text-white text-[10px] font-bold tracking-widest uppercase mb-6 backdrop-blur-md">
                Limited Time Offer
              </span>
              <h2 className="text-4xl md:text-7xl font-display font-bold mb-6 tracking-tight">Flash Sale</h2>
              <p className="text-white/90 max-w-xl mx-auto mb-10 text-lg font-light">
                  Immerse yourself in premium sound. Get <span className="font-bold underline">20% off</span> all audio equipment for the next 24 hours.
              </p>
              
              <CountdownTimer />

              <div className="mt-12">
                   <Link to="/products" className="inline-block px-12 py-4 bg-white text-brand-600 font-bold uppercase tracking-widest text-xs hover:bg-zinc-100 transition-all transform hover:-translate-y-1 shadow-xl hover:shadow-2xl rounded-sm">
                       Shop The Sale
                   </Link>
              </div>
          </div>
      </section>

      {/* Trending Categories */}
      <section className="py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
               <h2 className="text-3xl font-bold text-zinc-900 dark:text-white tracking-tight font-display mb-12 text-center">Trending Categories</h2>
               <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {/* Category 1 */}
                    <Link to="/products" className="group relative h-96 overflow-hidden rounded-lg cursor-pointer">
                        <img src="https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&q=80&w=1200" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt="Women" />
                        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors"></div>
                        <div className="absolute bottom-8 left-8 text-white">
                            <h3 className="text-2xl font-bold font-display">Women's Fashion</h3>
                            <span className="inline-flex items-center text-xs font-bold uppercase tracking-widest mt-2 opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 text-brand-400">
                                Explore <MoveRight className="ml-2 w-4 h-4" />
                            </span>
                        </div>
                    </Link>
                    {/* Category 2 */}
                    <Link to="/products" className="group relative h-96 overflow-hidden rounded-lg cursor-pointer">
                        <img src="https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?auto=format&fit=crop&q=80&w=1200" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt="Accessories" />
                        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors"></div>
                        <div className="absolute bottom-8 left-8 text-white">
                            <h3 className="text-2xl font-bold font-display">Premium Accessories</h3>
                            <span className="inline-flex items-center text-xs font-bold uppercase tracking-widest mt-2 opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 text-brand-400">
                                Explore <MoveRight className="ml-2 w-4 h-4" />
                            </span>
                        </div>
                    </Link>
                    {/* Category 3 */}
                    <Link to="/products" className="group relative h-96 overflow-hidden rounded-lg cursor-pointer">
                        <img src="https://images.unsplash.com/photo-1593640408182-31c70c8268f5?auto=format&fit=crop&q=80&w=1200" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt="Tech" />
                        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors"></div>
                        <div className="absolute bottom-8 left-8 text-white">
                            <h3 className="text-2xl font-bold font-display">High-End Tech</h3>
                            <span className="inline-flex items-center text-xs font-bold uppercase tracking-widest mt-2 opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 text-brand-400">
                                Explore <MoveRight className="ml-2 w-4 h-4" />
                            </span>
                        </div>
                    </Link>
               </div>
          </div>
      </section>

      {/* Editorial / Journal Section */}
      <section className="bg-zinc-50 dark:bg-zinc-900 border-t border-zinc-200 dark:border-zinc-800 py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex justify-between items-end mb-12">
                  <h2 className="text-3xl font-bold font-display text-zinc-900 dark:text-white">The Edit</h2>
                  <Link to="#" className="text-xs font-bold uppercase tracking-widest text-zinc-500 hover:text-brand-600 transition-colors">Read All Stories</Link>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                  <div className="relative group overflow-hidden rounded-lg aspect-[16/10] shadow-2xl">
                      <img src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=1600" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" alt="Store Interior" />
                      <div className="absolute top-4 right-4 bg-brand-600 text-white text-[10px] font-bold uppercase py-1 px-3 tracking-widest rounded-sm">
                          Lifestyle
                      </div>
                  </div>
                  <div className="space-y-6">
                      <div className="flex items-center text-xs text-brand-600 font-bold uppercase tracking-widest space-x-2">
                          <span>Oct 24, 2025</span>
                          <span className="text-zinc-300">&bull;</span>
                          <span>Design</span>
                      </div>
                      <h3 className="text-3xl md:text-4xl font-bold text-zinc-900 dark:text-white leading-tight cursor-pointer hover:text-brand-600 transition-colors font-display">
                          The Art of Minimalism in Modern Living Spaces
                      </h3>
                      <p className="text-zinc-500 dark:text-zinc-400 leading-relaxed font-light">
                          Exploring how reducing clutter can amplify creativity and peace of mind. We sat down with renowned architect Sarah Jens to discuss the future of sustainable, minimal interior design and how it impacts our daily routines.
                      </p>
                      <Link to="#" className="inline-flex items-center text-sm font-bold text-brand-600 uppercase tracking-widest hover:underline decoration-2 underline-offset-4">
                          Read Article <ArrowUpRight className="ml-1 w-3 h-3" />
                      </Link>
                  </div>
              </div>
          </div>
      </section>

      {/* Features Strip - With Red Accents */}
      <section className="bg-white dark:bg-dark-bg py-20 border-t border-zinc-100 dark:border-zinc-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                <div className="flex flex-col items-center text-center p-6 border border-zinc-100 dark:border-zinc-800 hover:shadow-lg transition-all duration-300 rounded-lg group hover:border-brand-100 dark:hover:border-brand-900/30">
                    <div className="w-12 h-12 bg-zinc-50 dark:bg-zinc-800 rounded-full flex items-center justify-center mb-4 group-hover:bg-brand-600 transition-colors">
                         <Truck className="h-5 w-5 text-zinc-900 dark:text-white group-hover:text-white transition-colors" />
                    </div>
                    <h3 className="text-xs font-bold text-zinc-900 dark:text-white uppercase tracking-wider mb-2">Global Shipping</h3>
                    <p className="text-zinc-500 dark:text-zinc-400 text-xs leading-relaxed">Complimentary expedited shipping on all international orders over $500.</p>
                </div>
                <div className="flex flex-col items-center text-center p-6 border border-zinc-100 dark:border-zinc-800 hover:shadow-lg transition-all duration-300 rounded-lg group hover:border-brand-100 dark:hover:border-brand-900/30">
                    <div className="w-12 h-12 bg-zinc-50 dark:bg-zinc-800 rounded-full flex items-center justify-center mb-4 group-hover:bg-brand-600 transition-colors">
                         <ShieldCheck className="h-5 w-5 text-zinc-900 dark:text-white group-hover:text-white transition-colors" />
                    </div>
                    <h3 className="text-xs font-bold text-zinc-900 dark:text-white uppercase tracking-wider mb-2">Secure Checkout</h3>
                    <p className="text-zinc-500 dark:text-zinc-400 text-xs leading-relaxed">256-bit SSL encryption to ensure your personal data is protected.</p>
                </div>
                <div className="flex flex-col items-center text-center p-6 border border-zinc-100 dark:border-zinc-800 hover:shadow-lg transition-all duration-300 rounded-lg group hover:border-brand-100 dark:hover:border-brand-900/30">
                    <div className="w-12 h-12 bg-zinc-50 dark:bg-zinc-800 rounded-full flex items-center justify-center mb-4 group-hover:bg-brand-600 transition-colors">
                         <RefreshCw className="h-5 w-5 text-zinc-900 dark:text-white group-hover:text-white transition-colors" />
                    </div>
                    <h3 className="text-xs font-bold text-zinc-900 dark:text-white uppercase tracking-wider mb-2">Free Returns</h3>
                    <p className="text-zinc-500 dark:text-zinc-400 text-xs leading-relaxed">Not perfect? Return it within 30 days for a full refund, no questions asked.</p>
                </div>
                <div className="flex flex-col items-center text-center p-6 border border-zinc-100 dark:border-zinc-800 hover:shadow-lg transition-all duration-300 rounded-lg group hover:border-brand-100 dark:hover:border-brand-900/30">
                    <div className="w-12 h-12 bg-zinc-50 dark:bg-zinc-800 rounded-full flex items-center justify-center mb-4 group-hover:bg-brand-600 transition-colors">
                         <Clock className="h-5 w-5 text-zinc-900 dark:text-white group-hover:text-white transition-colors" />
                    </div>
                    <h3 className="text-xs font-bold text-zinc-900 dark:text-white uppercase tracking-wider mb-2">24/7 Support</h3>
                    <p className="text-zinc-500 dark:text-zinc-400 text-xs leading-relaxed">Our concierge team is available around the clock to assist you.</p>
                </div>
            </div>
        </div>
      </section>

      {/* Instagram/Social Section */}
      <section className="bg-zinc-950 py-16">
          <div className="max-w-7xl mx-auto px-4 text-center">
              <div className="mb-8">
                  <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-4">
                     <Instagram className="h-6 w-6 text-white" />
                  </div>
                  <h2 className="text-2xl font-bold text-white tracking-tight font-display">@LuxeMarket_Official</h2>
                  <p className="text-zinc-500 mt-2 text-sm">Tag us to be featured in our monthly lookbook.</p>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-6 gap-2">
                  {socialImages.map((src, i) => (
                      <div key={i} className="aspect-square relative group overflow-hidden cursor-pointer">
                          <img 
                            src={src} 
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 opacity-70 group-hover:opacity-100 grayscale group-hover:grayscale-0" 
                            alt={`Social ${i}`} 
                          />
                          <div className="absolute inset-0 bg-brand-600/80 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                              <Instagram className="text-white h-6 w-6" />
                          </div>
                      </div>
                  ))}
              </div>
          </div>
      </section>
    </div>
  );
};

export default Home;