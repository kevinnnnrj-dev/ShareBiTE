IF OBJECT_ID(N'dbo.ChatMessages', N'U') IS NULL
BEGIN
    CREATE TABLE dbo.ChatMessages (
        messageId INT IDENTITY(1,1) PRIMARY KEY,
        senderId INT NOT NULL,
        receiverId INT NOT NULL,
        message NVARCHAR(2000) NOT NULL,
        sentAt DATETIME2 NOT NULL DEFAULT SYSUTCDATETIME(),
        CONSTRAINT FK_ChatMessages_Sender FOREIGN KEY (senderId) REFERENCES dbo.Users(userId),
        CONSTRAINT FK_ChatMessages_Receiver FOREIGN KEY (receiverId) REFERENCES dbo.Users(userId)
    );
    CREATE INDEX IX_ChatMessages_Conversation ON dbo.ChatMessages(senderId, receiverId, sentAt);
END;
