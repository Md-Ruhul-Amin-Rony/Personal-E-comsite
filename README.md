# Fashion E-Commerce Platform

A production-ready, full-stack e-commerce application for selling shoes and clothing, built with modern technologies and best practices. Features a premium animated fashion character showcase and world-class responsive design.

## 🏗️ Architecture

### Backend
- **Framework**: ASP.NET Core 8 Web API
- **Database**: SQL Server LocalDB (Development) / SQL Server (Production)
- **Authentication**: ASP.NET Identity + JWT tokens
- **Payments**: Stripe + Cash on Delivery
- **Email**: Gmail SMTP (configured)
- **Image Storage**: Cloudinary
- **Architecture**: Clean Architecture with Repository pattern

### Frontend
- **Framework**: React 18.2 + TypeScript 5.3
- **Build Tool**: Vite 5.0
- **Styling**: Tailwind CSS 3.4 with custom animations
- **State Management**: Redux Toolkit
- **Routing**: React Router v6
- **UI/UX**: Premium animations with CSS keyframes

## ✨ Key Features

### Customer Features
- ✅ Animated fashion character showcase with 3 premium outfits
  - Chic Spring Collection with designer accessories
  - Executive Business Attire with professional styling
  - Haute Couture Evening Gown with luxury details
- ✅ Smooth outfit transitions every 5 seconds synced with hero slides
- ✅ Product browsing with advanced filters (category, gender, price, size, color)
- ✅ Product search and sorting
- ✅ Detailed product pages with image galleries
- ✅ Size and color variant selection with real-time stock checking
- ✅ Shopping cart with persistent state
- ✅ Secure checkout with Stripe payment
- ✅ Cash on Delivery option
- ✅ User authentication and registration
- ✅ Order history and tracking
- ✅ Fully responsive design (mobile, tablet, desktop)
- ✅ Email notifications for order confirmations

### Admin Features (Backend Ready)
- ✅ Product CRUD operations
- ✅ Category management
- ✅ Inventory management (stock tracking per variant)
- ✅ Order management (status updates)
- ✅ Coupon/discount management
- ✅ Role-based access control
- ✅ Image upload via Cloudinary

### Technical Features
- ✅ JWT-based authentication with secure token handling
- ✅ Role-based authorization (Admin, Customer)
- ✅ Stock management at variant level (size + color)
- ✅ Payment processing with Stripe webhooks
- ✅ Email notifications via Gmail SMTP
- ✅ Image upload and management via Cloudinary
- ✅ API documentation with Swagger
- ✅ Input validation on both client and server
- ✅ Error handling and logging
- ✅ CORS configuration
- ✅ Premium CSS animations (float, swing, pulse, ping)
- ✅ Responsive breakpoints (sm: 640px, md: 768px, lg: 1024px, xl: 1280px)

## 📋 Prerequisites

- .NET 8 SDK
- Node.js 18+
- SQL Server LocalDB (Development) or SQL Server (Production)
- Stripe account (for payments)
- Cloudinary account (for image hosting)
- Gmail account with App Password (for email notifications)

## 🛠️ Technology Stack

### Backend Stack
| Technology | Version | Purpose |
|------------|---------|---------|
| ASP.NET Core | 8.0 | Web API Framework |
| Entity Framework Core | 8.0 | ORM & Database Management |
| SQL Server | LocalDB/2022 | Database |
| ASP.NET Identity | 8.0 | Authentication & Authorization |
| JWT Bearer | Latest | Token-based authentication |
| Stripe.net | Latest | Payment processing |
| Cloudinary | Latest | Cloud image storage |
| MailKit | Latest | Email sending (SMTP) |
| Swagger/OpenAPI | Latest | API documentation |

