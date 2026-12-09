using Share_BiteBack.DTO;
using Share_BiteBack.Model;
using static Share_BiteBack.DTO.AuthDTO;

namespace Share_BiteBack.Interface
{
    public interface IDonor
    {
        Task<DonorDTO> CreateDonorDonation(DonorModel dobj);
        Task<List<DonorModel>> GetAllDonorDonations(Dname dname);

        Task<List<DonorModel>> GetdonationById(DonorId donationId);

        Task<AuthRes> UpdatePasswordAsync(string userEmail,string currentPassword, string newPassword);
        Task<object> GetDonationCounts(string userName);
    }
}
