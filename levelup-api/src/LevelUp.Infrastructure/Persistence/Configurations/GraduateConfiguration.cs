using LevelUp.Domain.Entities;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using System.ComponentModel.DataAnnotations;
namespace LevelUp.Infrastructure.Persistence.Configurations;

public class GraduateConfiguration : IEntityTypeConfiguration<Graduate> 
{
    public void Configure(EntityTypeBuilder<Graduate> builder) 
    {
        builder.ToTable("Graduates");

        builder.HasKey(g => g.GraduateId);

        // The application assigns the Guid, so the EF providers and the JSON file provider behave the same.
        builder.Property(g => g.GraduateId).ValueGeneratedOnAdd();

        // TODO: Configure the remaining columns (required fields, max lengths, ...).
        builder.Property(g => g.FirstName).IsRequired().HasMaxLength(50);
        builder.Property(g => g.LastName).IsRequired().HasMaxLength(50);
        builder.Property(g => g.Phonenumber).IsRequired().HasMaxLength(12);
        builder.Property(g => g.Phonenumber).IsRequired().HasMaxLength(50);
        builder.Property(g => g.DateOfBirth).IsRequired();
        // Email validation will be done in a The EmailValidation.cs file so I can use the AbstractValidator Interface without altering this class.
    
    }
} 
