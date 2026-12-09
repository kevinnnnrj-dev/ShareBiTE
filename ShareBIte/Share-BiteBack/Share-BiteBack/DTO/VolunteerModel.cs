namespace Share_BiteBack.DTO
{
    public class VolunteerModel
    {
        public int requestId { get; set; }
        public int donationId { get; set; }
        public int requestedQuantity { get; set; }
        public string status { get; set; }
        public DateTime requestDate { get; set; }
        public string foodName { get; set; }
        public string foodType { get; set; }
        public string foodImg { get; set; }
        public string donorName { get; set; }
        public string donorArea { get; set; }
        public string donorDistrict { get; set; }
        public string foodSeekerName { get; set; }
        public int foodQuantity { get; set; }

        public int otp { get; set; }
    }
    public class donorverify
    {
        public int id { get; set; }
        public int otp  { get; set; }

        public int requestId { get; set; }
    }
    public class foodseekerverify
    {
        public int otp { get; set; }
        public int requestId { get; set; }
    }
}
