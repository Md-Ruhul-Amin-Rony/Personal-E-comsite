using EComAPI.Data;
using EComAPI.DTOs.Order;
using EComAPI.Models;
using EComAPI.Services.Interfaces;
using Microsoft.EntityFrameworkCore;

namespace EComAPI.Services;

public class OrderService : IOrderService
{
    private readonly ApplicationDbContext _context;
    private readonly ICouponService _couponService;
    private readonly IEmailService _emailService;
    private readonly ILogger<OrderService> _logger;

    public OrderService(
        ApplicationDbContext context, 
        ICouponService couponService,
        IEmailService emailService,
        ILogger<OrderService> logger)
    {
        _context = context;
        _couponService = couponService;
        _emailService = emailService;
        _logger = logger;
    }

    public async Task<OrderDto> CreateOrderAsync(string userId, CreateOrderDto createDto)
    {
        // Validate items and calculate totals
        decimal subTotal = 0;
        var orderItems = new List<OrderItem>();

        foreach (var item in createDto.Items)
        {
            var variant = await _context.ProductVariants
                .Include(v => v.Product)
                .FirstOrDefaultAsync(v => v.Id == item.ProductVariantId);

            if (variant == null || !variant.IsActive)
            {
                throw new InvalidOperationException($"Product variant {item.ProductVariantId} not found or inactive");
            }

            if (variant.StockQuantity < item.Quantity)
            {
                throw new InvalidOperationException($"Insufficient stock for {variant.Product.Name}");
            }

            var price = variant.Product.DiscountedPrice ?? variant.Product.BasePrice;
            var itemTotal = price * item.Quantity;
            subTotal += itemTotal;

            orderItems.Add(new OrderItem
            {
                ProductId = item.ProductId,
                ProductVariantId = item.ProductVariantId,
                ProductName = variant.Product.Name,
                Size = variant.Size,
                Color = variant.Color,
                Price = price,
                Quantity = item.Quantity,
                TotalPrice = itemTotal
            });

            // Reduce stock
            variant.StockQuantity -= item.Quantity;
        }

        // Calculate shipping and tax
        decimal shippingCost = 10.00m; // Fixed for now
        decimal tax = subTotal * 0.10m; // 10% tax
        decimal discount = 0;
        Coupon? coupon = null;

        // Apply coupon if provided
        if (!string.IsNullOrEmpty(createDto.CouponCode))
        {
            coupon = await _couponService.ValidateCouponAsync(createDto.CouponCode, subTotal);
            if (coupon != null)
            {
                discount = await _couponService.CalculateDiscountAsync(coupon, subTotal);
            }
        }

        var totalAmount = subTotal + shippingCost + tax - discount;

        // Create order
        var order = new Order
        {
            OrderNumber = GenerateOrderNumber(),
            UserId = userId,
            SubTotal = subTotal,
            ShippingCost = shippingCost,
            Tax = tax,
            Discount = discount,
            TotalAmount = totalAmount,
            OrderStatus = "Pending",
            PaymentMethod = createDto.PaymentMethod,
            PaymentStatus = "Pending",
            ShippingName = createDto.ShippingAddress.FullName,
            ShippingEmail = createDto.ShippingAddress.Email,
            ShippingPhone = createDto.ShippingAddress.PhoneNumber,
            ShippingAddressLine1 = createDto.ShippingAddress.AddressLine1,
            ShippingAddressLine2 = createDto.ShippingAddress.AddressLine2,
            ShippingCity = createDto.ShippingAddress.City,
            ShippingState = createDto.ShippingAddress.State,
            ShippingZipCode = createDto.ShippingAddress.ZipCode,
            ShippingCountry = createDto.ShippingAddress.Country,
            Notes = createDto.Notes,
            CouponId = coupon?.Id,
            CreatedAt = DateTime.UtcNow,
            OrderItems = orderItems
        };

        _context.Orders.Add(order);

        // Update coupon usage
        if (coupon != null)
        {
            coupon.UsedCount++;
        }

        await _context.SaveChangesAsync();

        // Get the complete order with all details
        var orderDto = (await GetOrderByIdAsync(order.Id, userId))!;

        // Send order confirmation email
        try
        {
            var user = await _context.Users.FindAsync(userId);
            if (user != null && !string.IsNullOrEmpty(user.Email))
            {
                await _emailService.SendOrderConfirmationEmailAsync(
                    user.Email,
                    createDto.ShippingAddress.FullName,
                    orderDto.Id,
                    orderDto.TotalAmount,
                    orderDto.OrderItems
                );
            }
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Failed to send order confirmation email for order {OrderId}", order.Id);
            // Don't fail the order creation if email fails
        }

        return orderDto;
    }

