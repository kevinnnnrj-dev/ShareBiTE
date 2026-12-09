using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Share_BiteBack.DTO;
using Share_BiteBack.Interface;

namespace Share_BiteBack.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class VolunteerController : ControllerBase
    {
        private readonly IVolunteer volunteer;
        public VolunteerController(IVolunteer volunteer)
        {
            this.volunteer = volunteer;
        }


        [HttpGet]
        [Route("allpendingFoods")]
        public async Task<IActionResult> AllPendingFoods()
        {
            var result=await volunteer.AllPendingfoods();

            return Ok(result);
        }
        [HttpGet]
        [Route("allapprovedFoods")]
        public async Task<IActionResult> AllApprovedFoods()
        {
            var result = await volunteer.AllApprovedFoods();

            return Ok(result);
        }
        [HttpGet]
        [Route("allcollectFoods")]
        public async Task<IActionResult> AllCollectFoods()
        {
            var result = await volunteer.AllCollectedFoods();

            return Ok(result);
        }
        [HttpPost]
        [Route("VerifyDonorOtp")]

        public async Task<IActionResult> verifyDonorotp([FromBody] donorverify dotp)
        {
            var result = await volunteer.verifyDonorOtp(dotp);
            return Ok(result);
        }
        [HttpPost]
        [Route("VerifyfoodseekerOtp")]

        public async Task<IActionResult> verifyfoodseekerotp([FromBody] foodseekerverify fotp)
        {
            var result = await volunteer.verifyfoodSeekerOtp(fotp);
            return Ok(result);
        }

        [HttpPut]
        [Route("PendingToApprove")]
        public async Task<IActionResult>pendingtoApprove([FromBody] int id)
        {
            var result = await volunteer.pentoapp(id);
            return Ok(result);
        }

        [HttpDelete("RejectRequest/{id}")]
        public async Task<IActionResult>Rejectfoodrequest([FromRoute] int id)
        {
            var result = await volunteer.Rejectrequest(id);
            return Ok(result);
        }
        [HttpGet]
        [Route("allTypeFoods")]
        public async Task<IActionResult> AllTypeFoodsAsync()
        {
            var result = await volunteer.AllTypefoods();

            return Ok(result);
        }
    }

}
