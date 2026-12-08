namespace LevelUp.Application.Graduates;
using LevelUp.Domain.Entities;
/// <summary>
/// Use cases for managing graduates. Controllers call this service; this service calls the repository.
/// </summary>
public interface IGraduateService
{
    // TODO: Define the operations the API needs (create, update, delete, view all, view one).
    
    Task<Graduate> GetGraduateByIdAsync(int Id);
    Task<Graduate> CreateGraduateAsync(Graduate graduate);

    // Put operation
    //  Graduate? UpdateGraduateAsync(int Id, updateGraduate updateGraduate)
    bool DeleteGraduateAsync(int Id);
};
