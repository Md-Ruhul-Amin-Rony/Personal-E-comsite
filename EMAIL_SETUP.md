# Email Configuration Guide

## Setting Up Gmail for Sending Order Confirmation Emails

### Option 1: Using Gmail with App Password (Recommended)

1. **Enable 2-Factor Authentication on your Gmail account**
   - Go to: https://myaccount.google.com/security
   - Enable 2-Step Verification

2. **Create an App Password**
   - Go to: https://myaccount.google.com/apppasswords
   - Select "Mail" and "Windows Computer" (or Other)
   - Click Generate
   - Copy the 16-character password

3. **Update appsettings.json**
   ```json
   "EmailSettings": {
     "SmtpHost": "smtp.gmail.com",
     "SmtpPort": "587",
     "SenderEmail": "your-email@gmail.com",
     "SenderName": "ECommerce Store",
     "Username": "your-email@gmail.com",
     "Password": "your-16-char-app-password",
     "EnableSsl": "true"
   }
   ```

### Option 2: Using SendGrid (Production Recommended)

1. **Sign up at SendGrid**: https://sendgrid.com/
2. **Create an API Key**
3. **Update appsettings.json**
   ```json
   "EmailSettings": {
     "SmtpHost": "smtp.sendgrid.net",
     "SmtpPort": "587",
     "SenderEmail": "noreply@yourdomain.com",
     "SenderName": "ECommerce Store",
     "Username": "apikey",
     "Password": "YOUR_SENDGRID_API_KEY",
     "EnableSsl": "true"
   }
   ```

### Option 3: Using Outlook/Office365

```json
"EmailSettings": {
  "SmtpHost": "smtp-mail.outlook.com",
  "SmtpPort": "587",
  "SenderEmail": "your-email@outlook.com",
  "SenderName": "ECommerce Store",
  "Username": "your-email@outlook.com",
  "Password": "your-password",
  "EnableSsl": "true"
}
```

## Email Features

✅ **Automatic order confirmation emails**
- Sent immediately after successful purchase
- Beautiful HTML template with order details
- Includes all order items with quantities and prices
- Shows order number and total amount
- Professional styling matching your brand colors

✅ **Failure handling**
- Email failures won't break order creation
- Errors are logged for debugging
- Orders are created successfully even if email fails

## Testing

1. **Update your appsettings.json** with real email credentials
2. **Restart the backend** application
3. **Place a test order** through the checkout
4. **Check the email inbox** of the customer who placed the order

## Security Notes

⚠️ **NEVER commit appsettings.json with real credentials to Git**
- Always use appsettings.example.json for version control
- Keep actual credentials in appsettings.json (which is in .gitignore)
- Use environment variables or Azure Key Vault in production

## Customization

You can customize the email template in:
`backend/EComAPI/Services/EmailService.cs` → `GenerateOrderConfirmationHtml()` method

Change:
- Colors and styling
- Company logo (add an image URL)
- Footer text and contact information
- Email subject line
- Additional order information
