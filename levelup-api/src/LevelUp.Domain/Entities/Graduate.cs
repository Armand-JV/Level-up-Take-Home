using System.ComponentModel.DataAnnotations;
using System.Runtime.CompilerServices;
using LevelUp.Domain.Common;

namespace LevelUp.Domain.Entities;

/// <summary>
/// A Level Up graduate.
/// </summary>
public class Graduate : IEntity
{
    // Added the remaining properties listed in the Practical Assessment document.
    public Guid GraduateId { get; set; }
    public string FirstName { get; set; }
    public string LastName { get; set; }
    public string EmailAddress { get; set; }
    public string Phonenumber { get; set; }
    public DateOnly DateOfBirth { get; set; }
    public int Age
    {
        get
        {
            var today = DateOnly.FromDateTime(DateTime.Today);
            var age = today.Year - DateOfBirth.Year;
            if (DateOfBirth > today.AddYears(-age)) age--;
            return age;
        }
    }
    public DateTime DateCreated { get; set; }
    public DateTime? DateEdited { get; set; }
    public bool IsDeleted { get; set; }
    public ICollection<Skill> Skills { get; set; } = new List<Skill>();
   

    // Exposes GraduateId to the generic repositories without adding a second "Id" property
    // to the model (explicit interface members are ignored by EF Core and the JSON serializer).
    Guid IEntity.Id => GraduateId;
}
