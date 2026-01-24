# Free Deployment Guide

Complete guide to deploy your Fashion E-Commerce Platform using free hosting services.

## 📋 Overview

- **Frontend**: Vercel (Free)
- **Backend**: Render (Free)
- **Database**: Neon PostgreSQL (Free)
- **Images**: Cloudinary (Free tier - already configured)
- **Email**: Gmail SMTP (Free - already configured)

## 🚀 Step-by-Step Deployment

### 1. Database Setup (Neon PostgreSQL)

1. Go to https://neon.tech
2. Sign up for free account
3. Create a new project: "ecommerce-db"
4. Copy the connection string (it looks like):
   ```
   postgresql://user:password@ep-xxx.us-east-2.aws.neon.tech/ecommerce?sslmode=require
   ```
5. Keep this handy for backend configuration

**Alternative**: Railway PostgreSQL
- Go to https://railway.app
- Create new project → Add PostgreSQL
- Copy connection string

### 2. Backend Deployment (Render)

#### Prepare Backend for PostgreSQL

1. **Install PostgreSQL package**:
```bash
cd backend/EComAPI
dotnet add package Npgsql.EntityFrameworkCore.PostgreSQL
```

2. **Update Program.cs** - Change SQL Server to PostgreSQL:

Find this line:
```csharp
builder.Services.AddDbContext<ApplicationDbContext>(options =>
    options.UseSqlServer(builder.Configuration.GetConnectionString("DefaultConnection")));
```

Replace with:
```csharp
builder.Services.AddDbContext<ApplicationDbContext>(options =>
    options.UseNpgsql(builder.Configuration.GetConnectionString("DefaultConnection")));
```

Also add at the top:
```csharp
using Npgsql.EntityFrameworkCore.PostgreSQL;
```

3. **Create deployment files**:

Create `render.yaml` in project root:
```yaml
services:
  - type: web
    name: ecommerce-api
    env: dotnet
    buildCommand: dotnet restore && dotnet publish -c Release -o out
    startCommand: dotnet out/EComAPI.dll
    envVars:
      - key: ASPNETCORE_ENVIRONMENT
        value: Production
      - key: ASPNETCORE_URLS
        value: http://0.0.0.0:5000
```

4. **Deploy to Render**:

- Go to https://render.com
- Sign up with GitHub
- Click "New +" → "Web Service"
- Connect your repository
- Configure:
  - **Name**: ecommerce-api
  - **Region**: Choose closest to you
  - **Branch**: main/master
  - **Root Directory**: backend/EComAPI
  - **Runtime**: .NET
  - **Build Command**: `dotnet restore && dotnet publish -c Release -o out`
  - **Start Command**: `dotnet out/EComAPI.dll`
  - **Instance Type**: Free

5. **Add Environment Variables** in Render dashboard:

```
ConnectionStrings__DefaultConnection = your-neon-postgresql-connection-string
JwtSettings__SecretKey = your-secret-key-min-32-characters-long-please-change-this
JwtSettings__Issuer = ECommerceAPI
JwtSettings__Audience = ECommerceClient
JwtSettings__ExpiryMinutes = 60
EmailSettings__SmtpHost = smtp.gmail.com
EmailSettings__SmtpPort = 587
EmailSettings__SenderEmail = your-email@gmail.com
EmailSettings__SenderName = Fashion Store
EmailSettings__Username = your-email@gmail.com
EmailSettings__Password = your-16-char-app-password
CloudinarySettings__CloudName = your-cloud-name
CloudinarySettings__ApiKey = your-api-key
CloudinarySettings__ApiSecret = your-api-secret
StripeSettings__SecretKey = sk_test_your_stripe_secret_key
StripeSettings__PublishableKey = pk_test_your_stripe_publishable_key
StripeSettings__WebhookSecret = whsec_your_webhook_secret
ASPNETCORE_ENVIRONMENT = Production
```

6. **Click "Create Web Service"** - Render will build and deploy

7. **Run Database Migrations**:

After deployment, go to Render dashboard → Shell and run:
```bash
cd out
dotnet ef database update
```

Or connect locally and run:
```bash
# Update connection string in appsettings.json temporarily to Neon database
dotnet ef database update
```

8. **Your API URL** will be: `https://your-app-name.onrender.com`

⚠️ **Note**: Free tier sleeps after 15 minutes of inactivity. First request after sleep takes ~30 seconds.

### 3. Frontend Deployment (Vercel)

1. **Update frontend environment**:

Create `.env.production` in frontend folder:
```bash
VITE_API_URL=https://your-app-name.onrender.com/api
VITE_STRIPE_PUBLISHABLE_KEY=pk_test_your_stripe_publishable_key
```

2. **Create `vercel.json`** in frontend folder:
```json
{
  "rewrites": [
    { "source": "/(.*)", "destination": "/index.html" }
  ],
  "headers": [
    {
      "source": "/assets/(.*)",
      "headers": [
        {
          "key": "Cache-Control",
          "value": "public, max-age=31536000, immutable"
        }
      ]
    }
  ]
}
```

3. **Deploy to Vercel**:

```bash
# Install Vercel CLI
npm i -g vercel

# Login
vercel login

# Deploy
cd frontend
vercel --prod
```

