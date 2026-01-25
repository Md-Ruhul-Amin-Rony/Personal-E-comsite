import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';
import ImageUpload from '@/components/ImageUpload';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

interface Category {
    id: number;
    name: string;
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
                categoryId: product.categoryId.toString(),
                gender: product.gender || 'Unisex',
                imageUrl: product.images?.[0]?.imageUrl || '',
                imagePublicId: '',
                isFeatured: product.isFeatured,
                stock: totalStock.toString()
            });
        } catch (error) {
            console.error('Error fetching product:', error);
        }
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
                initialStock: parseInt(formData.stock) || 0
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

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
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

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Stock Quantity*
                            </label>
                            <input
                                type="number"
                                name="stock"
                                required
                                value={formData.stock}
                                onChange={handleChange}
                                placeholder="Enter stock quantity"
                                min="0"
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold-500 focus:border-transparent"
                                title="Enter the stock quantity for this product"
                            />
                        </div>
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
