using LevelUp.Domain.Common;

namespace LevelUp.Application.Common.Interfaces;

/// <summary>
/// Generic data access abstraction. The Application layer depends only on this interface;
/// the Infrastructure layer decides where the data actually lives
/// (EF Core In-Memory, SQL Server or a JSON file — see <c>Database:Provider</c> in appsettings).
/// </summary>
public interface IRepository<T> where T : class, IEntity
{    
    // TODO: Define the data access operations your services need.
    Task<IEnumerable<T>> GetAllAsync();
    Task<T?> GetByIdAsync(int id);
    Task CreateAsync(T entity);
    void Update(T entity);
    void Delete(T entity);
    Task SaveChangesAsync();
}
