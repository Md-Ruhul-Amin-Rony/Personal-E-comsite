using EComAPI.Models;

namespace EComAPI.Services.Interfaces;

public interface ICouponService
{
    Task<Coupon?> ValidateCouponAsync(string code, decimal orderAmount);
    Task<decimal> CalculateDiscountAsync(Coupon coupon, decimal orderAmount);
    Task<Coupon> CreateCouponAsync(Coupon coupon);
    Task<List<Coupon>> GetAllCouponsAsync();
}