### Frontend Stack
| Technology | Version | Purpose |
|------------|---------|---------|
| React | 18.2 | UI Framework |
| TypeScript | 5.3 | Type-safe JavaScript |
| Vite | 5.0 | Build tool & dev server |
| Tailwind CSS | 3.4 | Utility-first CSS |
| Redux Toolkit | Latest | State management |
| React Router | 6.x | Client-side routing |
| Axios | Latest | HTTP client |
| React Hook Form | Latest | Form handling |
| React Toastify | Latest | Notifications |

### Development Tools
| Tool | Purpose |
|------|---------|
| VS Code | Code editor |
| Postman | API testing |
| Git | Version control |
| npm | Package management |
| dotnet CLI | .NET tooling |

### Cloud Services
| Service | Purpose |
|---------|---------|
| Cloudinary | Image hosting & optimization |
| Gmail SMTP | Email delivery |
| Stripe | Payment processing |
| Azure/Vercel | Hosting (optional) |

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

# Update appsettings.json with your configuration:
# - ConnectionStrings:DefaultConnection (SQL Server LocalDB)
# - EmailSettings (Gmail SMTP with App Password)
# - CloudinarySettings (Cloud name, API key, API secret)
# - StripeSettings (Secret key, Publishable key, Webhook secret)
# - JwtSettings (Secret key, Issuer, Audience)

# Run migrations
dotnet ef database update

# Start the API (runs on port 5000)
dotnet run
```

The API will be available at `http://localhost:5000`
Swagger documentation: `http://localhost:5000/swagger`

### 3. Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Configure environment variables in .env:
# VITE_API_URL=http://localhost:5000/api
# VITE_STRIPE_PUBLISHABLE_KEY=pk_test_...

# Start development server (runs on port 5173 or 5174 if 5173 is in use)
npm run dev
```

The frontend will be available at `http://localhost:5173` or `http://localhost:5174`

### 4. Deployed Version of this application 
# Deployment Summary
# Frontend: https://personal-e-comsite.vercel.app
# Backend: https://ecommerce-api-953o.onrender.com
# API Docs: https://ecommerce-api-953o.onrender.com/swagger
# Database: Neon PostgreSQL
# Total Cost: $0/month 🎉



**⚠️ Change this immediately in production!**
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

#### Authentication
```http
POST   /api/auth/register         # Create new account
POST   /api/auth/login            # Login and get JWT token
POST   /api/auth/refresh          # Refresh expired token
GET    /api/auth/user             # Get current user info
```

#### Products
```http
GET    /api/products              # List products with filters
GET    /api/products/{id}         # Get product details
GET    /api/products/featured     # Featured products (limit 8)
GET    /api/products/bestsellers  # Best selling products (limit 8)
POST   /api/products              # Create (Admin)
PUT    /api/products/{id}         # Update (Admin)
DELETE /api/products/{id}         # Delete (Admin)
POST   /api/products/upload-image # Upload product image (Cloudinary)
```

#### Cart
```http
GET    /api/cart                  # Get user's cart
POST   /api/cart/items            # Add to cart
PUT    /api/cart/items            # Update quantity
DELETE /api/cart/items/{id}       # Remove item
DELETE /api/cart                  # Clear cart
```

#### Orders
```http
POST   /api/orders                # Create order (sends email)
GET    /api/orders                # User's orders
GET    /api/orders/{id}           # Order details
POST   /api/orders/{id}/cancel    # Cancel order
PUT    /api/orders/{id}/status    # Update status (Admin)
```

#### Payments
```http
POST   /api/payments/create-payment-intent    # Stripe payment intent
POST   /api/payments/{id}/cash-on-delivery    # COD processing
POST   /api/payments/stripe-webhook           # Stripe webhooks
GET    /api/payments/{id}                     # Payment details
```

Full API documentation available at `/swagger` when running the backend.

## 🔐 Security

- ✅ JWT authentication with token expiration (configurable)
- ✅ Password hashing with ASP.NET Identity (PBKDF2)
- ✅ Role-based authorization (Admin, Customer roles)
- ✅ CORS protection with configurable origins
- ✅ SQL injection prevention (EF Core parameterized queries)
- ✅ XSS protection (React automatic escaping)
- ✅ Input validation (Data Annotations + Fluent Validation)
- ✅ Secure password requirements (uppercase, lowercase, digit, special char)
- ✅ Email verification (infrastructure ready)
- ✅ Rate limiting ready for production

