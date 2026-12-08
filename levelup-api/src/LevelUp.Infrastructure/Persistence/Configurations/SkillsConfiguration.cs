using LevelUp.Domain.Entities;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using System.ComponentModel.DataAnnotations;
namespace LevelUp.Infrastructure.Persistence.Configurations;

public class SkillsConfiguration : IEntityTypeConfiguration<Skill>
{
    public void Configure(EntityTypeBuilder<Skill> builder)
    {
        builder.ToTable("Skills");

        builder.HasKey(g => g.SkillID);

        builder.Property(g => g.SkillID).ValueGeneratedOnAdd();
        builder.Property(g => g.SkillName).IsRequired().HasMaxLength(50);
        builder.Property(g => g.SkillLevel).IsRequired().HasMaxLength(50);
    }
}
