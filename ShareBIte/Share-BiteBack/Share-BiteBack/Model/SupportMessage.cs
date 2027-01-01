using System.ComponentModel.DataAnnotations;
namespace Share_BiteBack.Model;
public class SupportMessage
{
    [Key] public int supportMessageId { get; set; }
    public int reportOwnerId { get; set; }
    public int senderId { get; set; }
    [Required, MaxLength(2000)] public string message { get; set; } = string.Empty;
    public DateTime sentAt { get; set; } = DateTime.UtcNow;
}