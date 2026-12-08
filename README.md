Deployed Live Link : employee-management-system1-production.up.railway.app
<img width="1877" height="877" alt="image 3" src="https://github.com/user-attachments/assets/43d21d8b-2e3d-4cda-bb7b-e12303dc7eec" />
<img width="1917" height="907" alt="image 2" src="https://github.com/user-attachments/assets/c96c32d4-7e85-4281-9dba-22c70b3e158e" />
<img width="1917" height="910" alt="image 1" src="https://github.com/user-attachments/assets/83026bd7-dba0-4ad0-b0c8-f407207e2b71" />
1. Project Overview
PeopleOS is a standalone Employee Management System. It combines a Spring Boot REST backend, a MySQL database, and a responsive HTML/CSS/JavaScript frontend served by the same application.

The application supports employee record management, dashboard statistics, employee search, and reports based on name prefix, experience, and minimum salary.
2. Key Features
Employee Management
- Add new employee records.
- View all employee records.
- Search employees by employee number or employee name.
- View an individual employee by ID.
- Edit existing employee details.
- Delete employee records with a confirmation dialog.
- Automatically generate employee numbers using the database identity column.
Dashboard
- Display the total number of employees.
- Display male, female, and other employee counts.
- Calculate total basic salary expenditure.
- Display the five most recently added employee records.
Employee Reports
- Name Prefix Report: Find employees whose names start with a supplied prefix.
- Experience Report: Find employees whose date of joining is on or before the date calculated from the requested number of years.
- Minimum Salary Report: Find employees whose basic salary is greater than or equal to the supplied amount.
Validation and Error Handling
- Validate employee details on the server.
- Accept letters and permitted punctuation in employee names; reject digits.
- Reject future dates of joining.
- Require a positive basic salary with up to two decimal places.
- Return structured JSON responses for validation and application errors.
User Interface
- Responsive dashboard and employee directory.
- Employee add/edit form.
- Search field, status notifications, and delete confirmation modal.
- Reports page with three report types.
- Settings page with application information.
3. Technologies Used
Layer / Purpose	Technology
Programming language	Java 21
Backend framework	Spring Boot 3.5.7
REST API	Spring Web
Persistence	Spring Data JPA
ORM	Hibernate
Validation	Jakarta Bean Validation
Database	MySQL 8
Frontend	HTML5, CSS3, JavaScript
UI framework	Bootstrap 5.3.3
Icons	Bootstrap Icons
Build tool	Maven
Application server	Embedded Tomcat
API testing	Postman (REST API compatible)
Version control	Git and GitHub
Deployment configuration	Railway-ready


4. System Architecture
The application follows a layered architecture:
1. Controller Layer – Receives HTTP requests and exposes employee and dashboard REST endpoints.
2. Service Layer – Implements employee operations, report filtering, dashboard calculations, and business rules.
3. Repository Layer – Uses Spring Data JPA to query and update employee records.
4. Model Layer – Defines the Employee entity and its database mapping.
5. Database Layer – MySQL stores employee information.
6. Frontend Layer – Static HTML, CSS, and JavaScript files provide the browser interface and communicate with the REST API.
Main source packages
src/
└── main/
    ├── java/com/ganesh/employeemanagement/
    │   ├── controller/
    │   │   ├── EmployeeController.java
    │   │   └── DashboardController.java
    │   ├── dto/
    │   │   └── DashboardStatsDTO.java
    │   ├── exception/
    │   │   ├── ApiError.java
    │   │   ├── GlobalExceptionHandler.java
    │   │   └── ResourceNotFoundException.java
    │   ├── model/
    │   │   └── Employee.java
    │   ├── repository/
    │   │   └── EmployeeRepository.java
    │   ├── service/
    │   │   ├── EmployeeService.java
    │   │   └── EmployeeServiceImpl.java
    │   └── EmployeeManagementApplication.java
    └── resources/
        ├── application.properties
        └── static/
            ├── index.html
            ├── css/style.css
            └── js/app.js
5. Database Design
- Database name: employee_management
- Table name: employee
Column	Database type	Description / constraint
empno	BIGINT	Primary key; auto-generated
emp_name	VARCHAR(100)	Employee name; NOT NULL
gender	VARCHAR(10)	Gender; NOT NULL
doj	DATE	Date of joining; NOT NULL
bsalary	DECIMAL(10,2)	Basic salary; NOT NULL


The Employee entity maps to the employee table. Hibernate is configured with ddl-auto=update, so the table can be created or updated from the entity mapping when the application starts.
Create the database
Start MySQL and execute:
CREATE DATABASE employee_management;
The application uses the following default local connection settings, which can be overridden with environment variables:
- JDBC URL: jdbc:mysql://localhost:3306/employee_management?createDatabaseIfNotExist=true&useSSL=false&allowPublicKeyRetrieval=true&serverTimezone=UTC
- Username default: root
- Password default: root
Security: Change the default credentials for your own environment. Do not commit database passwords or other secrets to GitHub.
6. Environment Configuration
The application reads these environment variables:
Variable	Purpose
SPRING_DATASOURCE_URL	MySQL JDBC connection URL
SPRING_DATASOURCE_USERNAME	MySQL username
SPRING_DATASOURCE_PASSWORD	MySQL password
SPRING_JPA_HIBERNATE_DDL_AUTO	Hibernate schema update mode
SPRING_JPA_SHOW_SQL	Enable or disable SQL logging
PORT	Server port; defaults to 8080


