using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Share_BiteBack.DTO;
using Share_BiteBack.Interface;
using Share_BiteBack.Model;
using Share_BiteBack.Model.Master;
using System.Drawing;
using System.Security.Claims;
using System.Security.Cryptography;

namespace Share_BiteBack.Controllers
{
    [Route("api/[controller]")]
    [ApiController]

    
    public class FoodSeekerController : ControllerBase
    {
        private readonly IFoodseeker foodseeker;
        public FoodSeekerController(IFoodseeker foodseeker )
        {
            this.foodseeker = foodseeker;
        }
        [HttpGet]
        [Route("getallfoods")]
        public async Task<IActionResult> FoodSeekerMyfoods()
        {
            var result = await foodseeker.GetAllFoodDonations();

            return Ok(result);
        }
        [Authorize]
        [HttpPost("requestfood")]
        public async Task<IActionResult> RequestFood(FoodRequestDto data)
        {
            int userId = int.Parse(User.FindFirst(ClaimTypes.NameIdentifier)!.Value);
            int otp = RandomNumberGenerator.GetInt32(1000, 10000);

            var request = new FoodRequestModel
            {
                otp = otp,
                donationId = data.donationId,
                userId = userId,
                requestedQuantity = data.requestedQuantity
            };

            var result = await foodseeker.RequestFoodAsync(request);
            if (result == true)
            {
                return Ok(result); 
            }
            return BadRequest(result);
        }
        [Authorize]
        [HttpGet("AllRequestedFood")]
        public async Task<IActionResult> AllRequestFood()
        {
            int userId = int.Parse(User.FindFirst(ClaimTypes.NameIdentifier)!.Value);

            var result = await foodseeker.GetMyRequestsAsync(userId);
            return Ok(result);
        }
        [HttpPost]
        [Route("FoodseekerPasswordChange")]
        public async Task<IActionResult> donorPasswordChange([FromBody] PasswordChangeDto data)
        {
            var res = await foodseeker.UpdatePasswordAsync(data.userEmail, data.currentPassword, data.newPassword);
            return Ok(res);
        }
    }
}
