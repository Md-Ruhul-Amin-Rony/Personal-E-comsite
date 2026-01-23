import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import orderApi from '../services/orderService';
import { Order } from '../types';

const OrdersPage = () => {
    const navigate = useNavigate();
    const [orders, setOrders] = useState<Order[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        fetchOrders();
    }, []);

    const fetchOrders = async () => {
        try {
            setLoading(true);
            const data = await orderApi.getUserOrders();
            setOrders(data);
        } catch (err: any) {
            setError(err.message || 'Failed to load orders');
        } finally {
            setLoading(false);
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

    const getPaymentStatusColor = (status: string) => {
        switch (status) {
            case 'Paid':
                return 'text-green-600 bg-green-100';
            case 'Pending':
                return 'text-yellow-600 bg-yellow-100';
            case 'Failed':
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
                    <p className="mt-4 text-gray-600">Loading orders...</p>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="container mx-auto px-4 py-16">
                <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
                    {error}
                </div>
            </div>
        );
    }

    return (
        <div className="container mx-auto px-4 py-8">
            <h1 className="text-3xl font-bold text-charcoal mb-8">My Orders</h1>

            {orders.length === 0 ? (
                <div className="text-center py-16">
                    <svg
                        className="mx-auto h-24 w-24 text-gray-400"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
                        />
                    </svg>
                    <h3 className="mt-4 text-xl font-medium text-gray-900">No orders yet</h3>
                    <p className="mt-2 text-gray-500">Start shopping to see your orders here</p>
                    <button
                        onClick={() => navigate('/products')}
                        className="mt-6 px-6 py-2 bg-gold text-white rounded hover:bg-opacity-90"
                    >
                        Browse Products
                    </button>
                </div>
            ) : (
                <div className="space-y-4">
                    {orders.map((order) => (
                        <div
                            key={order.id}
                            className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow cursor-pointer"
                            onClick={() => navigate(`/orders/${order.id}`)}
                        >
                            <div className="flex justify-between items-start mb-4">
                                <div>
                                    <h3 className="text-lg font-semibold text-charcoal">
                                        Order #{order.orderNumber}
                                    </h3>
                                    <p className="text-sm text-gray-500 mt-1">
                                        {new Date(order.createdAt).toLocaleDateString('en-US', {
                                            year: 'numeric',
                                            month: 'long',
                                            day: 'numeric',
                                        })}
                                    </p>
                                </div>
                                <div className="text-right">
                                    <span
                                        className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(
                                            order.orderStatus
                                        )}`}
                                    >
                                        {order.orderStatus}
                                    </span>
                                    <span
                                        className={`ml-2 px-3 py-1 rounded-full text-xs font-medium ${getPaymentStatusColor(
                                            order.paymentStatus
                                        )}`}
                                    >
                                        {order.paymentStatus}
                                    </span>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                                <div>
                                    <span className="text-gray-600">Payment Method:</span>
                                    <p className="font-medium text-charcoal">{order.paymentMethod}</p>
                                </div>
                                <div>
                                    <span className="text-gray-600">Items:</span>
                                    <p className="font-medium text-charcoal">
                                        {order.orderItems?.length || 0} item(s)
                                    </p>
                                </div>
                                <div>
                                    <span className="text-gray-600">Total:</span>
                                    <p className="font-medium text-charcoal text-lg">
                                        ${order.totalAmount.toFixed(2)}
                                    </p>
                                </div>
                            </div>

                            <div className="mt-4 pt-4 border-t border-gray-200">
                                <span className="text-gray-600 text-sm">Shipping to:</span>
                                <p className="text-charcoal">
                                    {order.shippingAddress?.fullName}, {order.shippingAddress?.city}, {order.shippingAddress?.state}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default OrdersPage;
