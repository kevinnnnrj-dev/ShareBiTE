using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Share_BiteBack.Model.Master;

namespace Share_BiteBack.Controllers;

[ApiController]
[Route("api/analytics")]
[Authorize(Roles = "Admin")]
public class AnalyticsController : ControllerBase
{
    private readonly MasterModel db;
    public AnalyticsController(MasterModel db) => this.db = db;

    [HttpGet]
    public async Task<IActionResult> Get()
    {
        var donations = await db.donorDonations.CountAsync();
        var users = await db.Users.CountAsync();
        var requests = await db.Allfoodrequestssss.CountAsync();
        var completed = await db.Allfoodrequestssss.CountAsync(x => x.status == "Completed");
        var pending = await db.Allfoodrequestssss.CountAsync(x => x.status == "Pending");
        var quantity = await db.Allfoodrequestssss.Where(x => x.status == "Completed")
            .SumAsync(x => (int?)x.requestedQuantity) ?? 0;
        return Ok(new { donations, users, requests, completed, pending, quantity });
    }
}
