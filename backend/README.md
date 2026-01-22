# E-Commerce Backend API (.NET 8)

Production-ready ASP.NET Core Web API for a fashion e-commerce platform selling shoes and clothing.

## 🚀 Features

- **Authentication & Authorization**: ASP.NET Identity with JWT tokens, role-based access control (Admin, Customer)
- **Product Management**: Full CRUD operations with variants (size, color), stock tracking
- **Shopping Cart**: Persistent cart for authenticated users
- **Order Processing**: Complete order lifecycle management
- **Payment Integration**: Stripe payments + Cash on Delivery
- **Database**: Entity Framework Core with SQL Server/PostgreSQL support
- **API Security**: JWT authentication, CORS configuration, input validation

## 📋 Prerequisites

- .NET 8 SDK
- SQL Server (LocalDB) or PostgreSQL
- Visual Studio 2022 / VS Code / JetBrains Rider

## 🛠️ Installation & Setup

### 1. Clone the repository

```bash
cd backend/EComAPI
```

### 2. Configure Database

Open `appsettings.json` and configure your database connection:

**For SQL Server:**
```json
{
  "UsePostgreSQL": false,
  "ConnectionStrings": {
    "DefaultConnection": "Server=(localdb)\\mssqllocaldb;Database=ECommerceDB;Trusted_Connection=True;MultipleActiveResultSets=true"
  }
}
```

**For PostgreSQL:**
```json
{
  "UsePostgreSQL": true,
  "ConnectionStrings": {
    "PostgreSQL": "Host=localhost;Port=5432;Database=ECommerceDB;Username=postgres;Password=yourpassword"
  }
}
```

### 3. Configure JWT Settings

Update the JWT secret key in `appsettings.json`:

```json
{
  "JwtSettings": {
    "SecretKey": "YourSuperSecretKeyForJWTTokenGeneration123!@#",
    "Issuer": "EComAPI",
    "Audience": "EComClient",
    "ExpiryInMinutes": 60
  }
}
```

### 4. Configure Stripe

Sign up at [Stripe](https://stripe.com) and get your API keys:

```json
{
  "Stripe": {
    "PublishableKey": "pk_test_your_publishable_key",
    "SecretKey": "sk_test_your_secret_key",
    "WebhookSecret": "whsec_your_webhook_secret"
  }
}
```

### 5. Install Dependencies & Run Migrations

```bash
# Restore NuGet packages
dotnet restore

# Create database and run migrations
dotnet ef database update

# Or manually create migration
dotnet ef migrations add InitialCreate
dotnet ef database update
```

### 6. Run the Application

```bash
dotnet run
```

The API will be available at:
- HTTP: `http://localhost:5000`
- HTTPS: `https://localhost:5001`
- Swagger UI: `https://localhost:5001/swagger`

## 📁 Project Structure

```
EComAPI/
├── Controllers/          # API endpoints
│   ├── AuthController.cs
│   ├── ProductsController.cs
│   ├── CartController.cs
│   ├── OrdersController.cs
│   ├── PaymentsController.cs
│   └── CategoriesController.cs
├── Models/              # Entity models
│   ├── ApplicationUser.cs
│   ├── Product.cs
│   ├── ProductVariant.cs
│   ├── Order.cs
│   ├── Cart.cs
│   └── ...
├── DTOs/               # Data Transfer Objects
│   ├── Auth/
│   ├── Product/
│   ├── Order/
│   ├── Cart/
│   └── Payment/
├── Services/           # Business logic
│   ├── Interfaces/
│   ├── AuthService.cs
│   ├── ProductService.cs
│   ├── OrderService.cs
│   ├── CartService.cs
│   └── PaymentService.cs
├── Data/               # Database context
│   ├── ApplicationDbContext.cs
│   └── SeedData.cs
└── Program.cs          # Application entry point
```

## 🔑 Default Admin Account

After first run, a default admin account is created:

- **Email**: admin@ecommerce.com
- **Password**: Admin@123!

**⚠️ Important**: Change this password immediately in production!

## 📚 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login
- `GET /api/auth/me` - Get current user (requires auth)

### Products
- `GET /api/products` - Get all products with filters
- `GET /api/products/{id}` - Get product by ID
- `GET /api/products/slug/{slug}` - Get product by slug
- `GET /api/products/featured` - Get featured products
- `GET /api/products/best-sellers` - Get best sellers
- `POST /api/products` - Create product (Admin only)
- `PUT /api/products/{id}` - Update product (Admin only)
- `DELETE /api/products/{id}` - Delete product (Admin only)

### Cart
- `GET /api/cart` - Get user's cart
- `POST /api/cart/items` - Add item to cart
- `PUT /api/cart/items` - Update cart item quantity
- `DELETE /api/cart/items/{id}` - Remove item from cart
- `DELETE /api/cart` - Clear cart

### Orders
- `POST /api/orders` - Create order
- `GET /api/orders` - Get user's orders
- `GET /api/orders/{id}` - Get order by ID
- `POST /api/orders/{id}/cancel` - Cancel order
- `GET /api/orders/all` - Get all orders (Admin only)
- `PUT /api/orders/{id}/status` - Update order status (Admin only)

### Payments
- `POST /api/payments/create-payment-intent` - Create Stripe payment intent
- `POST /api/payments/{orderId}/cash-on-delivery` - Process COD order
- `POST /api/payments/stripe-webhook` - Stripe webhook handler

### Categories
- `GET /api/categories` - Get all categories
- `GET /api/categories/{id}` - Get category by ID
- `POST /api/categories` - Create category (Admin only)
- `PUT /api/categories/{id}` - Update category (Admin only)
- `DELETE /api/categories/{id}` - Delete category (Admin only)

## 🔐 Security Features

- JWT Bearer authentication
- Role-based authorization (Admin, Customer)
- Password hashing with ASP.NET Identity
- CORS configuration
- Input validation with FluentValidation
- SQL injection protection via EF Core parameterization

## 🗃️ Database Schema

Key entities:
- **Users** - Customer accounts with Identity
- **Products** - Product catalog
- **ProductVariants** - Size/color combinations with stock
- **Categories** - Product categories
- **Orders** - Customer orders
- **OrderItems** - Order line items
- **Payments** - Payment records
- **Cart** - Shopping cart
- **Coupons** - Discount codes
- **Reviews** - Product reviews

## 🧪 Testing

```bash
# Run tests (if test project exists)
dotnet test
```

## 📦 Deployment

### Azure App Service
1. Create Azure App Service
2. Create Azure SQL Database
3. Configure connection strings
4. Deploy using Visual Studio or Azure DevOps

### Docker
```bash
docker build -t ecommerce-api .
docker run -p 5000:80 ecommerce-api
```

## 🔧 Environment Variables

For production, use environment variables or Azure Key Vault:

```
ConnectionStrings__DefaultConnection=<your-connection-string>
JwtSettings__SecretKey=<your-jwt-secret>
Stripe__SecretKey=<your-stripe-secret>
```

## 📝 License

This project is proprietary and confidential.

## 👥 Support

For issues or questions, contact the development team.
