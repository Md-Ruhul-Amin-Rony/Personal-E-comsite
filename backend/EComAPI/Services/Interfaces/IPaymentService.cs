using EComAPI.DTOs.Payment;

namespace EComAPI.Services.Interfaces;

public interface IPaymentService
{
    Task<PaymentIntentResponseDto> CreatePaymentIntentAsync(int orderId);
    Task<bool> HandleStripeWebhookAsync(string payload, string signature);
    Task<bool> ProcessCashOnDeliveryAsync(int orderId);
}
