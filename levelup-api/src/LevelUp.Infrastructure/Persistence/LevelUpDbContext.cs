using System.Runtime.ExceptionServices;
using LevelUp.Domain.Entities;
using Microsoft.EntityFrameworkCore;


namespace LevelUp.Infrastructure.Persistence;

/// <summary>EF Core context, used by both the In-Memory and SQL Server providers.</summary>
public class LevelUpDbContext(DbContextOptions<LevelUpDbContext> options) : DbContext(options)
{
    public DbSet<Graduate> Graduates => Set<Graduate>();
    public DbSet<Skill> Skills => Set<Skill>(); 


    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        // Picks up every IEntityTypeConfiguration<T> in this project (see Persistence/Configurations).
        modelBuilder.ApplyConfigurationsFromAssembly(typeof(LevelUpDbContext).Assembly);
        modelBuilder.Entity<Graduate>().HasQueryFilter(g => !g.IsDeleted);
    }
}
