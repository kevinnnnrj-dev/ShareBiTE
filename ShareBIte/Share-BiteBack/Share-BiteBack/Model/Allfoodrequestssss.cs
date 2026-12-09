using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace Share_BiteBack.Model
{
    [Table("FoodRequests")]
    public class Allfoodrequestssss
    {
        [Key]
        public int requestId { get; set; }
        public int donationId { get; set; }
        public int userId { get; set; }
        public int requestedQuantity { get; set; }
        public string status { get; set; }
        public DateTime requestDate { get; set; }
        public int otp { get; set; }

        [ForeignKey(nameof(donationId))]
        public DonorModel donation { get; set; }

        [ForeignKey(nameof(userId))]
        public UsersModel user { get; set; }
    }
}
