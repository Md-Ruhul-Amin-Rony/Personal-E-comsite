using Azure.Storage.Blobs;
using Azure.Storage.Blobs.Models;
using EComAPI.Services.Interfaces;

namespace EComAPI.Services;

public class ImageService : IImageService
{
    private readonly IConfiguration _configuration;
    private readonly BlobServiceClient? _blobServiceClient;
    private readonly string _containerName;

    public ImageService(IConfiguration configuration)
    {
        _configuration = configuration;
        _containerName = _configuration["AzureStorage:ContainerName"] ?? "product-images";
        
        var connectionString = _configuration["AzureStorage:ConnectionString"];
        if (!string.IsNullOrEmpty(connectionString) && connectionString != "your_azure_storage_connection_string")
        {
            _blobServiceClient = new BlobServiceClient(connectionString);
        }
    }

    public async Task<string> UploadImageAsync(Stream imageStream, string fileName, string contentType)
    {
        if (_blobServiceClient == null)
        {
            // Fallback: Return a placeholder URL if Azure Storage is not configured
            return $"/images/{fileName}";
        }

        var containerClient = _blobServiceClient.GetBlobContainerClient(_containerName);
        await containerClient.CreateIfNotExistsAsync(PublicAccessType.Blob);

        var blobClient = containerClient.GetBlobClient(fileName);
        
        var blobHttpHeaders = new BlobHttpHeaders
        {
            ContentType = contentType
        };

        await blobClient.UploadAsync(imageStream, new BlobUploadOptions
        {
            HttpHeaders = blobHttpHeaders
        });

        return blobClient.Uri.ToString();
    }

    public async Task<bool> DeleteImageAsync(string imageUrl)
    {
        if (_blobServiceClient == null || string.IsNullOrEmpty(imageUrl))
        {
            return false;
        }

        try
        {
            var uri = new Uri(imageUrl);
            var fileName = Path.GetFileName(uri.LocalPath);
            
            var containerClient = _blobServiceClient.GetBlobContainerClient(_containerName);
            var blobClient = containerClient.GetBlobClient(fileName);
            
            return await blobClient.DeleteIfExistsAsync();
        }
        catch
        {
            return false;
        }
    }
}
