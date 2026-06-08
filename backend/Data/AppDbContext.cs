using GameCollectionApi.Models;
using Microsoft.EntityFrameworkCore;

namespace GameCollectionApi.Data;

public class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options)
    {
    }

    public DbSet<Game> Games => Set<Game>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<Game>().HasData(
            new Game
            {
                Id = 1,
                Title = "Minecraft",
                Genre = "Sandbox",
                Platform = "PC",
                ReleaseYear = 2011,
                Rating = 9.5,
                Price = 29.99m
            },
            new Game
            {
                Id = 2,
                Title = "Counter-Strike 2",
                Genre = "Shooter",
                Platform = "PC",
                ReleaseYear = 2023,
                Rating = 8.5,
                Price = 0m
            },
            new Game
            {
                Id = 3,
                Title = "The Witcher 3",
                Genre = "RPG",
                Platform = "PC",
                ReleaseYear = 2015,
                Rating = 9.7,
                Price = 39.99m
            }
        );
    }
}
