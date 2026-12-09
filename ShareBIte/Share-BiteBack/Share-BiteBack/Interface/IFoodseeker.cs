using Share_BiteBack.Model;
using System.Threading.Tasks;
using static Share_BiteBack.DTO.AuthDTO;

namespace Share_BiteBack.Interface
{
    public interface IFoodseeker
    {
        Task<List<DonorModel>> GetAllFoodDonations();
        Task<bool> RequestFoodAsync(FoodRequestModel req);
        Task<List<FoodRequestModel>> GetMyRequestsAsync(int  userId);
        Task<AuthRes> UpdatePasswordAsync(string userEmail, string currentPassword, string newPassword);

    }
}
