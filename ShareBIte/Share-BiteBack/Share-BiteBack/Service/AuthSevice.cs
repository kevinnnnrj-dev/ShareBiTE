using BCrypt.Net;
using Dapper;
using Microsoft.EntityFrameworkCore;
using Microsoft.IdentityModel.Tokens;
using Share_BiteBack.Interface;
using Share_BiteBack.Model;
using Share_BiteBack.Model.Master;
using System;
using System.Collections.Generic;
using System.Data;
using System.IdentityModel.Tokens.Jwt;
using System.Reflection.Metadata;
using System.Security.Claims;
using System.Text;
using static Share_BiteBack.DTO.AuthDTO;

namespace Share_BiteBack.Service
{
    public class AuthSevice:IAuth
    {
        private readonly MasterModel _dbcontext;
        private readonly IDbConnection _connection;
        private readonly IConfiguration _configuration;
        public AuthSevice(MasterModel dbContext,IDbConnection connection, IConfiguration configuration)
        {
            _dbcontext = dbContext;
            _connection = connection;
            _configuration = configuration;
        }

        private static string? NormalizePhone(string? value)
        {
            if (string.IsNullOrWhiteSpace(value)) return null;
            var phone = value.Trim().Replace(" ", "").Replace("-", "");
            return phone.StartsWith("+91") ? phone.Substring(3) : phone;
        }

        public async Task<AuthRes> CreateUser(UsersModelDto useobj)
        {
            var email = string.IsNullOrWhiteSpace(useobj.userEmail) ? null : useobj.userEmail.Trim().ToLowerInvariant();
            var phone = NormalizePhone(useobj.userPhone);
            if ((email == null && phone == null) ||
                (email != null && !new System.ComponentModel.DataAnnotations.EmailAddressAttribute().IsValid(email)) ||
                (phone != null && !System.Text.RegularExpressions.Regex.IsMatch(phone, @"^[6-9]\d{9}$")) ||
                string.IsNullOrWhiteSpace(useobj.userPassword) || useobj.userPassword.Length < 6)
                return new AuthRes { success = false, message = "Enter a valid email or 10-digit Indian mobile number and password" };
            if (await _dbcontext.Users.AnyAsync(x => (email != null && x.userEmail == email) || (phone != null && x.userPhone == phone)))
                return new AuthRes { success = false, message = "Email or mobile number already registered" };
            string hashPassword = BCrypt.Net.BCrypt.HashPassword(useobj.userPassword);
            var user = new UsersModel
            {
                userName = useobj.userName,
                userEmail = email,
                userPhone = phone,
                userPassword = hashPassword,
                userRole = useobj.userRole
            };
            //var res = await _connection.ExecuteScalarAsync<int>(@"INSERT INTO Users(UserName,userEmail,userPassword,userRole)VALUES(@UserName,@userEmail,@userPassword,@userRole);SELECT CAST(SCOPE_IDENTITY() AS INT);",user);
            _dbcontext.Users.Add(user);
            var res = await _dbcontext.SaveChangesAsync();
            if (res > 0)
            {
                return new AuthRes
                {
                    success = true,
                    message = "The User is Created"
                };
            }
            else
            {
                return new AuthRes
                {
                    success = false,
                    message = "The user is not Created"
                };
            }
        }
        public async Task<AuthRes> LoginUserAsync(LoginRes logres)
        {
            //var user =await _connection.QueryFirstOrDefaultAsync<UsersModel>("SELECT * FROM Users WHERE userEmail=@userEmail",new {userEmail=logres.userEmail });
            var identifier = (logres.userEmail ?? "").Trim();
            var phone = NormalizePhone(logres.userPhone);
            var email = identifier.ToLowerInvariant();
            if (phone == null && email.Length == 0)
                return new AuthRes { success = false, message = "Enter email or mobile number" };
            var user = await _dbcontext.Users.FirstOrDefaultAsync(x =>
                (phone != null && x.userPhone == phone) || (email != "" && x.userEmail == email));
            if(user == null)
            {
                return new AuthRes
                {
                    success = false,
                    message = "Invalid email/mobile or password"
                };
            }

            bool verifyPass = BCrypt.Net.BCrypt.Verify(logres.userPassword, user.userPassword);

            if (!verifyPass)
            {
                return new AuthRes
                {
                    success = false,
                    message = "Invalid email/mobile or password"
                };
            }
            var claims = new[]
            {
            new Claim(ClaimTypes.NameIdentifier, user.userId.ToString()),
            new Claim(ClaimTypes.Name, user.userName),
            new Claim(ClaimTypes.Role, user.userRole)
            };

            var key = new SymmetricSecurityKey(
                Encoding.UTF8.GetBytes(_configuration["Jwt:Key"]!)
            );

            var credentials = new SigningCredentials(
                key,
                SecurityAlgorithms.HmacSha256
            );

            var token = new JwtSecurityToken(
                issuer: _configuration["Jwt:Issuer"],
                audience: _configuration["Jwt:Audience"],
                claims: claims,
                expires: DateTime.UtcNow.AddHours(1),
                signingCredentials: credentials
            );

            var jwt = new JwtSecurityTokenHandler().WriteToken(token);
            return new AuthRes
            {
                success = true,
                message = "Login successful",
                data = new AuthData
                {
                    userId = user.userId,
                    userName = user.userName,
                    userEmail=user.userEmail,
                    userPhone=user.userPhone,
                    userRole=user.userRole,
                    token = jwt
                }
            };
        }
        
    }
   
}
