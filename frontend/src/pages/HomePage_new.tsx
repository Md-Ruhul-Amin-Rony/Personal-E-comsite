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

  useEffect(() => {
    dispatch(fetchFeaturedProducts(8));
    dispatch(fetchBestSellers(8));

    const handleScroll = () => setScrollY(window.scrollY);
    const handleMouseMove = (e: MouseEvent) => setMousePosition({ x: e.clientX, y: e.clientY });
    
    window.addEventListener('scroll', handleScroll);
    window.addEventListener('mousemove', handleMouseMove);
    
    const timeInterval = setInterval(() => setTime(prev => prev + 0.01), 16);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mousemove', handleMouseMove);
      clearInterval(timeInterval);
    };
  }, [dispatch]);

  useEffect(() => {
    const interval = setInterval(() => setCurrentSlide((prev) => (prev + 1) % 3), 5000);
    return () => clearInterval(interval);
  }, []);

  if (loading && featuredProducts.length === 0) return <Loading />;

  const heroSlides = [
    { title: 'QUANTUM FASHION', subtitle: '\u26a1 NEXUS 2026', description: 'Transcending Reality', accent: '#ff006e' },
    { title: 'HYPER LUXURY', subtitle: '\ud83c\udf0c MULTIVERSE', description: 'Beyond Fabric', accent: '#00f5ff' },
    { title: 'NEURAL STYLE', subtitle: '\ud83d\udd2e AI DREAMS', description: 'Future Aesthetics', accent: '#c026d3' }
  ];

  const currentHero = heroSlides[currentSlide];

  return (
    <div className='overflow-hidden bg-black relative'>
