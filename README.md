Deployed Live Link : employee-management-system1-production.up.railway.app
<img width="1877" height="877" alt="image 3" src="https://github.com/user-attachments/assets/43d21d8b-2e3d-4cda-bb7b-e12303dc7eec" />
<img width="1917" height="907" alt="image 2" src="https://github.com/user-attachments/assets/c96c32d4-7e85-4281-9dba-22c70b3e158e" />
<img width="1917" height="910" alt="image 1" src="https://github.com/user-attachments/assets/83026bd7-dba0-4ad0-b0c8-f407207e2b71" />
PeopleOS – Employee Management System
### 1. Project Overview
PeopleOS is a web-based Employee Management System developed using Spring Boot and MySQL. It provides a dashboard, employee record management, search, and employee reports through a responsive web interface and REST APIs.
### 2. Key Features
- Dashboard showing employee totals, gender-wise counts, total salary expenditure, and recently added employees.
- Add, view, search, update, and delete employee records.
- Search employees by employee number or name.
- Generate reports by employee name prefix, years of experience, and minimum salary.
- Validate employee details and return structured API error responses.
- Responsive interface with Dashboard, Employees, Add Employee, Employee Reports, and Settings sections.
### 3. Technologies Used
Area	Technology
Backend	Java 21, Spring Boot 3.5.7
Backend Frameworks	Spring Web, Spring Data JPA, Hibernate, Bean Validation
Frontend	HTML5, CSS3, JavaScript, Bootstrap 5.3.3, Bootstrap Icons
Database	MySQL 8
Build Tool	Maven
Server	Embedded Tomcat
API Testing	Postman
Version Control	Git and GitHub
Deployment	Railway (if deployed)


### 4. Database & Environment Setup
Database: employee_management
Table: employee
Column	Type	Constraint
empno	BIGINT	Primary key, auto-increment
emp_name	VARCHAR(100)	Not null
gender	VARCHAR(10)	Not null
doj	DATE	Not null
bsalary	DECIMAL(10,2)	Not null


Database configuration
1. Install and start MySQL 8.
2. Create the database:CREATE DATABASE employee_management;
3. Configure the following environment variables with your own MySQL details before running the application:
   - SPRING_DATASOURCE_URL – JDBC URL, for example jdbc:mysql://localhost:3306/employee_management?createDatabaseIfNotExist=true&useSSL=false&allowPublicKeyRetrieval=true&serverTimezone=UTC
   - SPRING_DATASOURCE_USERNAME – your MySQL username
   - SPRING_DATASOURCE_PASSWORD – your MySQL password
   - SPRING_JPA_HIBERNATE_DDL_AUTO – update for the provided local setup
4. Do not commit database passwords or other secrets to GitHub. Set credentials as environment variables or deployment-platform variables.
The application reads the database settings from environment variables. Hibernate creates or updates the employee table when the application starts with the configured DDL setting.
### 5. How to Run Locally
Prerequisites: Java 21, Maven, and MySQL 8.
1. Clone the repository:git clone YOUR_PUBLIC_GITHUB_REPOSITORY_URL
2. Open the project folder containing pom.xml in your IDE, or navigate to it in a terminal.
3. Create the employee_management database and configure the database environment variables listed above.
4. Build the application:mvn clean package
5. Start the application:mvn spring-boot:run
6. Open the application in a browser:http://localhost:8080
The frontend is served by Spring Boot; a separate frontend server is not required.
### 6. API Endpoints
Base URL: http://localhost:8080
Method	Endpoint	Description
GET	/api/employees	Get all employees
GET	/api/employees?search={term}	Search by employee number or name
GET	/api/employees/{id}	Get an employee by ID
POST	/api/employees	Add a new employee
PUT	/api/employees/{id}	Update an employee
DELETE	/api/employees/{id}	Delete an employee
GET	/api/dashboard/stats	Get dashboard statistics
GET	/api/employees/reports/name-prefix?prefix={text}	Report employees by name prefix
GET	/api/employees/reports/experience?years={number}	Report employees with at least the specified years of experience
GET	/api/employees/reports/minimum-salary?amount={value}	Report employees earning at least the specified salary


Employee request example
For POST /api/employees and PUT /api/employees/{id}, send JSON such as:
{
  "empName": "Ananya Rao",
  "gender": "Female",
  "doj": "2024-06-10",
  "bsalary": 45000.50
}
### 7. Validation Rules
- Employee name is required, must be at most 100 characters, and may contain letters, spaces, periods, apostrophes, and hyphens. Numbers are not accepted.
- Gender is required and must be Male, Female, or Other.
- Date of joining is required and cannot be in the future.
- Basic salary is required, must be greater than zero, and supports up to two decimal places.
- Name-prefix report accepts letters and spaces only.
- Experience report accepts whole-number values from 0 to 100 years.
- Minimum-salary report does not accept a negative amount.
- Invalid input returns HTTP 400; a missing employee returns HTTP 404.
## 8. Screenshots

### Dashboard
<img width="1877" height="877" alt="image 3" src="https://github.com/user-attachments/assets/43d21d8b-2e3d-4cda-bb7b-e12303dc7eec" />

### Employee Records
<img src="screenshots/employee-records.png" width="800">

### Add Employee
<img src="screenshots/add-employee.png" width="800">

### Employee Reports
<img width="1917" height="910" alt="image 1" src="https://github.com/user-attachments/assets/83026bd7-dba0-4ad0-b0c8-f407207e2b71" />

### 9. Live Demo
Deployment platform: Railway
Live application: ADD_YOUR_RAILWAY_PUBLIC_URL_HERE

If the project is not deployed, replace this section with Not deployed yet until a public URL is available.
### 10. Author Details
Name: Karthik AS
USN: 4AL24CS098
Department: Computer Science and Engineering
