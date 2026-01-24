import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import orderApi from '../services/orderService';
import { Order } from '../types';

const OrderDetailPage = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const [order, setOrder] = useState<Order | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [cancelling, setCancelling] = useState(false);

    useEffect(() => {
        if (id) {
            fetchOrder();
        }
    }, [id]);

    const fetchOrder = async () => {
        try {
            setLoading(true);
            const data = await orderApi.getOrderById(parseInt(id!));
            setOrder(data);
        } catch (err: any) {
            setError(err.message || 'Failed to load order');
        } finally {
            setLoading(false);
        }
    };

    const handleCancelOrder = async () => {
        if (!order || !window.confirm('Are you sure you want to cancel this order?')) {
            return;
        }

        try {
            setCancelling(true);
            await orderApi.cancelOrder(order.id);
            await fetchOrder();
        } catch (err: any) {
            setError(err.message || 'Failed to cancel order');
        } finally {
            setCancelling(false);
        }
    };

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'Pending':
                return 'text-yellow-600 bg-yellow-100';
            case 'Processing':
                return 'text-blue-600 bg-blue-100';
            case 'Shipped':
                return 'text-purple-600 bg-purple-100';
            case 'Delivered':
                return 'text-green-600 bg-green-100';
            case 'Cancelled':
                return 'text-red-600 bg-red-100';
            default:
                return 'text-gray-600 bg-gray-100';
        }
    };

    if (loading) {
        return (
            <div className="container mx-auto px-4 py-16">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gold mx-auto"></div>
                    <p className="mt-4 text-gray-600">Loading order...</p>
                </div>
            </div>
        );
    }

    if (error || !order) {
        return (
            <div className="container mx-auto px-4 py-16">
                <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded mb-4">
                    {error || 'Order not found'}
                </div>
                <button
                    onClick={() => navigate('/orders')}
                    className="text-gold hover:underline"
                >
                    ← Back to Orders
                </button>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 pt-24 pb-16">
            <div className="container mx-auto px-4 py-8">
                {/* Success Message */}
                <div className="bg-green-50 border-l-4 border-green-500 text-green-800 px-6 py-5 rounded-lg mb-8 shadow-md">
                    <div className="flex items-start">
                        <svg
                            className="w-8 h-8 mr-4 flex-shrink-0 mt-1"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                            />
                        </svg>
                        <div className="flex-1">
                            <h2 className="text-xl font-bold mb-2">Order Placed Successfully!</h2>
                            <p className="text-sm mb-1">Thank you for your purchase. Your order has been confirmed.</p>
                            <p className="text-sm font-medium flex items-center mt-2">
                                <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                </svg>
                                A confirmation email has been sent to your email address.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Header */}
                <div className="flex justify-between items-start mb-6">
                    <div>
                        <button
                            onClick={() => navigate('/orders')}
                            className="text-gold hover:underline mb-2 text-sm"
                        >
                            ← Back to Orders
                        </button>
                        <h1 className="text-3xl font-bold text-charcoal">
                            Order #{order.orderNumber}
                        </h1>
                        <p className="text-gray-500 mt-1">
                            Placed on {new Date(order.createdAt).toLocaleDateString('en-US', {
                                year: 'numeric',
                                month: 'long',
                                day: 'numeric',
                                hour: '2-digit',
                                minute: '2-digit',
                            })}
                        </p>
                    </div>
                    <div className="text-right">
                        <span
                            className={`px-4 py-2 rounded-full text-sm font-medium ${getStatusColor(
                                order.orderStatus
                            )}`}
                        >
                            {order.orderStatus}
                        </span>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Order Items */}
                    <div className="lg:col-span-2 space-y-4">
                        <div className="bg-white border border-gray-200 rounded-lg p-6">
                            <h2 className="text-xl font-semibold text-charcoal mb-4">Order Items</h2>
                            <div className="space-y-4">
                                {order.orderItems?.map((item) => (
                                    <div key={item.id} className="flex gap-4 pb-4 border-b border-gray-200 last:border-0">
                                        <div className="flex-1">
                                            <h3 className="font-semibold text-charcoal">{item.productName}</h3>
                                            <p className="text-sm text-gray-600 mt-1">
                                                {item.size} / {item.color}
                                            </p>
                                            <p className="text-sm text-gray-600">Quantity: {item.quantity}</p>
                                        </div>
                                        <div className="text-right">
                                            <p className="font-semibold text-charcoal">${item.price.toFixed(2)}</p>
                                            <p className="text-sm text-gray-600">
                                                Total: ${item.totalPrice.toFixed(2)}
                                            </p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Shipping Address */}
                        <div className="bg-white border border-gray-200 rounded-lg p-6">
                            <h2 className="text-xl font-semibold text-charcoal mb-4">Shipping Address</h2>
                            <div className="text-gray-700">
                                <p className="font-medium">{order.shippingAddress.fullName}</p>
                                <p>{order.shippingAddress.addressLine1}</p>
                                {order.shippingAddress.addressLine2 && <p>{order.shippingAddress.addressLine2}</p>}
                                <p>
                                    {order.shippingAddress.city}, {order.shippingAddress.state} {order.shippingAddress.zipCode}
                                </p>
                                <p>{order.shippingAddress.country}</p>
                                <p className="mt-2">Email: {order.shippingAddress.email}</p>
                                <p>Phone: {order.shippingAddress.phoneNumber}</p>
                            </div>
                        </div>
                    </div>

                    {/* Order Summary */}
                    <div className="space-y-4">
                        <div className="bg-white border border-gray-200 rounded-lg p-6">
                            <h2 className="text-xl font-semibold text-charcoal mb-4">Order Summary</h2>
                            <div className="space-y-3">
                                <div className="flex justify-between">
                                    <span className="text-gray-600">Subtotal</span>
                                    <span className="text-charcoal">${order.subTotal.toFixed(2)}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-gray-600">Shipping</span>
                                    <span className="text-charcoal">${order.shippingCost.toFixed(2)}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-gray-600">Tax</span>
                                    <span className="text-charcoal">${order.tax.toFixed(2)}</span>
                                </div>
                                {order.discount > 0 && (
                                    <div className="flex justify-between text-green-600">
                                        <span>Discount</span>
                                        <span>-${order.discount.toFixed(2)}</span>
                                    </div>
                                )}
                                <div className="border-t border-gray-200 pt-3">
                                    <div className="flex justify-between text-lg font-bold">
                                        <span className="text-charcoal">Total</span>
                                        <span className="text-gold">${order.totalAmount.toFixed(2)}</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Payment Info */}
                        <div className="bg-white border border-gray-200 rounded-lg p-6">
                            <h2 className="text-xl font-semibold text-charcoal mb-4">Payment</h2>
                            <div className="space-y-2">
                                <div className="flex justify-between">
                                    <span className="text-gray-600">Method</span>
                                    <span className="text-charcoal font-medium">{order.paymentMethod}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-gray-600">Status</span>
                                    <span className={`font-medium ${order.paymentStatus === 'Paid' ? 'text-green-600' :
                                        order.paymentStatus === 'Pending' ? 'text-yellow-600' :
                                            'text-red-600'
                                        }`}>
                                        {order.paymentStatus}
                                    </span>
                                </div>
                            </div>
                        </div>

                        {/* Cancel Order Button */}
                        {order.orderStatus === 'Pending' && (
                            <button
                                onClick={handleCancelOrder}
                                disabled={cancelling}
                                className="w-full px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 disabled:bg-gray-400 disabled:cursor-not-allowed"
                            >
                                {cancelling ? 'Cancelling...' : 'Cancel Order'}
                            </button>
                        )}

                        <button
                            onClick={() => navigate('/products')}
                            className="w-full px-4 py-2 bg-gold text-white rounded hover:bg-opacity-90"
                        >
                            Continue Shopping
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default OrderDetailPage;
