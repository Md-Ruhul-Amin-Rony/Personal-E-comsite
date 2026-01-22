using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace EComAPI.Models;

public class ProductVariant
{
    public int Id { get; set; }
    
    public int ProductId { get; set; }
    
    [Required]
    [MaxLength(50)]
    public string Size { get; set; } = string.Empty; // S, M, L, XL, XXL or 6, 7, 8, 9, 10, 11
    
    [Required]
    [MaxLength(50)]
    public string Color { get; set; } = string.Empty;
    
    [MaxLength(7)]
    public string? ColorHex { get; set; } // For displaying color swatches
    
    [Required]
    public int StockQuantity { get; set; }
    
    [MaxLength(50)]
    public string? SKU { get; set; }
    
    [Column(TypeName = "decimal(18,2)")]
    public decimal? PriceAdjustment { get; set; } // Additional price for specific variant
    
    public bool IsActive { get; set; } = true;
    
    // Navigation properties
    public virtual Product Product { get; set; } = null!;
    public virtual ICollection<OrderItem> OrderItems { get; set; } = new List<OrderItem>();
    public virtual ICollection<CartItem> CartItems { get; set; } = new List<CartItem>();
}
