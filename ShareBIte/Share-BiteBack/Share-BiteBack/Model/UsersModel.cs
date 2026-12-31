using System.ComponentModel.DataAnnotations;

namespace Share_BiteBack.Model
{
    public class UsersModel
    {
        [Key]
        public int userId {  get; set; }
        public string userName { get; set; }=String.Empty;
        public string? userEmail { get; set; }
        public string? userPhone { get; set; }
        public string userPassword { get; set; } = String.Empty;
        public string userRole { get; set; } = String.Empty;
    }
}
