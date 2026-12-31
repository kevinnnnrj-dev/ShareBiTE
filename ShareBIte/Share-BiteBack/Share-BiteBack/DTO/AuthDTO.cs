namespace Share_BiteBack.DTO
{
    public class AuthDTO
    {
        public class UsersModelDto
        {
            public string userName { get; set; } = String.Empty;
            public string? userEmail { get; set; }
            public string? userPhone { get; set; }
            public string userPassword { get; set; } = String.Empty;
            public string userRole { get; set; } = String.Empty;
        }
        public class AuthData
        {
            public int userId { get; set; }
            public string userName { get; set; } = String.Empty;
            public string userRole { get; set; } = String.Empty;

            public string? userEmail { get; set; }
            public string? userPhone { get; set; }
            public string token { get; set; } = String.Empty;
        }
        public class AuthRes
        {
            public bool success { get; set; }
            public string message { get; set; } = String.Empty;
            public AuthData data { get; set; }
        }
        public class LoginRes
        {
            public string? userEmail { get; set; }
            public string? userPhone { get; set; }

            public string userPassword { get; set; }
        }
    }
}
