import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { fetchProductBySlug } from '@/store/slices/productSlice';
import { addToCart } from '@/store/slices/cartSlice';
import Loading from '@/components/Loading';
import type { ProductVariant } from '@/types';

const ProductDetailPage = () => {
    const { slug } = useParams<{ slug: string }>();
    const navigate = useNavigate();
    const dispatch = useAppDispatch();
    const { currentProduct: product, loading } = useAppSelector((state) => state.products);
    const { isAuthenticated } = useAppSelector((state) => state.auth);

    const [selectedImage, setSelectedImage] = useState(0);
    const [selectedSize, setSelectedSize] = useState<string>('');
    const [selectedColor, setSelectedColor] = useState<string>('');
    const [selectedVariant, setSelectedVariant] = useState<ProductVariant | null>(null);
    const [quantity, setQuantity] = useState(1);

    useEffect(() => {
        if (slug) {
            dispatch(fetchProductBySlug(slug));
        }
    }, [slug, dispatch]);

    // Auto-select size and color if there's only one variant
    useEffect(() => {
        if (product && product.variants.length > 0 && !selectedSize && !selectedColor) {
            const activeVariants = product.variants.filter(v => v.isActive && v.stockQuantity > 0);
            if (activeVariants.length === 1) {
                setSelectedSize(activeVariants[0].size);
                setSelectedColor(activeVariants[0].color);
            }
        }
    }, [product, selectedSize, selectedColor]);

    useEffect(() => {
        if (product && selectedSize && selectedColor) {
            const variant = product.variants.find(
                (v) => v.size === selectedSize && v.color === selectedColor && v.isActive
            );
            setSelectedVariant(variant || null);
        }
    }, [selectedSize, selectedColor, product]);

    if (loading || !product) {
        return <Loading />;
    }

    const availableSizes = [...new Set(product.variants.filter(v => v.isActive).map((v) => v.size))];
    const availableColors = [...new Set(
        product.variants
            .filter((v) => v.isActive && (!selectedSize || v.size === selectedSize))
            .map((v) => v.color)
    )];

    const handleAddToCart = async () => {
        if (!isAuthenticated) {
            navigate('/login');
            return;
        }

        if (!selectedVariant) {
            alert('Please select size and color');
            return;
        }

        if (selectedVariant.stockQuantity < quantity) {
            alert('Insufficient stock');
            return;
        }

        await dispatch(addToCart({
            productId: product.id,
            productVariantId: selectedVariant.id,
            quantity,
        }));

        alert('Added to cart!');
    };

    const displayPrice = product.discountedPrice || product.basePrice;
    const hasDiscount = product.discountedPrice && product.discountedPrice < product.basePrice;

    return (
        <div className="container mx-auto px-4 py-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                {/* Images */}
                <div>
                    {/* Main Image */}
                    <div className="aspect-square bg-gray-100 rounded-lg overflow-hidden mb-4">
                        <img
                            src={product.images[selectedImage]?.imageUrl || '/placeholder.jpg'}
                            alt={product.name}
                            className="w-full h-full object-cover"
                        />
                    </div>

                    {/* Thumbnail Gallery */}
                    <div className="grid grid-cols-5 gap-2">
                        {product.images.map((image, index) => (
                            <button
                                key={image.id}
                                onClick={() => setSelectedImage(index)}
                                className={`aspect-square rounded-lg overflow-hidden border-2 ${selectedImage === index ? 'border-primary-600' : 'border-transparent'
                                    }`}
                            >
                                <img
                                    src={image.imageUrl}
                                    alt={image.altText}
                                    className="w-full h-full object-cover"
                                />
                            </button>
                        ))}
                    </div>
                </div>

                {/* Product Info */}
                <div>
                    <p className="text-sm text-gray-500 uppercase tracking-wide mb-2">
                        {product.brand}
                    </p>
                    <h1 className="text-3xl font-bold mb-4">{product.name}</h1>

                    {/* Rating */}
                    {product.reviewCount > 0 && (
                        <div className="flex items-center gap-2 mb-4">
                            <div className="flex text-yellow-400">
                                {[...Array(5)].map((_, i) => (
                                    <svg
                                        key={i}
                                        className={`w-5 h-5 ${i < Math.round(product.averageRating) ? 'fill-current' : 'fill-gray-300'}`}
                                        viewBox="0 0 20 20"
                                    >
                                        <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                                    </svg>
                                ))}
                            </div>
                            <span className="text-gray-600">
                                {product.averageRating.toFixed(1)} ({product.reviewCount} reviews)
                            </span>
                        </div>
                    )}

                    {/* Price */}
                    <div className="flex items-center gap-3 mb-6">
                        <span className="text-3xl font-bold text-gray-900">
                            ${displayPrice.toFixed(2)}
                        </span>
                        {hasDiscount && (
                            <>
                                <span className="text-xl text-gray-500 line-through">
                                    ${product.basePrice.toFixed(2)}
                                </span>
                                <span className="bg-red-500 text-white text-sm font-bold px-2 py-1 rounded">
                                    {Math.round(((product.basePrice - product.discountedPrice!) / product.basePrice) * 100)}% OFF
                                </span>
                            </>
                        )}
                    </div>

                    {/* Description */}
                    <p className="text-gray-700 mb-6">{product.description}</p>

                    {/* Product Details */}
                    <div className="border-t border-b border-gray-200 py-4 mb-6 space-y-2">
                        <p className="text-sm">
                            <span className="font-semibold">Gender:</span> {product.gender}
                        </p>
                        <p className="text-sm">
                            <span className="font-semibold">Material:</span> {product.material}
                        </p>
                        <p className="text-sm">
                            <span className="font-semibold">Category:</span> {product.categoryName}
                        </p>
                    </div>

                    {/* Size Selection */}
                    <div className="mb-6">
                        <h3 className="font-semibold mb-3">Select Size</h3>
                        <div className="flex flex-wrap gap-2">
                            {availableSizes.map((size) => (
                                <button
                                    key={size}
                                    onClick={() => {
                                        setSelectedSize(size);
                                        setSelectedColor(''); // Reset color when size changes
                                    }}
                                    className={`px-4 py-2 border rounded-lg font-medium ${selectedSize === size
                                            ? 'border-primary-600 bg-primary-50 text-primary-600'
                                            : 'border-gray-300 hover:border-gray-400'
                                        }`}
                                >
                                    {size}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Color Selection */}
                    {selectedSize && (
                        <div className="mb-6">
                            <h3 className="font-semibold mb-3">Select Color</h3>
                            <div className="flex flex-wrap gap-2">
                                {availableColors.map((color) => {
                                    const variant = product.variants.find(v => v.color === color && v.size === selectedSize);
                                    return (
                                        <button
                                            key={color}
                                            onClick={() => setSelectedColor(color)}
                                            className={`px-4 py-2 border rounded-lg font-medium ${selectedColor === color
                                                    ? 'border-primary-600 bg-primary-50 text-primary-600'
                                                    : 'border-gray-300 hover:border-gray-400'
                                                }`}
                                            title={variant?.colorHex}
                                        >
                                            <span className="flex items-center gap-2">
                                                {variant?.colorHex && (
                                                    <span
                                                        className="w-4 h-4 rounded-full border"
                                                        style={{ backgroundColor: variant.colorHex }}
                                                    />
                                                )}
                                                {color}
                                            </span>
                                        </button>
                                    );
                                })}
                            </div>
                        </div>
                    )}

                    {/* Stock & Quantity */}
                    {selectedVariant && (
                        <div className="mb-6">
                            <p className="text-sm text-gray-600 mb-2">
                                {selectedVariant.stockQuantity > 0 ? (
                                    <span className="text-green-600 font-medium">
                                        In Stock ({selectedVariant.stockQuantity} available)
                                    </span>
                                ) : (
                                    <span className="text-red-600 font-medium">Out of Stock</span>
                                )}
                            </p>
                            {selectedVariant.stockQuantity > 0 && (
                                <div className="flex items-center gap-4">
                                    <label className="font-semibold">Quantity:</label>
                                    <div className="flex items-center border rounded-lg">
                                        <button
                                            onClick={() => setQuantity(Math.max(1, quantity - 1))}
                                            className="px-3 py-2 hover:bg-gray-100"
                                        >
                                            -
                                        </button>
                                        <span className="px-4 py-2 border-x">{quantity}</span>
                                        <button
                                            onClick={() => setQuantity(Math.min(selectedVariant.stockQuantity, quantity + 1))}
                                            className="px-3 py-2 hover:bg-gray-100"
                                        >
                                            +
                                        </button>
                                    </div>
                                </div>
                            )}
                        </div>
                    )}

                    {/* Add to Cart Button */}
                    <button
                        onClick={handleAddToCart}
                        disabled={!selectedVariant || selectedVariant.stockQuantity < 1}
                        className="btn-primary w-full py-4 text-lg disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {selectedVariant?.stockQuantity ? 'Add to Cart' : 'Out of Stock'}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ProductDetailPage;
