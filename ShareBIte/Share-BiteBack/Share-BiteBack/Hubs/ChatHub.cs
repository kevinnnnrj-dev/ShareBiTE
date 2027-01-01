using System.Security.Claims;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.SignalR;
using Microsoft.EntityFrameworkCore;
using Share_BiteBack.Model;
using Share_BiteBack.Model.Master;
namespace Share_BiteBack.Hubs;
[Authorize]
public class ChatHub(MasterModel db) : Hub
{
    public async Task SendMessage(int receiverId, string message)
    {
        var senderId = int.Parse(Context.User!.FindFirstValue(ClaimTypes.NameIdentifier)!);
        message = (message ?? "").Trim();
        if (message.Length == 0 || message.Length > 2000 || senderId == receiverId) return;
        if (!await db.Users.AnyAsync(u => u.userId == receiverId)) return;
        var saved = new ChatMessage { senderId = senderId, receiverId = receiverId, message = message, sentAt = DateTime.UtcNow };
        db.ChatMessages.Add(saved);
        await db.SaveChangesAsync();
        await Clients.Users(new[] { senderId.ToString(), receiverId.ToString() }).SendAsync("ReceiveMessage", new {
            saved.messageId, saved.senderId, saved.receiverId, saved.message, saved.sentAt
        });
    }
}