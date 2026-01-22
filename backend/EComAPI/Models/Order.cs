using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace EComAPI.Models;

public class Order
{
    public int Id { get; set; }
    
    [Required]
    public string OrderNumber { get; set; } = string.Empty;
    
    [Required]
    public string UserId { get; set; } = string.Empty;
    
    [Column(TypeName = "decimal(18,2)")]
    public decimal SubTotal { get; set; }
    
    [Column(TypeName = "decimal(18,2)")]
    public decimal ShippingCost { get; set; }
    
    [Column(TypeName = "decimal(18,2)")]
    public decimal Tax { get; set; }
    
    [Column(TypeName = "decimal(18,2)")]
    public decimal Discount { get; set; }
    
    [Column(TypeName = "decimal(18,2)")]
    public decimal TotalAmount { get; set; }
    
    [Required]
    public string OrderStatus { get; set; } = "Pending"; // Pending, Confirmed, Processing, Shipped, Delivered, Cancelled
    
    [Required]
    public string PaymentMethod { get; set; } = string.Empty; // Stripe, CashOnDelivery
    
    [Required]
    public string PaymentStatus { get; set; } = "Pending"; // Pending, Paid, Failed, Refunded
    
    // Shipping Address
    [Required]
    public string ShippingName { get; set; } = string.Empty;
    
    [Required]
    public string ShippingEmail { get; set; } = string.Empty;
    
    [Required]
    public string ShippingPhone { get; set; } = string.Empty;
    
    [Required]
    public string ShippingAddressLine1 { get; set; } = string.Empty;
    
    public string? ShippingAddressLine2 { get; set; }
    
    [Required]
    public string ShippingCity { get; set; } = string.Empty;
    
    [Required]
    public string ShippingState { get; set; } = string.Empty;
    
    [Required]
    public string ShippingZipCode { get; set; } = string.Empty;
    
    [Required]
    public string ShippingCountry { get; set; } = string.Empty;
    
    public string? Notes { get; set; }
    public int? CouponId { get; set; }
    
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    public DateTime? UpdatedAt { get; set; }
    public DateTime? PaidAt { get; set; }
    public DateTime? ShippedAt { get; set; }
    public DateTime? DeliveredAt { get; set; }
    
    // Navigation properties
    public virtual ApplicationUser User { get; set; } = null!;
    public virtual ICollection<OrderItem> OrderItems { get; set; } = new List<OrderItem>();
    public virtual Payment? Payment { get; set; }
    public virtual Coupon? Coupon { get; set; }
}
