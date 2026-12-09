using Share_BiteBack.DTO;
using Share_BiteBack.Model;

namespace Share_BiteBack.Interface
{
    public interface IVolunteer
    {
        Task<List<VolunteerModel>> AllPendingfoods();
        Task<List<VolunteerModel>> AllCollectedFoods();
        Task<List<VolunteerModel>> AllApprovedFoods();
        Task<bool> verifyDonorOtp(donorverify dotp);
        Task<bool> verifyfoodSeekerOtp(foodseekerverify fotp);
        Task<bool> pentoapp(int id);
        Task<bool> Rejectrequest(int id);
        Task<List<VolunteerModel>> AllTypefoods();
    }
}
