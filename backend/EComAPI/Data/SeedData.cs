using EComAPI.Models;
using Microsoft.AspNetCore.Identity;

namespace EComAPI.Data;

public static class SeedData
{
    public static async Task Initialize(IServiceProvider serviceProvider, UserManager<ApplicationUser> userManager, RoleManager<IdentityRole> roleManager)
    {
        // Create roles
        string[] roleNames = { "Admin", "Customer" };
        
        foreach (var roleName in roleNames)
        {
            var roleExist = await roleManager.RoleExistsAsync(roleName);
            if (!roleExist)
            {
                await roleManager.CreateAsync(new IdentityRole(roleName));
            }
        }

        // Create admin user
        var adminEmail = "admin@ecommerce.com";
        var adminUser = await userManager.FindByEmailAsync(adminEmail);

        if (adminUser == null)
        {
            var admin = new ApplicationUser
            {
                UserName = adminEmail,
                Email = adminEmail,
                EmailConfirmed = true,
                FirstName = "Admin",
                LastName = "User",
                CreatedAt = DateTime.UtcNow
            };

            var result = await userManager.CreateAsync(admin, "Admin@123!");
            if (result.Succeeded)
            {
                await userManager.AddToRoleAsync(admin, "Admin");
            }
        }

        // Seed sample categories
        using var scope = serviceProvider.CreateScope();
        var context = scope.ServiceProvider.GetRequiredService<ApplicationDbContext>();

        if (!context.Categories.Any())
        {
            var categories = new List<Category>
            {
                new Category { Name = "Men", Slug = "men", Description = "Men's Collection", IsActive = true, DisplayOrder = 1 },
                new Category { Name = "Women", Slug = "women", Description = "Women's Collection", IsActive = true, DisplayOrder = 2 },
                new Category { Name = "Shoes", Slug = "shoes", Description = "Footwear Collection", IsActive = true, DisplayOrder = 3 },
                new Category { Name = "Clothing", Slug = "clothing", Description = "Apparel Collection", IsActive = true, DisplayOrder = 4 }
            };

            await context.Categories.AddRangeAsync(categories);
            await context.SaveChangesAsync();
        }
    }
}
