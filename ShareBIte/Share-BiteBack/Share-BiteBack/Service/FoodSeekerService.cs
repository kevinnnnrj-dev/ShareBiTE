using Microsoft.EntityFrameworkCore;
using Share_BiteBack.Interface;
using Share_BiteBack.Model;
using Share_BiteBack.Model.Master;
using static Share_BiteBack.DTO.AuthDTO;

namespace Share_BiteBack.Service
{
    public class FoodSeekerService: IFoodseeker
    {
        private readonly MasterModel masterModel;
        public FoodSeekerService(MasterModel _mastermodel)
        {
            masterModel = _mastermodel;
        }

        public async Task<List<DonorModel>> GetAllFoodDonations()
        {
            return await masterModel.donorDonations.ToListAsync();
        }
        public async Task<bool> RequestFoodAsync(FoodRequestModel req)
        {
            await masterModel.foodRequests.AddAsync(req);
            int result = await masterModel.SaveChangesAsync();
            return result > 0 ? true : false ;

        }
        public async Task<List<FoodRequestModel>> GetMyRequestsAsync(int userId)
        {
            return await masterModel.foodRequests
                .Where(x => x.userId == userId)
                .Include(x => x.donation)
                .ToListAsync();
        }
        public async Task<AuthRes> UpdatePasswordAsync(
            string userEmail,
            string currentPassword,
            string newPassword)
        {
            var user = await masterModel.Users
                .FirstOrDefaultAsync(x => x.userEmail == userEmail);

            if (user == null)
                return new AuthRes
                {
                    success = false,
                    message = "User not found"
                };

            if (!BCrypt.Net.BCrypt.Verify(currentPassword, user.userPassword))
                return new AuthRes
                {
                    success = false,
                    message = "Invalid Password"
                };

            user.userPassword = BCrypt.Net.BCrypt.HashPassword(newPassword);

            await masterModel.SaveChangesAsync();

            return new AuthRes
            {
                success = true,
                message = "Password Changed"
            };
        }
    }
}
