-- Run once in ShareBiteDb after backing up the database.
-- Assumes the default EF Core Users table and nvarchar(max) email column.
SET XACT_ABORT ON;
BEGIN TRANSACTION;
IF COL_LENGTH('dbo.Users','userPhone') IS NULL
    ALTER TABLE dbo.Users ADD userPhone nvarchar(20) NULL;
ALTER TABLE dbo.Users ALTER COLUMN userEmail nvarchar(max) NULL;
IF NOT EXISTS (SELECT 1 FROM sys.indexes WHERE object_id=OBJECT_ID('dbo.Users') AND name='UX_Users_UserPhone')
    EXEC('CREATE UNIQUE INDEX UX_Users_UserPhone ON dbo.Users(userPhone) WHERE userPhone IS NOT NULL');
COMMIT TRANSACTION;
