using LevelUp.Application.Common.Interfaces;
using LevelUp.Domain.Entities;
using LevelUp.Application.Graduates;

namespace LevelUp.Application.Graduates;

public class GraduateService : IGraduateService
{
    private readonly IRepository<Graduate> _graduates;

    public GraduateService(IRepository<Graduate> graduates)
    {
        _graduates = graduates;
    }

    // TODO: Implement IGraduateService using _graduates.
    public async Task<IEnumerable<Graduate>> GetAllGraduatesAsync()
    {
        return await _graduates.GetGraduateAsync();
    }

    public async Task<IEnumerable<Graduate>> GetAllGraduatesAsync()
    {
        return await _graduates.GetAllAsync();
    }
    public async Task<Graduate> GetGraduateById(int id) => 
        _graduates.(g => g.Id == id);
    public bool DeleteGraduateAsync(int id)
    {
        var graduate = GetGraduateById(id);
        if (graduate is null) return false;

        _graduates.Remove(graduate);
        return true;
    }
};
