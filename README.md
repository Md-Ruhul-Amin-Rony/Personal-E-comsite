# Fashion E-Commerce Platform

A production-ready, full-stack e-commerce application for selling shoes and clothing, built with modern technologies and best practices.

## 🏗️ Architecture

### Backend
- **Framework**: ASP.NET Core 8 Web API
- **Database**: Entity Framework Core with SQL Server/PostgreSQL
- **Authentication**: ASP.NET Identity + JWT tokens
- **Payments**: Stripe + Cash on Delivery
- **Architecture**: Clean Architecture with Repository pattern

### Frontend
- **Framework**: React 18 + TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **State**: Redux Toolkit
- **Routing**: React Router v6

## ✨ Key Features

### Customer Features
- ✅ Product browsing with advanced filters (category, gender, price, size, color)
- ✅ Product search and sorting
- ✅ Detailed product pages with image galleries
- ✅ Size and color variant selection with real-time stock checking
- ✅ Shopping cart with persistent state
- ✅ Secure checkout with Stripe payment
- ✅ Cash on Delivery option
- ✅ User authentication and registration
- ✅ Order history and tracking
- ✅ Responsive design for all devices

### Admin Features (Backend Ready)
- ✅ Product CRUD operations
- ✅ Category management
- ✅ Inventory management (stock tracking per variant)
- ✅ Order management (status updates)
- ✅ Coupon/discount management
- ✅ Role-based access control

### Technical Features
- ✅ JWT-based authentication
- ✅ Role-based authorization (Admin, Customer)
- ✅ Stock management at variant level (size + color)
- ✅ Payment processing with Stripe webhooks
- ✅ Email notifications (infrastructure ready)
- ✅ Image upload capability (Azure Blob Storage ready)
- ✅ API documentation with Swagger
- ✅ Input validation on both client and server
- ✅ Error handling and logging
- ✅ CORS configuration
- ✅ Rate limiting ready

## 📋 Prerequisites

- .NET 8 SDK
- Node.js 18+
- SQL Server or PostgreSQL
- Stripe account (for payments)
- (Optional) Azure Storage account (for image hosting)

## 🚀 Quick Start

### 1. Clone the Repository

```bash
git clone <repository-url>
cd EComSite
```

### 2. Backend Setup

```bash
cd backend/EComAPI

# Install dependencies
dotnet restore

# Update database connection string in appsettings.json
# Configure JWT secret and Stripe keys

# Run migrations
dotnet ef database update

# Start the API
dotnet run
```

The API will be available at `https://localhost:5001`
Swagger documentation: `https://localhost:5001/swagger`

### 3. Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Configure environment variables in .env
# VITE_API_URL=http://localhost:5000/api
# VITE_STRIPE_PUBLISHABLE_KEY=pk_test_...

# Start development server
npm run dev
```

The frontend will be available at `http://localhost:5173`

### 4. Default Admin Login

- Email: `admin@ecommerce.com`
- Password: `Admin@123!`

**⚠️ Change this immediately in production!**

## 📁 Project Structure

```
EComSite/
├── backend/
│   └── EComAPI/
│       ├── Controllers/      # API endpoints
│       ├── Models/          # Domain entities
│       ├── DTOs/            # Data transfer objects
│       ├── Services/        # Business logic
│       ├── Data/            # Database context & migrations
│       └── Program.cs       # App configuration
├── frontend/
│   ├── src/
│   │   ├── components/      # Reusable UI components
│   │   ├── pages/          # Page components
│   │   ├── store/          # Redux store & slices
│   │   ├── services/       # API clients
│   │   ├── types/          # TypeScript types
│   │   └── lib/            # Utilities
│   ├── public/             # Static assets
│   └── index.html          # Entry HTML
└── README.md               # This file
```

## 🗃️ Database Schema

### Core Tables
- **Users** - Customer accounts (ASP.NET Identity)
- **Products** - Product catalog
- **ProductVariants** - Size/color combinations with individual stock
- **ProductImages** - Product image gallery
- **Categories** - Hierarchical categories
- **Orders** - Customer orders
- **OrderItems** - Order line items
- **Payments** - Payment records (Stripe + COD)
- **Carts** - Shopping carts
- **CartItems** - Cart line items
- **Coupons** - Discount codes
- **Reviews** - Product reviews
- **Addresses** - Shipping addresses

## 🔌 API Documentation

### Base URL
Development: `http://localhost:5000/api`

### Authentication
All authenticated endpoints require JWT token in header:
```
Authorization: Bearer <token>
```

### Main Endpoints

#### Products
```http
GET    /api/products              # List products with filters
GET    /api/products/{id}         # Get product details
GET    /api/products/featured     # Featured products
POST   /api/products              # Create (Admin)
PUT    /api/products/{id}         # Update (Admin)
DELETE /api/products/{id}         # Delete (Admin)
```

