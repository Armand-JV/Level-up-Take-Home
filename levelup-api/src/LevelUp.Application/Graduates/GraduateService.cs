using LevelUp.Application.Common.Interfaces;
using LevelUp.Domain.Entities;
using LevelUp.Application.Graduates;

namespace LevelUp.Application.Graduates;

public class GraduateService : IGraduateService
{
    private readonly IRepository<Graduate> _graduates;

    public GraduateService(IRepository<Graduate> graduates) //DI 
    {
        _graduates = graduates;
    }

    // TODO: Implement IGraduateService using _graduates.
    public async Task<IEnumerable<Graduate>> GetAllGraduatesAsync()
    {
        return await _graduates.GetAllAsync();
    }
    

    public async Task<Graduate?> GetGraduateByIdAsync(Guid id)
    {
        var graduate = await _graduates.GetByIdAsync(id);
        if (graduate is null) return null;
        return graduate;
    }

    public async Task<Graduate> CreateGraduateAsync(Graduate graduate)
    {
        graduate.DateCreated = DateTime.UtcNow;
        if(graduate.Skills  is not null)
        {
            foreach(var skill in graduate.Skills)
            {
                skill.GraduateId = Guid.NewGuid();
            }
        }
        return await _graduates.CreateAsync(graduate);
    }

    public async Task<bool> UpdateGraduateAsync(Guid id, Graduate updatedGraduate)
    {
        var originalGraduate = await _graduates.GetByIdAsync(id);
        if (originalGraduate is null) return false;

        originalGraduate.FirstName = updatedGraduate.FirstName;
        originalGraduate.LastName = updatedGraduate.LastName;
        originalGraduate.EmailAddress = updatedGraduate.EmailAddress;
        originalGraduate.DateOfBirth = updatedGraduate.DateOfBirth;
        originalGraduate.Skills = updatedGraduate.Skills;
        originalGraduate.DateEdited = DateTime.Now;

        await _graduates.UpdateAsync(originalGraduate);
        return true;
    }

    public async Task<bool> DeleteGraduateAsync(Guid id)
    {
        var originalGraduate = await _graduates.GetByIdAsync(id);
        if (originalGraduate is null) return false;

        originalGraduate.IsDeleted = true;

        // Used google AI to figure out forgot to call the repository updated method.(on next line)
        await _graduates.UpdateAsync(originalGraduate);
        return true;

    }
};
