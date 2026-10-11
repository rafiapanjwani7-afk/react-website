import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import ProductCard from '../components/ProductCard';
import { animateHero, animateStaggeredCards, animateSection } from '../animations/gsapAnimations';

const Home = () => {
  const heroRef = useRef(null);
  const newArrivalsRef = useRef(null);
  const categoriesRef = useRef(null);
  const bannerRef = useRef(null);
  
  const products = useSelector((state) => state.products.items || []);
  const newArrivals = products.filter((p) => p.isNew).slice(0, 4);
  const bestSellers = products.slice(4, 8); // Demo best sellers

  useEffect(() => {
    let heroCtx;
    let arrivalsCtx;
    let catCtx;
    let bannerCtx;
    
    // Slight delay to ensure DOM is ready
    const timer = setTimeout(() => {
      if (heroRef.current) heroCtx = animateHero(heroRef.current);
      if (newArrivalsRef.current) arrivalsCtx = animateStaggeredCards(newArrivalsRef.current);
      if (categoriesRef.current) catCtx = animateSection(categoriesRef.current);
      if (bannerRef.current) bannerCtx = animateSection(bannerRef.current);
    }, 100);

    return () => {
      clearTimeout(timer);
      if (heroCtx) heroCtx.revert();
      if (arrivalsCtx) arrivalsCtx.revert();
      if (catCtx) catCtx.revert();
      if (bannerCtx) bannerCtx.revert();
    };
  }, []);

  return (
    <div className="w-full">
      {/* Hero Section */}
      {/* Redesigned Luxury Hero Section */}
      <section 
        ref={heroRef} 
        className="relative min-h-[85vh] sm:min-h-[90vh] flex items-center justify-center overflow-hidden bg-[#111111]"
      >
        {/* Background Hero Image with Gradient Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=2000&auto=format&fit=crop" 
            alt="LUMORA Luxury Collection" 
            className="w-full h-full object-cover object-center hero-image scale-105 transition-transform duration-1000"
          />
          {/* Subtle Dark Luxury Gradients */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#230608]/90 via-[#230608]/65 to-transparent dark:from-black/90 dark:via-black/70 dark:to-black/30"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-transparent to-[#230608]/40"></div>
        </div>

        {/* Hero Content Container */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
          <div className="max-w-3xl space-y-6 sm:space-y-8 text-left">
            
            {/* Collection Badge */}
            <div className="hero-text inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#D6A172]/40 bg-[#230608]/60 backdrop-blur-md">
              <span className="w-2 h-2 rounded-full bg-[#D6A172] animate-ping"></span>
              <span className="text-[11px] sm:text-xs font-semibold tracking-widest uppercase text-[#FAF7F2]">
                Autumn / Winter 2026 Edition
              </span>
            </div>

            {/* Main Title */}
            <h1 className="hero-text text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-serif font-bold uppercase tracking-tight text-[#FAF7F2] leading-[1.08]">
              Elegance <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#D6A172] via-[#E0C9B2] to-[#FAF7F2]">
                Redefined.
              </span>
            </h1>

            {/* Subtitle */}
            <p className="hero-text text-sm sm:text-base md:text-lg text-[#E0C9B2]/90 max-w-xl font-light leading-relaxed">
              Discover meticulous craftsmanship and haute couture pieces designed to stand out. Imbued with timeless sophistication for the modern era.
            </p>

            {/* Action Buttons */}
            <div className="hero-text flex flex-wrap items-center gap-4 pt-2">
              <Link 
                to="/shop" 
                className="bg-[#D6A172] hover:bg-[#FAF7F2] text-[#111111] px-8 py-4 uppercase tracking-widest text-xs sm:text-sm font-bold transition-all duration-300 rounded shadow-2xl hover:scale-105 active:scale-95"
              >
                Explore Collection
              </Link>
              <Link 
                to="/shop/women" 
                className="border border-[#E0C9B2]/50 hover:border-[#D6A172] bg-[#230608]/40 backdrop-blur-sm text-[#FAF7F2] hover:text-[#D6A172] px-8 py-4 uppercase tracking-widest text-xs sm:text-sm font-semibold transition-all duration-300 rounded hover:scale-105 active:scale-95"
              >
                Women's Edit
              </Link>
            </div>

            {/* Floating Stats / Highlights Bar */}
            <div className="hero-text pt-8 sm:pt-12 grid grid-cols-3 gap-4 sm:gap-8 border-t border-[#E0C9B2]/20 max-w-lg">
              <div>
                <p className="text-xl sm:text-2xl lg:text-3xl font-serif font-bold text-[#FAF7F2]">100%</p>
                <p className="text-[10px] sm:text-xs uppercase tracking-wider text-[#E0C9B2]/70 mt-0.5">Handcrafted</p>
              </div>
              <div>
                <p className="text-xl sm:text-2xl lg:text-3xl font-serif font-bold text-[#D6A172]">200+</p>
                <p className="text-[10px] sm:text-xs uppercase tracking-wider text-[#E0C9B2]/70 mt-0.5">Luxury Styles</p>
              </div>
              <div>
                <p className="text-xl sm:text-2xl lg:text-3xl font-serif font-bold text-[#FAF7F2]">Express</p>
                <p className="text-[10px] sm:text-xs uppercase tracking-wider text-[#E0C9B2]/70 mt-0.5">Worldwide Shipping</p>
              </div>
            </div>

          </div>
        </div>

        {/* Subtle Decorative Scroll Indicator */}
        <div className="hidden sm:flex absolute bottom-8 right-8 z-10 items-center gap-3 text-[#E0C9B2]/70 text-xs uppercase tracking-widest rotate-90 origin-right">
          <span>Scroll to Discover</span>
          <span className="w-12 h-[1px] bg-[#D6A172]"></span>
        </div>
      </section>

      {/* Featured Categories */}
      <section ref={categoriesRef} className="py-16 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-2xl sm:text-3xl font-serif font-bold uppercase tracking-wider mb-3 text-[#230608] dark:text-[#FAF7F2]">
            Shop by Category
          </h2>
          <div className="w-16 h-1 bg-[#D6A172] mx-auto rounded-full"></div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { name: 'Men', image: '/src/assets/men-img.png', link: '/shop/men' },
            { name: 'Women', image: '/src/assets/women-img.png', link: '/shop/women' },
            { name: 'Accessories', image: '/src/assets/accessories-img.png', link: '/shop/accessories' },
          ].map((cat, index) => (
            <Link key={index} to={cat.link} className="group relative h-[380px] sm:h-[420px] overflow-hidden rounded-xl shadow-md">
              <img 
                src={cat.image} 
                alt={cat.name} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                onError={(e) => {
                  // Fallback if local image is missing
                  e.target.src = index === 0 
                    ? "https://images.unsplash.com/photo-1617137984095-74e4e5e3613f?q=80&w=800" 
                    : index === 1 
                    ? "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=800" 
                    : "https://images.unsplash.com/photo-1523206489230-c012c64b2b48?q=80&w=800";
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#230608]/80 via-transparent to-transparent group-hover:from-[#230608]/90 transition-colors duration-300"></div>
              <div className="absolute inset-0 flex flex-col justify-end p-8 text-[#FAF7F2]">
                <h3 className="text-2xl font-serif font-bold uppercase tracking-wider mb-2">{cat.name}</h3>
                <span className="text-xs uppercase tracking-widest flex items-center font-semibold text-[#E0C9B2] group-hover:text-[#D6A172] transition-colors">
                  Shop Now <span className="ml-2 transition-transform group-hover:translate-x-1">→</span>
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* New Arrivals */}
      <section ref={newArrivalsRef} className="py-16 bg-[#FAF7F2]/60 dark:bg-[#111111]/60 border-y border-[#E0C9B2]/20 dark:border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-2xl sm:text-3xl font-serif font-bold uppercase tracking-wider mb-2 text-[#230608] dark:text-[#FAF7F2]">
                New Arrivals
              </h2>
              <div className="w-16 h-1 bg-[#D6A172] rounded-full"></div>
            </div>
            <Link to="/shop" className="hidden md:inline-block text-xs uppercase tracking-widest text-[#230608] dark:text-[#E0C9B2] hover:text-[#D6A172] font-semibold transition-colors">
              View All
            </Link>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {newArrivals.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          
          <div className="mt-10 text-center md:hidden">
            <Link to="/shop" className="inline-block border border-[#230608] dark:border-[#FAF7F2] px-8 py-3 text-xs uppercase tracking-widest font-semibold text-[#230608] dark:text-[#FAF7F2] rounded">
              View All
            </Link>
          </div>
        </div>
      </section>

      {/* Best Sellers */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold uppercase tracking-wider mb-2 text-[#230608] dark:text-[#FAF7F2]">
              Best Sellers
            </h2>
            <div className="w-16 h-1 bg-[#D6A172] rounded-full"></div>
          </div>
          <Link to="/shop" className="hidden md:inline-block text-xs uppercase tracking-widest text-[#230608] dark:text-[#E0C9B2] hover:text-[#D6A172] font-semibold transition-colors">
            View All
          </Link>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {bestSellers.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Promotional Banner */}
      <section ref={bannerRef} className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-2xl overflow-hidden h-[450px] sm:h-[500px] flex items-center shadow-2xl">
          <img 
            src="https://images.unsplash.com/photo-1445205170230-053b83016050?q=80&w=1600&auto=format&fit=crop" 
            alt="Promotion" 
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-[#230608]/70 dark:bg-black/80"></div>
          <div className="relative z-10 p-8 sm:p-12 md:p-16 max-w-2xl text-[#FAF7F2]">
            <span className="text-[#D6A172] text-xs font-bold tracking-widest uppercase mb-3 block">
              Limited Time Offer
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold uppercase tracking-tight mb-6">
              The Essentials Collection
            </h2>
            <p className="text-sm sm:text-base mb-8 text-[#E0C9B2]">
              Build your capsule wardrobe with our versatile, high-quality essentials designed for everyday elegance.
            </p>
            <Link 
              to="/shop" 
              className="bg-[#FAF7F2] text-[#230608] hover:bg-[#D6A172] hover:text-[#111111] px-8 py-3.5 uppercase tracking-widest text-xs font-bold transition-all duration-300 inline-block rounded shadow"
            >
              Explore Now
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;