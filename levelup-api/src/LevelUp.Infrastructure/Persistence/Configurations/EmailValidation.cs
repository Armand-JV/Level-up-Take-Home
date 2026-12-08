using FluentValidation;
using FluentValidation.Validators;
using LevelUp.Domain.Entities;

namespace LevelUp.Infrastructure.Persistence.Configurations;

public class EmailValidation : AbstractValidator<Graduate>
{
    public EmailValidation()
    {
        RuleFor(g => g.EmailAddress).NotEmpty().WithMessage("Email Address cannot be empty").EmailAddress().WithMessage("Please enter a valid email addres").MaximumLength(254);
    }
}