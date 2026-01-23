import { Link } from 'react-router-dom';

const AdminDashboard = () => {
    return (
        <div className="min-h-screen bg-gray-50 pt-24">
            <div className="container mx-auto px-4 py-8">
                <h1 className="text-4xl font-serif font-bold text-charcoal-900 mb-8">
                    Admin Dashboard
                </h1>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {/* Products Management */}
                    <Link
                        to="/admin/products"
                        className="group bg-white p-8 rounded-lg shadow-md hover:shadow-xl transition-all duration-300 border-2 border-transparent hover:border-gold-400"
                    >
                        <div className="text-5xl mb-4">📦</div>
                        <h2 className="text-2xl font-bold text-charcoal-900 mb-2">Products</h2>
                        <p className="text-gray-600 mb-4">Manage your product catalog, add new items, update inventory</p>
                        <div className="text-gold-600 font-medium group-hover:translate-x-2 transition-transform inline-flex items-center">
                            Manage Products →
                        </div>
                    </Link>

                    {/* Orders Management */}
                    <Link
                        to="/admin/orders"
                        className="group bg-white p-8 rounded-lg shadow-md hover:shadow-xl transition-all duration-300 border-2 border-transparent hover:border-gold-400"
                    >
                        <div className="text-5xl mb-4">📋</div>
                        <h2 className="text-2xl font-bold text-charcoal-900 mb-2">Orders</h2>
                        <p className="text-gray-600 mb-4">View and manage customer orders, update order status</p>
                        <div className="text-gold-600 font-medium group-hover:translate-x-2 transition-transform inline-flex items-center">
                            Manage Orders →
                        </div>
                    </Link>

                    {/* Categories Management */}
                    <Link
                        to="/admin/categories"
                        className="group bg-white p-8 rounded-lg shadow-md hover:shadow-xl transition-all duration-300 border-2 border-transparent hover:border-gold-400"
                    >
                        <div className="text-5xl mb-4">🏷️</div>
                        <h2 className="text-2xl font-bold text-charcoal-900 mb-2">Categories</h2>
                        <p className="text-gray-600 mb-4">Organize products into categories and subcategories</p>
                        <div className="text-gold-600 font-medium group-hover:translate-x-2 transition-transform inline-flex items-center">
                            Manage Categories →
                        </div>
                    </Link>

                    {/* Users Management */}
                    <Link
                        to="/admin/users"
                        className="group bg-white p-8 rounded-lg shadow-md hover:shadow-xl transition-all duration-300 border-2 border-transparent hover:border-gold-400"
                    >
                        <div className="text-5xl mb-4">👥</div>
                        <h2 className="text-2xl font-bold text-charcoal-900 mb-2">Users</h2>
                        <p className="text-gray-600 mb-4">Manage customer accounts and admin users</p>
                        <div className="text-gold-600 font-medium group-hover:translate-x-2 transition-transform inline-flex items-center">
                            Manage Users →
                        </div>
                    </Link>

                    {/* Analytics */}
                    <Link
                        to="/admin/analytics"
                        className="group bg-white p-8 rounded-lg shadow-md hover:shadow-xl transition-all duration-300 border-2 border-transparent hover:border-gold-400"
                    >
                        <div className="text-5xl mb-4">📊</div>
                        <h2 className="text-2xl font-bold text-charcoal-900 mb-2">Analytics</h2>
                        <p className="text-gray-600 mb-4">View sales reports, revenue, and customer insights</p>
                        <div className="text-gold-600 font-medium group-hover:translate-x-2 transition-transform inline-flex items-center">
                            View Analytics →
                        </div>
                    </Link>

                    {/* Settings */}
                    <Link
                        to="/admin/settings"
                        className="group bg-white p-8 rounded-lg shadow-md hover:shadow-xl transition-all duration-300 border-2 border-transparent hover:border-gold-400"
                    >
                        <div className="text-5xl mb-4">⚙️</div>
                        <h2 className="text-2xl font-bold text-charcoal-900 mb-2">Settings</h2>
                        <p className="text-gray-600 mb-4">Configure store settings, payment methods, shipping</p>
                        <div className="text-gold-600 font-medium group-hover:translate-x-2 transition-transform inline-flex items-center">
                            Manage Settings →
                        </div>
                    </Link>
                </div>

                {/* Quick Stats */}
                <div className="mt-12 grid grid-cols-1 md:grid-cols-4 gap-6">
                    <div className="bg-white p-6 rounded-lg shadow-md">
                        <div className="text-3xl font-bold text-gold-600 mb-2">1,234</div>
                        <div className="text-gray-600">Total Products</div>
                    </div>
                    <div className="bg-white p-6 rounded-lg shadow-md">
                        <div className="text-3xl font-bold text-green-600 mb-2">567</div>
                        <div className="text-gray-600">Pending Orders</div>
                    </div>
                    <div className="bg-white p-6 rounded-lg shadow-md">
                        <div className="text-3xl font-bold text-blue-600 mb-2">8,910</div>
                        <div className="text-gray-600">Total Customers</div>
                    </div>
                    <div className="bg-white p-6 rounded-lg shadow-md">
                        <div className="text-3xl font-bold text-purple-600 mb-2">$45.2K</div>
                        <div className="text-gray-600">Monthly Revenue</div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