#### Cart
```http
GET    /api/cart                  # Get user's cart
POST   /api/cart/items            # Add to cart
PUT    /api/cart/items            # Update quantity
DELETE /api/cart/items/{id}       # Remove item
```

#### Orders
```http
POST   /api/orders                # Create order
GET    /api/orders                # User's orders
GET    /api/orders/{id}           # Order details
POST   /api/orders/{id}/cancel    # Cancel order
```

#### Payments
```http
POST   /api/payments/create-payment-intent    # Stripe payment
POST   /api/payments/{id}/cash-on-delivery    # COD processing
POST   /api/payments/stripe-webhook           # Stripe webhooks
```

Full API documentation available at `/swagger` when running the backend.

## 🔐 Security

- ✅ JWT authentication with token expiration
- ✅ Password hashing (Identity framework)
- ✅ Role-based authorization
- ✅ HTTPS enforcement
- ✅ CORS protection
- ✅ SQL injection prevention (EF Core)
- ✅ XSS protection (React escaping)
- ✅ Input validation (server + client)

## 💳 Payment Processing

### Stripe Integration
1. Create Stripe account at stripe.com
2. Get API keys (publishable and secret)
3. Configure webhook endpoint for payment confirmation
4. Test with Stripe test cards

### Cash on Delivery
- Order confirmed immediately
- Payment marked as "Pending"
- Collected upon delivery

## 🎨 UI/UX Features

- Clean, modern design
- Mobile-first responsive layout
- Product image zoom and gallery
- Real-time stock availability
- Loading states and error handling
- Toast notifications
- Form validation feedback
- Skeleton loaders
- Smooth transitions

## 📦 Deployment

### Backend (Azure App Service)
```bash
# Publish the app
dotnet publish -c Release -o ./publish

# Deploy to Azure (using Azure CLI)
az webapp deployment source config-zip --resource-group <group> --name <app-name> --src publish.zip
```

### Frontend (Vercel/Netlify)
```bash
# Build for production
npm run build

# Deploy (example with Vercel)
vercel --prod
```

### Docker
Both backend and frontend can be containerized. Example Dockerfiles included.

## 🧪 Testing

### Backend
```bash
cd backend/EComAPI
dotnet test
```

### Frontend
```bash
cd frontend
npm run test
```

## 🛠️ Development

### Adding a New Feature

1. **Backend**: Create model → Add to DbContext → Create migration → Implement service → Create controller
2. **Frontend**: Add types → Create API service → Add Redux slice → Create UI components

### Code Standards
- Follow Microsoft C# conventions for backend
- Follow Airbnb style guide for React/TypeScript
- Use meaningful variable names
- Add comments for complex logic
- Write unit tests

## 🔄 Git Workflow

```bash
# Feature branch
git checkout -b feature/your-feature-name

# Commit changes
git add .
git commit -m "feat: add product filtering"

# Push and create PR
git push origin feature/your-feature-name
```

## 📊 Performance Optimization

### Backend
- ✅ Database indexing on frequently queried fields
- ✅ Async/await for I/O operations
- ✅ Pagination for large datasets
- ✅ Caching strategy ready

### Frontend
- ✅ Code splitting with React.lazy
- ✅ Image optimization
- ✅ Lazy loading
- ✅ Redux selectors for derived state
- ✅ Debouncing for search

## 🐛 Troubleshooting

### Backend Issues
- **Database connection fails**: Check connection string in appsettings.json
- **JWT errors**: Verify secret key matches in both apps
- **Stripe errors**: Confirm API keys are correct

### Frontend Issues
- **CORS errors**: Ensure backend allows frontend origin
- **API not connecting**: Check VITE_API_URL in .env
- **Build fails**: Delete node_modules and reinstall

## 📝 Future Enhancements

### Phase 2
- [ ] Admin dashboard UI
- [ ] Advanced product search (Elasticsearch)
- [ ] Wishlist functionality
- [ ] Product comparison
- [ ] Email notifications
- [ ] SMS notifications
- [ ] Social login (Google, Facebook)
- [ ] Product recommendations
- [ ] Review system with images

### Phase 3
- [ ] Multi-currency support
- [ ] Internationalization (i18n)
- [ ] Advanced analytics dashboard
- [ ] Inventory forecasting
- [ ] Automated marketing campaigns
- [ ] Loyalty program
- [ ] Gift cards
- [ ] Subscription products

## 📚 Documentation

- [Backend README](./backend/README.md)
- [Frontend README](./frontend/README.md)
- [API Documentation](http://localhost:5001/swagger) (when running)

## 📄 License

This project is proprietary and confidential. All rights reserved.

## 👥 Team

- **Architecture**: Principal Software Architect
- **Backend**: Senior .NET Developer
- **Frontend**: Senior React Developer
- **DevOps**: DevOps Engineer

## 💬 Support

For technical support or questions:
- Create an issue in the repository
- Contact the development team
- Check the documentation

---

**Built with ❤️ using modern technologies and best practices**