    public async Task<OrderDto?> GetOrderByIdAsync(int orderId, string userId)
    {
        var order = await _context.Orders
            .Include(o => o.OrderItems)
            .ThenInclude(oi => oi.Product)
            .Include(o => o.User)
            .FirstOrDefaultAsync(o => o.Id == orderId && o.UserId == userId);

        return order == null ? null : MapToOrderDto(order);
    }

    public async Task<List<OrderDto>> GetUserOrdersAsync(string userId)
    {
        var orders = await _context.Orders
            .Include(o => o.OrderItems)
            .ThenInclude(oi => oi.Product)
            .Where(o => o.UserId == userId)
            .OrderByDescending(o => o.CreatedAt)
            .ToListAsync();

        return orders.Select(MapToOrderDto).ToList();
    }

    public async Task<List<OrderDto>> GetAllOrdersAsync()
    {
        var orders = await _context.Orders
            .Include(o => o.OrderItems)
            .ThenInclude(oi => oi.Product)
            .Include(o => o.User)
            .OrderByDescending(o => o.CreatedAt)
            .ToListAsync();

        return orders.Select(MapToOrderDto).ToList();
    }

    public async Task<OrderDto> UpdateOrderStatusAsync(int orderId, string newStatus)
    {
        var order = await _context.Orders
            .Include(o => o.OrderItems)
            .FirstOrDefaultAsync(o => o.Id == orderId);

        if (order == null)
        {
            throw new InvalidOperationException("Order not found");
        }

        order.OrderStatus = newStatus;
        order.UpdatedAt = DateTime.UtcNow;

        if (newStatus == "Shipped")
        {
            order.ShippedAt = DateTime.UtcNow;
        }
        else if (newStatus == "Delivered")
        {
            order.DeliveredAt = DateTime.UtcNow;
        }

        await _context.SaveChangesAsync();

        return (await GetOrderByIdAsync(order.Id, order.UserId))!;
    }

    public async Task<bool> CancelOrderAsync(int orderId, string userId)
    {
        var order = await _context.Orders
            .Include(o => o.OrderItems)
            .ThenInclude(oi => oi.ProductVariant)
            .FirstOrDefaultAsync(o => o.Id == orderId && o.UserId == userId);

        if (order == null || order.OrderStatus != "Pending")
        {
            return false;
        }

        // Restore stock
        foreach (var item in order.OrderItems)
        {
            item.ProductVariant.StockQuantity += item.Quantity;
        }

        order.OrderStatus = "Cancelled";
        order.UpdatedAt = DateTime.UtcNow;

        await _context.SaveChangesAsync();
        return true;
    }

    private static OrderDto MapToOrderDto(Order order)
    {
        return new OrderDto
        {
            Id = order.Id,
            OrderNumber = order.OrderNumber,
            UserId = order.UserId,
            SubTotal = order.SubTotal,
            ShippingCost = order.ShippingCost,
            Tax = order.Tax,
            Discount = order.Discount,
            TotalAmount = order.TotalAmount,
            OrderStatus = order.OrderStatus,
            PaymentMethod = order.PaymentMethod,
            PaymentStatus = order.PaymentStatus,
            ShippingAddress = new ShippingAddressDto
            {
                FullName = order.ShippingName,
                Email = order.ShippingEmail,
                PhoneNumber = order.ShippingPhone,
                AddressLine1 = order.ShippingAddressLine1,
                AddressLine2 = order.ShippingAddressLine2,
                City = order.ShippingCity,
                State = order.ShippingState,
                ZipCode = order.ShippingZipCode,
                Country = order.ShippingCountry
            },
            OrderItems = order.OrderItems.Select(oi => new OrderItemDto
            {
                Id = oi.Id,
                ProductId = oi.ProductId,
                ProductVariantId = oi.ProductVariantId,
                ProductName = oi.ProductName,
                Size = oi.Size,
                Color = oi.Color,
                Price = oi.Price,
                Quantity = oi.Quantity,
                TotalPrice = oi.TotalPrice
            }).ToList(),
            CreatedAt = order.CreatedAt,
            PaidAt = order.PaidAt,
            ShippedAt = order.ShippedAt,
            DeliveredAt = order.DeliveredAt
        };
    }

    private static string GenerateOrderNumber()
    {
        return $"ORD-{DateTime.UtcNow:yyyyMMddHHmmss}-{new Random().Next(1000, 9999)}";
    }
}
