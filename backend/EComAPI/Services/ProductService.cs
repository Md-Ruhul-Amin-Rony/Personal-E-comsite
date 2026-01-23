using EComAPI.Data;
using EComAPI.DTOs.Product;
using EComAPI.Models;
using EComAPI.Services.Interfaces;
using Microsoft.EntityFrameworkCore;

namespace EComAPI.Services;

public class ProductService : IProductService
{
    private readonly ApplicationDbContext _context;

    public ProductService(ApplicationDbContext context)
    {
        _context = context;
    }

    public async Task<PagedResult<ProductDto>> GetProductsAsync(ProductFilterDto filter)
    {
        var query = _context.Products
            .Include(p => p.Category)
            .Include(p => p.Images)
            .Include(p => p.Variants)
            .Include(p => p.Reviews)
            .Where(p => p.IsActive)
            .AsQueryable();

        // Apply filters
        if (!string.IsNullOrEmpty(filter.SearchTerm))
        {
            query = query.Where(p => p.Name.Contains(filter.SearchTerm) || 
                                   p.Description!.Contains(filter.SearchTerm) ||
                                   p.Brand!.Contains(filter.SearchTerm));
        }

        if (filter.CategoryId.HasValue)
        {
            query = query.Where(p => p.CategoryId == filter.CategoryId.Value);
        }

        if (!string.IsNullOrEmpty(filter.Gender))
        {
            query = query.Where(p => p.Gender == filter.Gender);
        }

        if (filter.MinPrice.HasValue)
        {
            query = query.Where(p => (p.DiscountedPrice ?? p.BasePrice) >= filter.MinPrice.Value);
        }

        if (filter.MaxPrice.HasValue)
        {
            query = query.Where(p => (p.DiscountedPrice ?? p.BasePrice) <= filter.MaxPrice.Value);
        }

        if (filter.Sizes != null && filter.Sizes.Any())
        {
            query = query.Where(p => p.Variants.Any(v => filter.Sizes.Contains(v.Size)));
        }

        if (filter.Colors != null && filter.Colors.Any())
        {
            query = query.Where(p => p.Variants.Any(v => filter.Colors.Contains(v.Color)));
        }

        // Sorting
        query = filter.SortBy?.ToLower() switch
        {
            "price_asc" => query.OrderBy(p => p.DiscountedPrice ?? p.BasePrice),
            "price_desc" => query.OrderByDescending(p => p.DiscountedPrice ?? p.BasePrice),
            "newest" => query.OrderByDescending(p => p.CreatedAt),
            "popular" => query.OrderByDescending(p => p.Reviews.Count),
            _ => query.OrderBy(p => p.Name)
        };

        var totalCount = await query.CountAsync();
        var items = await query
            .Skip((filter.Page - 1) * filter.PageSize)
            .Take(filter.PageSize)
            .Select(p => MapToProductDto(p))
            .ToListAsync();

        return new PagedResult<ProductDto>
        {
            Items = items,
            TotalCount = totalCount,
            PageNumber = filter.Page,
            PageSize = filter.PageSize
        };
    }

    public async Task<ProductDto?> GetProductByIdAsync(int id)
    {
        var product = await _context.Products
            .Include(p => p.Category)
            .Include(p => p.Images)
            .Include(p => p.Variants)
            .Include(p => p.Reviews)
            .FirstOrDefaultAsync(p => p.Id == id);

        return product == null ? null : MapToProductDto(product);
    }

    public async Task<ProductDto?> GetProductBySlugAsync(string slug)
    {
        var product = await _context.Products
            .Include(p => p.Category)
            .Include(p => p.Images)
            .Include(p => p.Variants)
            .Include(p => p.Reviews)
            .FirstOrDefaultAsync(p => p.Slug == slug);

        return product == null ? null : MapToProductDto(product);
    }

    public async Task<ProductDto> CreateProductAsync(CreateProductDto createDto)
    {
        var slug = GenerateSlug(createDto.Name);
        
        var product = new Product
        {
            Name = createDto.Name,
            Description = createDto.Description,
            Slug = slug,
            Brand = createDto.Brand,
            Gender = createDto.Gender,
            Material = createDto.Material,
            BasePrice = createDto.BasePrice,
            DiscountedPrice = createDto.DiscountedPrice,
            CategoryId = createDto.CategoryId,
            IsFeatured = createDto.IsFeatured,
            IsBestSeller = createDto.IsBestSeller,
            CreatedAt = DateTime.UtcNow
        };

        _context.Products.Add(product);
        await _context.SaveChangesAsync();

        // Auto-create a default variant with the specified stock quantity
        var defaultVariant = new ProductVariant
        {
            ProductId = product.Id,
            Size = "One Size",
            Color = "Default",
            ColorHex = "#000000",
            StockQuantity = createDto.InitialStock,
            SKU = $"{slug}-default",
            IsActive = true
        };

        _context.ProductVariants.Add(defaultVariant);

        // Auto-create a default image using provided URL or placeholder
        var imageUrl = !string.IsNullOrWhiteSpace(createDto.ImageUrl) 
            ? createDto.ImageUrl 
            : "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&h=800&fit=crop&q=80";
            
        var defaultImage = new ProductImage
        {
            ProductId = product.Id,
            ImageUrl = imageUrl,
            AltText = product.Name,
            DisplayOrder = 1,
            IsPrimary = true
        };

        _context.ProductImages.Add(defaultImage);
        await _context.SaveChangesAsync();

        return (await GetProductByIdAsync(product.Id))!;
    }

