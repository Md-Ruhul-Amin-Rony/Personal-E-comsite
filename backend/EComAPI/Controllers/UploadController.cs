using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using EComAPI.Services;

namespace EComAPI.Controllers;

[ApiController]
[Route("api/[controller]")]
public class UploadController : ControllerBase
{
    private readonly IImageUploadService _imageUploadService;
    private readonly ILogger<UploadController> _logger;

    public UploadController(IImageUploadService imageUploadService, ILogger<UploadController> logger)
    {
        _imageUploadService = imageUploadService;
        _logger = logger;
    }

    [Authorize(Roles = "Admin")]
    [HttpPost("image")]
    [RequestSizeLimit(5_242_880)] // 5MB
    public async Task<ActionResult> UploadImage(IFormFile file, [FromQuery] string folder = "products")
    {
        try
        {
            if (file == null || file.Length == 0)
            {
                return BadRequest(new { message = "No file uploaded" });
            }

            var result = await _imageUploadService.UploadImageAsync(file, folder);

            return Ok(new
            {
                url = result.SecureUrl.ToString(),
                publicId = result.PublicId,
                width = result.Width,
                height = result.Height,
                format = result.Format
            });
        }
        catch (ArgumentException ex)
        {
            return BadRequest(new { message = ex.Message });
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error uploading image");
            return StatusCode(500, new { message = "An error occurred while uploading the image" });
        }
    }

    [Authorize(Roles = "Admin")]
    [HttpDelete("image")]
    public async Task<ActionResult> DeleteImage([FromQuery] string publicId)
    {
        try
        {
            if (string.IsNullOrEmpty(publicId))
            {
                return BadRequest(new { message = "Public ID is required" });
            }

            await _imageUploadService.DeleteImageAsync(publicId);
            return Ok(new { message = "Image deleted successfully" });
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error deleting image");
            return StatusCode(500, new { message = "An error occurred while deleting the image" });
        }
    }
}
