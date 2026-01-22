using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace EComAPI.Models;

public class Payment
{
    public int Id { get; set; }
    
    public int OrderId { get; set; }
    
    [Required]
    public string PaymentMethod { get; set; } = string.Empty; // Stripe, CashOnDelivery
    
    [Column(TypeName = "decimal(18,2)")]
    public decimal Amount { get; set; }
    
    [Required]
    public string Status { get; set; } = "Pending"; // Pending, Completed, Failed, Refunded
    
    public string? StripePaymentIntentId { get; set; }
    public string? StripeChargeId { get; set; }
    public string? TransactionId { get; set; }
    
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    public DateTime? CompletedAt { get; set; }
    
    public string? FailureReason { get; set; }
    
    // Navigation properties
    public virtual Order Order { get; set; } = null!;
}
