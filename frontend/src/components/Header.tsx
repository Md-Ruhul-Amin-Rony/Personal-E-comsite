import { Link } from 'react-router-dom';
import { useAppSelector, useAppDispatch } from '@/store/hooks';
import { logout } from '@/store/slices/authSlice';
import { useEffect, useState } from 'react';
import { fetchCart } from '@/store/slices/cartSlice';

const Header = () => {
    const dispatch = useAppDispatch();
    const { isAuthenticated, user } = useAppSelector((state) => state.auth);
    const { cart } = useAppSelector((state) => state.cart);
    const [scrolled, setScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    useEffect(() => {
        if (isAuthenticated) {
            dispatch(fetchCart());
        }
    }, [isAuthenticated, dispatch]);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleLogout = () => {
        dispatch(logout());
        setMobileMenuOpen(false);
    };

    const cartItemCount = cart?.totalItems || 0;

    return (
        <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? 'bg-black/95 backdrop-blur-xl shadow-2xl shadow-cyan-500/20' : 'bg-black/80 backdrop-blur-md'
            } border-b-2 ${scrolled ? 'border-cyan-500' : 'border-cyan-500/30'}`}
            style={{
                boxShadow: scrolled ? '0 0 50px rgba(6, 182, 212, 0.3), 0 10px 40px rgba(0, 0, 0, 0.8)' : '0 0 30px rgba(6, 182, 212, 0.1)'
            }}>
            <div className="container mx-auto px-4">
                {/* Main navbar */}
                <div className="flex items-center justify-between py-4">
                    {/* Logo */}
                    <Link to="/" className="relative group z-10">
                        <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500 blur-xl opacity-50 group-hover:opacity-100 transition-all duration-500" />
                        <div className="relative flex items-center gap-3">
                            <div className="w-10 h-10 bg-gradient-to-br from-cyan-400 to-purple-600 rounded-lg flex items-center justify-center transform group-hover:rotate-180 transition-transform duration-700"
                                style={{
                                    boxShadow: '0 0 30px rgba(6, 182, 212, 0.6), inset 0 0 20px rgba(255, 255, 255, 0.2)'
                                }}>
                                <span className="text-2xl font-black text-white">⚡</span>
                            </div>
                            <span className="text-2xl font-black bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent tracking-wider"
                                style={{
                                    textShadow: '0 0 30px rgba(6, 182, 212, 0.8)'
                                }}>
                                QUANTUM
                            </span>
                        </div>
                    </Link>

                    {/* Desktop Navigation */}
                    <nav className="hidden lg:flex items-center gap-1">
                        {[
                            { to: '/products?gender=Men', label: 'MEN', icon: '👔' },
                            { to: '/products?gender=Women', label: 'WOMEN', icon: '👗' },
                            { to: '/products?categoryId=3', label: 'SHOES', icon: '👟' },
                            { to: '/products?categoryId=4', label: 'CLOTHING', icon: '🧥' },
                            { to: '/products', label: 'ALL', icon: '🛍️' }
                        ].map((item) => (
                            <Link
                                key={item.to}
                                to={item.to}
                                className="relative group px-4 py-2 overflow-hidden"
                            >
                                <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/0 via-cyan-500/20 to-cyan-500/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                                <div className="absolute inset-0 border-2 border-cyan-500/0 group-hover:border-cyan-500/50 transition-all duration-300 rounded-lg"
                                    style={{
                                        boxShadow: '0 0 0 rgba(6, 182, 212, 0)',
                                        transition: 'box-shadow 0.3s ease'
                                    }}
                                    onMouseEnter={(e) => e.currentTarget.style.boxShadow = '0 0 20px rgba(6, 182, 212, 0.6)'}
                                    onMouseLeave={(e) => e.currentTarget.style.boxShadow = '0 0 0 rgba(6, 182, 212, 0)'}
                                />
                                <span className="relative flex items-center gap-2 text-sm font-black tracking-wider text-white/70 group-hover:text-white transition-colors duration-300"
                                    style={{
                                        textShadow: '0 0 0 rgba(6, 182, 212, 0)'
                                    }}
                                    onMouseEnter={(e) => e.currentTarget.style.textShadow = '0 0 15px rgba(6, 182, 212, 0.8)'}
                                    onMouseLeave={(e) => e.currentTarget.style.textShadow = '0 0 0 rgba(6, 182, 212, 0)'}>
                                    <span className="text-lg group-hover:scale-110 transition-transform duration-300">{item.icon}</span>
                                    {item.label}
                                </span>
                            </Link>
                        ))}
                    </nav>

                    {/* Right menu */}
                    <div className="flex items-center gap-4">
                        {/* Search Button */}
                        <button className="hidden md:flex items-center gap-2 px-4 py-2 bg-white/5 backdrop-blur-sm border border-cyan-500/30 rounded-lg hover:border-cyan-500 hover:bg-white/10 transition-all duration-300 group"
                            style={{
                                boxShadow: '0 0 0 rgba(6, 182, 212, 0)'
                            }}
                            onMouseEnter={(e) => e.currentTarget.style.boxShadow = '0 0 20px rgba(6, 182, 212, 0.4)'}
                            onMouseLeave={(e) => e.currentTarget.style.boxShadow = '0 0 0 rgba(6, 182, 212, 0)'}>
                            <svg className="w-5 h-5 text-cyan-400 group-hover:rotate-90 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                            </svg>
                            <span className="text-sm font-bold text-white/70 group-hover:text-white transition-colors">SEARCH</span>
                        </button>

                        {/* Account/Auth */}
                        {isAuthenticated ? (
                            <>
                                <Link to="/account" className="hidden md:flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-600/20 to-pink-600/20 border border-purple-500/30 rounded-lg hover:border-purple-500 transition-all duration-300 group"
                                    style={{
                                        boxShadow: '0 0 0 rgba(139, 92, 246, 0)'
                                    }}
                                    onMouseEnter={(e) => e.currentTarget.style.boxShadow = '0 0 20px rgba(139, 92, 246, 0.5)'}
                                    onMouseLeave={(e) => e.currentTarget.style.boxShadow = '0 0 0 rgba(139, 92, 246, 0)'}>
                                    <svg className="w-5 h-5 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                    </svg>
                                    <span className="text-sm font-bold text-white/90 group-hover:text-white transition-colors">
                                        {user?.firstName || 'ACCOUNT'}
                                    </span>
                                </Link>
                                {/* Admin Link - Only show for Admin users */}
                                {user?.roles?.includes('Admin') && (
                                    <Link to="/admin" className="hidden md:flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-gold-600/20 to-yellow-600/20 border border-gold-500/30 rounded-lg hover:border-gold-500 transition-all duration-300 group"
                                        style={{
                                            boxShadow: '0 0 0 rgba(212, 175, 55, 0)'
                                        }}
                                        onMouseEnter={(e) => e.currentTarget.style.boxShadow = '0 0 20px rgba(212, 175, 55, 0.5)'}
                                        onMouseLeave={(e) => e.currentTarget.style.boxShadow = '0 0 0 rgba(212, 175, 55, 0)'}>
                                        <svg className="w-5 h-5 text-gold-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                        </svg>
                                        <span className="text-sm font-bold text-white/90 group-hover:text-white transition-colors">ADMIN</span>
                                    </Link>
                                )}
                            </>
                        ) : (
                            <Link to="/login" className="hidden md:flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-cyan-600/20 to-purple-600/20 border border-cyan-500/30 rounded-lg hover:border-cyan-500 transition-all duration-300 group"
                                style={{
                                    boxShadow: '0 0 0 rgba(6, 182, 212, 0)'
                                }}
                                onMouseEnter={(e) => e.currentTarget.style.boxShadow = '0 0 20px rgba(6, 182, 212, 0.5)'}
                                onMouseLeave={(e) => e.currentTarget.style.boxShadow = '0 0 0 rgba(6, 182, 212, 0)'}>
                                <span className="text-sm font-bold text-white/90 group-hover:text-white transition-colors">LOGIN</span>
                            </Link>
                        )}

                        {/* Cart */}
                        <Link to="/cart" className="relative group">
                            <div className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-pink-600/20 to-red-600/20 border border-pink-500/30 rounded-lg hover:border-pink-500 transition-all duration-300"
                                style={{
                                    boxShadow: '0 0 0 rgba(236, 72, 153, 0)'
                                }}
                                onMouseEnter={(e) => e.currentTarget.style.boxShadow = '0 0 20px rgba(236, 72, 153, 0.5)'}
                                onMouseLeave={(e) => e.currentTarget.style.boxShadow = '0 0 0 rgba(236, 72, 153, 0)'}>
                                <svg className="w-5 h-5 text-pink-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                                </svg>
                                {cartItemCount > 0 && (
                                    <span className="absolute -top-2 -right-2 w-6 h-6 bg-gradient-to-r from-red-500 to-pink-500 text-white text-xs font-black rounded-full flex items-center justify-center animate-pulse"
                                        style={{
                                            boxShadow: '0 0 20px rgba(239, 68, 68, 0.8)'
                                        }}>
                                        {cartItemCount}
                                    </span>
                                )}
                            </div>
                        </Link>

                        {/* Mobile Menu Toggle */}
                        <button
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                            className="lg:hidden p-2 text-cyan-400 hover:text-cyan-300 transition-colors"
                        >
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                {mobileMenuOpen ? (
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                ) : (
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                                )}
                            </svg>
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            <div className={`lg:hidden transition-all duration-500 overflow-hidden ${mobileMenuOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'
                }`}>
                <div className="container mx-auto px-4 pb-4 border-t border-cyan-500/30">
                    <nav className="space-y-2 mt-4">
                        {[
                            { to: '/products?gender=Men', label: 'MEN', icon: '👔' },
                            { to: '/products?gender=Women', label: 'WOMEN', icon: '👗' },
                            { to: '/products?categoryId=3', label: 'SHOES', icon: '👟' },
                            { to: '/products?categoryId=4', label: 'CLOTHING', icon: '🧥' },
                            { to: '/products', label: 'ALL PRODUCTS', icon: '🛍️' }
                        ].map((item) => (
                            <Link
                                key={item.to}
                                to={item.to}
                                onClick={() => setMobileMenuOpen(false)}
                                className="flex items-center gap-3 px-4 py-3 bg-white/5 border border-cyan-500/20 rounded-lg hover:bg-white/10 hover:border-cyan-500/50 transition-all duration-300"
                            >
                                <span className="text-xl">{item.icon}</span>
                                <span className="font-bold text-white/80">{item.label}</span>
                            </Link>
                        ))}

                        {isAuthenticated ? (
                            <>
                                <Link
                                    to="/account"
                                    onClick={() => setMobileMenuOpen(false)}
                                    className="flex items-center gap-3 px-4 py-3 bg-purple-600/10 border border-purple-500/30 rounded-lg hover:bg-purple-600/20 transition-all duration-300"
                                >
                                    <svg className="w-5 h-5 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                    </svg>
                                    <span className="font-bold text-white/80">{user?.firstName || 'ACCOUNT'}</span>
                                </Link>
                                {user?.roles?.includes('Admin') && (
                                    <Link
                                        to="/admin"
                                        onClick={() => setMobileMenuOpen(false)}
                                        className="flex items-center gap-3 px-4 py-3 bg-gold-600/10 border border-gold-500/30 rounded-lg hover:bg-gold-600/20 transition-all duration-300"
                                    >
                                        <svg className="w-5 h-5 text-gold-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                        </svg>
                                        <span className="font-bold text-white/80">ADMIN</span>
                                    </Link>
                                )}
                                <button
                                    onClick={handleLogout}
                                    className="w-full flex items-center gap-3 px-4 py-3 bg-red-600/10 border border-red-500/30 rounded-lg hover:bg-red-600/20 transition-all duration-300"
                                >
                                    <span className="font-bold text-white/80">LOGOUT</span>
                                </button>
                            </>
                        ) : (
                            <>
                                <Link
                                    to="/login"
                                    onClick={() => setMobileMenuOpen(false)}
                                    className="flex items-center gap-3 px-4 py-3 bg-cyan-600/10 border border-cyan-500/30 rounded-lg hover:bg-cyan-600/20 transition-all duration-300"
                                >
                                    <span className="font-bold text-white/80">LOGIN</span>
                                </Link>
                                <Link
                                    to="/register"
                                    onClick={() => setMobileMenuOpen(false)}
                                    className="flex items-center gap-3 px-4 py-3 bg-gradient-to-r from-cyan-600/20 to-purple-600/20 border border-cyan-500/50 rounded-lg hover:border-cyan-500 transition-all duration-300"
                                >
                                    <span className="font-bold text-white">SIGN UP</span>
                                </Link>
                            </>
                        )}
                    </nav>
                </div>
            </div>
        </header>
    );
};

export default Header;