## 💳 Payment Processing

### Stripe Integration
1. Create Stripe account at stripe.com
2. Get API keys (publishable and secret) from dashboard
3. Configure webhook endpoint for payment confirmation: `http://localhost:5000/api/payments/stripe-webhook`
4. Test with Stripe test cards:
   - Success: 4242 4242 4242 4242
   - Declined: 4000 0000 0000 0002

### Cash on Delivery
- Order confirmed immediately
- Payment marked as "Pending"
- Email notification sent to customer
- Collected upon delivery

## 📧 Email Configuration

### Gmail SMTP Setup
1. Enable 2-factor authentication on your Gmail account
2. Generate an App Password:
   - Go to Google Account → Security → 2-Step Verification → App passwords
   - Select "Mail" and "Other" (custom name)
   - Copy the 16-character password
3. Update `appsettings.json`:
```json
"EmailSettings": {
  "SmtpHost": "smtp.gmail.com",
  "SmtpPort": 587,
  "SenderEmail": "your-email@gmail.com",
  "SenderName": "Fashion Store",
  "Username": "your-email@gmail.com",
  "Password": "your-16-char-app-password"
}
```

### Email Templates
- Order confirmation with order details
- Order status updates
- Shipping notifications (ready)
- Password reset (infrastructure ready)

## 🖼️ Image Management

### Cloudinary Setup
1. Create account at cloudinary.com
2. Get credentials from dashboard:
   - Cloud Name
   - API Key
   - API Secret
3. Update `appsettings.json`:
```json
"CloudinarySettings": {
  "CloudName": "your-cloud-name",
  "ApiKey": "your-api-key",
  "ApiSecret": "your-api-secret"
}
```

### Image Features
- Automatic image optimization
- Responsive image delivery
- Thumbnail generation
- Secure upload with validation
- Multiple images per product

## 🎨 UI/UX Features

### Premium Fashion Character
- 3 fully animated haute couture outfits
- Smooth transitions with opacity, scale, and blur effects
- Float and swing animations for realistic movement
- Fabric textures and designer branding (VOGUE, LUX, CHANEL)
- Crystal embellishments and magical sparkles
- Synced with hero slide carousel (5-second intervals)

### Responsive Design
- **Mobile First**: Optimized for 320px and up
- **Breakpoints**:
  - sm: 640px (tablets)
  - md: 768px (small laptops)
  - lg: 1024px (desktops)
  - xl: 1280px (large screens)
- **Typography**: Responsive font sizes (text-4xl sm:text-5xl md:text-6xl lg:text-8xl)
- **Grids**: Adaptive layouts (grid-cols-1 md:grid-cols-2 lg:grid-cols-4)
- **Navigation**: Mobile hamburger menu with smooth animations
- **Images**: Responsive sizing and lazy loading
- **Touch Optimized**: Large touch targets for mobile devices

### Design System
- Clean, modern aesthetic
- Product image zoom and gallery navigation
- Real-time stock availability indicators
- Loading states with skeleton loaders
- Toast notifications for user feedback
- Form validation with inline error messages
- Smooth transitions and animations
- Consistent spacing and typography
- Accessible color contrast ratios

## 📦 Deployment

### 🆓 **FREE Deployment Guide**
👉 **[Complete Free Deployment Guide](./DEPLOYMENT_FREE.md)** - Deploy for $0/month using Vercel + Render + Neon PostgreSQL

### Environment Configuration

