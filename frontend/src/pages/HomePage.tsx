import { useEffect, useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { fetchFeaturedProducts, fetchBestSellers } from '@/store/slices/productSlice';
import ProductCard from '@/components/ProductCard';
import Loading from '@/components/Loading';

const HomePage = () => {
  const dispatch = useAppDispatch();
  const { featuredProducts, bestSellers, loading } = useAppSelector((state) => state.products);
  const [, setScrollY] = useState(0);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [, setMousePosition] = useState({ x: 0, y: 0 });
  const [time, setTime] = useState(0);
  const [, setGlitchActive] = useState(false);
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
    <>
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        @keyframes swing {
          0%, 100% { transform: rotate(-3deg); }
          50% { transform: rotate(3deg); }
        }
      `}</style>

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
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
                {/* Text Content */}
                <div className="space-y-6 md:space-y-8">
                  {/* Slide Indicators */}
                  <div className="flex gap-3 mb-8">
                    {heroSlides.map((_, index) => (
                      <button
                        key={index}
                        onClick={() => setCurrentSlide(index)}
                        className={`transition-all duration-500 ${currentSlide === index ? 'w-16 h-1' : 'w-8 h-1'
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
                  <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-8xl font-bold leading-none tracking-tight"
                    style={{
                      color: '#1F2937',
                      fontFamily: '"Playfair Display", Georgia, serif'
                    }}>
                    {currentHero.title}
                  </h1>

                  {/* Description */}
                  <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-gray-600 font-light max-w-lg"
                    style={{
                      letterSpacing: '0.02em',
                      lineHeight: '1.6'
                    }}>
                    {currentHero.description}
                  </p>

                  {/* CTAs */}
                  <div className="flex flex-col sm:flex-row flex-wrap gap-4 pt-6">
                    <Link
                      to="/products"
                      className="group px-6 sm:px-8 py-3 sm:py-4 bg-black text-white font-medium hover:bg-gray-900 transition-all duration-300 flex items-center justify-center gap-3 text-sm sm:text-base"
                    >
                      SHOP NOW
                      <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </Link>
                    <Link
                      to="/products?gender=Women"
                      className="px-6 sm:px-8 py-3 sm:py-4 border-2 border-black text-black font-medium hover:bg-black hover:text-white transition-all duration-300 text-center text-sm sm:text-base"
                    >
                      EXPLORE COLLECTION
                    </Link>
                  </div>

                  {/* Fashion Stats */}
                  <div className="grid grid-cols-3 gap-4 sm:gap-8 md:gap-12 pt-8 border-t border-gray-200">
                    <div>
                      <div className="text-xl sm:text-2xl md:text-3xl font-bold" style={{ color: currentHero.accent }}>2K+</div>
                      <div className="text-xs sm:text-sm text-gray-500 mt-1">Products</div>
                    </div>
                    <div>
                      <div className="text-xl sm:text-2xl md:text-3xl font-bold" style={{ color: currentHero.accent }}>50+</div>
                      <div className="text-xs sm:text-sm text-gray-500 mt-1">Brands</div>
                    </div>
                    <div>
                      <div className="text-xl sm:text-2xl md:text-3xl font-bold" style={{ color: currentHero.accent }}>10K+</div>
                      <div className="text-xs sm:text-sm text-gray-500 mt-1">Happy Customers</div>
                    </div>
                  </div>
                </div>

                {/* Hero Image */}
                <div className="relative h-[400px] md:h-[600px]">
                  <div className="absolute inset-0 flex items-center justify-center overflow-visible">

                    {/* Outfit 1: Chic Spring Collection */}
                    <div
                      className="absolute inset-0 flex items-center justify-center transition-all duration-1000"
                      style={{
                        opacity: currentSlide === 0 ? 1 : 0,
                        transform: currentSlide === 0 ? 'scale(1)' : 'scale(0.95)',
                        filter: currentSlide === 0 ? 'blur(0px)' : 'blur(5px)'
                      }}
                    >
                      <div className="relative w-[280px] md:w-[400px] h-[450px] md:h-[550px] animate-[float_4s_ease-in-out_infinite]">
                        {/* Stylish Crop Top */}
                        <div className="absolute top-20 left-1/2 -translate-x-1/2 w-48 md:w-56 h-28 md:h-32 bg-gradient-to-br from-rose-300 via-pink-400 to-rose-500 rounded-t-3xl shadow-2xl overflow-hidden">
                          <div className="absolute top-3 left-1/2 -translate-x-1/2 w-20 h-3 bg-white/30 rounded-full" />
                          <div className="absolute top-8 left-1/2 -translate-x-1/2 text-white font-bold text-xs tracking-[0.3em]">VOGUE</div>
                          <div className="absolute -left-10 md:-left-12 top-2 w-12 md:w-14 h-16 md:h-20 bg-gradient-to-b from-rose-300 to-rose-500 rounded-full transform -rotate-12" />
                          <div className="absolute -right-10 md:-right-12 top-2 w-12 md:w-14 h-16 md:h-20 bg-gradient-to-b from-rose-300 to-rose-500 rounded-full transform rotate-12" />
                          <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-20 h-8 bg-rose-500 rounded-t-full border-t-4 border-white/50" />
                        </div>

                        {/* Designer Jeans */}
                        <div className="absolute top-44 md:top-48 left-1/2 -translate-x-1/2 w-44 md:w-52 h-52 md:h-56 bg-gradient-to-b from-blue-500 via-blue-600 to-blue-700 rounded-b-3xl shadow-2xl">
                          <div className="absolute top-4 left-4 md:left-6 w-10 md:w-12 h-12 md:h-14 bg-blue-700/50 rounded-lg border-2 border-blue-400/30" />
                          <div className="absolute top-4 right-4 md:right-6 w-10 md:w-12 h-12 md:h-14 bg-blue-700/50 rounded-lg border-2 border-blue-400/30" />
                          <div className="absolute top-0 left-0 right-0 h-4 bg-gradient-to-r from-amber-700 via-amber-600 to-amber-700">
                            <div className="absolute left-1/2 -translate-x-1/2 w-6 md:w-8 h-5 md:h-6 bg-amber-500 rounded border-2 border-amber-700 -top-1" />
                          </div>
                          {[...Array(6)].map((_, i) => (
                            <div key={i} className="absolute w-px h-4 bg-blue-400/20" style={{ left: `${20 + i * 10}%`, top: `${20 + i * 8}px` }} />
                          ))}
                          <div className="absolute top-16 left-1/2 -translate-x-1/2 w-0.5 h-24 md:h-32 bg-blue-400/20" />
                          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-2 h-32 md:h-40 bg-blue-900/30" />
                        </div>

                        {/* Sneakers */}
                        <div className="absolute bottom-4 left-16 md:left-20 w-20 md:w-24 h-10 md:h-12 bg-gradient-to-r from-white to-gray-100 rounded-full shadow-lg border-2 border-rose-300">
                          <div className="absolute top-1 left-2 w-12 md:w-16 h-2 bg-rose-300 rounded-full" />
                          <div className="absolute bottom-2 left-1 right-1 h-2 md:h-3 bg-gray-200 rounded-full" />
                        </div>
                        <div className="absolute bottom-4 right-16 md:right-20 w-20 md:w-24 h-10 md:h-12 bg-gradient-to-r from-white to-gray-100 rounded-full shadow-lg border-2 border-rose-300">
                          <div className="absolute top-1 left-2 w-12 md:w-16 h-2 bg-rose-300 rounded-full" />
                          <div className="absolute bottom-2 left-1 right-1 h-2 md:h-3 bg-gray-200 rounded-full" />
                        </div>

                        {/* Shopping Bag */}
                        <div className="absolute bottom-20 right-8 w-14 md:w-16 h-16 md:h-20 bg-gradient-to-b from-amber-400 to-amber-500 rounded shadow-xl animate-[swing_3s_ease-in-out_infinite]">
                          <div className="absolute top-2 left-2 right-2 h-10 md:h-12 bg-white/20 rounded" />
                          <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-8 md:w-10 h-4 border-2 border-amber-600 rounded-t-full" />
                          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-white font-bold text-[8px] md:text-[10px] tracking-widest">STYLE</div>
                        </div>
                      </div>
                    </div>

                    {/* Outfit 2: Executive Business Attire */}
                    <div
                      className="absolute inset-0 flex items-center justify-center transition-all duration-1000"
                      style={{
                        opacity: currentSlide === 1 ? 1 : 0,
                        transform: currentSlide === 1 ? 'scale(1)' : 'scale(0.95)',
                        filter: currentSlide === 1 ? 'blur(0px)' : 'blur(5px)'
                      }}
                    >
                      <div className="relative w-[280px] md:w-[400px] h-[450px] md:h-[550px] animate-[float_4s_ease-in-out_infinite]">
                        {/* Tailored Blazer */}
                        <div className="absolute top-16 md:top-20 left-1/2 -translate-x-1/2 w-52 md:w-60 h-40 md:h-48 bg-gradient-to-br from-slate-700 via-slate-800 to-slate-900 rounded-lg shadow-2xl overflow-hidden">
                          <div className="absolute inset-0 opacity-30" style={{ backgroundImage: 'repeating-linear-gradient(90deg, transparent, transparent 2px, rgba(255,255,255,0.05) 2px, rgba(255,255,255,0.05) 4px)' }} />
                          <div className="absolute top-0 left-6 md:left-8 w-16 md:w-20 h-full bg-gradient-to-r from-slate-800 to-slate-900 clip-path-polygon" />
                          <div className="absolute top-0 right-6 md:right-8 w-16 md:w-20 h-full bg-gradient-to-l from-slate-800 to-slate-900" />
                          <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-12 md:w-16 h-20 md:h-24 bg-gradient-to-b from-white via-gray-100 to-white shadow-inner" />
                          <div className="absolute top-1/3 left-1/2 -translate-x-1/2 translate-y-2 w-6 md:w-8 h-16 md:h-20 bg-gradient-to-b from-blue-600 via-blue-700 to-blue-800">
                            {[...Array(3)].map((_, i) => (
                              <div key={i} className="absolute w-full h-px bg-blue-400/30" style={{ top: `${20 + i * 15}%` }} />
                            ))}
                          </div>
                          <div className="absolute top-4 md:top-6 left-4 md:left-6 w-8 md:w-10 h-6 md:h-8 bg-white/90 border-2 border-blue-500">
                            <div className="absolute top-1/2 left-0 right-0 h-px bg-blue-500" />
                          </div>
                          {[{ top: '30%', left: '20%' }, { top: '50%', left: '20%' }, { top: '30%', right: '20%' }, { top: '50%', right: '20%' }].map((pos, i) => (
                            <div key={i} className="absolute w-2 md:w-3 h-2 md:h-3 bg-gradient-to-br from-amber-400 to-amber-600 rounded-full shadow-md" style={pos} />
                          ))}
                        </div>

                        {/* Dress Pants */}
                        <div className="absolute top-52 md:top-64 left-1/2 -translate-x-1/2 w-44 md:w-52 h-44 md:h-52 bg-gradient-to-b from-gray-700 via-gray-800 to-gray-900 rounded-b-2xl shadow-2xl">
                          <div className="absolute top-8 md:top-12 left-8 md:left-12 w-0.5 h-24 md:h-32 bg-gray-400/20" />
                          <div className="absolute top-8 md:top-12 right-8 md:right-12 w-0.5 h-24 md:h-32 bg-gray-400/20" />
                          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-32 md:h-36 bg-gray-950/50" />
                        </div>

                        {/* Oxford Shoes */}
                        <div className="absolute bottom-2 md:bottom-4 left-16 md:left-20 w-20 md:w-24 h-8 md:h-10 bg-gradient-to-r from-amber-950 via-amber-900 to-amber-950 rounded-full shadow-xl">
                          <div className="absolute top-1 left-2 right-2 h-2 bg-amber-800 rounded-full" />
                          <div className="absolute bottom-1 left-0 right-0 h-2 bg-black/50 rounded-full" />
                        </div>
                        <div className="absolute bottom-2 md:bottom-4 right-16 md:right-20 w-20 md:w-24 h-8 md:h-10 bg-gradient-to-r from-amber-950 via-amber-900 to-amber-950 rounded-full shadow-xl">
                          <div className="absolute top-1 left-2 right-2 h-2 bg-amber-800 rounded-full" />
                          <div className="absolute bottom-1 left-0 right-0 h-2 bg-black/50 rounded-full" />
                        </div>

                        {/* Briefcase */}
                        <div className="absolute bottom-16 md:bottom-20 right-6 md:right-8 w-16 md:w-20 h-12 md:h-16 bg-gradient-to-br from-amber-900 via-amber-800 to-amber-900 rounded-sm shadow-2xl animate-[swing_3s_ease-in-out_infinite]">
                          <div className="absolute inset-1 border border-amber-700" />
                          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-8 md:w-10 h-3 md:h-4 bg-amber-950 rounded-t" />
                          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 md:w-6 h-2 bg-amber-600 rounded-full" />
                          <div className="absolute bottom-1 left-1/2 -translate-x-1/2 text-amber-200 font-bold text-[8px] md:text-[10px] tracking-widest">LUX</div>
                        </div>
                      </div>
                    </div>

                    {/* Outfit 3: Haute Couture Evening Gown */}
                    <div
                      className="absolute inset-0 flex items-center justify-center transition-all duration-1000"
                      style={{
                        opacity: currentSlide === 2 ? 1 : 0,
                        transform: currentSlide === 2 ? 'scale(1)' : 'scale(0.95)',
                        filter: currentSlide === 2 ? 'blur(0px)' : 'blur(5px)'
                      }}
                    >
                      <div className="relative w-[280px] md:w-[400px] h-[450px] md:h-[550px] animate-[float_4s_ease-in-out_infinite]">
                        {/* Evening Gown Bodice */}
                        <div className="absolute top-14 md:top-16 left-1/2 -translate-x-1/2 w-40 md:w-48 h-20 md:h-24 overflow-visible">
                          <div className="absolute inset-0 bg-gradient-to-b from-purple-500 via-purple-600 to-purple-700 rounded-t-full shadow-2xl">
                            <div className="absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-transparent rounded-t-full" />
                            <div className="absolute top-1 md:top-2 left-1/2 -translate-x-1/2 w-16 md:w-20 h-6 md:h-8 bg-gradient-to-b from-purple-700 to-purple-800 rounded-t-full shadow-inner" />
                            <div className="absolute -top-1 left-10 md:left-12 w-1 md:w-1.5 h-12 md:h-14 bg-purple-400 rounded-full" />
                            <div className="absolute -top-1 right-10 md:right-12 w-1 md:w-1.5 h-12 md:h-14 bg-purple-400 rounded-full" />
                            {[...Array(10)].map((_, i) => (
                              <div key={i} className="absolute w-1.5 md:w-2 h-1.5 md:h-2 bg-white rounded-full animate-pulse shadow-lg"
                                style={{
                                  left: `${15 + (i % 3) * 30}%`,
                                  top: `${30 + Math.floor(i / 3) * 25}%`,
                                  animationDelay: `${i * 0.2}s`
                                }}
                              />
                            ))}
                          </div>
                        </div>

                        {/* Gold Belt */}
                        <div className="absolute top-32 md:top-38 left-1/2 -translate-x-1/2 w-36 md:w-44 h-3 md:h-4 bg-gradient-to-r from-amber-300 via-amber-400 to-amber-300 rounded-full shadow-xl">
                          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-6 md:w-8 h-4 md:h-5 bg-gradient-to-br from-amber-400 to-amber-600 rounded-full border-2 border-amber-300">
                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 md:w-3 h-2 md:h-3 bg-purple-600 rounded-full animate-pulse" />
                          </div>
                        </div>

                        {/* Ball Gown Skirt */}
                        <div className="absolute top-36 md:top-42 left-1/2 -translate-x-1/2 w-56 md:w-72 h-56 md:h-64 bg-gradient-to-b from-purple-800 via-purple-900 to-indigo-950 rounded-b-full shadow-2xl overflow-hidden">
                          <div className="absolute inset-0 bg-gradient-to-br from-transparent via-purple-700/30 to-transparent" />
                          {[...Array(18)].map((_, i) => (
                            <div key={i} className="absolute w-1 md:w-1.5 h-1 md:h-1.5 bg-white rounded-full animate-ping"
                              style={{
                                left: `${10 + (i % 6) * 13}%`,
                                top: `${20 + Math.floor(i / 6) * 20}%`,
                                animationDelay: `${i * 0.3}s`,
                                animationDuration: '3s'
                              }}
                            />
                          ))}
                          {[...Array(8)].map((_, i) => (
                            <div key={i} className="absolute w-px h-full bg-purple-700/20" style={{ left: `${12 + i * 12}%` }} />
                          ))}
                        </div>

                        {/* High Heels */}
                        <div className="absolute bottom-0 left-20 md:left-28 w-16 md:w-20 h-12 md:h-16">
                          <div className="absolute bottom-0 left-0 w-12 md:w-16 h-6 md:h-8 bg-gradient-to-r from-red-600 to-red-700 rounded-full shadow-lg" />
                          <div className="absolute bottom-4 md:bottom-6 right-0 w-2 md:w-3 h-8 md:h-10 bg-gradient-to-b from-red-700 to-red-900" />
                        </div>
                        <div className="absolute bottom-0 right-20 md:right-28 w-16 md:w-20 h-12 md:h-16">
                          <div className="absolute bottom-0 left-0 w-12 md:w-16 h-6 md:h-8 bg-gradient-to-r from-red-600 to-red-700 rounded-full shadow-lg" />
                          <div className="absolute bottom-4 md:bottom-6 right-0 w-2 md:w-3 h-8 md:h-10 bg-gradient-to-b from-red-700 to-red-900" />
                        </div>

                        {/* Designer Clutch */}
                        <div className="absolute bottom-20 md:bottom-28 right-4 md:right-8 w-14 md:w-16 h-8 md:h-10 bg-gradient-to-br from-amber-300 via-amber-400 to-amber-500 rounded shadow-2xl animate-[swing_3s_ease-in-out_infinite]">
                          <div className="absolute inset-1 border-2 border-amber-300 rounded" />
                          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-6 md:w-8 h-2 bg-amber-700 rounded-full" />
                          <div className="absolute -top-1 right-2 w-6 md:w-8 h-1 bg-amber-600" />
                          <div className="absolute bottom-1 left-1/2 -translate-x-1/2 text-white font-bold text-[6px] md:text-[8px] tracking-widest">CHANEL</div>
                        </div>

                        {/* Magical Sparkles */}
                        {[...Array(12)].map((_, i) => (
                          <div key={i} className="absolute w-1 md:w-1.5 h-1 md:h-1.5 bg-amber-300 rounded-full animate-ping shadow-glow"
                            style={{
                              left: `${Math.random() * 100}%`,
                              top: `${Math.random() * 100}%`,
                              animationDelay: `${i * 0.4}s`,
                              animationDuration: '2.5s',
                              boxShadow: '0 0 10px rgba(252, 211, 77, 0.8)'
                            }}
                          />
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Fashion Label */}
                  <div className="absolute bottom-4 sm:bottom-8 left-1/2 -translate-x-1/2 px-4 sm:px-6 py-2 bg-black/80 backdrop-blur-sm rounded-full">
                    <p className="text-white text-xs sm:text-sm font-medium tracking-wider">
                      {currentSlide === 0 && '👕 CASUAL SPRING COLLECTION'}
                      {currentSlide === 1 && '👔 BUSINESS PROFESSIONAL'}
                      {currentSlide === 2 && '👗 EVENING ELEGANCE'}
                    </p>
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
        <section className="relative py-3 md:py-4 bg-charcoal-900 border-y border-gold-200/20 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-gold-500/5 to-transparent" />
          <div className="relative container mx-auto px-4 flex flex-wrap items-center justify-center gap-3 md:gap-6 text-center">
            <span className="text-gold-400 text-xs md:text-sm font-light tracking-widest uppercase">New Season</span>
            <span className="w-1 h-1 bg-gold-400 rounded-full hidden sm:block" />
            <span className="text-white font-medium text-sm md:text-base">Free Shipping On Orders Over $100</span>
            <span className="w-1 h-1 bg-gold-400 rounded-full hidden sm:block" />
            <span className="text-gold-400 text-xs md:text-sm font-light tracking-widest uppercase">Shop Now</span>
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
              <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-charcoal-900 mb-4">
                Featured Collection
              </h2>
              <p className="text-gray-600 text-sm sm:text-base max-w-2xl mx-auto">
                Discover our handpicked selection of premium fashion pieces
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {featuredProducts.map((product) => (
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
                className="inline-block px-8 sm:px-10 py-3 sm:py-4 border-2 border-charcoal-900 text-charcoal-900 font-medium tracking-wide hover:bg-charcoal-900 hover:text-white transition-all duration-300 text-sm sm:text-base">
                VIEW ALL PRODUCTS
              </Link>
            </div>
          </div>
        </section>

        {/* Categories Grid */}
        <section className="py-20 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-charcoal-900 mb-4">
                Shop By Category
              </h2>
              <p className="text-gray-600 text-sm sm:text-base">
                Explore our curated collections
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
              {[
                { name: "Men's Shoes", emoji: '👟', link: '/products?gender=Men&categoryId=3', bg: 'from-gray-100 to-gray-200' },
                { name: "Women's Shoes", emoji: '👠', link: '/products?gender=Women&categoryId=3', bg: 'from-rose-50 to-pink-100' },
                { name: "Men's Clothing", emoji: '👔', link: '/products?gender=Men&categoryId=4', bg: 'from-blue-50 to-indigo-100' },
                { name: "Women's Clothing", emoji: '👗', link: '/products?gender=Women&categoryId=4', bg: 'from-purple-50 to-violet-100' },
              ].map((category) => (
                <Link
                  key={category.name}
                  to={category.link}
                  className={`group relative overflow-hidden aspect-square bg-gradient-to-br ${category.bg} hover:shadow-xl transition-all duration-300 rounded-lg`}
                >
                  <div className="absolute inset-0 flex flex-col items-center justify-center p-6 md:p-8">
                    <div className="text-5xl sm:text-6xl md:text-7xl mb-3 md:mb-4 transform group-hover:scale-110 transition-transform duration-300">
                      {category.emoji}
                    </div>

                    <h3 className="text-xl md:text-2xl font-medium text-charcoal-900 mb-3 md:mb-4 text-center">
                      {category.name}
                    </h3>

                    <div className="px-4 md:px-6 py-2 border border-charcoal-900 text-charcoal-900 text-xs md:text-sm font-medium opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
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
                <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-charcoal-900">
                  Best Sellers
                </h2>
                <p className="text-gray-600 text-sm sm:text-base mt-2">Customer favorites that define style</p>
              </div>
              <Link
                to="/products?sortBy=popular"
                className="px-6 sm:px-8 py-2 sm:py-3 border-2 border-charcoal-900 text-charcoal-900 font-medium hover:bg-charcoal-900 hover:text-white transition-all duration-300 text-sm sm:text-base text-center">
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
              <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-charcoal-900 mb-4">
                Why Choose Us
              </h2>
              <p className="text-gray-600 text-sm sm:text-base">
                Exceptional service and quality guaranteed
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
              {[
                { icon: '🔒', title: 'Secure Payment', description: 'Your transactions are protected with industry-leading security standards', badge: 'SSL Encrypted' },
                { icon: '🚚', title: 'Fast Delivery', description: 'Free shipping on orders over $100 with express options available', badge: 'Worldwide' },
                { icon: '✓', title: 'Quality Assured', description: 'Authentic products from verified brands with satisfaction guarantee', badge: '100% Authentic' },
              ].map((feature, index) => (
                <div
                  key={index}
                  className="group relative bg-white p-6 md:p-8 hover:shadow-lg transition-all duration-300"
                >
                  <div className="absolute top-4 right-4 px-2 md:px-3 py-1 bg-gray-100 text-gray-700 text-[10px] md:text-xs font-medium rounded-full">
                    {feature.badge}
                  </div>

                  <div className="text-5xl md:text-6xl mb-4 md:mb-6">
                    {feature.icon}
                  </div>
                  <h3 className="text-xl md:text-2xl font-semibold text-charcoal-900 mb-2 md:mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-sm md:text-base text-gray-600 leading-relaxed">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default HomePage;