Or use Vercel Dashboard:
- Go to https://vercel.com
- Sign up with GitHub
- Import your repository
- Configure:
  - **Framework Preset**: Vite
  - **Root Directory**: frontend
  - **Build Command**: `npm run build`
  - **Output Directory**: dist
  - **Environment Variables**: Add VITE_API_URL and VITE_STRIPE_PUBLISHABLE_KEY

4. **Your frontend URL** will be: `https://your-app-name.vercel.app`

### 4. Update Backend CORS

Add your Vercel URL to CORS in Program.cs:

```csharp
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowFrontend", policy =>
    {
        policy.WithOrigins(
            "http://localhost:5173",
            "http://localhost:5174",
            "https://your-app-name.vercel.app"  // Add this
        )
        .AllowAnyHeader()
        .AllowAnyMethod()
        .AllowCredentials();
    });
});
```

Redeploy backend after this change.

### 5. Configure Stripe Webhooks

1. Go to Stripe Dashboard → Developers → Webhooks
2. Add endpoint: `https://your-app-name.onrender.com/api/payments/stripe-webhook`
3. Select events:
   - payment_intent.succeeded
   - payment_intent.payment_failed
4. Copy webhook signing secret
5. Update `StripeSettings__WebhookSecret` in Render environment variables

### 6. Test Deployment

1. **Test API**: Visit `https://your-app-name.onrender.com/swagger`
2. **Test Frontend**: Visit `https://your-app-name.vercel.app`
3. **Test Registration**: Create a new account
4. **Test Product Browsing**: View products
5. **Test Cart**: Add items to cart
6. **Test Checkout**: Complete a test order with Stripe test card (4242 4242 4242 4242)

## 🎯 Alternative Free Options

### Option 2: Railway (Backend + Database)

**Pros**: Simpler setup, database included
**Cons**: $5 free credit (limited time)

```bash
# Install Railway CLI
npm i -g @railway/cli

# Login
railway login

# Initialize
cd backend/EComAPI
railway init

# Add PostgreSQL
railway add

# Deploy
railway up
```

### Option 3: Netlify (Frontend Alternative)

```bash
# Install Netlify CLI
npm i -g netlify-cli

# Deploy
cd frontend
netlify deploy --prod
```

### Option 4: Fly.io (Backend Alternative)

```bash
# Install Fly CLI
curl -L https://fly.io/install.sh | sh

# Login
fly auth login

# Deploy
cd backend/EComAPI
fly launch
```

## 📊 Free Tier Limits

| Service | Storage | Bandwidth | Limitations |
|---------|---------|-----------|-------------|
| Vercel | 100GB | Unlimited | 100 deployments/day |
| Render | N/A | 100GB/month | Sleeps after 15min inactivity |
| Neon | 3GB | N/A | 1 project, 10 branches |
| Cloudinary | 25GB | 25GB/month | Already configured |

## 🔧 Troubleshooting

### Backend Issues

**Problem**: Build fails
- Check .NET version is 8.0
- Verify all NuGet packages are restored
- Check for syntax errors

**Problem**: Database migration fails
- Verify connection string is correct
- Check PostgreSQL provider is installed
- Run migrations manually from shell

**Problem**: API returns 500 errors
- Check environment variables are set
- View logs in Render dashboard
- Verify all secrets are correct

### Frontend Issues

**Problem**: API calls fail
- Check VITE_API_URL is correct (must include /api)
- Verify CORS is configured with Vercel URL
- Check browser console for errors

**Problem**: Images not loading
- Verify Cloudinary settings are correct
- Check image URLs in database

**Problem**: Stripe not working
- Verify publishable key is set
- Check webhook URL is correct
- Test with Stripe test cards

## 🚀 Performance Tips

### Backend
- Use connection pooling for database
- Enable response compression
- Cache frequently accessed data
- Use CDN for static files

### Frontend
- Enable Vercel's Edge Network (automatic)
- Optimize images before upload
- Use lazy loading for routes
- Minimize bundle size

## 🔒 Security Checklist

- [ ] Change default admin password
- [ ] Use strong JWT secret (32+ characters)
- [ ] Enable HTTPS only (automatic on Vercel/Render)
- [ ] Set secure cookie policies
- [ ] Add rate limiting for sensitive endpoints
- [ ] Regularly update dependencies
- [ ] Monitor error logs
- [ ] Back up database regularly

## 💰 Cost Upgrade Path

When you outgrow free tier:

**Render**:
- Starter: $7/month (no sleep, more resources)
- Standard: $25/month (auto-scaling)

**Vercel**:
- Pro: $20/month (team features, more bandwidth)

**Neon**:
- Pro: $19/month (10GB storage, more branches)

## 📞 Support

- Render Docs: https://render.com/docs
- Vercel Docs: https://vercel.com/docs
- Neon Docs: https://neon.tech/docs

---

**Total Cost**: $0/month 🎉

**Deployment Time**: ~30-45 minutes

**Your site will be live at**:
- Frontend: https://your-app-name.vercel.app
- Backend: https://your-app-name.onrender.com
- API Docs: https://your-app-name.onrender.com/swagger
