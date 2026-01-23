import { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { fetchCart, updateCartItem, removeCartItem } from '@/store/slices/cartSlice';
import Loading from '@/components/Loading';

const CartPage = () => {
    const navigate = useNavigate();
    const dispatch = useAppDispatch();
    const { cart, loading } = useAppSelector((state) => state.cart);
    const { isAuthenticated } = useAppSelector((state) => state.auth);

    useEffect(() => {
        if (isAuthenticated) {
            dispatch(fetchCart());
        }
    }, [isAuthenticated, dispatch]);

    if (!isAuthenticated) {
        return (
            <div className="min-h-screen bg-black pt-24 pb-16">
                <div className="container mx-auto px-4 text-center">
                    <h2 className="text-4xl font-black text-white mb-4"
                        style={{
                            textShadow: '0 0 30px #06b6d4'
                        }}>
                        PLEASE LOGIN TO VIEW YOUR CART
                    </h2>
                    <Link to="/login" className="inline-block px-8 py-4 bg-gradient-to-r from-cyan-600 to-purple-600 text-white font-black rounded-lg hover:from-cyan-500 hover:to-purple-500 transition-all duration-300"
                        style={{
                            boxShadow: '0 0 30px rgba(6, 182, 212, 0.5)'
                        }}>
                        LOGIN
                    </Link>
                </div>
            </div>
        );
    }

    if (loading && !cart) {
        return (
            <div className="min-h-screen bg-black pt-24">
                <Loading />
            </div>
        );
    }

    if (!cart || cart.items.length === 0) {
        return (
            <div className="min-h-screen bg-black pt-24 pb-16">
                <div className="container mx-auto px-4 text-center">
                    <svg
                        className="w-24 h-24 mx-auto mb-4 text-cyan-400"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        style={{
                            filter: 'drop-shadow(0 0 20px rgba(6, 182, 212, 0.6))'
                        }}
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                        />
                    </svg>
                    <h2 className="text-4xl font-black text-white mb-4"
                        style={{
                            textShadow: '0 0 30px #06b6d4'
                        }}>
                        YOUR CART IS EMPTY
                    </h2>
                    <Link to="/products" className="inline-block px-8 py-4 bg-gradient-to-r from-cyan-600 to-purple-600 text-white font-black rounded-lg hover:from-cyan-500 hover:to-purple-500 transition-all duration-300"
                        style={{
                            boxShadow: '0 0 30px rgba(6, 182, 212, 0.5)'
                        }}>
                        CONTINUE SHOPPING
                    </Link>
                </div>
            </div>
        );
    }

    const handleUpdateQuantity = (cartItemId: number, newQuantity: number) => {
        if (newQuantity < 1) return;
        dispatch(updateCartItem({ cartItemId, quantity: newQuantity }));
    };

    const handleRemoveItem = (cartItemId: number) => {
        if (confirm('Remove this item from cart?')) {
            dispatch(removeCartItem(cartItemId));
        }
    };

    return (
        <div className="min-h-screen bg-black pt-24 pb-16">
            <div className="container mx-auto px-4">
                <h1 className="text-5xl md:text-7xl font-black text-white mb-8 text-center"
                    style={{
                        textShadow: '0 0 30px #06b6d4, 0 0 60px #06b6d4',
                        WebkitTextStroke: '1px #06b6d4'
                    }}>
                    SHOPPING CART
                </h1>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Cart Items */}
                    <div className="lg:col-span-2">
                        <div className="space-y-4">
                            {cart.items.map((item) => (
                                <div key={item.id} className="bg-white rounded-lg p-4 flex gap-4">
                                    {/* Product Image */}
                                    <Link to={`/products/${item.productSlug}`} className="flex-shrink-0">
                                        <img
                                            src={item.imageUrl || '/placeholder.jpg'}
                                            alt={item.productName}
                                            className="w-24 h-24 object-cover rounded-lg"
                                        />
                                    </Link>

                                    {/* Product Info */}
                                    <div className="flex-1">
                                        <Link
                                            to={`/products/${item.productSlug}`}
                                            className="font-semibold text-lg hover:text-primary-600 block mb-1"
                                        >
                                            {item.productName}
                                        </Link>
                                        <p className="text-sm text-gray-600 mb-2">
                                            Size: {item.size} | Color: {item.color}
                                        </p>
                                        <p className="text-lg font-bold text-gray-900">
                                            ${item.price.toFixed(2)}
                                        </p>
                                        {item.stockAvailable < 5 && (
                                            <p className="text-sm text-orange-600 mt-1">
                                                Only {item.stockAvailable} left in stock
                                            </p>
                                        )}
                                    </div>

                                    {/* Quantity & Remove */}
                                    <div className="flex flex-col items-end justify-between">
                                        <button
                                            onClick={() => handleRemoveItem(item.id)}
                                            className="text-red-600 hover:text-red-700"
                                        >
                                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    strokeWidth={2}
                                                    d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                                                />
                                            </svg>
                                        </button>

                                        <div className="flex items-center border rounded-lg">
                                            <button
                                                onClick={() => handleUpdateQuantity(item.id, item.quantity - 1)}
                                                className="px-3 py-1 hover:bg-gray-100"
                                                disabled={item.quantity <= 1}
                                            >
                                                -
                                            </button>
                                            <span className="px-4 py-1 border-x">{item.quantity}</span>
                                            <button
                                                onClick={() => handleUpdateQuantity(item.id, item.quantity + 1)}
                                                className="px-3 py-1 hover:bg-gray-100"
                                                disabled={item.quantity >= item.stockAvailable}
                                            >
                                                +
                                            </button>
                                        </div>

                                        <p className="text-lg font-bold mt-2">
                                            ${item.itemTotal.toFixed(2)}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Order Summary */}
                    <div className="lg:col-span-1">
                        <div className="bg-white rounded-lg p-6 sticky top-24">
                            <h2 className="text-xl font-bold mb-4">Order Summary</h2>

                            <div className="space-y-3 mb-6">
                                <div className="flex justify-between">
                                    <span className="text-gray-600">Subtotal ({cart.totalItems} items)</span>
                                    <span className="font-semibold">${cart.subTotal.toFixed(2)}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-gray-600">Shipping</span>
                                    <span className="font-semibold">
                                        {cart.subTotal >= 50 ? 'FREE' : '$10.00'}
                                    </span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-gray-600">Tax (estimate)</span>
                                    <span className="font-semibold">
                                        ${(cart.subTotal * 0.1).toFixed(2)}
                                    </span>
                                </div>
                                <div className="border-t pt-3 flex justify-between items-center">
                                    <span className="text-lg font-bold">Total</span>
                                    <span className="text-2xl font-bold text-primary-600">
                                        ${(cart.subTotal + (cart.subTotal >= 50 ? 0 : 10) + cart.subTotal * 0.1).toFixed(2)}
                                    </span>
                                </div>
                            </div>

                            <button
                                onClick={() => navigate('/checkout')}
                                className="btn-primary w-full py-3 mb-3"
                            >
                                Proceed to Checkout
                            </button>

                            <Link to="/products" className="block text-center text-primary-600 hover:text-primary-700">
                                Continue Shopping
                            </Link>

                            {cart.subTotal >= 50 && (
                                <div className="mt-4 p-3 bg-green-50 border border-green-200 rounded-lg">
                                    <p className="text-sm text-green-700 font-medium">
                                        🎉 You qualify for FREE shipping!
                                    </p>
                                </div>
                            )}
                            {cart.subTotal < 50 && (
                                <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
                                    <p className="text-sm text-blue-700">
                                        Add ${(50 - cart.subTotal).toFixed(2)} more for FREE shipping!
                                    </p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CartPage;
