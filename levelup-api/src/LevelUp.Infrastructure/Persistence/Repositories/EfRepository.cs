using LevelUp.Application.Common.Interfaces;
using LevelUp.Domain.Common;
using LevelUp.Domain.Entities;
using Microsoft.EntityFrameworkCore;

namespace LevelUp.Infrastructure.Persistence.Repositories;

/// <summary>
/// <see cref="IRepository{T}"/> backed by EF Core. Used for both the In-Memory and SQL Server providers.
/// </summary>
public class EfRepository<T>(LevelUpDbContext context) : IRepository<T> where T : class, IEntity
{
    private readonly LevelUpDbContext _context = context;
    private readonly DbSet<T> _set = context.Set<T>();

        public async Task<IEnumerable<Graduate>> GetAllGraduatesAsync()
    {
        return await _context.Graduates.ToListAsync();
    }
        public async Task<Graduate?> GetByIdAsync(int id)
    {
        return await _context.Graduates.FindAsync(id);
    }

        public async Task<Graduate> CreateAsync(Graduate graduate)
    {
        _context.Graduates.Add(graduate);
        await _context.SaveChangesAsync();
        return graduate;
    }
public async Task<bool> UpdateAsync(Graduate graduate)
    {
        _context.Graduates.Update(graduate);
        return await _context.SaveChangesAsync() > 0;
    }

    public async Task<bool> DeleteAsync(int id)
    {
        var graduate = await _context.Graduates.FindAsync(id);
        if (graduate == null) return false;

        _context.Graduates.Remove(graduate);
        return await _context.SaveChangesAsync() > 0;
    }
}
