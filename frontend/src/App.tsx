import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Provider } from 'react-redux';
import { store } from './store';
import Header from './components/Header';
import Footer from './components/Footer';
import PrivateRoute from './components/PrivateRoute';
import HomePage from './pages/HomePage';
import ProductListPage from './pages/ProductListPage';
import ProductDetailPage from './pages/ProductDetailPage';
import CartPage from './pages/CartPage';
import CheckoutPage from './pages/CheckoutPage';
import OrdersPage from './pages/OrdersPage';
import OrderDetailPage from './pages/OrderDetailPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import AccountPage from './pages/AccountPage';
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminProducts from './pages/admin/AdminProducts';
import AdminProductForm from './pages/admin/AdminProductForm';
import AdminOrders from './pages/admin/AdminOrders';
import AdminCategories from './pages/admin/AdminCategories';
import AdminUsers from './pages/admin/AdminUsers';

function App() {
    return (
        <Provider store={store}>
            <BrowserRouter>
                <div className="flex flex-col min-h-screen">
                    <Header />
                    <main className="flex-1">
                        <Routes>
                            <Route path="/" element={<HomePage />} />
                            <Route path="/products" element={<ProductListPage />} />
                            <Route path="/products/:slug" element={<ProductDetailPage />} />
                            <Route path="/cart" element={<CartPage />} />
                            <Route path="/login" element={<LoginPage />} />
                            <Route path="/register" element={<RegisterPage />} />
                            <Route
                                path="/account"
                                element={
                                    <PrivateRoute>
                                        <AccountPage />
                                    </PrivateRoute>
                                }
                            />
                            <Route
                                path="/checkout"
                                element={
                                    <PrivateRoute>
                                        <CheckoutPage />
                                    </PrivateRoute>
                                }
                            />
                            <Route
                                path="/orders"
                                element={
                                    <PrivateRoute>
                                        <OrdersPage />
                                    </PrivateRoute>
                                }
                            />
                            <Route
                                path="/orders/:id"
                                element={
                                    <PrivateRoute>
                                        <OrderDetailPage />
                                    </PrivateRoute>
                                }
                            />
                            {/* Admin Routes */}
                            <Route
                                path="/admin"
                                element={
                                    <PrivateRoute requireAdmin={true}>
                                        <AdminDashboard />
                                    </PrivateRoute>
                                }
                            />
                            <Route
                                path="/admin/products"
                                element={
                                    <PrivateRoute requireAdmin={true}>
                                        <AdminProducts />
                                    </PrivateRoute>
                                }
                            />
                            <Route
                                path="/admin/products/new"
                                element={
                                    <PrivateRoute requireAdmin={true}>
                                        <AdminProductForm />
                                    </PrivateRoute>
                                }
                            />
                            <Route
                                path="/admin/products/edit/:id"
                                element={
                                    <PrivateRoute requireAdmin={true}>
                                        <AdminProductForm />
                                    </PrivateRoute>
                                }
                            />
                            <Route
                                path="/admin/orders"
                                element={
                                    <PrivateRoute requireAdmin={true}>
                                        <AdminOrders />
                                    </PrivateRoute>
                                }
                            />
                            <Route
                                path="/admin/categories"
                                element={
                                    <PrivateRoute requireAdmin={true}>
                                        <AdminCategories />
                                    </PrivateRoute>
                                }
                            />
                            <Route
                                path="/admin/users"
                                element={
                                    <PrivateRoute requireAdmin={true}>
                                        <AdminUsers />
                                    </PrivateRoute>
                                }
                            />
                        </Routes>
                    </main>
                    <Footer />
                </div>
            </BrowserRouter>
        </Provider>
    );
}

export default App;
