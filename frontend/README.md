# E-Commerce Frontend (React + TypeScript)

Modern, responsive e-commerce frontend built with React, TypeScript, Vite, and Tailwind CSS.

## 🚀 Features

- **Modern UI/UX**: Responsive design with Tailwind CSS
- **State Management**: Redux Toolkit for global state
- **Product Browsing**: Search, filter, and sort products
- **Shopping Cart**: Real-time cart management
- **Checkout**: Integrated Stripe payment processing
- **Authentication**: JWT-based user authentication
- **TypeScript**: Full type safety throughout the application

## 📋 Prerequisites

- Node.js 18+ and npm/yarn
- Running backend API (see backend README)

## 🛠️ Installation & Setup

### 1. Navigate to frontend directory

```bash
cd frontend
```

### 2. Install dependencies

```bash
npm install
# or
yarn install
```

### 3. Configure Environment Variables

Create a `.env` file in the frontend directory:

```env
VITE_API_URL=http://localhost:5000/api
VITE_STRIPE_PUBLISHABLE_KEY=pk_test_your_publishable_key
```

### 4. Run Development Server

```bash
npm run dev
# or
yarn dev
```

The application will be available at `http://localhost:5173`

### 5. Build for Production

```bash
npm run build
# or
yarn build
```

The build output will be in the `dist` directory.

## 📁 Project Structure

```
frontend/
├── src/
│   ├── components/         # Reusable components
│   │   ├── Header.tsx
│   │   ├── Footer.tsx
│   │   ├── ProductCard.tsx
│   │   ├── Loading.tsx
│   │   └── PrivateRoute.tsx
│   ├── pages/             # Page components
│   │   ├── HomePage.tsx
│   │   ├── ProductListPage.tsx
│   │   ├── ProductDetailPage.tsx
│   │   ├── CartPage.tsx
│   │   ├── CheckoutPage.tsx
│   │   ├── LoginPage.tsx
│   │   └── RegisterPage.tsx
│   ├── store/             # Redux store
│   │   ├── index.ts
│   │   ├── hooks.ts
│   │   └── slices/
│   │       ├── authSlice.ts
│   │       ├── cartSlice.ts
│   │       └── productSlice.ts
│   ├── services/          # API services
│   │   ├── authService.ts
│   │   ├── productService.ts
│   │   ├── cartService.ts
│   │   └── orderService.ts
│   ├── types/             # TypeScript types
│   │   └── index.ts
│   ├── lib/               # Utilities
│   │   └── axios.ts
│   ├── App.tsx            # Main app component
│   ├── main.tsx           # Entry point
│   └── index.css          # Global styles
├── public/                # Static assets
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
└── tailwind.config.js
```

## 🎨 Key Technologies

- **React 18**: UI library
- **TypeScript**: Type safety
- **Vite**: Fast build tool and dev server
- **Tailwind CSS**: Utility-first CSS framework
- **Redux Toolkit**: State management
- **React Router**: Client-side routing
- **Axios**: HTTP client
- **React Hook Form**: Form handling
- **Zod**: Schema validation
- **Stripe**: Payment processing

## 🧩 Main Components

### Header
- Navigation menu
- Search bar
- Cart icon with item count
- User authentication status

### ProductCard
- Product image with hover effects
- Price display with discounts
- Rating stars
- Available sizes preview

### ProductDetail
- Image gallery
- Size and color selection
- Stock availability
- Add to cart functionality

### Cart
- Item list with quantities
- Price calculations
- Update/remove items
- Proceed to checkout

### Checkout
- Shipping address form
- Payment method selection
- Stripe card payment
- Cash on Delivery option
- Order summary

## 🔐 Authentication Flow

1. User registers or logs in
2. JWT token stored in localStorage
3. Token automatically attached to API requests
4. Protected routes redirect to login if unauthenticated
5. Token refresh on expiration

## 🛒 Shopping Flow

1. Browse products (homepage or product list)
2. View product details
3. Select size and color
4. Add to cart
5. Review cart
6. Proceed to checkout
7. Enter shipping details
8. Select payment method
9. Complete payment
10. Order confirmation

## 📱 Responsive Design

The application is fully responsive and optimized for:
- Desktop (1920px+)
- Laptop (1024px - 1919px)
- Tablet (768px - 1023px)
- Mobile (320px - 767px)

## 🎯 State Management

### Auth Slice
- User authentication state
- Login/register/logout actions
- JWT token management

### Cart Slice
- Shopping cart state
- Add/update/remove items
- Cart synchronization with backend

### Product Slice
- Product listings
- Featured/best sellers
- Current product details
- Filters and pagination

## 🧪 Testing

```bash
# Run tests (when implemented)
npm run test
```

## 📦 Deployment

### Vercel / Netlify

1. Connect your Git repository
2. Configure build settings:
   - Build command: `npm run build`
   - Output directory: `dist`
3. Add environment variables
4. Deploy

### Manual Deployment

```bash
# Build the application
npm run build

# Serve the dist folder using any static server
npx serve dist
```

### Docker

```dockerfile
FROM node:18-alpine as build
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

## 🔧 Configuration

### Tailwind CSS Customization

Edit `tailwind.config.js` to customize:
- Colors
- Fonts
- Spacing
- Breakpoints

### API Configuration

Update `src/lib/axios.ts` for:
- Base URL
- Request/response interceptors
- Error handling

## 🐛 Common Issues

### CORS Errors
Ensure the backend API has the correct CORS policy configured to allow requests from your frontend URL.

### Stripe Errors
Verify that:
1. Stripe publishable key is correct
2. Backend has the matching secret key
3. Webhook is configured in Stripe dashboard

### Build Errors
Clear node_modules and reinstall:
```bash
rm -rf node_modules
npm install
```

## 📝 Best Practices

- Use TypeScript strictly (no `any` types)
- Follow React Hooks best practices
- Implement error boundaries
- Add loading states
- Handle edge cases
- Optimize images
- Lazy load components
- Use memo for expensive computations

## 🔮 Future Enhancements

- [ ] Wishlist functionality
- [ ] Product reviews and ratings
- [ ] Order tracking
- [ ] Email notifications
- [ ] Social media sharing
- [ ] Product comparison
- [ ] Advanced search filters
- [ ] User profile management
- [ ] Address book
- [ ] Order history with reorder

## 📝 License

This project is proprietary and confidential.

## 👥 Support

For issues or questions, contact the development team.
