import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  Star, ChevronRight, Minus, Plus, 
  Leaf, Award, Zap, RefreshCw, Layers, Heart
} from 'lucide-react';
import { fetchProductById, fetchProducts } from '../services/api';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { Product } from '../types';
import ProductCard from '../components/ProductCard';

// Accordion Component for clean details sections
const AccordionItem = ({ title, children, isOpen, onClick }: { title: string, children: React.ReactNode, isOpen: boolean, onClick: () => void }) => {
  return (
    <div className="border-b border-zinc-200 dark:border-zinc-800 last:border-0">
      <button 
        className="w-full py-5 flex justify-between items-center text-left focus:outline-none group"
        onClick={onClick}
      >
        <span className="font-bold text-zinc-900 dark:text-white group-hover:text-brand-600 transition-colors uppercase tracking-widest text-xs">{title}</span>
        {isOpen ? <Minus className="h-4 w-4 text-zinc-500" /> : <Plus className="h-4 w-4 text-zinc-500" />}
      </button>
      <div 
        className={`overflow-hidden transition-all duration-500 ease-in-out ${isOpen ? 'max-h-96 opacity-100 mb-6' : 'max-h-0 opacity-0'}`}
      >
        <div className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed font-light pr-4">
          {children}
        </div>
      </div>
    </div>
  );
};

