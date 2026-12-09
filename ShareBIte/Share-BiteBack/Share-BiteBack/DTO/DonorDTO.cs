using System.ComponentModel.DataAnnotations.Schema;

namespace Share_BiteBack.DTO
{
    public class Dname
    {
        public string DonorName { get; set; } = string.Empty;
    }
    public class DonorId
    {
        public int donationId { get; set; } 
    }
    public class DonorDTO
    {
        public string Message { get; set; } =string.Empty;
        public bool Status { get; set; } 
    }
    public class DonorModell
    {
        public string foodName { get; set; } = string.Empty;
        public string foodType { get; set; } = string.Empty;
        public int foodQuantity { get; set; }
        public bool foodPerishable { get; set; }
        public DateTime? foodExpiryDate { get; set; }
        public string? foodDes { get; set; }

        [NotMapped]
        public IFormFile? foodImg { get; set; }

        public string donorArea { get; set; } = string.Empty;
        public string donorPincode { get; set; } = string.Empty;
        public string donorDistrict { get; set; } = string.Empty;
    }
    public class PasswordChangeDto
    {
        public string userEmail { get; set; } = "";
        public string currentPassword { get; set; } = "";
        public string newPassword { get; set; } = "";
    }
}
