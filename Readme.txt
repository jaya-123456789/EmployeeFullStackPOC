Instructions to Run the POC

1. Backend API (EmployeeAPI)

-Open EmployeeAPI in Visual Studio
-Update SQL Server connection string in appsettings.json
-Run the API (Swagger will open automatically)

2. Database Setup (SQL Server)

-Run this SQL script to create the Employees table:
CREATE TABLE Employees (
    Id INT IDENTITY(1,1) PRIMARY KEY,
    Name NVARCHAR(100),
    Department NVARCHAR(100),
    Salary DECIMAL(18,2)
);

3. Frontend (React - employee-ui)

-Open Command Prompt
-Navigate to project:
cd employee-ui
-Install dependencies (first time only):
npm install
-Start React application:
npm start

Important:

Make sure the API is running first, then start the React app.