const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [product, setProduct] = useState<Product | undefined>(undefined);
  const [relatedProducts, setRelatedProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const { addToCart, isLoading: isAddingToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [selectedColor, setSelectedColor] = useState<string>('');
  
  // State for accordions
  const [openSection, setOpenSection] = useState<string>('description');

  const toggleSection = (section: string) => {
    setOpenSection(openSection === section ? '' : section);
  };

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      if (id) {
        const productId = parseInt(id);
        const [productData, allProducts] = await Promise.all([
            fetchProductById(productId),
            fetchProducts()
        ]);
        
        setProduct(productData);
        if (productData?.options?.sizes?.length) setSelectedSize(productData.options.sizes[0]);
        if (productData?.options?.colors?.length) setSelectedColor(productData.options.colors[0]);

        // Filter related products (same category, excluding current)
        if (productData) {
            const related = allProducts.filter(
                p => p.category === productData.category && p.id !== productData.id
            );
            // If not enough same category, fill with others for demo purposes
            const finalRelated = related.length > 0 ? related : allProducts.filter(p => p.id !== productData.id).slice(0, 4);
            setRelatedProducts(finalRelated);
        }
      }
      setLoading(false);
    };
    load();
  }, [id]);

  const handleAddToCart = async () => {
    if (product) {
      await addToCart(product, 1, { size: selectedSize, color: selectedColor });
    }
  };

  if (loading) {
    return (
        <div className="max-w-7xl mx-auto px-4 py-24 animate-pulse">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                <div className="bg-zinc-100 dark:bg-zinc-800 h-[600px]"></div>
                <div className="space-y-6">
                    <div className="bg-zinc-100 dark:bg-zinc-800 h-10 w-3/4"></div>
                    <div className="bg-zinc-100 dark:bg-zinc-800 h-6 w-1/4"></div>
                    <div className="bg-zinc-100 dark:bg-zinc-800 h-40 w-full"></div>
                </div>
            </div>
        </div>
    );
  }

  if (!product) {
    return (
        <div className="text-center py-32">
            <h2 className="text-2xl font-bold text-zinc-900 dark:text-white">Product not found</h2>
            <Link to="/products" className="text-brand-600 mt-4 inline-block hover:underline">Return to Shop</Link>
        </div>
    );
  }

  const isWishlisted = isInWishlist(product.id);

  // Feature icons configuration
  const features = [
    { icon: <Award className="w-5 h-5" />, title: "Premium Quality", desc: "Hand-finished details" },
    { icon: <Leaf className="w-5 h-5" />, title: "Sustainable", desc: "Eco-friendly sources" },
    { icon: <Zap className="w-5 h-5" />, title: "Fast Delivery", desc: "Ships within 24h" },
    { icon: <RefreshCw className="w-5 h-5" />, title: "Free Returns", desc: "Within 30 days" },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 min-h-screen">
      {/* Breadcrumbs */}
      <nav className="flex mb-10 text-xs text-zinc-500 uppercase tracking-widest">
        <Link to="/" className="hover:text-zinc-900 dark:hover:text-white transition-colors">Home</Link>
        <ChevronRight className="h-3 w-3 mx-2" />
        <Link to="/products" className="hover:text-zinc-900 dark:hover:text-white transition-colors">Shop</Link>
        <ChevronRight className="h-3 w-3 mx-2" />
        <span className="text-zinc-900 dark:text-white font-medium truncate">{product.title}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
        
        {/* Left Column: Image Gallery */}
        <div className="lg:col-span-7 space-y-4">
          <div className="aspect-[4/5] w-full bg-zinc-100 dark:bg-zinc-800 overflow-hidden relative group rounded-lg">
            <img 
                src={product.image} 
                alt={product.title} 
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
            />
          </div>
          <div className="grid grid-cols-4 gap-4">
            {[1,2,3,4].map((item) => (
               <div key={item} className="aspect-square bg-zinc-100 dark:bg-zinc-800 overflow-hidden cursor-pointer opacity-60 hover:opacity-100 transition-opacity ring-1 ring-transparent hover:ring-zinc-300 dark:hover:ring-zinc-600 rounded-lg">
                 <img src={product.image} alt="Thumbnail" className="w-full h-full object-cover" />
               </div> 
            ))}
          </div>
        </div>

        {/* Right Column: Product Details */}
        <div className="lg:col-span-5 flex flex-col">
          <div className="mb-3">
            <span className="inline-block py-1 px-2 border border-brand-200 dark:border-brand-900 bg-brand-50 dark:bg-brand-900/20 text-brand-600 dark:text-brand-400 font-bold tracking-widest text-[10px] uppercase rounded-sm">
                {product.category}
            </span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-zinc-900 dark:text-white tracking-tight mb-4 leading-tight font-display">{product.title}</h1>
          
          <div className="flex items-center space-x-6 mb-6">
            <p className="text-2xl font-bold text-zinc-900 dark:text-white">${product.price.toFixed(2)}</p>
            <div className="h-6 w-px bg-zinc-200 dark:bg-zinc-700"></div>
            <div className="flex items-center">
              <div className="flex text-brand-500">
                {[...Array(5)].map((_, i) => (
                    <Star key={i} className={`h-4 w-4 ${i < Math.round(product.rating.rate) ? 'fill-current' : 'text-zinc-300 dark:text-zinc-700'}`} />
                ))}
              </div>
              <span className="ml-3 text-xs font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-wide">
                {product.rating.count} Reviews
              </span>
            </div>
          </div>

          <p className="text-zinc-600 dark:text-zinc-400 font-light leading-relaxed mb-8">
            {product.description} Designed for the modern aesthetic, this piece combines functionality with unparalleled style. A perfect addition to your curated collection.
          </p>

          {/* Options */}
          <div className="space-y-6 mb-8 border-t border-b border-zinc-100 dark:border-zinc-800 py-6">
            {product.options?.colors && (
                <div>
                    <div className="flex justify-between items-center mb-3">
                         <h3 className="text-xs font-bold text-zinc-900 dark:text-white uppercase tracking-widest">Color</h3>
                         <span className="text-xs text-zinc-500">{selectedColor}</span>
                    </div>
                    <div className="flex flex-wrap gap-3">
                        {product.options.colors.map(color => (
                            <button
                                key={color}
                                onClick={() => setSelectedColor(color)}
                                className={`
                                    h-10 px-4 text-sm border transition-all rounded-md flex items-center justify-center font-medium
                                    ${selectedColor === color 
                                        ? 'border-brand-600 text-brand-600 bg-brand-50 dark:bg-brand-900/10 ring-1 ring-brand-600' 
                                        : 'border-zinc-200 dark:border-zinc-700 text-zinc-600 dark:text-zinc-400 hover:border-zinc-400 dark:hover:border-zinc-500'}
                                `}
                            >
                                {color}
                            </button>
                        ))}
                    </div>
                </div>
            )}

            {product.options?.sizes && (
                <div>
                    <div className="flex justify-between items-center mb-3">
                         <h3 className="text-xs font-bold text-zinc-900 dark:text-white uppercase tracking-widest">Size</h3>
                         <button className="text-xs text-zinc-500 underline decoration-zinc-400 underline-offset-2">Size Guide</button>
                    </div>
                    <div className="flex flex-wrap gap-3">
                        {product.options.sizes.map(size => (
                            <button
                                key={size}
                                onClick={() => setSelectedSize(size)}
                                className={`
                                    h-10 min-w-[3rem] px-3 text-sm border transition-all rounded-md font-medium
                                    ${selectedSize === size 
                                        ? 'border-brand-600 text-brand-600 bg-brand-50 dark:bg-brand-900/10 ring-1 ring-brand-600' 
                                        : 'border-zinc-200 dark:border-zinc-700 text-zinc-600 dark:text-zinc-400 hover:border-zinc-400 dark:hover:border-zinc-500'}
                                `}
                            >
                                {size}
                            </button>
                        ))}
                    </div>
                </div>
            )}
          </div>

          <div className="flex gap-4 mb-8">
            <button
                onClick={handleAddToCart}
                disabled={isAddingToCart}
                className="w-full bg-zinc-900 dark:bg-white hover:bg-brand-600 dark:hover:bg-brand-200 text-white dark:text-zinc-900 py-4 px-8 font-bold uppercase tracking-widest text-xs transition-all disabled:opacity-70 disabled:cursor-not-allowed shadow-xl hover:shadow-2xl transform hover:-translate-y-0.5"
            >
                {isAddingToCart ? 'Adding...' : 'Add to Bag'}
            </button>
            <button 
                onClick={() => toggleWishlist(product)}
                className={`p-4 border text-zinc-900 dark:text-white hover:border-brand-600 hover:text-brand-600 transition-colors rounded-sm ${isWishlisted ? 'border-brand-600 text-brand-600' : 'border-zinc-200 dark:border-zinc-700'}`}
            >
                <Heart className={`h-5 w-5 ${isWishlisted ? 'fill-current' : ''}`} />
            </button>
          </div>

          {/* Features Grid */}
          <div className="grid grid-cols-2 gap-4 mb-8">
            {features.map((feature, idx) => (
                <div key={idx} className="flex items-start p-3 bg-zinc-50 dark:bg-zinc-900/50 rounded-lg border border-zinc-100 dark:border-zinc-800/50">
                <div className="text-brand-600 mr-3 mt-0.5">{feature.icon}</div>
                <div>
                    <h4 className="text-[10px] font-bold text-zinc-900 dark:text-white uppercase tracking-wider mb-0.5">{feature.title}</h4>
                    <p className="text-[10px] text-zinc-500 dark:text-zinc-400 font-medium">{feature.desc}</p>
                </div>
                </div>
            ))}
          </div>

          {/* Details Accordion */}
          <div className="border-t border-zinc-200 dark:border-zinc-800">
            <AccordionItem 
              title="Description" 
              isOpen={openSection === 'description'} 
              onClick={() => toggleSection('description')}
            >
              <p className="mb-4">
                Refined and reimagined. The {product.title} is crafted for those who appreciate the subtleties of high-end design. 
                Whether you're using it daily or for special occasions, the premium construction ensures longevity and sustained performance.
              </p>
              <p>
                Every angle is considered, every material chosen for its tactile superiority. 
                Experience the difference of true craftsmanship with a product that stands the test of time.
              </p>
            </AccordionItem>
            
            <AccordionItem 
              title="Material & Care" 
              isOpen={openSection === 'material'} 
              onClick={() => toggleSection('material')}
            >
               <div className="space-y-2">
                    <div className="flex justify-between border-b border-zinc-100 dark:border-zinc-800 pb-2">
                        <span className="font-medium">Main Material</span>
                        <span>Premium Composite / Alloy</span>
                    </div>
                    <div className="flex justify-between border-b border-zinc-100 dark:border-zinc-800 pb-2">
                        <span className="font-medium">Finish</span>
                        <span>Matte Anti-Scratch</span>
                    </div>
                     <div className="pt-2">
                        <span className="block font-medium mb-1">Care Instructions:</span>
                        <p>Wipe gently with a soft, lint-free cloth. Do not use harsh chemicals or abrasives. Store in a cool, dry place when not in use.</p>
                    </div>
               </div>
            </AccordionItem>

            <AccordionItem 
              title="Shipping & Returns" 
              isOpen={openSection === 'shipping'} 
              onClick={() => toggleSection('shipping')}
            >
              <p className="mb-2"><strong>Free Express Shipping:</strong> Available on all orders over $150. Orders placed before 2PM EST ship same-day.</p>
              <p><strong>Returns:</strong> We accept returns in original condition within 30 days of delivery. A pre-paid return label is included in the box for your convenience.</p>
            </AccordionItem>
          </div>

        </div>
      </div>
      
      {/* Reviews Section */}
      <div className="mt-32 border-t border-zinc-200 dark:border-zinc-800 pt-16 max-w-4xl mx-auto">
        <div className="flex items-center justify-between mb-12">
            <h2 className="text-2xl font-bold text-zinc-900 dark:text-white tracking-tight font-display">Client Feedback</h2>
            <button className="text-xs font-bold uppercase tracking-widest text-brand-600 hover:underline">Write a Review</button>
        </div>
        <div className="grid gap-10">
            {[1, 2].map((i) => (
                <div key={i} className="bg-zinc-50 dark:bg-zinc-900/30 p-8 rounded-xl">
                    <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center">
                            <div className="h-10 w-10 bg-zinc-200 dark:bg-zinc-800 rounded-full flex items-center justify-center font-bold text-zinc-500 dark:text-zinc-400 text-xs mr-4">
                                {i === 1 ? 'JD' : 'AS'}
                            </div>
                            <div>
                                <h4 className="font-bold text-zinc-900 dark:text-white text-sm">{i === 1 ? 'John Doe' : 'Alice Smith'}</h4>
                                <span className="text-[10px] text-zinc-400 uppercase tracking-wide">Verified Buyer</span>
                            </div>
                        </div>
                        <div className="flex text-brand-500">
                            {[...Array(5)].map((_, idx) => <Star key={idx} className="h-3 w-3 fill-current" />)}
                        </div>
                    </div>
                    <h5 className="font-bold text-sm mb-2 text-zinc-900 dark:text-white">
                        {i === 1 ? "Exceptional quality and finish" : "Exactly what I was looking for"}
                    </h5>
                    <p className="text-zinc-600 dark:text-zinc-400 text-sm leading-relaxed">
                        {i === 1 ? "The attention to detail is remarkable. It feels premium in hand and fits perfectly into my workflow. Shipping was incredibly fast as well." : "Exceeded expectations. The packaging alone was an experience. Highly recommended for anyone on the fence."}
                    </p>
                </div>
            ))}
        </div>
      </div>

      {/* Related Products Section */}
      {relatedProducts.length > 0 && (
        <div className="mt-32 border-t border-zinc-200 dark:border-zinc-800 pt-16">
            <h2 className="text-2xl font-bold text-zinc-900 dark:text-white tracking-tight font-display mb-10">Related Products</h2>
            <div className="flex overflow-x-auto gap-6 pb-8 snap-x no-scrollbar">
                {relatedProducts.map(related => (
                    <div key={related.id} className="min-w-[280px] w-[280px] snap-start">
                        <ProductCard product={related} />
                    </div>
                ))}
            </div>
        </div>
      )}
    </div>
  );
};

export default ProductDetail;