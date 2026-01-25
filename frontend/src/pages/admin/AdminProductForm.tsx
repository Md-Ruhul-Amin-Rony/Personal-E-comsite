import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';
import ImageUpload from '@/components/ImageUpload';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

interface Category {
    id: number;
    name: string;
}

interface Variant {
    id?: number;
    size: string;
    color: string;
    colorHex: string;
    stockQuantity: number;
    sku: string;
    priceAdjustment: number;
}

const AdminProductForm = () => {
    const navigate = useNavigate();
    const { id } = useParams();
    const isEdit = !!id;

    const [formData, setFormData] = useState({
        name: '',
        description: '',
        price: '',
        categoryId: '',
        gender: 'Unisex',
        imageUrl: '',
        imagePublicId: '',
        isFeatured: false,
        stock: ''
    });

    const [variants, setVariants] = useState<Variant[]>([
        { size: 'M', color: 'Black', colorHex: '#000000', stockQuantity: 0, sku: '', priceAdjustment: 0 }
    ]);

    const [categories, setCategories] = useState<Category[]>([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        fetchCategories();
        if (isEdit) {
            fetchProduct();
        }
    }, [id]);

    const fetchCategories = async () => {
        try {
            const response = await axios.get(`${API_URL}/categories`);
            setCategories(response.data);
        } catch (error) {
            console.error('Error fetching categories:', error);
        }
    };

    const fetchProduct = async () => {
        try {
            const response = await axios.get(`${API_URL}/products/${id}`);
            const product = response.data;

            // Get total stock from all variants
            const totalStock = product.variants?.reduce((sum: number, variant: any) =>
                sum + (variant.stockQuantity || 0), 0) || 0;

            setFormData({
                name: product.name,
                description: product.description,
                price: product.basePrice?.toString() || product.discountedPrice?.toString() || '0',
                categoryId: product.categoryId?.toString() || '',
                gender: product.gender || 'Unisex',
                imageUrl: product.images?.[0]?.imageUrl || '',
                imagePublicId: product.images?.[0]?.publicId || '',
                isFeatured: product.isFeatured || false,
                stock: totalStock.toString()
            });

            // Load existing variants
            if (product.variants && product.variants.length > 0) {
                setVariants(product.variants.map((v: any) => ({
                    id: v.id,
                    size: v.size,
                    color: v.color,
                    colorHex: v.colorHex || '#000000',
                    stockQuantity: v.stockQuantity,
                    sku: v.sku || '',
                    priceAdjustment: v.priceAdjustment || 0
                })));
            }
        } catch (error) {
            console.error('Error fetching product:', error);
        }
    };

    const addVariant = () => {
        setVariants([...variants, {
            size: 'M',
            color: 'Black',
            colorHex: '#000000',
            stockQuantity: 0,
            sku: '',
            priceAdjustment: 0
        }]);
    };

    const removeVariant = (index: number) => {
        if (variants.length > 1) {
            setVariants(variants.filter((_, i) => i !== index));
        } else {
            alert('At least one variant is required');
        }
    };

    const updateVariant = (index: number, field: keyof Variant, value: any) => {
        const newVariants = [...variants];
        newVariants[index] = { ...newVariants[index], [field]: value };
        setVariants(newVariants);
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value, type } = e.target;
        const checked = (e.target as HTMLInputElement).checked;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        const token = localStorage.getItem('token');
        if (!token) {
            alert('You must be logged in as admin to add products. Please login first.');
            navigate('/login');
            return;
        }

        if (!formData.name || !formData.price || !formData.categoryId) {
            alert('Please fill in all required fields: Name, Price, and Category');
            return;
        }

        // Validate variants
        if (variants.length === 0) {
            alert('Please add at least one variant (size and color)');
            return;
        }

        for (let i = 0; i < variants.length; i++) {
            const variant = variants[i];
            if (!variant.size || !variant.color || variant.stockQuantity < 0) {
                alert(`Variant ${i + 1}: Please fill in size, color, and valid stock quantity`);
                return;
            }
        }

        setLoading(true);

        try {
            const imageUrl = formData.imageUrl;

            // Match backend DTO structure
            const productData = {
                name: formData.name,
                description: formData.description,
                brand: '', // Default empty brand
                gender: formData.gender,
                material: '', // Default empty material
                basePrice: parseFloat(formData.price),
                discountedPrice: null,
                categoryId: parseInt(formData.categoryId),
                isFeatured: formData.isFeatured,
                isBestSeller: false,
                imageUrl: imageUrl || null,
                initialStock: variants.reduce((sum, v) => sum + v.stockQuantity, 0),
                variants: variants.map(v => ({
                    id: v.id || 0,
                    size: v.size,
                    color: v.color,
                    colorHex: v.colorHex,
                    stockQuantity: v.stockQuantity,
                    sku: v.sku || `${formData.name.substring(0, 3).toUpperCase()}-${v.size}-${v.color}`.replace(/\s/g, ''),
                    priceAdjustment: v.priceAdjustment || 0,
                    isActive: true
                }))
            };

            console.log('Sending product data:', productData);
            console.log('Token present:', !!token);

            let response;
            if (isEdit) {
                response = await axios.put(`${API_URL}/products/${id}`, {
                    ...productData,
                    id: parseInt(id!),
                    isActive: true
                }, {
                    headers: {
                        'Authorization': `Bearer ${token}`,
                        'Content-Type': 'application/json'
                    }
                });
            } else {
                response = await axios.post(`${API_URL}/products`, productData, {
                    headers: {
                        'Authorization': `Bearer ${token}`,
                        'Content-Type': 'application/json'
                    }
                });
            }

            console.log('Product saved successfully:', response.data);
            navigate('/admin/products');
        } catch (error: any) {
            console.error('Full error object:', error);
            console.error('Error response:', error.response);

            let errorMsg = 'Failed to save product';

            if (error.response) {
                // Server responded with error
                if (error.response.status === 401) {
                    errorMsg = 'Unauthorized. Please login as admin.';
                    navigate('/login');
                } else if (error.response.status === 403) {
                    errorMsg = 'Forbidden. You need admin privileges.';
                } else if (error.response.data) {
                    if (typeof error.response.data === 'string') {
                        errorMsg = error.response.data;
                    } else if (error.response.data.message) {
                        errorMsg = error.response.data.message;
                    } else if (error.response.data.errors) {
                        // Validation errors
                        errorMsg = JSON.stringify(error.response.data.errors, null, 2);
                    } else {
                        errorMsg = JSON.stringify(error.response.data, null, 2);
                    }
                }
            } else if (error.request) {
                errorMsg = 'No response from server. Make sure backend is running on http://localhost:5000';
            } else {
                errorMsg = error.message;
            }

            alert(errorMsg);
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value, type } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value
        }));
    };

    return (
        <div className="min-h-screen bg-gray-50 pt-24">
            <div className="container mx-auto px-4 py-8 max-w-4xl">
                <div className="mb-8">
                    <h1 className="text-4xl font-serif font-bold text-charcoal-900 mb-2">
                        {isEdit ? 'Edit Product' : 'Add New Product'}
                    </h1>
                    <p className="text-gray-600">Fill in the product details below</p>
                </div>

                <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-md p-8">
                    {/* Image Upload */}
                    <div className="mb-6">
                        <label className="block text-sm font-medium text-gray-700 mb-2">Product Image*</label>
                        <ImageUpload
                            currentImageUrl={formData.imageUrl}
                            onUploadSuccess={(url, publicId) => {
                                setFormData((prev) => ({
                                    ...prev,
                                    imageUrl: url,
                                    imagePublicId: publicId,
                                }));
                            }}
                            folder="products"
                        />
                    </div>

                    {/* Basic Info */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Product Name*</label>
                            <input
                                type="text"
                                name="name"
                                required
                                value={formData.name}
                                onChange={handleChange}
                                placeholder="Classic White T-Shirt"
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold-500 focus:border-transparent"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Price*</label>
                            <input
                                type="number"
                                name="price"
                                required
                                step="0.01"
                                value={formData.price}
                                onChange={handleChange}
                                placeholder="29.99"
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold-500 focus:border-transparent"
                            />
                        </div>
                    </div>

                    <div className="mb-6">
                        <label className="block text-sm font-medium text-gray-700 mb-2">Description*</label>
                        <textarea
                            name="description"
                            required
                            rows={4}
                            value={formData.description}
                            onChange={handleChange}
                            placeholder="Detailed product description..."
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold-500 focus:border-transparent"
                        />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Category*</label>
                            <select
                                name="categoryId"
                                required
                                value={formData.categoryId}
                                onChange={handleChange}
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold-500 focus:border-transparent"
                            >
                                <option value="">Select Category</option>
                                {categories.map(cat => (
                                    <option key={cat.id} value={cat.id}>{cat.name}</option>
                                ))}
                            </select>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Gender*</label>
                            <select
                                name="gender"
                                required
                                value={formData.gender}
                                onChange={handleChange}
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold-500 focus:border-transparent"
                            >
                                <option value="Men">Men</option>
                                <option value="Women">Women</option>
                                <option value="Unisex">Unisex</option>
                            </select>
                        </div>
                    </div>

                    {/* Variants Section */}
                    <div className="mb-6">
                        <div className="flex justify-between items-center mb-4">
                            <label className="block text-sm font-medium text-gray-700">
                                Product Variants (Size & Color)*
                            </label>
                            <button
                                type="button"
                                onClick={addVariant}
                                className="px-4 py-2 bg-gold-500 text-white rounded-lg hover:bg-gold-600 transition-colors text-sm"
                            >
                                + Add Variant
                            </button>
                        </div>

                        <div className="space-y-4">
                            {variants.map((variant, index) => (
                                <div key={index} className="p-4 border border-gray-300 rounded-lg bg-gray-50">
                                    <div className="flex justify-between items-center mb-3">
                                        <h4 className="font-medium text-gray-700">Variant {index + 1}</h4>
                                        {variants.length > 1 && (
                                            <button
                                                type="button"
                                                onClick={() => removeVariant(index)}
                                                className="text-red-600 hover:text-red-800 text-sm"
                                            >
                                                Remove
                                            </button>
                                        )}
                                    </div>
                                    
                                    <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                                        <div>
                                            <label className="block text-xs font-medium text-gray-600 mb-1">Size*</label>
                                            <select
                                                value={variant.size}
                                                onChange={(e) => updateVariant(index, 'size', e.target.value)}
                                                className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-gold-500"
                                            >
                                                <option value="XS">XS</option>
                                                <option value="S">S</option>
                                                <option value="M">M</option>
                                                <option value="L">L</option>
                                                <option value="XL">XL</option>
                                                <option value="XXL">XXL</option>
                                                <option value="6">6</option>
                                                <option value="7">7</option>
                                                <option value="8">8</option>
                                                <option value="9">9</option>
                                                <option value="10">10</option>
                                                <option value="11">11</option>
                                                <option value="12">12</option>
                                            </select>
                                        </div>

                                        <div>
                                            <label className="block text-xs font-medium text-gray-600 mb-1">Color*</label>
                                            <input
                                                type="text"
                                                value={variant.color}
                                                onChange={(e) => updateVariant(index, 'color', e.target.value)}
                                                placeholder="Black"
                                                className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-gold-500"
                                            />
                                        </div>

                                        <div>
                                            <label className="block text-xs font-medium text-gray-600 mb-1">Color Hex</label>
                                            <input
                                                type="color"
                                                value={variant.colorHex}
                                                onChange={(e) => updateVariant(index, 'colorHex', e.target.value)}
                                                className="w-full h-10 border border-gray-300 rounded-md cursor-pointer"
                                            />
                                        </div>

                                        <div>
                                            <label className="block text-xs font-medium text-gray-600 mb-1">Stock*</label>
                                            <input
                                                type="number"
                                                value={variant.stockQuantity}
                                                onChange={(e) => updateVariant(index, 'stockQuantity', parseInt(e.target.value) || 0)}
                                                min="0"
                                                placeholder="0"
                                                className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-gold-500"
                                            />
                                        </div>

                                        <div>
                                            <label className="block text-xs font-medium text-gray-600 mb-1">Price +/-</label>
                                            <input
                                                type="number"
                                                value={variant.priceAdjustment}
                                                onChange={(e) => updateVariant(index, 'priceAdjustment', parseFloat(e.target.value) || 0)}
                                                step="0.01"
                                                placeholder="0.00"
                                                className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-gold-500"
                                            />
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <p className="mt-2 text-sm text-gray-500">
                            Add different size and color combinations. Total stock: {variants.reduce((sum, v) => sum + v.stockQuantity, 0)}
                        </p>
                    </div>

                    <div className="mb-8">
                        <label className="flex items-center">
                            <input
                                type="checkbox"
                                name="isFeatured"
                                checked={formData.isFeatured}
                                onChange={handleChange}
                                className="w-4 h-4 text-gold-600 border-gray-300 rounded focus:ring-gold-500"
                            />
                            <span className="ml-2 text-sm text-gray-700">Feature this product on homepage</span>
                        </label>
                    </div>

                    {/* Actions */}
                    <div className="flex gap-4">
                        <button
                            type="submit"
                            disabled={loading}
                            className="px-8 py-3 bg-gold-600 text-white font-medium hover:bg-gold-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {loading ? 'Saving...' : (isEdit ? 'Update Product' : 'Create Product')}
                        </button>
                        <button
                            type="button"
                            onClick={() => navigate('/admin/products')}
                            className="px-8 py-3 border-2 border-gray-300 text-gray-700 font-medium hover:bg-gray-50 transition-colors"
                        >
                            Cancel
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default AdminProductForm;
