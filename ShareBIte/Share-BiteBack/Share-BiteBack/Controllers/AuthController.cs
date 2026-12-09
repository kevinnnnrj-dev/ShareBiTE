using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Http.HttpResults;
using Microsoft.AspNetCore.Mvc;
using Share_BiteBack.Interface;
using Share_BiteBack.Model;
using static Share_BiteBack.DTO.AuthDTO;

namespace Share_BiteBack.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class AuthController : ControllerBase
    {
        private readonly IAuth auth;
        public AuthController(IAuth _auth)
        {
            auth = _auth;
        }


        [HttpPost]
        [Route("CreateUser")]

        public async Task<IActionResult> CreateUserAsync(UsersModelDto usermodel)
        {
            var result = await auth.CreateUser(usermodel);
            if (result.success)
            {
                return Ok(result);
            }

            return BadRequest(result);
        }

        [HttpPost]
        [Route("LoginUser")]

        public async Task<IActionResult> LoginUserAsync(LoginRes logres)
        {
            var result=await auth.LoginUserAsync(logres);
            if (result.success)
            {
                return Ok(result);
            }

            return BadRequest(result);

        }
    }
}
