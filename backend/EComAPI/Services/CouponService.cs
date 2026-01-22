using EComAPI.Data;
using EComAPI.Models;
using EComAPI.Services.Interfaces;
using Microsoft.EntityFrameworkCore;

namespace EComAPI.Services;

public class CouponService : ICouponService
{
    private readonly ApplicationDbContext _context;

    public CouponService(ApplicationDbContext context)
    {
        _context = context;
    }

    public async Task<Coupon?> ValidateCouponAsync(string code, decimal orderAmount)
    {
        var coupon = await _context.Coupons
            .FirstOrDefaultAsync(c => c.Code == code && c.IsActive);

        if (coupon == null) return null;

        // Check date validity
        if (DateTime.UtcNow < coupon.StartDate || DateTime.UtcNow > coupon.EndDate)
        {
            return null;
        }

        // Check minimum purchase amount
        if (coupon.MinimumPurchaseAmount.HasValue && orderAmount < coupon.MinimumPurchaseAmount.Value)
        {
            return null;
        }

        // Check usage limit
        if (coupon.UsageLimit.HasValue && coupon.UsedCount >= coupon.UsageLimit.Value)
        {
            return null;
        }

        return coupon;
    }

    public async Task<decimal> CalculateDiscountAsync(Coupon coupon, decimal orderAmount)
    {
        decimal discount;

        if (coupon.DiscountType == "Percentage")
        {
            discount = orderAmount * (coupon.DiscountValue / 100);
        }
        else // Fixed
        {
            discount = coupon.DiscountValue;
        }

        // Apply maximum discount limit
        if (coupon.MaximumDiscountAmount.HasValue && discount > coupon.MaximumDiscountAmount.Value)
        {
            discount = coupon.MaximumDiscountAmount.Value;
        }

        return await Task.FromResult(discount);
    }

    public async Task<Coupon> CreateCouponAsync(Coupon coupon)
    {
        _context.Coupons.Add(coupon);
        await _context.SaveChangesAsync();
        return coupon;
    }

    public async Task<List<Coupon>> GetAllCouponsAsync()
    {
        return await _context.Coupons.OrderByDescending(c => c.CreatedAt).ToListAsync();
    }
}
