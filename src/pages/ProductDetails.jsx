import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Star, Minus, Plus, Heart, ShoppingBag } from 'lucide-react';
import { addToCart } from '../features/cart/cartSlice';
import { toggleWishlist } from '../features/wishlist/wishlistSlice';
import Swal from 'sweetalert2';
import ProductCard from '../components/ProductCard';

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  
  const products = useSelector((state) => state.products.items);
  const wishlistItems = useSelector((state) => state.wishlist.items);
  
  const product = products.find((p) => p.id === id);
  const isWishlisted = product ? wishlistItems.some((item) => item.id === product.id) : false;

  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState('');

  useEffect(() => {
    // Reset state when product changes
    window.scrollTo(0, 0);
    setQuantity(1);
    if (product && product.sizes) {
      setSelectedSize(product.sizes[0]);
    }
  }, [product]);

  if (!product) {
    return (
      <div className="container mx-auto px-4 py-32 text-center">
        <h1 className="text-3xl font-bold uppercase mb-4">Product Not Found</h1>
        <p className="text-muted mb-8">The product you are looking for does not exist or has been removed.</p>
        <Link to="/shop" className="bg-primary text-white dark:bg-secondary dark:text-dark px-8 py-3 uppercase tracking-widest text-sm font-semibold hover:bg-accent transition-colors">
          Back to Shop
        </Link>
      </div>
    );
  }

  const handleAddToCart = () => {
    if (product.sizes && !selectedSize) {
      Swal.fire({
        icon: 'error',
        title: 'Oops...',
        text: 'Please select a size!',
        confirmButtonColor: '#230608',
      });
      return;
    }

    dispatch(addToCart({ ...product, quantity, selectedSize }));
    Swal.fire({
      title: 'Added to Cart!',
      text: `${quantity}x ${(product.title || product.name)} has been added to your cart.`,
      icon: 'success',
      timer: 1500,
      showConfirmButton: false,
      toast: true,
      position: 'bottom-end',
    });
  };

  const handleWishlist = () => {
    dispatch(toggleWishlist(product));
    if (!isWishlisted) {
      Swal.fire({
        title: 'Added to Wishlist!',
        text: `${(product.title || product.name)} has been added to your wishlist.`,
        icon: 'success',
        timer: 1500,
        showConfirmButton: false,
        toast: true,
        position: 'bottom-end',
      });
    }
  };

  const relatedProducts = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  return (
    <div className="container mx-auto px-4 py-12">
      {/* Breadcrumbs */}
      <div className="flex items-center text-sm text-muted mb-8">
        <Link to="/" className="hover:text-accent transition-colors">Home</Link>
        <span className="mx-2">/</span>
        <Link to="/shop" className="hover:text-accent transition-colors">Shop</Link>
        <span className="mx-2">/</span>
        <Link to={`/shop?category=${product.category}`} className="hover:text-accent transition-colors">{product.category}</Link>
        <span className="mx-2">/</span>
        <span className="text-primary dark:text-secondary">{(product.title || product.name)}</span>
      </div>

      <div className="flex flex-col md:flex-row gap-12 mb-20">
        {/* Product Image */}
        <div className="md:w-1/2">
          <div className="bg-muted/10 rounded-lg overflow-hidden aspect-[3/4]">
            <img 
              src={product.image} 
              alt={(product.title || product.name)} 
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Product Info */}
        <div className="md:w-1/2 flex flex-col justify-center">
          {product.isNew && (
            <span className="text-accent text-xs font-bold uppercase tracking-wider mb-2 block">
              New Arrival
            </span>
          )}
          <h1 className="text-3xl md:text-4xl font-bold uppercase tracking-wide mb-4">{(product.title || product.name)}</h1>
          
          <div className="flex items-center mb-6">
            <div className="flex text-accent mr-2">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={16} fill={i < Math.floor(product.rating?.rate || product.rating) ? 'currentColor' : 'none'} />
              ))}
            </div>
            <span className="text-sm text-muted">({(product.rating?.rate || product.rating)} Reviews)</span>
          </div>
          
          <p className="text-2xl font-medium mb-8">Rs. {product.price.toLocaleString()}</p>
          
          <p className="text-muted leading-relaxed mb-8">{product.description}</p>

          {/* Size Selector */}
          {product.sizes && (
            <div className="mb-8">
              <div className="flex justify-between items-center mb-4">
                <span className="text-sm uppercase tracking-wider font-semibold">Size</span>
                <button className="text-xs text-muted underline">Size Guide</button>
              </div>
              <div className="flex flex-wrap gap-3">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`w-12 h-12 flex items-center justify-center border transition-colors ${
                      selectedSize === size
                        ? 'border-primary bg-primary text-white dark:border-secondary dark:bg-secondary dark:text-dark'
                        : 'border-muted/30 hover:border-primary dark:hover:border-secondary'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Quantity and Actions */}
          <div className="flex flex-col sm:flex-row gap-4 mb-8">
            <div className="flex items-center border border-muted/30 h-14 w-32 justify-between px-4">
              <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="text-muted hover:text-primary dark:hover:text-secondary">
                <Minus size={16} />
              </button>
              <span className="font-semibold">{quantity}</span>
              <button onClick={() => setQuantity(quantity + 1)} className="text-muted hover:text-primary dark:hover:text-secondary">
                <Plus size={16} />
              </button>
            </div>
            
            <button 
              onClick={handleAddToCart}
              className="flex-1 bg-primary text-light dark:bg-secondary dark:text-dark h-14 flex items-center justify-center gap-2 uppercase tracking-widest text-sm font-semibold hover:bg-accent dark:hover:bg-accent hover:text-white transition-colors"
            >
              <ShoppingBag size={18} /> Add to Cart
            </button>
            
            <button 
              onClick={handleWishlist}
              className={`w-14 h-14 flex items-center justify-center border border-muted/30 transition-colors ${
                isWishlisted ? 'bg-accent/10 border-accent text-accent' : 'hover:border-primary dark:hover:border-secondary'
              }`}
            >
              <Heart size={20} className={isWishlisted ? 'fill-accent' : ''} />
            </button>
          </div>

          <div className="border-t border-muted/20 pt-6">
            <p className="text-sm text-muted mb-2"><span className="font-semibold text-primary dark:text-secondary">Category:</span> {product.category}</p>
            <p className="text-sm text-muted"><span className="font-semibold text-primary dark:text-secondary">SKU:</span> LUM-{product.id.toUpperCase()}</p>
          </div>
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="py-12 border-t border-muted/20">
          <div className="text-center mb-10">
            <h2 className="text-2xl font-bold uppercase tracking-wider mb-2">You May Also Like</h2>
            <div className="w-12 h-1 bg-accent mx-auto"></div>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {relatedProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
};

export default ProductDetails;
