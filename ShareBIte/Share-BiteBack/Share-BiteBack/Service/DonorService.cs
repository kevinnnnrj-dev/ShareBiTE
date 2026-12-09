using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using Share_BiteBack.DTO;
using Share_BiteBack.Interface;
using Share_BiteBack.Model;
using Share_BiteBack.Model.Master;
using System.Data;
using System.Security.Cryptography;
using static Share_BiteBack.DTO.AuthDTO;

namespace Share_BiteBack.Service
{
    public class DonorService : IDonor
    {
        private readonly MasterModel _dbcontext;
        private readonly IWebHostEnvironment _environment;

        public DonorService(MasterModel dbcontext, IWebHostEnvironment environment)
        {
            _dbcontext = dbcontext;
            _environment = environment;
        }

        public async Task<DonorDTO> CreateDonorDonation(DonorModel dobj)
        {
            if (dobj.FoodImage != null)
            {
                var folder = Path.Combine(_environment.WebRootPath, "uploads", "foods");

                if (!Directory.Exists(folder))
                {
                    Directory.CreateDirectory(folder);
                }

                var extension = Path.GetExtension(dobj.FoodImage.FileName);
                var fileName = $"{Guid.NewGuid()}{extension}";

                var filePath = Path.Combine(folder, fileName);

                using var stream = new FileStream(filePath, FileMode.Create);
                await dobj.FoodImage.CopyToAsync(stream);

                dobj.foodImg = $"/uploads/foods/{fileName}";
            }
           

            int otp = RandomNumberGenerator.GetInt32(1000, 10000);
            dobj.otp = otp;

            dobj.FoodImage = null;

            _dbcontext.donorDonations.Add(dobj);

            var res = await _dbcontext.SaveChangesAsync();

            return new DonorDTO
            {
                Message = res > 0 ? "Donation Created Successfully" : "Donation Creation Failed",
                Status = res > 0
            };
        }
        public async Task<List<DonorModel>> GetAllDonorDonations(Dname dname)
        {
            var donations = await _dbcontext.donorDonations.Where(x => x.userName == dname.DonorName).ToListAsync();
            if (donations != null)
            {
                return (donations);
            }
            return null;
        }
        public async Task<List<DonorModel>> GetdonationById(DonorId donationId)
        {
            var donations = await _dbcontext.donorDonations.Where(x => x.donationId == donationId.donationId).ToListAsync();
            if (donations != null)
            {
                return (donations);
            }
            return null;
        }
        public async Task<AuthRes> UpdatePasswordAsync(
            string userEmail,
            string currentPassword,
            string newPassword)
        {
            var user = await _dbcontext.Users
                .FirstOrDefaultAsync(x => x.userEmail == userEmail);

            if (user == null)
                return new AuthRes
                {
                    success = false,
                    message = "User not found"
                };

            if (!BCrypt.Net.BCrypt.Verify(currentPassword, user.userPassword))
                return new AuthRes
                {
                    success = false,
                    message = "Invalid Password"
                };

            user.userPassword = BCrypt.Net.BCrypt.HashPassword(newPassword);

            await _dbcontext.SaveChangesAsync();

            return new AuthRes
            {
                success = true,
                message = "Password Changed"
            };
        }
        public async Task<object> GetDonationCounts(string userName)
        {
            var donations = _dbcontext.donorDonations.Where(x => x.userName == userName);   
            return new
            {
                total = await donations.CountAsync(),
                active = await donations.CountAsync(x => x.foodStatus == "Active"),
                readyToPickUp = await donations.CountAsync(x => x.foodStatus == "Ready to Pick Up"),
                completed = await donations.CountAsync(x => x.foodStatus == "Completed")
            };
        }
    }
}
