-- Run once against ShareBiteDb before starting the API.
IF OBJECT_ID(N'dbo.ChatMessages', N'U') IS NULL
BEGIN
    CREATE TABLE dbo.ChatMessages (
        Id int IDENTITY(1,1) NOT NULL PRIMARY KEY,
        SenderId int NOT NULL,
        RecipientId int NOT NULL,
        Text nvarchar(2000) NOT NULL,
        SentAt datetime2 NOT NULL
    );
    CREATE INDEX IX_ChatMessages_Pair ON dbo.ChatMessages(SenderId, RecipientId, Id);
END;
