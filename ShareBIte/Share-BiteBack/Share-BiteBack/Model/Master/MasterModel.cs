using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Options;

namespace Share_BiteBack.Model.Master
{
    public class MasterModel:DbContext
    {
        public MasterModel(DbContextOptions<MasterModel> options):base(options)
        {
            
        }
        public DbSet<UsersModel> Users { get; set; }
        public DbSet<ChatMessage> ChatMessages { get; set; }
        public DbSet<SupportMessage> SupportMessages { get; set; }
        public DbSet<DonorModel> donorDonations { get; set; }
        public DbSet<FoodRequestModel> foodRequests { get; set; }
        public DbSet<Allfoodrequestssss> Allfoodrequestssss { get; set; }

    }                                                            
}
