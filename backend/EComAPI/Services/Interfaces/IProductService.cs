using EComAPI.DTOs.Product;

namespace EComAPI.Services.Interfaces;

public interface IProductService
{
    Task<PagedResult<ProductDto>> GetProductsAsync(ProductFilterDto filter);
    Task<ProductDto?> GetProductByIdAsync(int id);
    Task<ProductDto?> GetProductBySlugAsync(string slug);
    Task<ProductDto> CreateProductAsync(CreateProductDto createDto);
    Task<ProductDto> UpdateProductAsync(UpdateProductDto updateDto);
    Task<bool> DeleteProductAsync(int id);
    Task<ProductVariantDto> AddVariantAsync(int productId, ProductVariantDto variantDto);
    Task<bool> UpdateVariantStockAsync(int variantId, int newStock);
    Task<List<ProductDto>> GetFeaturedProductsAsync(int count = 10);
    Task<List<ProductDto>> GetBestSellersAsync(int count = 10);
}
