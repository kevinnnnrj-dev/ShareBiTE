using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Share_BiteBack.DTO;
using Share_BiteBack.Interface;
using Share_BiteBack.Model;
using Share_BiteBack.Service;
using static Share_BiteBack.DTO.AuthDTO;

namespace Share_BiteBack.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class DonorController : ControllerBase
    {
        private readonly IDonor donor;
        public DonorController(IDonor donor)
        {
            this.donor = donor;
        }

        [HttpPost]
        [Route("CreateDonorDonation")]
        public async Task<IActionResult> CreateDonationAsync([FromForm] DonorModel dobj)
        {
            var res= await donor.CreateDonorDonation(dobj);
            return Ok(res);
        }
        [HttpPost]
        [Route("GetAllDonations")]
        public async Task<IActionResult> GetAllDonations([FromBody] Dname dname)
        {
            var res = await donor.GetAllDonorDonations(dname);
            return Ok(res);
        }
        [HttpPost]
        [Route("GetAllDonationById")]
        public async Task<IActionResult> GetAllDonationbyId(DonorId donationId)
        {
            var res = await donor.GetdonationById(donationId);
            return Ok(res);
        }
        [HttpPost]
        [Route("donorPasswordChange")]
        public async Task<IActionResult> donorPasswordChange([FromBody] PasswordChangeDto data)
        {
            var res = await donor.UpdatePasswordAsync(data.userEmail, data.currentPassword, data.newPassword);
            return Ok(res);
        }
        [HttpPost]
        [Route("getAllDonationCount")]
        public async Task<IActionResult> getAllDonations(string userName)
        {
            var res = await donor.GetDonationCounts(userName);
            return Ok(res);
        }
    }
}
