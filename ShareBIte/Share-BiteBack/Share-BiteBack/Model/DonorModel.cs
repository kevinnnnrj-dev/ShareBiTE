using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace Share_BiteBack.Model
{
    [Table("donorDonations")]
    public class DonorModel
    {
        [Key]
        [Column("donationId")]
        public int donationId { get; set; }
        public string? userName { get; set; }
        public string foodName { get; set; } = string.Empty;
        public string foodType { get; set; } = string.Empty;
        public int foodQuantity { get; set; }
        public bool foodPerishable { get; set; }

        public int? otp { get; set; }
        public DateTime? foodExpiryDate { get; set; }
        public string? foodDes { get; set; }

        [NotMapped]
        public IFormFile? FoodImage { get; set; }
        public string? foodImg { get; set; }

        public string donorArea { get; set; } = string.Empty;
        public int donorPincode { get; set; } 
        public string donorDistrict { get; set; } = string.Empty;
        public string foodStatus { get; set; } = "Ready to Pick Up";

    }

}
