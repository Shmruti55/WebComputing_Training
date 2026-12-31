
USE TodoAppDB;
GO

-- =====================================================
-- LABS 1–20: SELECT QUERIES
-- =====================================================

-- Lab 1: Display all users
SELECT * FROM dbo.Users;
GO

-- Lab 2: Display selected user columns
SELECT UserID, FullName, Email
FROM dbo.Users;
GO

-- Lab 3: Display categories alphabetically
SELECT *
FROM dbo.Categories
ORDER BY CategoryName ASC;
GO

-- Lab 4: Display pending tasks
SELECT *
FROM dbo.Tasks
WHERE Status = 'Pending';
GO

-- Lab 5: Display completed tasks
SELECT *
FROM dbo.Tasks
WHERE Status = 'Completed';
GO

-- Lab 6: Sort tasks by due date ascending
SELECT *
FROM dbo.Tasks
ORDER BY DueDate ASC;
GO

-- Lab 7: Sort tasks by due date descending
SELECT *
FROM dbo.Tasks
ORDER BY DueDate DESC;
GO

-- Lab 8: Find users whose names start with A
SELECT *
FROM dbo.Users
WHERE FullName LIKE 'A%';
GO

-- Lab 9: Find tasks without a due date
SELECT *
FROM dbo.Tasks
WHERE DueDate IS NULL;
GO

-- Lab 10: Find tasks having a due date
SELECT *
FROM dbo.Tasks
WHERE DueDate IS NOT NULL;
GO

-- Lab 11: Find tasks without a description
SELECT *
FROM dbo.Tasks
WHERE Description IS NULL;
GO

-- Lab 12: Display distinct task statuses
SELECT DISTINCT Status
FROM dbo.Tasks;
GO

-- Lab 13: Count total tasks
SELECT COUNT(*) AS TotalTasks
FROM dbo.Tasks;
GO

-- Lab 14: Count tasks grouped by status
SELECT Status, COUNT(*) AS TotalTasks
FROM dbo.Tasks
GROUP BY Status;
GO

-- Lab 15: Categories having more than two tasks
SELECT C.CategoryName, COUNT(T.TaskID) AS TotalTasks
FROM dbo.Categories C
INNER JOIN dbo.Tasks T
    ON C.CategoryID = T.CategoryID
GROUP BY C.CategoryName
HAVING COUNT(T.TaskID) > 2;
GO

-- Lab 16: Display tasks with their owners
SELECT T.TaskID, T.Title, T.Status, U.FullName
FROM dbo.Tasks T
INNER JOIN dbo.Users U
    ON T.UserID = U.UserID;
GO

-- Lab 17: Display tasks with owner and category
SELECT T.TaskID, T.Title, U.FullName, C.CategoryName
FROM dbo.Tasks T
INNER JOIN dbo.Users U
    ON T.UserID = U.UserID
LEFT JOIN dbo.Categories C
    ON T.CategoryID = C.CategoryID;
GO

-- Lab 18: Display five tasks with earliest due dates
SELECT TOP 5 *
FROM dbo.Tasks
WHERE DueDate IS NOT NULL
ORDER BY DueDate ASC;
GO

-- Lab 19: Classify tasks based on urgency
SELECT
    TaskID,
    Title,
    DueDate,
    CASE
        WHEN DueDate IS NULL THEN 'No Due Date'
        WHEN DueDate < CAST(GETDATE() AS DATE) THEN 'Overdue'
        WHEN DueDate = CAST(GETDATE() AS DATE) THEN 'Due Today'
        ELSE 'Upcoming'
    END AS Urgency
FROM dbo.Tasks;
GO

-- Lab 20: Find users having at least one completed task
SELECT UserID, FullName
FROM dbo.Users U
WHERE EXISTS (
    SELECT 1
    FROM dbo.Tasks T
    WHERE T.UserID = U.UserID
      AND T.Status = 'Completed'
);
GO


-- =====================================================
-- LABS 21–27: INSERT, UPDATE AND DELETE
-- =====================================================

-- Lab 21: Insert a new user
INSERT INTO dbo.Users (FullName, Email, PasswordHash)
VALUES (
    'Practical Test User',
    'sql.practical.test@example.com',
    'SamplePasswordHash123'
);
GO

-- Lab 22: Insert a task for the newly created user
DECLARE @NewUserID INT;

SELECT @NewUserID = UserID
FROM dbo.Users
WHERE Email = 'sql.practical.test@example.com';

INSERT INTO dbo.Tasks
    (Title, Description, UserID, Status, DueDate)
VALUES
    ('SQL Practical Test Task',
     'Task created for Lab 22',
     @NewUserID,
     'Pending',
     DATEADD(DAY, 7, CAST(GETDATE() AS DATE)));
GO

-- Lab 23: Insert multiple categories
INSERT INTO dbo.Categories (CategoryName)
SELECT V.CategoryName
FROM (VALUES
    ('Practical Category 1'),
    ('Practical Category 2'),
    ('Practical Category 3')
) AS V(CategoryName)
WHERE NOT EXISTS (
    SELECT 1
    FROM dbo.Categories C
    WHERE C.CategoryName = V.CategoryName
);
GO

