using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace LevelUp.Infrastructure.Migrations
{
    /// <inheritdoc />
    public partial class SkillsRenameAndRelationshipLink : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_Skills_Graduates_GraduateId",
                table: "Skills");

            migrationBuilder.DropIndex(
                name: "IX_Skills_GraduateId",
                table: "Skills");

            migrationBuilder.CreateTable(
                name: "GraduateSkill",
                columns: table => new
                {
                    GraduatesGraduateId = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    SkillsSkillID = table.Column<Guid>(type: "uniqueidentifier", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_GraduateSkill", x => new { x.GraduatesGraduateId, x.SkillsSkillID });
                    table.ForeignKey(
                        name: "FK_GraduateSkill_Graduates_GraduatesGraduateId",
                        column: x => x.GraduatesGraduateId,
                        principalTable: "Graduates",
                        principalColumn: "GraduateId",
                        onDelete: ReferentialAction.Cascade);
                    table.ForeignKey(
                        name: "FK_GraduateSkill_Skills_SkillsSkillID",
                        column: x => x.SkillsSkillID,
                        principalTable: "Skills",
                        principalColumn: "SkillID",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateIndex(
                name: "IX_GraduateSkill_SkillsSkillID",
                table: "GraduateSkill",
                column: "SkillsSkillID");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "GraduateSkill");

            migrationBuilder.CreateIndex(
                name: "IX_Skills_GraduateId",
                table: "Skills",
                column: "GraduateId");

            migrationBuilder.AddForeignKey(
                name: "FK_Skills_Graduates_GraduateId",
                table: "Skills",
                column: "GraduateId",
                principalTable: "Graduates",
                principalColumn: "GraduateId",
                onDelete: ReferentialAction.Cascade);
        }
    }
}
