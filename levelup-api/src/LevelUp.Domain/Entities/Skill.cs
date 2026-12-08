using System.ComponentModel.DataAnnotations;
using LevelUp.Domain.Common;
using LevelUp.Domain.Entities;

/// <summary>
/// This Class is the skils of the graduates so that the SoftServe Team can align the skills with their needs.
/// </summary>

public enum SkillLevel
{
    Beginner,
    Intermediate,
    Experienced
}
public class Skill : IEntity
{
    [Key]
    public Guid SkillID { get; set; }
    public string SkillName { get; set; }
    public string SkillLevel  { get; set; } //Beginner, Intermediate, Experienced 
    public Guid GraduateId { get; set; }

    Guid IEntity.Id => SkillID;
}