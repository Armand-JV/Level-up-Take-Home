using System.Reflection.Metadata.Ecma335;
using FluentValidation;
using LevelUp.Application.Graduates;
using LevelUp.Domain.Entities;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.ActionConstraints;
using Microsoft.AspNetCore.Mvc.Infrastructure;
using Microsoft.VisualBasic;

namespace LevelUp.Api.Controllers;

[Route("api/[controller]")]
[ApiController]
public class GraduatesController(IGraduateService graduateService) : ControllerBase
{
    // vv May be needed for email validation vv
    //private readonly IValidator<Graduate> _validator;

    private readonly IGraduateService _graduateService = graduateService;
    // TODO add the graduate functionalities
    [HttpGet]
    public async Task<IActionResult> GetAll() => Ok(await _graduateService.GetAllGraduatesAsync());

    [HttpGet("{id:guid}")]
    public async Task<IActionResult> GetById(Guid id)
    {
        var graduate = await _graduateService.GetGraduateByIdAsync(id);
        if (graduate is null) return NotFound();

        return Ok(graduate);
    }

    [HttpPost]
    public async Task<IActionResult> CreateAsync([FromBody] Graduate graduate)
    {
        graduate = await _graduateService.CreateGraduateAsync(graduate);
        if (graduate == null)
        {
            return BadRequest();
        }

        return Ok(new{message ="Succesfully added a graduate!", data =graduate});
    }
    [HttpPut("{id:guid}")]
    public async Task<IActionResult> UpdateAsync(Guid id, [FromBody] Graduate graduate)
    {
        var updatedGraduate = await _graduateService.UpdateGraduateAsync(id, graduate);
        return Ok(new{message="Succesfully updated the graduate", data = updatedGraduate});
    }

    [HttpDelete("{id:guid}")]
    public async Task<IActionResult> DeleteAsync(Guid id) 
    {
        return Ok(await _graduateService.DeleteGraduateAsync(id));
    }

};
