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