Windows PowerShell example
Set these values in the terminal before starting the application. Replace the example password with your local MySQL password.
$env:SPRING_DATASOURCE_URL="jdbc:mysql://localhost:3306/employee_management?createDatabaseIfNotExist=true&useSSL=false&allowPublicKeyRetrieval=true&serverTimezone=UTC"
$env:SPRING_DATASOURCE_USERNAME="root"
$env:SPRING_DATASOURCE_PASSWORD="YOUR_MYSQL_PASSWORD"
$env:SPRING_JPA_HIBERNATE_DDL_AUTO="update"
These environment variables apply to the current PowerShell session. Set them again in a new terminal session when needed.
7. Installation and How to Run
Prerequisites
- Java Development Kit (JDK) 21.
- MySQL Server 8 or a compatible MySQL server.
- Apache Maven.
- Eclipse, Spring Tools, or IntelliJ IDEA (optional).
Steps
1. Clone the GitHub repository:
   git clone YOUR_GITHUB_REPOSITORY_URL
2. Open the project folder containing pom.xml.
3. Create the employee_management database in MySQL.
4. Configure the database environment variables as explained above.
5. Open a terminal in the project root and build the application:
   mvn clean package
6. Start the application:
   mvn spring-boot:run
7. Open the application in a browser:
   http://localhost:8080
The frontend is served by Spring Boot. A separate frontend development server is not required.
Import into Eclipse / Spring Tools
1. Extract the repository or ZIP file.
2. Select File → Import → Maven → Existing Maven Projects.
3. Browse to the project root directory containing pom.xml.
4. Select the project and finish the import.
5. Ensure the project uses JDK 21 and allow Maven dependencies to download.
6. Run EmployeeManagementApplication.java as a Spring Boot application.
8. REST API Endpoints
Local base URL: http://localhost:8080
Employee endpoints
HTTP method	Endpoint	Description	Successful response
GET	/api/employees	Retrieve all employees	200 OK
GET	/api/employees?search=ananya	Search by employee number or name	200 OK
GET	/api/employees/{id}	Retrieve an employee by ID	200 OK
POST	/api/employees	Create an employee	201 Created
PUT	/api/employees/{id}	Update an employee	200 OK
DELETE	/api/employees/{id}	Delete an employee	204 No Content


Dashboard endpoint
HTTP method	Endpoint	Description	Successful response
GET	/api/dashboard/stats	Retrieve dashboard counts, salary expenditure, and recently added employees	200 OK


The dashboard response contains totalEmployees, maleEmployees, femaleEmployees, otherEmployees, totalSalaryExpenditure, and recentlyAddedEmployees.
Employee report endpoints
HTTP method	Endpoint	Description
GET	/api/employees/reports/name-prefix?prefix=An	Employees whose names start with the supplied prefix
GET	/api/employees/reports/experience?years=2	Employees who joined on or before the experience cutoff date
GET	/api/employees/reports/minimum-salary?amount=30000	Employees whose basic salary is at least the supplied amount


Example: Create an employee
Send a POST request to /api/employees with Content-Type: application/json:
{
  "empName": "Ananya Rao",
  "gender": "Female",
  "doj": "2024-06-10",
  "bsalary": 45000.50
}
The database generates the employee number (empno).
9. Validation Rules
Field / operation	Validation rule
Employee name	Required; maximum 100 characters
Employee name format	Must start with a letter; letters, spaces, periods, apostrophes, and hyphens are accepted; digits are rejected
Gender	Required; must be Male, Female, or Other
Date of joining	Required; must be today or a date in the past
Basic salary	Required; must be at least 0.01
Salary precision	Up to 8 integer digits and 2 decimal digits
Name-prefix report	Prefix must contain letters and spaces
Experience report	Whole number from 0 to 100 years
Minimum-salary report	Amount cannot be negative
Employee ID	Must be a positive number; missing employee returns 404 Not Found


Error handling
The global exception handler returns structured JSON error responses:
- 400 Bad Request – Invalid request data or validation failure.
- 404 Not Found – Requested employee does not exist.
- 500 Internal Server Error – Unexpected server error.
Validation responses can include a validationErrors object containing field-specific messages.
10. Application Screenshots
Add your actual application screenshots to a folder named screenshots in the repository. Use the filenames below, or update the image paths to match your filenames.
Dashboard

Employee Directory

Add / Edit Employee

Employee Reports

Settings

Note: The uploaded project ZIP does not contain a screenshots/ folder or application screenshot files. Add screenshots captured from your running application before submitting the repository, otherwise these image links will not display.

11. Live Demo and Repository
- GitHub Repository: YOUR_PUBLIC_GITHUB_REPOSITORY_URL
- Live Application: YOUR_RAILWAY_DEPLOYMENT_URL
Replace these placeholders with the actual public repository and deployed application URLs. If the project is not deployed, state Not deployed yet instead of adding a made-up link.
Railway deployment configuration
The project is configured to use Railway's supplied PORT environment variable, with 8080 as the local default.

For deployment:
1. Create a Railway project and add a MySQL database service.
2. Deploy the GitHub repository as the Spring Boot application service.
3. Configure SPRING_DATASOURCE_URL with the Railway MySQL JDBC URL.
4. Configure SPRING_DATASOURCE_USERNAME and SPRING_DATASOURCE_PASSWORD with the Railway database credentials.
5. Set SPRING_JPA_HIBERNATE_DDL_AUTO=update.
6. Deploy and verify the application using its generated public domain.
Keep database credentials in Railway's environment variables, not in the repository.
12. Author Details
Name: Karthik AS
USN: 4AL24CS098
Department: Computer Science and Engineering
