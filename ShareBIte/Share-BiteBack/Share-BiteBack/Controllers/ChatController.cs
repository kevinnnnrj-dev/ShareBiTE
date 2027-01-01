using System.Security.Claims;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Share_BiteBack.Model.Master;
namespace Share_BiteBack.Controllers;
[Authorize]
[ApiController]
[Route("api/[controller]")]
public class ChatController(MasterModel db) : ControllerBase
{
    int CurrentUserId => int.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier)!);
    [HttpGet("users")]
    public async Task<IActionResult> Users([FromQuery] string? search)
    {
        var me = CurrentUserId;
        var query = db.Users.AsNoTracking().Where(x => x.userId != me);
        if (string.IsNullOrWhiteSpace(search))
            query = query.Where(x => db.ChatMessages.Any(m => (m.senderId == me && m.receiverId == x.userId) || (m.senderId == x.userId && m.receiverId == me)));
        else
        {
            var term = search.Trim();
            query = query.Where(x => x.userName.Contains(term) || x.userRole.Contains(term));
        }
        var users = await query.Select(x => new {
            x.userId, x.userName, x.userRole,
            lastMessage = db.ChatMessages.Where(m => (m.senderId == x.userId && m.receiverId == me) || (m.senderId == me && m.receiverId == x.userId)).OrderByDescending(m => m.sentAt).Select(m => m.message).FirstOrDefault(),
            lastMessageAt = db.ChatMessages.Where(m => (m.senderId == x.userId && m.receiverId == me) || (m.senderId == me && m.receiverId == x.userId)).Max(m => (DateTime?)m.sentAt)
        }).OrderByDescending(x => x.lastMessageAt).ThenBy(x => x.userName).ToListAsync();
        return Ok(users);
    }
    [HttpGet("messages/{otherUserId:int}")]
    public async Task<IActionResult> Messages(int otherUserId)
    {
        var me = CurrentUserId;
        var sent = db.ChatMessages.AsNoTracking().Where(x => x.senderId == me && x.receiverId == otherUserId)
            .OrderByDescending(x => x.sentAt).Take(50)
            .Select(x => new { x.messageId, x.senderId, x.receiverId, x.message, x.sentAt });
        var received = db.ChatMessages.AsNoTracking().Where(x => x.senderId == otherUserId && x.receiverId == me)
            .OrderByDescending(x => x.sentAt).Take(50)
            .Select(x => new { x.messageId, x.senderId, x.receiverId, x.message, x.sentAt });
        var rows = await sent.Concat(received).OrderByDescending(x => x.sentAt).Take(50).ToListAsync();
        return Ok(rows.OrderBy(x => x.sentAt));
    }
}