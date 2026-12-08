namespace LevelUp.Application.Graduates;
using LevelUp.Domain.Entities;
/// <summary>
/// Use cases for managing graduates. Controllers call this service; this service calls the repository.
/// </summary>
public interface IGraduateService 
{
    // TODO: Define the operations the API needs (create, update, delete, view all, view one).

    //View all
    Task<IEnumerable<Graduate>> GetAllGraduatesAsync();
    //View one by Id
    Task<Graduate?> GetGraduateByIdAsync(Guid id);
    //Create a new graduate
    Task<Graduate> CreateGraduateAsync(Graduate graduate);
    //Update a existing graduate
    Task<bool> UpdateGraduateAsync(Guid id, Graduate updatedGraduate);

    Task<bool> DeleteGraduateAsync(Guid id);
};