#### Backend (appsettings.json)
```json
{
  "ConnectionStrings": {
    "DefaultConnection": "Server=(localdb)\\mssqllocaldb;Database=ECommerceDB;Trusted_Connection=true;MultipleActiveResultSets=true"
  },
  "JwtSettings": {
    "SecretKey": "your-secret-key-min-32-characters-long",
    "Issuer": "ECommerceAPI",
    "Audience": "ECommerceClient",
    "ExpiryMinutes": 60
  },
  "EmailSettings": {
    "SmtpHost": "smtp.gmail.com",
    "SmtpPort": 587,
    "SenderEmail": "your-email@gmail.com",
    "SenderName": "Fashion Store",
    "Username": "your-email@gmail.com",
    "Password": "your-16-char-app-password"
  },
  "CloudinarySettings": {
    "CloudName": "your-cloud-name",
    "ApiKey": "your-api-key",
    "ApiSecret": "your-api-secret"
  },
  "StripeSettings": {
    "SecretKey": "sk_test_...",
    "PublishableKey": "pk_test_...",
    "WebhookSecret": "whsec_..."
  }
}
```

#### Frontend (.env)
```bash
VITE_API_URL=http://localhost:5000/api
VITE_STRIPE_PUBLISHABLE_KEY=pk_test_...
```

### Backend Deployment (Azure App Service)

```bash
# Login to Azure
az login

# Create resource group
az group create --name ecommerce-rg --location eastus

# Create App Service plan
az appservice plan create --name ecommerce-plan --resource-group ecommerce-rg --sku B1

# Create web app
az webapp create --name your-ecommerce-api --resource-group ecommerce-rg --plan ecommerce-plan --runtime "DOTNET|8.0"

# Configure connection string
az webapp config connection-string set --name your-ecommerce-api --resource-group ecommerce-rg --connection-string-type SQLServer --settings DefaultConnection="your-production-db-connection-string"

# Configure app settings
az webapp config appsettings set --name your-ecommerce-api --resource-group ecommerce-rg --settings \
  JwtSettings__SecretKey="your-secret-key" \
  EmailSettings__Password="your-app-password" \
  CloudinarySettings__ApiSecret="your-api-secret" \
  StripeSettings__SecretKey="your-stripe-secret"

# Publish and deploy
dotnet publish -c Release -o ./publish
cd publish
zip -r ../publish.zip .
az webapp deployment source config-zip --resource-group ecommerce-rg --name your-ecommerce-api --src ../publish.zip
```

### Frontend Deployment (Vercel)

```bash
# Install Vercel CLI
npm i -g vercel

# Build for production
cd frontend
npm run build

# Deploy to Vercel
vercel --prod

# Configure environment variables in Vercel dashboard:
# - VITE_API_URL (your Azure API URL)
# - VITE_STRIPE_PUBLISHABLE_KEY
```

### Frontend Deployment (Netlify)

```bash
# Install Netlify CLI
npm i -g netlify-cli

# Build for production
cd frontend
npm run build

# Deploy to Netlify
netlify deploy --prod --dir=dist

# Configure environment variables in Netlify dashboard
```

### Database Migration (Production)

```bash
# Update connection string to production database
# Run migrations
dotnet ef database update --project backend/EComAPI

# Or use SQL scripts
dotnet ef migrations script --output migration.sql --project backend/EComAPI
# Execute migration.sql on production database
```

### Docker Deployment

#### Backend Dockerfile
```dockerfile
FROM mcr.microsoft.com/dotnet/aspnet:8.0 AS base
WORKDIR /app
EXPOSE 80

FROM mcr.microsoft.com/dotnet/sdk:8.0 AS build
WORKDIR /src
COPY ["EComAPI/EComAPI.csproj", "EComAPI/"]
RUN dotnet restore "EComAPI/EComAPI.csproj"
COPY . .
WORKDIR "/src/EComAPI"
RUN dotnet build "EComAPI.csproj" -c Release -o /app/build

FROM build AS publish
RUN dotnet publish "EComAPI.csproj" -c Release -o /app/publish

FROM base AS final
WORKDIR /app
COPY --from=publish /app/publish .
ENTRYPOINT ["dotnet", "EComAPI.dll"]
```

