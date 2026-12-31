using System.ComponentModel.DataAnnotations;

namespace Share_BiteBack.Model
{
    public class ChatMessage
    {
        [Key] public int Id { get; set; }
        public int SenderId { get; set; }
        public int RecipientId { get; set; }
        [Required, MaxLength(2000)] public string Text { get; set; } = "";
        public DateTime SentAt { get; set; }
    }
}
