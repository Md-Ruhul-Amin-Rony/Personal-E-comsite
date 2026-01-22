using EComAPI.DTOs.Payment;
using EComAPI.Services.Interfaces;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace EComAPI.Controllers;

[ApiController]
[Route("api/[controller]")]
public class PaymentsController : ControllerBase
{
    private readonly IPaymentService _paymentService;

    public PaymentsController(IPaymentService paymentService)
    {
        _paymentService = paymentService;
    }

    [Authorize]
    [HttpPost("create-payment-intent")]
    public async Task<ActionResult<PaymentIntentResponseDto>> CreatePaymentIntent([FromBody] CreatePaymentIntentDto createDto)
    {
        try
        {
            var result = await _paymentService.CreatePaymentIntentAsync(createDto.OrderId);
            return Ok(result);
        }
        catch (InvalidOperationException ex)
        {
            return BadRequest(new { message = ex.Message });
        }
    }

    [Authorize]
    [HttpPost("{orderId}/cash-on-delivery")]
    public async Task<ActionResult> ProcessCashOnDelivery(int orderId)
    {
        try
        {
            await _paymentService.ProcessCashOnDeliveryAsync(orderId);
            return Ok(new { message = "Order confirmed. Payment will be collected on delivery." });
        }
        catch (InvalidOperationException ex)
        {
            return BadRequest(new { message = ex.Message });
        }
    }

    [HttpPost("stripe-webhook")]
    public async Task<ActionResult> StripeWebhook()
    {
        var json = await new StreamReader(HttpContext.Request.Body).ReadToEndAsync();
        var signature = Request.Headers["Stripe-Signature"].ToString();

        var result = await _paymentService.HandleStripeWebhookAsync(json, signature);
        if (!result)
        {
            return BadRequest();
        }

        return Ok();
    }
}
