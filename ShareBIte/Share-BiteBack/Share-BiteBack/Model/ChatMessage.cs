using System.ComponentModel.DataAnnotations;
namespace Share_BiteBack.Model;
public class ChatMessage
{
    [Key] public int messageId { get; set; }
    public int senderId { get; set; }
    public int receiverId { get; set; }
    [Required, MaxLength(2000)] public string message { get; set; } = string.Empty;
    public DateTime sentAt { get; set; } = DateTime.UtcNow;
}