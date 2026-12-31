using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.SignalR;
using Microsoft.EntityFrameworkCore;
using Share_BiteBack.Model;
using Share_BiteBack.Model.Master;
using System.Security.Claims;

namespace Share_BiteBack.Hubs
{
    [Authorize(Roles = "Admin,Donor,Food Seeker")]
    public class ChatHub : Hub
    {
        private readonly MasterModel db;
        public ChatHub(MasterModel db) { this.db = db; }
        private int Me => int.TryParse(Context.User?.FindFirstValue(ClaimTypes.NameIdentifier), out var id)
            ? id : throw new HubException("Invalid user.");
        private static readonly string[] Roles = { "Admin", "Donor", "Food Seeker" };
        private async Task CheckRecipient(int id)
        {
            if (id == Me || !await db.Users.AnyAsync(u => u.userId == id && Roles.Contains(u.userRole)))
                throw new HubException("Invalid recipient.");
        }
        public async Task<object> GetContacts()
        {
            var me = Me;
            return await db.Users.AsNoTracking().Where(u => u.userId != me && Roles.Contains(u.userRole))
                .Select(u => new { id = u.userId, name = u.userName, role = u.userRole }).ToListAsync();
        }
        public async Task<object> GetHistory(int recipientId)
        {
            await CheckRecipient(recipientId);
            var me = Me;
            return await db.ChatMessages.AsNoTracking()
                .Where(m => (m.SenderId == me && m.RecipientId == recipientId) || (m.SenderId == recipientId && m.RecipientId == me))
                .OrderByDescending(m => m.Id).Take(100).OrderBy(m => m.Id)
                .Select(m => new { id = m.Id, senderId = m.SenderId, recipientId = m.RecipientId, text = m.Text, sentAt = m.SentAt }).ToListAsync();
        }
        public async Task SendMessage(int recipientId, string text)
        {
            await CheckRecipient(recipientId);
            text = text?.Trim() ?? "";
            if (text.Length == 0 || text.Length > 2000) throw new HubException("Message must be 1–2000 characters.");
            var message = new ChatMessage { SenderId = Me, RecipientId = recipientId, Text = text, SentAt = DateTime.UtcNow };
            db.ChatMessages.Add(message);
            await db.SaveChangesAsync();
            var payload = new { id = message.Id, senderId = message.SenderId, recipientId = message.RecipientId, text = message.Text, sentAt = message.SentAt };
            await Clients.Users(new[] { Me.ToString(), recipientId.ToString() }).SendAsync("ReceiveMessage", payload);
        }
    }
}
