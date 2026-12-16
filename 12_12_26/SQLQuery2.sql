select SYSTEM_USER as login_user
select 'Hello World'
select N'Hello World'
select 'स्मृती'
select N'स्मृती'

select 
@@VERSION AS SQLServerversion,
DB_NAME() AS Currentdb,
SYSTEM_USER AS Loginname;

CREATE DATABASE TodoAppDB

USE TodoAppDB;
GO

CREATE TABLE dbo.users1(
 UserID int IDENTITY(1,1) CONSTRAINT PK_users1 PRIMARY KEY,
 FullName nvarchar(100) NOT NULL,
 Email nvarchar(150) NOT NULL,
 CreatedAt datetime2
 CONSTRAINT DF_users1_CreatedAt DEFAULT GETDATE(),
 CONSTRAINT UQ_users1_Email UNIQUE (Email))

 CREATE TABLE dbo.Categories1(
 CategoryID int IDENTITY(1,1) CONSTRAINT PK_Categories1 PRIMARY KEY,
 CategoryName nvarchar(50) NOT NULL,
 CONSTRAINT UQ_Categories1_CategoryName UNIQUE (CategoryName));


CREATE TABLE dbo.Tasks1(
    TaskID int IDENTITY(1,1)
        CONSTRAINT PK_Tasks1 PRIMARY KEY,

    Title nvarchar(150) NOT NULL,
    Description nvarchar(500) NULL,
    UserID int NOT NULL,
    CategoryID int NULL,

    Status nvarchar(20)
        CONSTRAINT DF_Tasks1_Status DEFAULT N'PENDING',

    DueDate date NULL,

    CreatedAt datetime2
        CONSTRAINT DF_Tasks1_CreatedAt DEFAULT GETDATE(),

    CONSTRAINT FK_Tasks1_Users
        FOREIGN KEY (UserID) REFERENCES dbo.Users1(UserID),

    CONSTRAINT FK_Tasks1_Categories
        FOREIGN KEY (CategoryID) REFERENCES dbo.Categories1(CategoryID),

    CONSTRAINT CK_Tasks1_Status
        CHECK (Status IN (N'Pending', N'In Progress', N'Completed'))
);


