using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace EComAPI.Models;

public class Coupon
{
    public int Id { get; set; }
    
    [Required]
    [MaxLength(50)]
    public string Code { get; set; } = string.Empty;
    
    [MaxLength(200)]
    public string? Description { get; set; }
    
    [Required]
    public string DiscountType { get; set; } = "Percentage"; // Percentage, Fixed
    
    [Column(TypeName = "decimal(18,2)")]
    public decimal DiscountValue { get; set; }
    
    [Column(TypeName = "decimal(18,2)")]
    public decimal? MinimumPurchaseAmount { get; set; }
    
    [Column(TypeName = "decimal(18,2)")]
    public decimal? MaximumDiscountAmount { get; set; }
    
    public int? UsageLimit { get; set; }
    public int UsedCount { get; set; } = 0;
    
    public DateTime StartDate { get; set; }
    public DateTime EndDate { get; set; }
    
    public bool IsActive { get; set; } = true;
    
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    
    // Navigation properties
    public virtual ICollection<Order> Orders { get; set; } = new List<Order>();
}
