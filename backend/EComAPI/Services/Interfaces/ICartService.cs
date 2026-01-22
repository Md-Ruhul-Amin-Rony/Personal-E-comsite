using EComAPI.DTOs.Cart;

namespace EComAPI.Services.Interfaces;

public interface ICartService
{
    Task<CartDto> GetCartAsync(string userId);
    Task<CartDto> AddToCartAsync(string userId, AddToCartDto addToCartDto);
    Task<CartDto> UpdateCartItemAsync(string userId, UpdateCartItemDto updateDto);
    Task<bool> RemoveCartItemAsync(string userId, int cartItemId);
    Task<bool> ClearCartAsync(string userId);
}