-- Lab 24: Update task status
UPDATE dbo.Tasks
SET Status = 'In Progress'
WHERE Title = 'SQL Practical Test Task';
GO

-- Lab 25: Shift due dates by seven days
-- for tasks belonging to a category.
DECLARE @SelectedCategoryID INT;

SELECT TOP 1 @SelectedCategoryID = CategoryID
FROM dbo.Tasks
WHERE CategoryID IS NOT NULL
  AND DueDate IS NOT NULL
ORDER BY CategoryID;

-- Preview the affected tasks first
SELECT *
FROM dbo.Tasks
WHERE CategoryID = @SelectedCategoryID
  AND DueDate IS NOT NULL;

-- Perform the update
UPDATE dbo.Tasks
SET DueDate = DATEADD(DAY, 7, DueDate)
WHERE CategoryID = @SelectedCategoryID
  AND DueDate IS NOT NULL;
GO

-- Lab 26: Preview records before deletion
SELECT *
FROM dbo.Tasks
WHERE Title = 'SQL Practical Test Task';
GO

-- Lab 27: Delete the test task and verify deletion
DELETE FROM dbo.Tasks
WHERE Title = 'SQL Practical Test Task';

SELECT *
FROM dbo.Tasks
WHERE Title = 'SQL Practical Test Task';
GO


-- =====================================================
-- LABS 28–34: DDL OPERATIONS
-- =====================================================

-- Lab 28: Add PhoneNumber column to Users
IF COL_LENGTH('dbo.Users', 'PhoneNumber') IS NULL
BEGIN
    ALTER TABLE dbo.Users
    ADD PhoneNumber NVARCHAR(20) NULL;
END;
GO

-- Lab 29: Add CHECK constraint to Categories
IF NOT EXISTS (
    SELECT 1
    FROM sys.check_constraints
    WHERE name = 'CK_Categories_CategoryName_NotEmpty'
)
BEGIN
    ALTER TABLE dbo.Categories
    ADD CONSTRAINT CK_Categories_CategoryName_NotEmpty
    CHECK (LEN(LTRIM(RTRIM(CategoryName))) > 0);
END;
GO

-- Lab 30: Increase Tasks.Title length to 200
ALTER TABLE dbo.Tasks
ALTER COLUMN Title NVARCHAR(200) NOT NULL;
GO

-- Lab 31: Create an index on Tasks.DueDate
IF NOT EXISTS (
    SELECT 1
    FROM sys.indexes
    WHERE name = 'IX_Tasks_DueDate'
      AND object_id = OBJECT_ID('dbo.Tasks')
)
BEGIN
    CREATE INDEX IX_Tasks_DueDate
    ON dbo.Tasks(DueDate);
END;
GO

-- Lab 32: Create TaskComments table with foreign key
IF OBJECT_ID('dbo.TaskComments', 'U') IS NULL
BEGIN
    CREATE TABLE dbo.TaskComments (
        CommentID INT IDENTITY(1,1) PRIMARY KEY,
        TaskID INT NOT NULL,
        CommentText NVARCHAR(500) NOT NULL,
        CreatedAt DATETIME2 DEFAULT GETDATE(),

        CONSTRAINT FK_TaskComments_Tasks
        FOREIGN KEY (TaskID)
        REFERENCES dbo.Tasks(TaskID)
    );
END;
GO

-- Insert a sample comment
DECLARE @CommentTaskID INT;

SELECT TOP 1 @CommentTaskID = TaskID
FROM dbo.Tasks
ORDER BY TaskID;

IF @CommentTaskID IS NOT NULL
BEGIN
    INSERT INTO dbo.TaskComments (TaskID, CommentText)
    VALUES (@CommentTaskID, 'Sample comment for SQL Lab 32');
END;
GO

-- Lab 33: Remove PhoneNumber column from Users
IF COL_LENGTH('dbo.Users', 'PhoneNumber') IS NOT NULL
BEGIN
    ALTER TABLE dbo.Users
    DROP COLUMN PhoneNumber;
END;
GO

-- Lab 34: Drop TaskComments table
IF OBJECT_ID('dbo.TaskComments', 'U') IS NOT NULL
BEGIN
    DROP TABLE dbo.TaskComments;
END;
GO

-- Categories cannot be dropped while Tasks
-- has a foreign key referencing Categories.
-- The Categories table is intentionally retained.

-- Final verification
SELECT * FROM dbo.Users;
SELECT * FROM dbo.Categories;
SELECT * FROM dbo.Tasks;

SELECT name
FROM sys.tables
ORDER BY name;
GO

## Practical Completion Note

The SQL practical covers database creation, table structure, sample data, SELECT queries, filtering, sorting, aggregate functions, joins, INSERT, UPDATE, DELETE, constraints, indexes, and table operations using Microsoft SQL Server.

The practical exercises are documented with SQL statements corresponding to each lab. The Todo application also demonstrates SQL Server integration and database operations through user registration, authentication, and task management.