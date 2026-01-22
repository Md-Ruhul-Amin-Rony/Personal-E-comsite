using System.ComponentModel.DataAnnotations;

namespace EComAPI.Models;

public class CartItem
{
    public int Id { get; set; }
    
    public int CartId { get; set; }
    
    public int ProductId { get; set; }
    
    public int ProductVariantId { get; set; }
    
    [Range(1, int.MaxValue)]
    public int Quantity { get; set; }
    
    public DateTime AddedAt { get; set; } = DateTime.UtcNow;
    
    // Navigation properties
    public virtual Cart Cart { get; set; } = null!;
    public virtual Product Product { get; set; } = null!;
    public virtual ProductVariant ProductVariant { get; set; } = null!;
}
