using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Share_BiteBack.DTO;
using Share_BiteBack.Interface;
using Share_BiteBack.Model;
using Share_BiteBack.Model.Master;

namespace Share_BiteBack.Service
{
    public class VolunteerService: IVolunteer
    {
        private readonly MasterModel _masterModel;

        public VolunteerService(MasterModel masterModel)
        {
            _masterModel = masterModel;
        }

        public async Task<List<VolunteerModel>> AllPendingfoods()
        {
            return await _masterModel.Allfoodrequestssss.Where(x => x.status == "Pending").Select(x => new VolunteerModel
            {
                requestId = x.requestId,
                donationId = x.donationId,
                requestedQuantity = x.requestedQuantity,
                status = x.status,
                requestDate = x.requestDate,
                foodName = x.donation.foodName,
                foodType = x.donation.foodType,
                foodImg = x.donation.foodImg,
                donorName = x.donation.userName,
                donorArea = x.donation.donorArea,
                donorDistrict = x.donation.donorDistrict,
                foodSeekerName = x.user.userName,
                foodQuantity=x.donation.foodQuantity
            }).ToListAsync();
        }
        public async Task<List<VolunteerModel>>AllCollectedFoods()
        {
            return await _masterModel.Allfoodrequestssss.Where(x => x.status == "Approved").Select(x => new VolunteerModel
            {
                requestId = x.requestId,
                donationId = x.donationId,
                requestedQuantity = x.requestedQuantity,
                status = x.status,
                requestDate = x.requestDate,
                foodName = x.donation.foodName,
                foodType = x.donation.foodType,
                foodImg = x.donation.foodImg,
                donorName = x.donation.userName,
                donorArea = x.donation.donorArea,
                donorDistrict = x.donation.donorDistrict,
                foodSeekerName = x.user.userName,
                foodQuantity = x.donation.foodQuantity,
                otp=x.otp
            }).ToListAsync();
        }
        public async Task<List<VolunteerModel>> AllApprovedFoods()
        {
            return await _masterModel.Allfoodrequestssss.Where(x => x.status == "Picked Up").Select(x => new VolunteerModel
            {
                requestId = x.requestId,
                donationId = x.donationId,
                requestedQuantity = x.requestedQuantity,
                status = x.status,
                requestDate = x.requestDate,
                foodName = x.donation.foodName,
                foodType = x.donation.foodType,
                foodImg = x.donation.foodImg,
                donorName = x.donation.userName,
                donorArea = x.donation.donorArea,
                donorDistrict = x.donation.donorDistrict,
                foodSeekerName = x.user.userName,
                foodQuantity = x.donation.foodQuantity,
                otp = x.otp
            }).ToListAsync();
        }
        public async Task<bool> verifyDonorOtp(donorverify dotp)
        {
            var ogotp = await _masterModel.donorDonations.FirstOrDefaultAsync(x => x.donationId == dotp.id);
            var result = await _masterModel.Allfoodrequestssss.FirstOrDefaultAsync(x => x.requestId == dotp.requestId);

            if (ogotp == null || result == null) return false;

            if (ogotp.otp == dotp.otp)
            {
                result.status = "Picked Up";
                await _masterModel.SaveChangesAsync();
                return true;
            }

            return false;
        }
        public async Task<bool> verifyfoodSeekerOtp(foodseekerverify fotp)
        {
            var ogotp = await _masterModel.foodRequests.FirstOrDefaultAsync(x => x.requestId == fotp.requestId);

            if (ogotp.otp == fotp.otp)
            {
                ogotp.status = "Completed";
                await _masterModel.SaveChangesAsync();
                return true;
            }

            return false;
        }
        public async Task<bool> pentoapp( int id)
        {
            var result = await _masterModel.Allfoodrequestssss.FirstOrDefaultAsync(x => x.requestId == id);
            if (result != null)
            {
                result.status = "Approved";
                await _masterModel.SaveChangesAsync();
                return true;
            }
            else return false;
        }
        public async Task<bool> Rejectrequest(int id)
        {
            var result = await _masterModel.Allfoodrequestssss.FirstOrDefaultAsync(x => x.requestId == id);
            if (result != null)
            {
                _masterModel.Allfoodrequestssss.Remove(result);
                await _masterModel.SaveChangesAsync();
                return true;
            }
            else return false;

        }
        public async Task<List<VolunteerModel>> AllTypefoods()
        {
            return await _masterModel.Allfoodrequestssss.Select(x => new VolunteerModel
            {
                requestId = x.requestId,
                donationId = x.donationId,
                requestedQuantity = x.requestedQuantity,
                status = x.status,
                requestDate = x.requestDate,
                foodName = x.donation.foodName,
                foodType = x.donation.foodType,
                foodImg = x.donation.foodImg,
                donorName = x.donation.userName,
                donorArea = x.donation.donorArea,
                donorDistrict = x.donation.donorDistrict,
                foodSeekerName = x.user.userName,
                foodQuantity = x.donation.foodQuantity
            }).ToListAsync();
        }
    }
}
