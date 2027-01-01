using System.Collections.Concurrent;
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
    private static readonly ConcurrentDictionary<string, ConcurrentDictionary<string, byte>> Connections = new();
    public override async Task OnConnectedAsync()
    {
        var id = Context.UserIdentifier!;
        var connections = Connections.GetOrAdd(id, _ => new());
        var first = connections.IsEmpty;
        connections.TryAdd(Context.ConnectionId, 0);
        await Clients.Caller.SendAsync("OnlineUsers", Connections.Keys.ToArray());
        if (first) await Clients.Others.SendAsync("UserOnline", id);
        if (Context.User?.IsInRole("Admin") == true) await Groups.AddToGroupAsync(Context.ConnectionId, "ShareBiteAdmins");
        else await Groups.AddToGroupAsync(Context.ConnectionId, $"SupportUser_{id}");
        await base.OnConnectedAsync();
    }
    public override async Task OnDisconnectedAsync(Exception? exception)
    {
        var id = Context.UserIdentifier!;
        if (Connections.TryGetValue(id, out var connections))
        {
            connections.TryRemove(Context.ConnectionId, out _);
            if (connections.IsEmpty && Connections.TryRemove(id, out _))
                await Clients.All.SendAsync("UserOffline", id);
        }
        await base.OnDisconnectedAsync(exception);
    }
    public async Task SendSupportMessage(int reportOwnerId, string message, string clientMessageId)
    {
        var senderId = int.Parse(Context.User!.FindFirstValue(ClaimTypes.NameIdentifier)!);
        var isAdmin = Context.User.IsInRole("Admin");
        if (!isAdmin) reportOwnerId = senderId;
        message = (message ?? "").Trim();
        if (message.Length == 0 || message.Length > 2000 || !await db.Users.AnyAsync(u => u.userId == reportOwnerId)) return;
        var saved = new SupportMessage { reportOwnerId = reportOwnerId, senderId = senderId, message = message, sentAt = DateTime.UtcNow };
        db.SupportMessages.Add(saved);
        await db.SaveChangesAsync();
        var payload = new { saved.supportMessageId, saved.reportOwnerId, saved.senderId, saved.message, saved.sentAt, clientMessageId };
        await Clients.Group("ShareBiteAdmins").SendAsync("ReceiveSupportMessage", payload);
        await Clients.Group($"SupportUser_{reportOwnerId}").SendAsync("ReceiveSupportMessage", payload);
    }

    public async Task SendMessage(int receiverId, string message, string clientMessageId)
    {
        var senderId = int.Parse(Context.User!.FindFirstValue(ClaimTypes.NameIdentifier)!);
        message = (message ?? "").Trim();
        if (message.Length == 0 || message.Length > 2000 || senderId == receiverId) return;
        if (!await db.Users.AnyAsync(u => u.userId == receiverId)) return;
        var saved = new ChatMessage { senderId = senderId, receiverId = receiverId, message = message, sentAt = DateTime.UtcNow };
        db.ChatMessages.Add(saved);
        await db.SaveChangesAsync();
        await Clients.Users(new[] { senderId.ToString(), receiverId.ToString() }).SendAsync("ReceiveMessage", new {
            saved.messageId, saved.senderId, saved.receiverId, saved.message, saved.sentAt, clientMessageId
        });
    }
}