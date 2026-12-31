using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Share_BiteBack.Model.Master;
using System.Security.Claims;
namespace Share_BiteBack.Controllers;
[ApiController, Authorize, Route("api/rescue")]
public class RescueInsightsController : ControllerBase
{
    private readonly MasterModel db;
    public RescueInsightsController(MasterModel db) => this.db = db;
    [HttpGet("history")]
    public async Task<IActionResult> History()
    {
        if (!int.TryParse(User.FindFirstValue(ClaimTypes.NameIdentifier), out var id)) return Unauthorized();
        var name = User.FindFirstValue(ClaimTypes.Name);
        var q = db.Allfoodrequestssss.AsNoTracking().Where(x => x.status == "Completed");
        if (User.IsInRole("Food Seeker")) q = q.Where(x => x.userId == id);
        else if (User.IsInRole("Donor") && !string.IsNullOrEmpty(name)) q = q.Where(x => x.donation.userName == name);
        else if (!User.IsInRole("Admin")) return Forbid();
        return Ok(await q.OrderByDescending(x => x.requestDate).Select(x => new {
            x.requestId, x.requestDate, x.requestedQuantity, x.status, x.donation.foodName, donor = x.donation.userName
        }).ToListAsync());
    }
    [HttpGet("impact"), Authorize(Roles = "Admin")]
    public async Task<IActionResult> Impact()
    {
        var q = db.Allfoodrequestssss.AsNoTracking().Where(x => x.status == "Completed");
        return Ok(new { completedDeliveries = await q.CountAsync(),
            foodUnitsRescued = await q.SumAsync(x => (int?)x.requestedQuantity) ?? 0 });
    }
    [HttpGet("leaderboard"), Authorize(Roles = "Admin")]
    public async Task<IActionResult> Leaderboard() =>
        Ok(await db.Allfoodrequestssss.AsNoTracking().Where(x => x.status == "Completed")
            .GroupBy(x => x.donation.userName)
            .Select(g => new { donor = g.Key, deliveries = g.Count(), units = g.Sum(x => x.requestedQuantity) })
            .OrderByDescending(x => x.units).Take(10).ToListAsync());
    [HttpGet("recommendations"), Authorize(Roles = "Food Seeker")]
    public async Task<IActionResult> Recommendations([FromQuery] string? district)
    {
        var now = DateTime.Now;
        var q = db.donorDonations.AsNoTracking().Where(x => x.foodQuantity > 0 &&
            (x.foodExpiryDate == null || x.foodExpiryDate > now));
        if (!string.IsNullOrWhiteSpace(district)) q = q.Where(x => x.donorDistrict == district);
        return Ok(await q.OrderBy(x => x.foodExpiryDate == null).ThenBy(x => x.foodExpiryDate)
            .Take(10).Select(x => new { x.donationId, x.foodName, x.foodQuantity, x.foodExpiryDate, x.donorDistrict }).ToListAsync());
    }
    [HttpGet("updates")]
    public async Task<IActionResult> Updates()
    {
        if (!int.TryParse(User.FindFirstValue(ClaimTypes.NameIdentifier), out var id)) return Unauthorized();
        var name = User.FindFirstValue(ClaimTypes.Name);
        var q = db.Allfoodrequestssss.AsNoTracking();
        if (User.IsInRole("Food Seeker")) q = q.Where(x => x.userId == id);
        else if (User.IsInRole("Donor") && !string.IsNullOrEmpty(name)) q = q.Where(x => x.donation.userName == name);
        else if (User.IsInRole("Volunteer") || User.IsInRole("Admin")) { }
        else return Forbid();
        return Ok(await q.OrderByDescending(x => x.requestId).Take(20).Select(x => new {
            x.requestId, x.status, x.requestDate, x.donation.foodName
        }).ToListAsync());
    }
}
