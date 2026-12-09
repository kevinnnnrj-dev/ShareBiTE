using Share_BiteBack.Model;
using static Share_BiteBack.DTO.AuthDTO;

namespace Share_BiteBack.Interface
{
    public interface IAuth
    {
        Task<AuthRes> CreateUser(UsersModelDto useobj);
        Task<AuthRes> LoginUserAsync(LoginRes logres);
    }
}
