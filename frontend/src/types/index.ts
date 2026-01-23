export interface User {
    id: string;
    email: string;
    firstName: string;
    lastName: string;
    roles: string[];
}

export interface AuthResponse {
    token: string;
    expiration: string;
    user: User;
}

export interface LoginRequest {
    email: string;
    password: string;
}

export interface RegisterRequest {
    email: string;
    password: string;
    firstName: string;
    lastName: string;
}

export interface Product {
    id: number;
    name: string;
    description: string;
    slug: string;
    brand: string;
    gender: string;
    material: string;
    basePrice: number;
    discountedPrice?: number;
    categoryId: number;
    categoryName: string;
    isActive: boolean;
    isFeatured: boolean;
    isBestSeller: boolean;
    images: ProductImage[];
    variants: ProductVariant[];
    averageRating: number;
    reviewCount: number;
}

export interface ProductImage {
    id: number;
    imageUrl: string;
    altText: string;
    displayOrder: number;
    isPrimary: boolean;
}

export interface ProductVariant {
    id: number;
    productId: number;
    size: string;
    color: string;
    colorHex: string;
    stockQuantity: number;
    sku: string;
    priceAdjustment?: number;
    isActive: boolean;
}

export interface Category {
    id: number;
    name: string;
    description?: string;
    slug: string;
    imageUrl?: string;
    parentCategoryId?: number;
    isActive: boolean;
    displayOrder: number;
}

export interface Cart {
    id: number;
    userId: string;
    items: CartItem[];
    subTotal: number;
    totalItems: number;
}

export interface CartItem {
    id: number;
    productId: number;
    productVariantId: number;
    productName: string;
    productSlug: string;
    imageUrl: string;
    size: string;
    color: string;
    price: number;
    quantity: number;
    stockAvailable: number;
    itemTotal: number;
}

export interface AddToCartRequest {
    productId: number;
    productVariantId: number;
    quantity: number;
}

export interface UpdateCartItemRequest {
    cartItemId: number;
    quantity: number;
}

export interface Order {
    id: number;
    orderNumber: string;
    userId: string;
    subTotal: number;
    shippingCost: number;
    tax: number;
    discount: number;
    totalAmount: number;
    orderStatus: string;
    paymentMethod: string;
    paymentStatus: string;
    shippingAddress: ShippingAddress;
    orderItems: OrderItem[];
    // Legacy flat fields (for backwards compatibility)
    items?: OrderItem[];
    shippingName?: string;
    shippingEmail?: string;
    shippingPhone?: string;
    shippingAddressLine1?: string;
    shippingAddressLine2?: string;
    shippingCity?: string;
    shippingState?: string;
    shippingZipCode?: string;
    shippingCountry?: string;
    createdAt: string;
    paidAt?: string;
    shippedAt?: string;
    deliveredAt?: string;
}

export interface OrderItem {
    id: number;
    productId: number;
    productVariantId: number;
    productName: string;
    size: string;
    color: string;
    price: number;
    quantity: number;
    totalPrice: number;
}

export interface ShippingAddress {
    fullName: string;
    email: string;
    phoneNumber: string;
    addressLine1: string;
    addressLine2?: string;
    city: string;
    state: string;
    zipCode: string;
    country: string;
}

export interface CreateOrderRequest {
    items: OrderItemRequest[];
    shippingAddress: ShippingAddress;
    paymentMethod: string;
    couponCode?: string;
    notes?: string;
}

export interface OrderItemRequest {
    productId: number;
    productVariantId: number;
    quantity: number;
}

export interface PaymentIntentResponse {
    clientSecret: string;
    paymentIntentId: string;
}

export interface ProductFilter {
    searchTerm?: string;
    categoryId?: number;
    gender?: string;
    minPrice?: number;
    maxPrice?: number;
    sizes?: string[];
    colors?: string[];
    sortBy?: string;
    page?: number;
    pageSize?: number;
}

export interface PagedResult<T> {
    items: T[];
    totalCount: number;
    pageNumber: number;
    pageSize: number;
    totalPages: number;
}
