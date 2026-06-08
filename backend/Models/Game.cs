using System.ComponentModel.DataAnnotations;

namespace GameCollectionApi.Models;

public class Game
{
    public int Id { get; set; }

    [Required(ErrorMessage = "Title is required")]
    [StringLength(100, ErrorMessage = "Title can be at most 100 characters")]
    public string Title { get; set; } = string.Empty;

    [Required(ErrorMessage = "Genre is required")]
    [StringLength(50, ErrorMessage = "Genre can be at most 50 characters")]
    public string Genre { get; set; } = string.Empty;

    [Required(ErrorMessage = "Platform is required")]
    [StringLength(50, ErrorMessage = "Platform can be at most 50 characters")]
    public string Platform { get; set; } = string.Empty;

    [Range(1970, 2100, ErrorMessage = "Release year must be between 1970 and 2100")]
    public int ReleaseYear { get; set; }

    [Range(0, 10, ErrorMessage = "Rating must be between 0 and 10")]
    public double Rating { get; set; }

    [Range(0, 1000, ErrorMessage = "Price must be between 0 and 1000")]
    public decimal Price { get; set; }
}
