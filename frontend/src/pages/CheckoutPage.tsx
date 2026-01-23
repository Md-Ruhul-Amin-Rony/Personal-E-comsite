import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppSelector, useAppDispatch } from '@/store/hooks';
import { clearCart } from '@/store/slices/cartSlice';
import { loadStripe } from '@stripe/stripe-js';
import { Elements, CardElement, useStripe, useElements } from '@stripe/react-stripe-js';
import orderApi from '@/services/orderService';
import type { ShippingAddress } from '@/types';

const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY || 'pk_test_');

const CheckoutForm = () => {
    const navigate = useNavigate();
    const dispatch = useAppDispatch();
    const stripe = useStripe();
    const elements = useElements();
    const { cart } = useAppSelector((state) => state.cart);

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [paymentMethod, setPaymentMethod] = useState<'Stripe' | 'CashOnDelivery'>('Stripe');

    const [shippingAddress, setShippingAddress] = useState<ShippingAddress>({
        fullName: '',
        email: '',
        phoneNumber: '',
        addressLine1: '',
        addressLine2: '',
        city: '',
        state: '',
        zipCode: '',
        country: 'USA',
    });

    const handleAddressChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setShippingAddress({
            ...shippingAddress,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!cart || cart.items.length === 0) return;

        setLoading(true);
        setError('');

        try {
            console.log('Creating order with payment method:', paymentMethod);

            // Create order
            const order = await orderApi.createOrder({
                items: cart.items.map((item) => ({
                    productId: item.productId,
                    productVariantId: item.productVariantId,
                    quantity: item.quantity,
                })),
                shippingAddress,
                paymentMethod,
            });

            console.log('Order created:', order);

            if (paymentMethod === 'Stripe') {
                if (!stripe || !elements) {
                    throw new Error('Stripe not loaded');
                }

                console.log('Creating payment intent for order:', order.id);
                // Create payment intent
                const paymentIntent = await orderApi.createPaymentIntent(order.id);
                console.log('Payment intent created:', paymentIntent);

                // Confirm payment
                const { error: stripeError } = await stripe.confirmCardPayment(
                    paymentIntent.clientSecret,
                    {
                        payment_method: {
                            card: elements.getElement(CardElement)!,
                            billing_details: {
                                name: shippingAddress.fullName,
                                email: shippingAddress.email,
                            },
                        },
                    }
                );

                if (stripeError) {
                    console.error('Stripe error:', stripeError);
                    throw new Error(stripeError.message);
                }

                console.log('Payment confirmed successfully');
            } else {
                // Cash on Delivery
                console.log('Processing cash on delivery for order:', order.id);
                await orderApi.processCashOnDelivery(order.id);
                console.log('Cash on delivery processed');
            }

            // Clear cart after successful order
            console.log('Clearing cart...');
            await dispatch(clearCart()).unwrap();
            console.log('Cart cleared successfully');

            // Redirect to success page
            console.log('Navigating to order page:', order.id);
            navigate(`/orders/${order.id}`);
        } catch (err: any) {
            console.error('Checkout error:', err);
            setError(err.message || 'An error occurred during checkout');
        } finally {
            setLoading(false);
        }
    };

    if (!cart || cart.items.length === 0) {
        return (
            <div className="container mx-auto px-4 py-16 text-center">
                <h2 className="text-2xl font-bold mb-4">Your cart is empty</h2>
                <button onClick={() => navigate('/products')} className="btn-primary">
                    Continue Shopping
                </button>
            </div>
        );
    }

    const shippingCost = cart.subTotal >= 50 ? 0 : 10;
    const tax = cart.subTotal * 0.1;
    const total = cart.subTotal + shippingCost + tax;

    return (
        <div className="container mx-auto px-4 py-8">
            <h1 className="text-3xl font-bold mb-8">Checkout</h1>

            <form onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Checkout Form */}
                    <div className="lg:col-span-2 space-y-6">
                        {/* Shipping Address */}
                        <div className="bg-white rounded-lg p-6">
                            <h2 className="text-xl font-bold mb-4">Shipping Address</h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="md:col-span-2">
                                    <label className="block text-sm font-medium mb-1">Full Name *</label>
                                    <input
                                        name="fullName"
                                        required
                                        value={shippingAddress.fullName}
                                        onChange={handleAddressChange}
                                        className="input-field"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-1">Email *</label>
                                    <input
                                        name="email"
                                        type="email"
                                        required
                                        value={shippingAddress.email}
                                        onChange={handleAddressChange}
                                        className="input-field"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-1">Phone *</label>
                                    <input
                                        name="phoneNumber"
                                        required
                                        value={shippingAddress.phoneNumber}
                                        onChange={handleAddressChange}
                                        className="input-field"
                                    />
                                </div>
                                <div className="md:col-span-2">
                                    <label className="block text-sm font-medium mb-1">Address Line 1 *</label>
                                    <input
                                        name="addressLine1"
                                        required
                                        value={shippingAddress.addressLine1}
                                        onChange={handleAddressChange}
                                        className="input-field"
                                    />
                                </div>
                                <div className="md:col-span-2">
                                    <label className="block text-sm font-medium mb-1">Address Line 2</label>
                                    <input
                                        name="addressLine2"
                                        value={shippingAddress.addressLine2 || ''}
                                        onChange={handleAddressChange}
                                        className="input-field"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-1">City *</label>
                                    <input
                                        name="city"
                                        required
                                        value={shippingAddress.city}
                                        onChange={handleAddressChange}
                                        className="input-field"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-1">State *</label>
                                    <input
                                        name="state"
                                        required
                                        value={shippingAddress.state}
                                        onChange={handleAddressChange}
                                        className="input-field"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-1">ZIP Code *</label>
                                    <input
                                        name="zipCode"
                                        required
                                        value={shippingAddress.zipCode}
                                        onChange={handleAddressChange}
                                        className="input-field"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-1">Country *</label>
                                    <input
                                        name="country"
                                        required
                                        value={shippingAddress.country}
                                        onChange={handleAddressChange}
                                        className="input-field"
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Payment Method */}
                        <div className="bg-white rounded-lg p-6">
                            <h2 className="text-xl font-bold mb-4">Payment Method</h2>
                            <div className="space-y-3 mb-4">
                                <label className="flex items-center gap-3 p-3 border rounded-lg cursor-pointer hover:border-primary-600">
                                    <input
                                        type="radio"
                                        name="paymentMethod"
                                        value="Stripe"
                                        checked={paymentMethod === 'Stripe'}
                                        onChange={(e) => setPaymentMethod(e.target.value as 'Stripe')}
                                    />
                                    <span className="font-medium">Credit/Debit Card</span>
                                </label>
                                <label className="flex items-center gap-3 p-3 border rounded-lg cursor-pointer hover:border-primary-600">
                                    <input
                                        type="radio"
                                        name="paymentMethod"
                                        value="CashOnDelivery"
                                        checked={paymentMethod === 'CashOnDelivery'}
                                        onChange={(e) => setPaymentMethod(e.target.value as 'CashOnDelivery')}
                                    />
                                    <span className="font-medium">Cash on Delivery</span>
                                </label>
                            </div>

                            {paymentMethod === 'Stripe' && (
                                <div className="p-4 border rounded-lg">
                                    <CardElement
                                        options={{
                                            style: {
                                                base: {
                                                    fontSize: '16px',
                                                    color: '#424770',
                                                    '::placeholder': {
                                                        color: '#aab7c4',
                                                    },
                                                },
                                            },
                                        }}
                                    />
                                </div>
                            )}
                        </div>

                        {error && (
                            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
                                {error}
                            </div>
                        )}
                    </div>

                    {/* Order Summary */}
                    <div className="lg:col-span-1">
                        <div className="bg-white rounded-lg p-6 sticky top-24">
                            <h2 className="text-xl font-bold mb-4">Order Summary</h2>

                            <div className="space-y-2 mb-4 max-h-60 overflow-y-auto">
                                {cart.items.map((item) => (
                                    <div key={item.id} className="flex gap-2 text-sm">
                                        <img
                                            src={item.imageUrl}
                                            alt={item.productName}
                                            className="w-12 h-12 object-cover rounded"
                                        />
                                        <div className="flex-1">
                                            <p className="font-medium line-clamp-1">{item.productName}</p>
                                            <p className="text-gray-600 text-xs">
                                                {item.size} | {item.color} | Qty: {item.quantity}
                                            </p>
                                        </div>
                                        <p className="font-semibold">${item.itemTotal.toFixed(2)}</p>
                                    </div>
                                ))}
                            </div>

                            <div className="border-t pt-4 space-y-2 mb-6">
                                <div className="flex justify-between text-sm">
                                    <span>Subtotal</span>
                                    <span>${cart.subTotal.toFixed(2)}</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span>Shipping</span>
                                    <span>{shippingCost === 0 ? 'FREE' : `$${shippingCost.toFixed(2)}`}</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span>Tax</span>
                                    <span>${tax.toFixed(2)}</span>
                                </div>
                                <div className="flex justify-between text-lg font-bold pt-2 border-t">
                                    <span>Total</span>
                                    <span className="text-primary-600">${total.toFixed(2)}</span>
                                </div>
                            </div>

                            <button
                                type="submit"
                                disabled={loading || !stripe}
                                className="btn-primary w-full py-3 disabled:opacity-50"
                            >
                                {loading ? 'Processing...' : 'Place Order'}
                            </button>
                        </div>
                    </div>
                </div>
            </form>
        </div>
    );
};

const CheckoutPage = () => {
    return (
        <Elements stripe={stripePromise}>
            <CheckoutForm />
        </Elements>
    );
};

export default CheckoutPage;
