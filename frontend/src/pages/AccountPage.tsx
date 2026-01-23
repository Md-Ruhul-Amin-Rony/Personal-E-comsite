import { useEffect } from 'react';
import { useAppSelector, useAppDispatch } from '@/store/hooks';
import { Link } from 'react-router-dom';
import { logout } from '@/store/slices/authSlice';

const AccountPage = () => {
    const dispatch = useAppDispatch();
    const { user } = useAppSelector((state) => state.auth);

    const handleLogout = () => {
        dispatch(logout());
    };

    return (
        <div className="min-h-screen bg-black pt-24 pb-16">
            <div className="container mx-auto px-4">
                {/* Page Header */}
                <div className="text-center mb-12">
                    <h1 className="text-5xl md:text-7xl font-black text-white mb-4"
                        style={{
                            textShadow: '0 0 30px #06b6d4, 0 0 60px #06b6d4, 0 0 90px #06b6d4',
                            WebkitTextStroke: '1px #06b6d4'
                        }}>
                        MY ACCOUNT
                    </h1>
                    <div className="h-1 w-32 mx-auto bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500 rounded-full"
                        style={{
                            boxShadow: '0 0 20px rgba(6, 182, 212, 0.6)'
                        }}
                    />
                </div>

                <div className="max-w-4xl mx-auto">
                    {/* User Info Card */}
                    <div className="bg-white/5 backdrop-blur-xl border border-cyan-500/30 rounded-lg p-8 mb-8"
                        style={{
                            boxShadow: '0 0 40px rgba(6, 182, 212, 0.2)'
                        }}>
                        <div className="flex items-center gap-6 mb-6">
                            <div className="w-20 h-20 bg-gradient-to-br from-cyan-400 to-purple-600 rounded-full flex items-center justify-center"
                                style={{
                                    boxShadow: '0 0 30px rgba(6, 182, 212, 0.6)'
                                }}>
                                <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                </svg>
                            </div>
                            <div>
                                <h2 className="text-3xl font-black text-white mb-2">
                                    {user?.firstName} {user?.lastName}
                                </h2>
                                <p className="text-cyan-300">{user?.email}</p>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="bg-white/5 border border-cyan-500/20 rounded-lg p-4">
                                <p className="text-gray-400 text-sm mb-1">First Name</p>
                                <p className="text-white font-bold">{user?.firstName}</p>
                            </div>
                            <div className="bg-white/5 border border-cyan-500/20 rounded-lg p-4">
                                <p className="text-gray-400 text-sm mb-1">Last Name</p>
                                <p className="text-white font-bold">{user?.lastName}</p>
                            </div>
                            <div className="bg-white/5 border border-cyan-500/20 rounded-lg p-4 md:col-span-2">
                                <p className="text-gray-400 text-sm mb-1">Email</p>
                                <p className="text-white font-bold">{user?.email}</p>
                            </div>
                        </div>
                    </div>

                    {/* Quick Actions */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                        <Link
                            to="/orders"
                            className="group bg-gradient-to-br from-cyan-600/20 to-purple-600/20 border border-cyan-500/30 rounded-lg p-6 hover:border-cyan-500 transition-all duration-300"
                            style={{
                                boxShadow: '0 0 0 rgba(6, 182, 212, 0)'
                            }}
                            onMouseEnter={(e) => e.currentTarget.style.boxShadow = '0 0 30px rgba(6, 182, 212, 0.4)'}
                            onMouseLeave={(e) => e.currentTarget.style.boxShadow = '0 0 0 rgba(6, 182, 212, 0)'}
                        >
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 bg-cyan-500/20 rounded-lg flex items-center justify-center">
                                    <svg className="w-6 h-6 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                                    </svg>
                                </div>
                                <div>
                                    <h3 className="text-white font-black text-lg group-hover:text-cyan-300 transition-colors">MY ORDERS</h3>
                                    <p className="text-gray-400 text-sm">View order history</p>
                                </div>
                            </div>
                        </Link>

                        <Link
                            to="/cart"
                            className="group bg-gradient-to-br from-purple-600/20 to-pink-600/20 border border-purple-500/30 rounded-lg p-6 hover:border-purple-500 transition-all duration-300"
                            style={{
                                boxShadow: '0 0 0 rgba(139, 92, 246, 0)'
                            }}
                            onMouseEnter={(e) => e.currentTarget.style.boxShadow = '0 0 30px rgba(139, 92, 246, 0.4)'}
                            onMouseLeave={(e) => e.currentTarget.style.boxShadow = '0 0 0 rgba(139, 92, 246, 0)'}
                        >
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 bg-purple-500/20 rounded-lg flex items-center justify-center">
                                    <svg className="w-6 h-6 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                                    </svg>
                                </div>
                                <div>
                                    <h3 className="text-white font-black text-lg group-hover:text-purple-300 transition-colors">MY CART</h3>
                                    <p className="text-gray-400 text-sm">View shopping cart</p>
                                </div>
                            </div>
                        </Link>
                    </div>

                    {/* Danger Zone */}
                    <div className="bg-red-900/10 border border-red-500/30 rounded-lg p-6">
                        <h3 className="text-red-400 font-black text-lg mb-4">DANGER ZONE</h3>
                        <button
                            onClick={handleLogout}
                            className="px-6 py-3 bg-gradient-to-r from-red-600 to-pink-600 text-white font-black rounded-lg hover:from-red-500 hover:to-pink-500 transition-all duration-300"
                            style={{
                                boxShadow: '0 0 20px rgba(239, 68, 68, 0.4)'
                            }}
                            onMouseEnter={(e) => e.currentTarget.style.boxShadow = '0 0 40px rgba(239, 68, 68, 0.8)'}
                            onMouseLeave={(e) => e.currentTarget.style.boxShadow = '0 0 20px rgba(239, 68, 68, 0.4)'}
                        >
                            LOGOUT
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AccountPage;
