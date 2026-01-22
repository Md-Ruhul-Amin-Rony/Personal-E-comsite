using EComAPI.Data;
using EComAPI.DTOs.Cart;
using EComAPI.Services.Interfaces;
using Microsoft.EntityFrameworkCore;

namespace EComAPI.Services;

public class CartService : ICartService
{
    private readonly ApplicationDbContext _context;

    public CartService(ApplicationDbContext context)
    {
        _context = context;
    }

    public async Task<CartDto> GetCartAsync(string userId)
    {
        var cart = await GetOrCreateCartAsync(userId);
        return await MapToCartDto(cart);
    }

    public async Task<CartDto> AddToCartAsync(string userId, AddToCartDto addToCartDto)
    {
        var cart = await GetOrCreateCartAsync(userId);
        var variant = await _context.ProductVariants
            .Include(v => v.Product)
            .FirstOrDefaultAsync(v => v.Id == addToCartDto.ProductVariantId);

        if (variant == null || !variant.IsActive)
        {
            throw new InvalidOperationException("Product variant not found or inactive");
        }

        if (variant.StockQuantity < addToCartDto.Quantity)
        {
            throw new InvalidOperationException("Insufficient stock");
        }

        var existingItem = await _context.CartItems
            .FirstOrDefaultAsync(ci => ci.CartId == cart.Id && ci.ProductVariantId == addToCartDto.ProductVariantId);

        if (existingItem != null)
        {
            existingItem.Quantity += addToCartDto.Quantity;
            if (existingItem.Quantity > variant.StockQuantity)
            {
                throw new InvalidOperationException("Insufficient stock");
            }
        }
        else
        {
            var cartItem = new Models.CartItem
            {
                CartId = cart.Id,
                ProductId = addToCartDto.ProductId,
                ProductVariantId = addToCartDto.ProductVariantId,
                Quantity = addToCartDto.Quantity,
                AddedAt = DateTime.UtcNow
            };
            _context.CartItems.Add(cartItem);
        }

        cart.UpdatedAt = DateTime.UtcNow;
        await _context.SaveChangesAsync();

        return await MapToCartDto(cart);
    }

    public async Task<CartDto> UpdateCartItemAsync(string userId, UpdateCartItemDto updateDto)
    {
        var cart = await GetOrCreateCartAsync(userId);
        var cartItem = await _context.CartItems
            .Include(ci => ci.ProductVariant)
            .FirstOrDefaultAsync(ci => ci.Id == updateDto.CartItemId && ci.CartId == cart.Id);

        if (cartItem == null)
        {
            throw new InvalidOperationException("Cart item not found");
        }

        if (updateDto.Quantity <= 0)
        {
            _context.CartItems.Remove(cartItem);
        }
        else
        {
            if (cartItem.ProductVariant.StockQuantity < updateDto.Quantity)
            {
                throw new InvalidOperationException("Insufficient stock");
            }
            cartItem.Quantity = updateDto.Quantity;
        }

        cart.UpdatedAt = DateTime.UtcNow;
        await _context.SaveChangesAsync();

        return await MapToCartDto(cart);
    }

    public async Task<bool> RemoveCartItemAsync(string userId, int cartItemId)
    {
        var cart = await GetOrCreateCartAsync(userId);
        var cartItem = await _context.CartItems
            .FirstOrDefaultAsync(ci => ci.Id == cartItemId && ci.CartId == cart.Id);

        if (cartItem == null) return false;

        _context.CartItems.Remove(cartItem);
        cart.UpdatedAt = DateTime.UtcNow;
        await _context.SaveChangesAsync();

        return true;
    }

    public async Task<bool> ClearCartAsync(string userId)
    {
        var cart = await _context.Carts
            .Include(c => c.CartItems)
            .FirstOrDefaultAsync(c => c.UserId == userId);

        if (cart == null) return false;

        _context.CartItems.RemoveRange(cart.CartItems);
        await _context.SaveChangesAsync();

        return true;
    }

    private async Task<Models.Cart> GetOrCreateCartAsync(string userId)
    {
        var cart = await _context.Carts
            .Include(c => c.CartItems)
            .ThenInclude(ci => ci.Product)
            .ThenInclude(p => p.Images)
            .Include(c => c.CartItems)
            .ThenInclude(ci => ci.ProductVariant)
            .FirstOrDefaultAsync(c => c.UserId == userId);

        if (cart == null)
        {
            cart = new Models.Cart
            {
                UserId = userId,
                CreatedAt = DateTime.UtcNow,
                UpdatedAt = DateTime.UtcNow
            };
            _context.Carts.Add(cart);
            await _context.SaveChangesAsync();
        }

        return cart;
    }

    private async Task<CartDto> MapToCartDto(Models.Cart cart)
    {
        // Reload to ensure all navigation properties are loaded
        await _context.Entry(cart)
            .Collection(c => c.CartItems)
            .Query()
            .Include(ci => ci.Product)
            .ThenInclude(p => p.Images)
            .Include(ci => ci.ProductVariant)
            .LoadAsync();

        var items = cart.CartItems.Select(ci => new CartItemDto
        {
            Id = ci.Id,
            ProductId = ci.ProductId,
            ProductVariantId = ci.ProductVariantId,
            ProductName = ci.Product.Name,
            ProductSlug = ci.Product.Slug,
            ImageUrl = ci.Product.Images.OrderBy(i => i.DisplayOrder).FirstOrDefault()?.ImageUrl ?? "",
            Size = ci.ProductVariant.Size,
            Color = ci.ProductVariant.Color,
            Price = ci.Product.DiscountedPrice ?? ci.Product.BasePrice,
            Quantity = ci.Quantity,
            StockAvailable = ci.ProductVariant.StockQuantity,
            ItemTotal = (ci.Product.DiscountedPrice ?? ci.Product.BasePrice) * ci.Quantity
        }).ToList();

        return new CartDto
        {
            Id = cart.Id,
            UserId = cart.UserId,
            Items = items,
            SubTotal = items.Sum(i => i.ItemTotal),
            TotalItems = items.Sum(i => i.Quantity)
        };
    }
}
