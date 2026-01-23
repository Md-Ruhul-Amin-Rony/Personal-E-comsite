import { useEffect, useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { fetchFeaturedProducts, fetchBestSellers } from '@/store/slices/productSlice';
import ProductCard from '@/components/ProductCard';
import Loading from '@/components/Loading';

const HomePage = () => {
  const dispatch = useAppDispatch();
  const { featuredProducts, bestSellers, loading } = useAppSelector((state) => state.products);
  const [scrollY, setScrollY] = useState(0);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [time, setTime] = useState(0);
  const [glitchActive, setGlitchActive] = useState(false);
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    dispatch(fetchFeaturedProducts(8));
    dispatch(fetchBestSellers(8));

    const handleScroll = () => setScrollY(window.scrollY);
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('scroll', handleScroll);
    window.addEventListener('mousemove', handleMouseMove);
    
    const timeInterval = setInterval(() => {
      setTime(prev => prev + 0.01);
    }, 16);

    const glitchInterval = setInterval(() => {
      if (Math.random() > 0.95) {
        setGlitchActive(true);
        setTimeout(() => setGlitchActive(false), 100 + Math.random() * 200);
      }
    }, 2000);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mousemove', handleMouseMove);
      clearInterval(timeInterval);
      clearInterval(glitchInterval);
    };
  }, [dispatch]);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % 3);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  if (loading && featuredProducts.length === 0) {
    return <Loading />;
  }

  const heroSlides = [
    {
      title: "SPRING COLLECTION",
      subtitle: "NEW ARRIVALS 2026",
      description: "Discover the latest trends in fashion",
      accent: "#D4AF37",
      image: "elegant-fashion"
    },
    {
      title: "TIMELESS ELEGANCE",
      subtitle: "PREMIUM STYLES",
      description: "Curated pieces for the modern wardrobe",
      accent: "#C0C0C0",
      image: "luxury-style"
    },
    {
      title: "URBAN CHIC",
      subtitle: "STREET FASHION",
      description: "Express yourself with confidence",
      accent: "#2C2C2C",
      image: "urban-fashion"
    }
  ];

  const currentHero = heroSlides[currentSlide];

  return (
    <div className="overflow-hidden bg-white relative pt-20">
      
      {/* Fashion Hero Section */}
      <section ref={heroRef} className="relative h-[90vh] flex items-center overflow-hidden bg-gradient-to-br from-gray-50 via-white to-gray-100">
        
        {/* Elegant Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: 'repeating-linear-gradient(45deg, #000 0px, #000 1px, transparent 1px, transparent 20px)',
          }} />
        </div>

        {/* Animated Fashion Accent */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div
            className="absolute w-96 h-96 rounded-full"
            style={{
              background: `radial-gradient(circle, ${currentHero.accent}15, transparent 70%)`,
              top: '20%',
              right: '10%',
              transform: `scale(${1 + Math.sin(time * 0.5) * 0.1})`,
              filter: 'blur(60px)'
            }}
          />
          <div
            className="absolute w-80 h-80 rounded-full"
            style={{
              background: `radial-gradient(circle, ${currentHero.accent}10, transparent 70%)`,
              bottom: '20%',
              left: '10%',
              transform: `scale(${1 + Math.cos(time * 0.4) * 0.1})`,
              filter: 'blur(80px)'
            }}
          />
        </div>

        {/* Hero Content */}
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-7xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              {/* Text Content */}
              <div className="space-y-8">
                {/* Slide Indicators */}
                <div className="flex gap-3 mb-8">
                  {heroSlides.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentSlide(index)}
                      className={`transition-all duration-500 ${
                        currentSlide === index ? 'w-16 h-1' : 'w-8 h-1'
                      }`}
                      style={{
                        background: currentSlide === index ? currentHero.accent : '#E5E7EB',
                        opacity: currentSlide === index ? 1 : 0.4
                      }}
                    />
                  ))}
                </div>

                {/* Subtitle Badge */}
                <div className="inline-block">
                  <span className="px-6 py-2 bg-black text-white text-sm font-medium tracking-[0.3em] uppercase">
                    {currentHero.subtitle}
                  </span>
                </div>
                
                {/* Main Title */}
                <h1 className="text-6xl md:text-8xl font-bold leading-none tracking-tight"
                  style={{
                    color: '#1F2937',
                    fontFamily: '"Playfair Display", Georgia, serif'
                  }}>
                  {currentHero.title}
                </h1>
                
                {/* Description */}
                <p className="text-xl md:text-2xl text-gray-600 font-light max-w-lg"
                  style={{
                    letterSpacing: '0.02em',
                    lineHeight: '1.6'
                  }}>
                  {currentHero.description}
                </p>
                
                {/* CTAs */}
                <div className="flex flex-wrap gap-4 pt-6">
                  <Link
                    to="/products"
                    className="group px-8 py-4 bg-black text-white font-medium hover:bg-gray-900 transition-all duration-300 flex items-center gap-3"
                  >
                    SHOP NOW
                    <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </Link>
                  <Link
                    to="/products?gender=Women"
                    className="px-8 py-4 border-2 border-black text-black font-medium hover:bg-black hover:text-white transition-all duration-300"
                  >
                    EXPLORE COLLECTION
                  </Link>
                </div>

                {/* Fashion Stats */}
                <div className="flex gap-12 pt-8 border-t border-gray-200">
                  <div>
                    <div className="text-3xl font-bold" style={{ color: currentHero.accent }}>2K+</div>
                    <div className="text-sm text-gray-500 mt-1">Products</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold" style={{ color: currentHero.accent }}>50+</div>
                    <div className="text-sm text-gray-500 mt-1">Brands</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold" style={{ color: currentHero.accent }}>10K+</div>
                    <div className="text-sm text-gray-500 mt-1">Happy Customers</div>
                  </div>
                </div>
              </div>

              {/* Hero Image */}
              <div className="relative h-[600px] hidden md:block">
                <div className="absolute inset-0 rounded-lg overflow-hidden shadow-2xl">
                  <img 
                    src={
                      currentSlide === 0 
                        ? 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800&h=1000&fit=crop&q=80' // Women's fashion
                        : currentSlide === 1 
                        ? 'https://images.unsplash.com/photo-1617137968427-85924c800a22?w=800&h=1000&fit=crop&q=80' // Men's fashion - stylish man
                        : 'https://images.unsplash.com/photo-1617127365659-c47fa864d8bc?w=800&h=1000&fit=crop&q=80' // Urban street style - male model
                    }
                    alt={currentHero.title}
                    className="w-full h-full object-cover transition-opacity duration-700"
                    style={{ 
                      objectPosition: 'center',
                      filter: 'brightness(0.95) contrast(1.05)'
                    }}
                  />
                  {/* Gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />
                </div>
                {/* Decorative accent */}
                <div 
                  className="absolute -bottom-6 -right-6 w-32 h-32 rounded-full"
                  style={{
                    background: currentHero.accent,
                    opacity: 0.2
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Promotional Banner */}
      <section className="relative py-4 bg-charcoal-900 border-y border-gold-200/20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-gold-500/5 to-transparent" />
        <div className="relative container mx-auto px-4 flex items-center justify-center gap-6 text-center">
          <span className="text-gold-400 text-sm font-light tracking-widest uppercase">New Season</span>
          <span className="w-1 h-1 bg-gold-400 rounded-full" />
          <span className="text-white font-medium text-base">Free Shipping On Orders Over $100</span>
          <span className="w-1 h-1 bg-gold-400 rounded-full" />
          <span className="text-gold-400 text-sm font-light tracking-widest uppercase">Shop Now</span>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <div className="inline-block mb-3">
              <span className="text-charcoal-600 font-light tracking-[0.3em] uppercase text-xs">
                Curated Selection
              </span>
            </div>
            <h2 className="text-5xl md:text-6xl font-serif font-bold text-charcoal-900 mb-4">
              Featured Collection
            </h2>
            <p className="text-gray-600 text-base max-w-2xl mx-auto">
              Discover our handpicked selection of premium fashion pieces
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product, index) => (
              <div
                key={product.id}
                className="group relative"
              >
                <div className="relative transform group-hover:scale-[1.02] transition-transform duration-300">
                  <ProductCard product={product} />
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              to="/products"
              className="inline-block px-10 py-4 border-2 border-charcoal-900 text-charcoal-900 font-medium tracking-wide hover:bg-charcoal-900 hover:text-white transition-all duration-300">
              VIEW ALL PRODUCTS
            </Link>
          </div>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-5xl md:text-6xl font-serif font-bold text-charcoal-900 mb-4">
              Shop By Category
            </h2>
            <p className="text-gray-600 text-base">
              Explore our curated collections
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { name: "Men's Shoes", emoji: '👟', link: '/products?gender=Men&categoryId=3', bg: 'from-gray-100 to-gray-200' },
              { name: "Women's Shoes", emoji: '👠', link: '/products?gender=Women&categoryId=3', bg: 'from-rose-50 to-pink-100' },
              { name: "Men's Clothing", emoji: '👔', link: '/products?gender=Men&categoryId=4', bg: 'from-blue-50 to-indigo-100' },
              { name: "Women's Clothing", emoji: '👗', link: '/products?gender=Women&categoryId=4', bg: 'from-purple-50 to-violet-100' },
            ].map((category, index) => (
              <Link
                key={category.name}
                to={category.link}
                className={`group relative overflow-hidden aspect-square bg-gradient-to-br ${category.bg} hover:shadow-xl transition-all duration-300 rounded-lg`}
              >
                <div className="absolute inset-0 flex flex-col items-center justify-center p-8">
                  <div className="text-7xl mb-4 transform group-hover:scale-110 transition-transform duration-300">
                    {category.emoji}
                  </div>
                  
                  <h3 className="text-2xl font-medium text-charcoal-900 mb-4 text-center">
                    {category.name}
                  </h3>
                  
                  <div className="px-6 py-2 border border-charcoal-900 text-charcoal-900 text-sm font-medium opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                    SHOP NOW →
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Best Sellers */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between mb-12">
            <div className="mb-6 md:mb-0">
              <span className="text-charcoal-600 font-light tracking-[0.3em] uppercase text-xs block mb-3">Most Popular</span>
              <h2 className="text-5xl md:text-6xl font-serif font-bold text-charcoal-900">
                Best Sellers
              </h2>
              <p className="text-gray-600 mt-2">Customer favorites that define style</p>
            </div>
            <Link
              to="/products?sortBy=popular"
              className="px-8 py-3 border-2 border-charcoal-900 text-charcoal-900 font-medium hover:bg-charcoal-900 hover:text-white transition-all duration-300">
              VIEW ALL →
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {bestSellers.map((product, index) => (
              <div
                key={product.id}
                className="group relative"
              >
                <div className="relative">
                  <ProductCard product={product} />
                </div>
                <div className="absolute -top-2 -left-2 z-20 w-10 h-10 bg-gold-400 rounded-full flex items-center justify-center font-bold text-white text-sm border-2 border-white shadow-lg">
                  #{index + 1}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-5xl md:text-6xl font-serif font-bold text-charcoal-900 mb-4">
              Why Choose Us
            </h2>
            <p className="text-gray-600 text-base">
              Exceptional service and quality guaranteed
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: '🔒', title: 'Secure Payment', description: 'Your transactions are protected with industry-leading security standards', badge: 'SSL Encrypted' },
              { icon: '🚚', title: 'Fast Delivery', description: 'Free shipping on orders over $100 with express options available', badge: 'Worldwide' },
              { icon: '✓', title: 'Quality Assured', description: 'Authentic products from verified brands with satisfaction guarantee', badge: '100% Authentic' },
            ].map((feature, index) => (
              <div
                key={index}
                className="group relative bg-white p-8 hover:shadow-lg transition-all duration-300"
              >
                <div className="absolute top-4 right-4 px-3 py-1 bg-gray-100 text-gray-700 text-xs font-medium rounded-full">
                  {feature.badge}
                </div>

                <div className="text-6xl mb-6">
                  {feature.icon}
                </div>
                <h3 className="text-2xl font-semibold text-charcoal-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
