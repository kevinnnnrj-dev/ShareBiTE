IF OBJECT_ID(N'dbo.SupportMessages', N'U') IS NULL
BEGIN
    CREATE TABLE dbo.SupportMessages (supportMessageId INT IDENTITY(1,1) PRIMARY KEY, reportOwnerId INT NOT NULL, senderId INT NOT NULL, message NVARCHAR(2000) NOT NULL, sentAt DATETIME2 NOT NULL DEFAULT SYSUTCDATETIME(), CONSTRAINT FK_SupportMessages_Owner FOREIGN KEY (reportOwnerId) REFERENCES dbo.Users(userId), CONSTRAINT FK_SupportMessages_Sender FOREIGN KEY (senderId) REFERENCES dbo.Users(userId));
    CREATE INDEX IX_SupportMessages_Report ON dbo.SupportMessages(reportOwnerId, sentAt);
END;