#### Frontend Dockerfile
```dockerfile
FROM node:18-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

#### Docker Compose
```yaml
version: '3.8'
services:
  backend:
    build:
      context: ./backend
      dockerfile: Dockerfile
    ports:
      - "5000:80"
    environment:
      - ConnectionStrings__DefaultConnection=Server=db;Database=ECommerceDB;User=sa;Password=YourPassword123!
    depends_on:
      - db
  
  frontend:
    build:
      context: ./frontend
      dockerfile: Dockerfile
    ports:
      - "80:80"
    environment:
      - VITE_API_URL=http://localhost:5000/api
  
  db:
    image: mcr.microsoft.com/mssql/server:2022-latest
    environment:
      - ACCEPT_EULA=Y
      - SA_PASSWORD=YourPassword123!
    ports:
      - "1433:1433"
    volumes:
      - sqldata:/var/opt/mssql

volumes:
  sqldata:
```

### Production Checklist

- [ ] Update all secrets and API keys
- [ ] Configure HTTPS/SSL certificates
- [ ] Set up database backups
- [ ] Configure CDN for static assets
- [ ] Enable application logging
- [ ] Set up monitoring (Application Insights, etc.)
- [ ] Configure auto-scaling
- [ ] Test payment webhooks with production URLs
- [ ] Update CORS origins to production domains
- [ ] Enable rate limiting
- [ ] Set up CI/CD pipeline
- [ ] Configure health check endpoints
- [ ] Update admin credentials
- [ ] Test email delivery
- [ ] Verify image uploads work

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

- [Backend README](./backend/README.md) - Backend setup and API details
- [Frontend README](./frontend/README.md) - Frontend setup and development
- [API Documentation](http://localhost:5000/swagger) - Interactive API docs (when running)
- [Configuration Guide](#-quick-start) - Complete setup instructions above

## 🔄 Recent Updates

### Version 2.0 (January 2026)
- ✅ **Premium Fashion Character**: Added animated fashion showcase with 3 haute couture outfits
- ✅ **Full Responsive Design**: Optimized for all devices from 320px mobile to 4K displays
- ✅ **Cloudinary Integration**: Implemented cloud-based image storage and management
- ✅ **Email System**: Configured Gmail SMTP for order confirmations and notifications
- ✅ **Enhanced UI/UX**: Premium animations with float, swing, pulse, and ping effects
- ✅ **Responsive Typography**: Fluid font sizes across all breakpoints
- ✅ **Mobile Optimization**: Touch-friendly interfaces with proper spacing
- ✅ **Performance**: Code splitting and lazy loading implemented
- ✅ **Cleanup**: Removed unused Azure Storage services

### Version 1.0 (Initial Release)
- Full e-commerce functionality
- Product catalog with variants
- Shopping cart and checkout
- Stripe and COD payment methods
- User authentication and authorization
- Admin backend APIs

## 🎯 Responsive Design Specifications

### Breakpoint Strategy
```css
/* Mobile First Approach */
Base (320px+):   Mobile phones
sm (640px+):     Large phones / Small tablets
md (768px+):     Tablets / Small laptops
lg (1024px+):    Laptops / Desktops
xl (1280px+):    Large desktops
2xl (1536px+):   Extra large screens
```

### Component Responsiveness
- **Hero Section**: h-[90vh] with responsive title (text-4xl → text-8xl)
- **Fashion Character**: 280px mobile → 400px desktop with smooth scaling
- **Grid Layouts**: Single column mobile → 2-4 columns desktop
- **Navigation**: Hamburger menu on mobile, full nav on desktop
- **Typography**: Fluid scaling with 5-6 breakpoint variants
- **Spacing**: Reduced padding on mobile (p-4 → p-8)
- **Images**: Responsive with aspect-ratio utilities

### Touch Optimization
- Minimum touch target: 44x44px (iOS/Android guidelines)
- Increased spacing on mobile for fat-finger friendly clicks
- Swipe gestures ready for carousels
- Reduced hover effects on touch devices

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
