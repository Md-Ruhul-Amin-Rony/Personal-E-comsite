using EComAPI.Data;
using EComAPI.DTOs.Payment;
using EComAPI.Models;
using EComAPI.Services.Interfaces;
using Microsoft.EntityFrameworkCore;
using Stripe;

namespace EComAPI.Services;

public class PaymentService : IPaymentService
{
    private readonly ApplicationDbContext _context;
    private readonly IConfiguration _configuration;

    public PaymentService(ApplicationDbContext context, IConfiguration configuration)
    {
        _context = context;
        _configuration = configuration;
    }

    public async Task<PaymentIntentResponseDto> CreatePaymentIntentAsync(int orderId)
    {
        var order = await _context.Orders.FindAsync(orderId);
        if (order == null)
        {
            throw new InvalidOperationException("Order not found");
        }

        if (order.PaymentMethod != "Stripe")
        {
            throw new InvalidOperationException("Payment method is not Stripe");
        }

        var options = new PaymentIntentCreateOptions
        {
            Amount = (long)(order.TotalAmount * 100), // Convert to cents
            Currency = "usd",
            PaymentMethodTypes = new List<string> { "card" },
            Metadata = new Dictionary<string, string>
            {
                { "orderId", orderId.ToString() }
            }
        };

        var service = new PaymentIntentService();
        var paymentIntent = await service.CreateAsync(options);

        // Create payment record
        var payment = new Payment
        {
            OrderId = orderId,
            PaymentMethod = "Stripe",
            Amount = order.TotalAmount,
            Status = "Pending",
            StripePaymentIntentId = paymentIntent.Id,
            CreatedAt = DateTime.UtcNow
        };

        _context.Payments.Add(payment);
        await _context.SaveChangesAsync();

        return new PaymentIntentResponseDto
        {
            ClientSecret = paymentIntent.ClientSecret,
            PaymentIntentId = paymentIntent.Id
        };
    }

    public async Task<bool> HandleStripeWebhookAsync(string payload, string signature)
    {
        try
        {
            var webhookSecret = _configuration["Stripe:WebhookSecret"];
            var stripeEvent = EventUtility.ConstructEvent(payload, signature, webhookSecret);

            if (stripeEvent.Type == Events.PaymentIntentSucceeded)
            {
                var paymentIntent = stripeEvent.Data.Object as PaymentIntent;
                if (paymentIntent != null)
                {
                    var payment = await _context.Payments
                        .Include(p => p.Order)
                        .FirstOrDefaultAsync(p => p.StripePaymentIntentId == paymentIntent.Id);

                    if (payment != null)
                    {
                        payment.Status = "Completed";
                        payment.CompletedAt = DateTime.UtcNow;
                        payment.StripeChargeId = paymentIntent.LatestChargeId;

                        payment.Order.PaymentStatus = "Paid";
                        payment.Order.OrderStatus = "Confirmed";
                        payment.Order.PaidAt = DateTime.UtcNow;

                        await _context.SaveChangesAsync();
                        return true;
                    }
                }
            }
            else if (stripeEvent.Type == Events.PaymentIntentPaymentFailed)
            {
                var paymentIntent = stripeEvent.Data.Object as PaymentIntent;
                if (paymentIntent != null)
                {
                    var payment = await _context.Payments
                        .Include(p => p.Order)
                        .FirstOrDefaultAsync(p => p.StripePaymentIntentId == paymentIntent.Id);

                    if (payment != null)
                    {
                        payment.Status = "Failed";
                        payment.FailureReason = paymentIntent.LastPaymentError?.Message;

                        payment.Order.PaymentStatus = "Failed";

                        await _context.SaveChangesAsync();
                        return true;
                    }
                }
            }

            return false;
        }
        catch
        {
            return false;
        }
    }

    public async Task<bool> ProcessCashOnDeliveryAsync(int orderId)
    {
        var order = await _context.Orders.FindAsync(orderId);
        if (order == null)
        {
            throw new InvalidOperationException("Order not found");
        }

        if (order.PaymentMethod != "CashOnDelivery")
        {
            throw new InvalidOperationException("Payment method is not Cash on Delivery");
        }

        // Create payment record
        var payment = new Payment
        {
            OrderId = orderId,
            PaymentMethod = "CashOnDelivery",
            Amount = order.TotalAmount,
            Status = "Pending",
            CreatedAt = DateTime.UtcNow
        };

        _context.Payments.Add(payment);

        // Update order status
        order.OrderStatus = "Confirmed";
        order.PaymentStatus = "Pending"; // Will be paid on delivery

        await _context.SaveChangesAsync();
        return true;
    }
}
