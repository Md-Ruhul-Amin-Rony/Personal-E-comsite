using EComAPI.DTOs.Order;

namespace EComAPI.Services.Interfaces;

public interface IOrderService
{
    Task<OrderDto> CreateOrderAsync(string userId, CreateOrderDto createDto);
    Task<OrderDto?> GetOrderByIdAsync(int orderId, string userId);
    Task<List<OrderDto>> GetUserOrdersAsync(string userId);
    Task<List<OrderDto>> GetAllOrdersAsync(); // Admin only
    Task<OrderDto> UpdateOrderStatusAsync(int orderId, string newStatus);
    Task<bool> CancelOrderAsync(int orderId, string userId);
}