    public async Task<ProductDto> UpdateProductAsync(UpdateProductDto updateDto)
    {
        var product = await _context.Products.FindAsync(updateDto.Id);
        if (product == null)
        {
            throw new InvalidOperationException("Product not found");
        }

        product.Name = updateDto.Name;
        product.Description = updateDto.Description;
        product.Slug = GenerateSlug(updateDto.Name);
        product.Brand = updateDto.Brand;
        product.Gender = updateDto.Gender;
        product.Material = updateDto.Material;
        product.BasePrice = updateDto.BasePrice;
        product.DiscountedPrice = updateDto.DiscountedPrice;
        product.CategoryId = updateDto.CategoryId;
        product.IsFeatured = updateDto.IsFeatured;
        product.IsBestSeller = updateDto.IsBestSeller;
        product.IsActive = updateDto.IsActive;
        product.UpdatedAt = DateTime.UtcNow;

        await _context.SaveChangesAsync();
        return (await GetProductByIdAsync(product.Id))!;
    }

    public async Task<bool> DeleteProductAsync(int id)
    {
        var product = await _context.Products.FindAsync(id);
        if (product == null) return false;

        product.IsActive = false;
        await _context.SaveChangesAsync();
        return true;
    }

    public async Task<ProductVariantDto> AddVariantAsync(int productId, ProductVariantDto variantDto)
    {
        var variant = new ProductVariant
        {
            ProductId = productId,
            Size = variantDto.Size,
            Color = variantDto.Color,
            ColorHex = variantDto.ColorHex,
            StockQuantity = variantDto.StockQuantity,
            SKU = variantDto.SKU,
            PriceAdjustment = variantDto.PriceAdjustment,
            IsActive = true
        };

        _context.ProductVariants.Add(variant);
        await _context.SaveChangesAsync();

        return new ProductVariantDto
        {
            Id = variant.Id,
            ProductId = variant.ProductId,
            Size = variant.Size,
            Color = variant.Color,
            ColorHex = variant.ColorHex ?? "",
            StockQuantity = variant.StockQuantity,
            SKU = variant.SKU ?? "",
            PriceAdjustment = variant.PriceAdjustment,
            IsActive = variant.IsActive
        };
    }

    public async Task<bool> UpdateVariantStockAsync(int variantId, int newStock)
    {
        var variant = await _context.ProductVariants.FindAsync(variantId);
        if (variant == null) return false;

        variant.StockQuantity = newStock;
        await _context.SaveChangesAsync();
        return true;
    }

    public async Task<List<ProductDto>> GetFeaturedProductsAsync(int count = 10)
    {
        var products = await _context.Products
            .Include(p => p.Category)
            .Include(p => p.Images)
            .Include(p => p.Variants)
            .Include(p => p.Reviews)
            .Where(p => p.IsActive && p.IsFeatured)
            .Take(count)
            .ToListAsync();

        return products.Select(MapToProductDto).ToList();
    }

    public async Task<List<ProductDto>> GetBestSellersAsync(int count = 10)
    {
        var products = await _context.Products
            .Include(p => p.Category)
            .Include(p => p.Images)
            .Include(p => p.Variants)
            .Include(p => p.Reviews)
            .Where(p => p.IsActive && p.IsBestSeller)
            .Take(count)
            .ToListAsync();

        return products.Select(MapToProductDto).ToList();
    }

    private static ProductDto MapToProductDto(Product product)
    {
        return new ProductDto
        {
            Id = product.Id,
            Name = product.Name,
            Description = product.Description ?? "",
            Slug = product.Slug,
            Brand = product.Brand ?? "",
            Gender = product.Gender,
            Material = product.Material ?? "",
            BasePrice = product.BasePrice,
            DiscountedPrice = product.DiscountedPrice,
            CategoryId = product.CategoryId,
            CategoryName = product.Category?.Name ?? "",
            IsActive = product.IsActive,
            IsFeatured = product.IsFeatured,
            IsBestSeller = product.IsBestSeller,
            Images = product.Images.OrderBy(i => i.DisplayOrder).Select(i => new ProductImageDto
            {
                Id = i.Id,
                ImageUrl = i.ImageUrl,
                AltText = i.AltText ?? "",
                DisplayOrder = i.DisplayOrder,
                IsPrimary = i.IsPrimary
            }).ToList(),
            Variants = product.Variants.Where(v => v.IsActive).Select(v => new ProductVariantDto
            {
                Id = v.Id,
                ProductId = v.ProductId,
                Size = v.Size,
                Color = v.Color,
                ColorHex = v.ColorHex ?? "",
                StockQuantity = v.StockQuantity,
                SKU = v.SKU ?? "",
                PriceAdjustment = v.PriceAdjustment,
                IsActive = v.IsActive
            }).ToList(),
            AverageRating = product.Reviews.Any() ? product.Reviews.Average(r => r.Rating) : 0,
            ReviewCount = product.Reviews.Count
        };
    }

    private static string GenerateSlug(string name)
    {
        return name.ToLower()
            .Replace(" ", "-")
            .Replace("&", "and")
            .Replace("'", "")
            .Replace("\"", "");
    }
}
