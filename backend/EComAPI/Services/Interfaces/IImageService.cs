namespace EComAPI.Services.Interfaces;

public interface IImageService
{
    Task<string> UploadImageAsync(Stream imageStream, string fileName, string contentType);
    Task<bool> DeleteImageAsync(string imageUrl);
}
