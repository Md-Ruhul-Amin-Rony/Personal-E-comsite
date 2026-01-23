# ECommerce Site Setup Guide

## Security Notice
⚠️ **NEVER commit the following files to GitHub:**
- `backend/EComAPI/appsettings.json`
- `frontend/.env`

These files contain sensitive credentials and are excluded from version control.

## Initial Setup

### 1. Backend Configuration
1. Copy `backend/EComAPI/appsettings.example.json` to `backend/EComAPI/appsettings.json`
2. Update the following values in `appsettings.json`:

#### JWT Settings
- `JwtSettings.SecretKey`: Generate a secure random string (min 32 characters)

#### Stripe Configuration
- Get your test keys from https://dashboard.stripe.com/test/apikeys
- `Stripe.PublishableKey`: Your Stripe publishable key (starts with `pk_test_`)
- `Stripe.SecretKey`: Your Stripe secret key (starts with `sk_test_`)
- `Stripe.WebhookSecret`: Your webhook secret (optional, starts with `whsec_`)

#### Cloudinary Configuration
- Sign up at https://cloudinary.com
- From your dashboard, get:
  - `Cloudinary.CloudName`: Your cloud name
  - `Cloudinary.ApiKey`: Your API key
  - `Cloudinary.ApiSecret`: Your API secret

#### Database
- Default uses SQL Server LocalDB
- Connection string is already configured for LocalDB
- To use PostgreSQL, set `UsePostgreSQL: true` and update the PostgreSQL connection string

### 2. Frontend Configuration
1. Copy `frontend/.env.example` to `frontend/.env`
2. Update the following values in `frontend/.env`:
   - `VITE_STRIPE_PUBLISHABLE_KEY`: Your Stripe publishable key (same as in appsettings.json)

### 3. Install Dependencies

#### Backend
```bash
cd backend/EComAPI
dotnet restore
```

#### Frontend
```bash
cd frontend
npm install
```

### 4. Database Setup
```bash
cd backend/EComAPI
dotnet ef database update
```

### 5. Run the Application

#### Backend (Terminal 1)
```bash
cd backend/EComAPI
dotnet run
```
Backend will run on: http://localhost:5000

#### Frontend (Terminal 2)
```bash
cd frontend
npm run dev
```
Frontend will run on: http://localhost:5173

### 6. Admin Login
- Email: `admin@ecommerce.com`
- Password: `Admin@123!`

## Environment Variables Reference

### Backend (appsettings.json)
- `JwtSettings.SecretKey`: JWT signing key (min 32 chars)
- `Stripe.PublishableKey`: Stripe publishable key (pk_test_*)
- `Stripe.SecretKey`: Stripe secret key (sk_test_*)
- `Cloudinary.CloudName`: Cloudinary cloud name
- `Cloudinary.ApiKey`: Cloudinary API key
- `Cloudinary.ApiSecret`: Cloudinary API secret

### Frontend (.env)
- `VITE_API_URL`: Backend API URL (default: http://localhost:5000/api)
- `VITE_STRIPE_PUBLISHABLE_KEY`: Stripe publishable key (pk_test_*)

## Deployment

When deploying to production:
1. Use environment variables or secure configuration management (Azure Key Vault, AWS Secrets Manager, etc.)
2. Never commit real credentials to version control
3. Rotate all keys/secrets after initial setup
4. Use production Stripe keys (pk_live_* and sk_live_*)
5. Update `AllowedOrigins` in appsettings.json to include your production domain
6. Set `UsePostgreSQL: true` for production database

## Security Best Practices
- ✅ All sensitive files are in .gitignore
- ✅ Example configuration files provided
- ✅ Never commit appsettings.json or .env files
- ✅ Use strong, unique JWT secret keys
- ✅ Rotate credentials regularly
- ✅ Use test mode for Stripe during development
- ✅ Keep dependencies updated
