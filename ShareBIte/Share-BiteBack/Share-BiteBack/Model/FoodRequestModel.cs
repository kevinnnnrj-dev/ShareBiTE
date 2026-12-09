using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace Share_BiteBack.Model
{
    public class FoodRequestModel
    {
        [Key]
        public int requestId { get; set; }
        public int otp { get; set; }
        public int donationId { get; set; }
        public int userId { get; set; }
        public int requestedQuantity { get; set; }
        public DateTime requestDate { get; set; } = DateTime.Now;
        public string status { get; set; } = "Pending";
        [ForeignKey(nameof(donationId))]
        public DonorModel? donation { get; set; }
    }
}
