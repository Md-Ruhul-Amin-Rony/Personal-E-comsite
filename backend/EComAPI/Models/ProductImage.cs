using System.ComponentModel.DataAnnotations;

namespace EComAPI.Models;

public class ProductImage
{
    public int Id { get; set; }
    
    public int ProductId { get; set; }
    
    [Required]
    public string ImageUrl { get; set; } = string.Empty;
    
    [MaxLength(200)]
    public string? AltText { get; set; }
    
    public int DisplayOrder { get; set; }
    public bool IsPrimary { get; set; } = false;
    
    // Navigation properties
    public virtual Product Product { get; set; } = null!;
}
