using EComAPI.DTOs.Auth;
using EComAPI.Models;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace EComAPI.Controllers;

[ApiController]
[Route("api/[controller]")]
[Authorize(Roles = "Admin")]
public class UsersController : ControllerBase
{
    private readonly UserManager<ApplicationUser> _userManager;

    public UsersController(UserManager<ApplicationUser> userManager)
    {
        _userManager = userManager;
    }

    [HttpGet]
    public async Task<ActionResult<List<UserDto>>> GetAllUsers()
    {
        var users = await _userManager.Users.ToListAsync();
        var userDtos = new List<UserDto>();

        foreach (var user in users)
        {
            var roles = await _userManager.GetRolesAsync(user);
            userDtos.Add(new UserDto
            {
                Id = user.Id,
                Email = user.Email!,
                FirstName = user.FirstName ?? string.Empty,
                LastName = user.LastName ?? string.Empty,
                Roles = roles.ToList()
            });
        }

        return Ok(userDtos);
    }

    [HttpPost("{userId}/assign-role")]
    public async Task<ActionResult> AssignRole(string userId, [FromBody] AssignRoleDto dto)
    {
        var user = await _userManager.FindByIdAsync(userId);
        if (user == null)
        {
            return NotFound(new { message = "User not found" });
        }

        // Validate role
        if (dto.Role != "Admin" && dto.Role != "Customer")
        {
            return BadRequest(new { message = "Invalid role. Must be 'Admin' or 'Customer'" });
        }

        // Check if user already has this role
        var userRoles = await _userManager.GetRolesAsync(user);
        if (userRoles.Contains(dto.Role))
        {
            return BadRequest(new { message = $"User already has {dto.Role} role" });
        }

        var result = await _userManager.AddToRoleAsync(user, dto.Role);
        if (!result.Succeeded)
        {
            return BadRequest(new { message = "Failed to assign role", errors = result.Errors });
        }

        return Ok(new { message = $"{dto.Role} role assigned successfully" });
    }

    [HttpDelete("{userId}/remove-role")]
    public async Task<ActionResult> RemoveRole(string userId, [FromBody] AssignRoleDto dto)
    {
        var user = await _userManager.FindByIdAsync(userId);
        if (user == null)
        {
            return NotFound(new { message = "User not found" });
        }

        // Prevent removing last admin
        if (dto.Role == "Admin")
        {
            var admins = await _userManager.GetUsersInRoleAsync("Admin");
            if (admins.Count <= 1)
            {
                return BadRequest(new { message = "Cannot remove the last admin user" });
            }
        }

        var result = await _userManager.RemoveFromRoleAsync(user, dto.Role);
        if (!result.Succeeded)
        {
            return BadRequest(new { message = "Failed to remove role", errors = result.Errors });
        }

        return Ok(new { message = $"{dto.Role} role removed successfully" });
    }
}

public class AssignRoleDto
{
    public string Role { get; set; } = string.Empty;
}
