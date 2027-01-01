using System.Security.Claims;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Share_BiteBack.Model.Master;
namespace Share_BiteBack.Controllers;
[Authorize]
[ApiController]
[Route("api/[controller]")]
public class SupportController(MasterModel db) : ControllerBase
{
    int CurrentUserId => int.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier)!);
    [HttpGet("messages/{reportOwnerId:int?}")]
    public async Task<IActionResult> Messages(int? reportOwnerId)
    {
        var me = CurrentUserId;
        var owner = User.IsInRole("Admin") ? reportOwnerId ?? me : me;
        if (!User.IsInRole("Admin") && reportOwnerId.HasValue && reportOwnerId.Value != me) return Forbid();
        var rows = await db.SupportMessages.AsNoTracking().Where(x => x.reportOwnerId == owner).OrderBy(x => x.sentAt).ThenBy(x => x.supportMessageId).Select(x => new { messageId = x.supportMessageId, x.reportOwnerId, x.senderId, x.message, x.sentAt }).ToListAsync();
        return Ok(rows);
    }
    [HttpGet("reports")]
    public async Task<IActionResult> Reports()
    {
        if (!User.IsInRole("Admin")) return Forbid();
        var rows = await db.SupportMessages.AsNoTracking().GroupBy(x => x.reportOwnerId).Select(g => new { userId = g.Key, lastMessage = g.OrderByDescending(x => x.sentAt).Select(x => x.message).FirstOrDefault(), lastMessageAt = g.Max(x => x.sentAt) }).Join(db.Users.AsNoTracking(), x => x.userId, u => u.userId, (x,u) => new { userId = u.userId, userName = u.userName, userRole = u.userRole, x.lastMessage, x.lastMessageAt }).OrderByDescending(x => x.lastMessageAt).ToListAsync();
        return Ok(rows);
    }
}