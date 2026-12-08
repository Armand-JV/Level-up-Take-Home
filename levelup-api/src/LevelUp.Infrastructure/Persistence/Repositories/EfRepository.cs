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

        virtual public async Task<IEnumerable<T>> GetAllAsync()
    {
        return await _context.Set<T>().ToListAsync(); 
    }   
        virtual public async Task<T?> GetByIdAsync(Guid id)
    {
        return await _context.Set<T>().FindAsync(id);
    }

        public async Task<T> CreateAsync(T graduate)
    {
        _context.Set<T>().Add(graduate);
        await _context.SaveChangesAsync();
        return graduate;
    }
public async Task<bool> UpdateAsync(T graduate)
    {
        _context.Set<T>().Update(graduate);
        return await _context.SaveChangesAsync() > 0;
    }

    public async Task<bool> DeleteAsync(Guid id)
    {
        var graduate = await _context.Set<T>().FindAsync(id);
        if (graduate == null) return false;

        _context.Set<T>().Remove(graduate);
        return await _context.SaveChangesAsync() > 0;
    }
}
