using System.Net;
using System.Net.Mail;
using EComAPI.DTOs.Order;

namespace EComAPI.Services;

public interface IEmailService
{
    Task SendOrderConfirmationEmailAsync(string toEmail, string customerName, int orderId, decimal totalAmount, List<OrderItemDto> items);
    Task SendEmailAsync(string toEmail, string subject, string body);
}

public class EmailService : IEmailService
{
    private readonly IConfiguration _configuration;
    private readonly ILogger<EmailService> _logger;

    public EmailService(IConfiguration configuration, ILogger<EmailService> logger)
    {
        _configuration = configuration;
        _logger = logger;
    }

    public async Task SendOrderConfirmationEmailAsync(string toEmail, string customerName, int orderId, decimal totalAmount, List<OrderItemDto> items)
    {
        var subject = $"Order Confirmation - Order #{orderId}";
        var body = GenerateOrderConfirmationHtml(customerName, orderId, totalAmount, items);
        await SendEmailAsync(toEmail, subject, body);
    }

    public async Task SendEmailAsync(string toEmail, string subject, string body)
    {
        try
        {
            var smtpHost = _configuration["EmailSettings:SmtpHost"];
            var smtpPortStr = _configuration["EmailSettings:SmtpPort"];
            var senderEmail = _configuration["EmailSettings:SenderEmail"];
            var senderName = _configuration["EmailSettings:SenderName"];
            var username = _configuration["EmailSettings:Username"];
            var password = _configuration["EmailSettings:Password"];
            var enableSsl = bool.Parse(_configuration["EmailSettings:EnableSsl"] ?? "true");

            if (string.IsNullOrEmpty(smtpHost) || string.IsNullOrEmpty(senderEmail) || string.IsNullOrEmpty(password))
            {
                _logger.LogWarning("Email settings not configured. Email not sent.");
                return;
            }

            var smtpPort = int.Parse(smtpPortStr ?? "587");

            using var smtpClient = new SmtpClient(smtpHost, smtpPort)
            {
                EnableSsl = enableSsl,
                UseDefaultCredentials = false,
                Credentials = new NetworkCredential(username ?? senderEmail, password),
                Timeout = 5000 // 5 second timeout to avoid blocking order creation
            };

            var mailMessage = new MailMessage
            {
                From = new MailAddress(senderEmail, senderName ?? "ECommerce Store"),
                Subject = subject,
                Body = body,
                IsBodyHtml = true
            };

            mailMessage.To.Add(toEmail);

            await smtpClient.SendMailAsync(mailMessage);
            _logger.LogInformation($"Email sent successfully to {toEmail}");
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, $"Failed to send email to {toEmail}");
            // Don't throw - we don't want email failures to break order creation
        }
    }

    private string GenerateOrderConfirmationHtml(string customerName, int orderId, decimal totalAmount, List<OrderItemDto> items)
    {
        var itemsHtml = string.Join("", items.Select(item => $@"
            <tr>
                <td style='padding: 10px; border-bottom: 1px solid #eee;'>{item.ProductName}</td>
                <td style='padding: 10px; border-bottom: 1px solid #eee; text-align: center;'>{item.Quantity}</td>
                <td style='padding: 10px; border-bottom: 1px solid #eee; text-align: right;'>${item.Price:F2}</td>
                <td style='padding: 10px; border-bottom: 1px solid #eee; text-align: right;'>${(item.Price * item.Quantity):F2}</td>
            </tr>
        "));

        return $@"
<!DOCTYPE html>
<html>
<head>
    <meta charset='utf-8'>
    <meta name='viewport' content='width=device-width, initial-scale=1.0'>
</head>
<body style='font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px;'>
    <div style='background: linear-gradient(135deg, #D4AF37 0%, #C0C0C0 100%); padding: 30px; text-align: center; border-radius: 10px 10px 0 0;'>
        <h1 style='color: white; margin: 0; font-size: 32px; text-shadow: 2px 2px 4px rgba(0,0,0,0.3);'>Thank You for Your Order!</h1>
    </div>
    
    <div style='background: #f9f9f9; padding: 30px; border: 1px solid #ddd; border-top: none;'>
        <p style='font-size: 18px; margin-bottom: 10px;'>Hi <strong>{customerName}</strong>,</p>
        
        <p style='font-size: 16px; color: #666;'>
            We've received your order and it's being processed. You'll receive a shipping confirmation email once your items are on their way.
        </p>

        <div style='background: white; padding: 20px; margin: 20px 0; border-radius: 5px; border-left: 4px solid #D4AF37;'>
            <h2 style='color: #2C2C2C; margin-top: 0;'>Order Details</h2>
            <p style='margin: 5px 0;'><strong>Order Number:</strong> #{orderId}</p>
            <p style='margin: 5px 0;'><strong>Total Amount:</strong> <span style='color: #D4AF37; font-size: 20px; font-weight: bold;'>${totalAmount:F2}</span></p>
        </div>

        <h3 style='color: #2C2C2C; border-bottom: 2px solid #D4AF37; padding-bottom: 10px;'>Order Items</h3>
        <table style='width: 100%; border-collapse: collapse; background: white; margin-bottom: 20px;'>
            <thead>
                <tr style='background: #f5f5f5;'>
                    <th style='padding: 12px; text-align: left; border-bottom: 2px solid #D4AF37;'>Product</th>
                    <th style='padding: 12px; text-align: center; border-bottom: 2px solid #D4AF37;'>Qty</th>
                    <th style='padding: 12px; text-align: right; border-bottom: 2px solid #D4AF37;'>Price</th>
                    <th style='padding: 12px; text-align: right; border-bottom: 2px solid #D4AF37;'>Subtotal</th>
                </tr>
            </thead>
            <tbody>
                {itemsHtml}
            </tbody>
            <tfoot>
                <tr style='background: #f5f5f5;'>
                    <td colspan='3' style='padding: 15px; text-align: right; font-weight: bold; font-size: 18px;'>Total:</td>
                    <td style='padding: 15px; text-align: right; font-weight: bold; font-size: 18px; color: #D4AF37;'>${totalAmount:F2}</td>
                </tr>
            </tfoot>
        </table>

        <div style='background: #fff4e6; padding: 15px; border-radius: 5px; border: 1px solid #ffd666; margin: 20px 0;'>
            <p style='margin: 0; color: #995c00;'>
                <strong>📦 What's Next?</strong><br>
                We'll send you tracking information once your order ships. You can also check your order status anytime by logging into your account.
            </p>
        </div>

        <div style='text-align: center; margin-top: 30px; padding-top: 20px; border-top: 1px solid #ddd;'>
            <p style='color: #666; margin: 5px 0;'>Need help? Contact our support team</p>
            <p style='color: #666; margin: 5px 0;'>📧 support@ecommerce.com | 📞 1-800-SHOP-NOW</p>
        </div>
    </div>

    <div style='text-align: center; padding: 20px; color: #999; font-size: 12px;'>
        <p>© 2026 ECommerce Store. All rights reserved.</p>
        <p>This is an automated email. Please do not reply to this message.</p>
    </div>
</body>
</html>";
    }
}
