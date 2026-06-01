# Day 15 - Employee Management API (Express.js)

## Objective

Learn how Express.js applications are organized using:

* Routes
* Controllers
* Middleware
* Environment Variables
* REST APIs

---

## Project Name

Employee Management API

---

## Project Structure

employee-management-system/

├── frontend/

└── backend/

```
├── controllers/

│   └── employeeController.js

├── routes/

│   └── employeeRoutes.js

├── middleware/

│   ├── logger.js

│   └── errorHandler.js

├── data/

│   └── employees.js

├── .env

├── .gitignore

├── package.json

└── server.js
```

---

## Step 1: Initialize Backend

Commands Used:

npm init -y

npm install express dotenv

npm install --save-dev nodemon

Purpose:

* package.json stores project configuration.
* express is used to create APIs.
* dotenv loads environment variables.
* nodemon automatically restarts the server after changes.

---

## Step 2: Environment Variables

File: .env

PORT=5000

Purpose:
Store configuration values outside source code.

Accessed in server.js:

process.env.PORT

---

## Step 3: Create Dummy Database

File: data/employees.js

Purpose:
Store employee data temporarily in an array.

Example:

[
{
id: 1,
name: "Parth",
department: "IT",
salary: 50000
}
]

In future this array will be replaced by MongoDB.

---

## Step 4: Create Controller

File: controllers/employeeController.js

Purpose:
Contains all business logic.

Functions Created:

1. getEmployees()

   * Returns all employees.

2. getEmployeeById()

   * Returns a single employee using ID.

3. addEmployee()

   * Adds a new employee.

4. deleteEmployee()

   * Deletes an employee.

Reason:
Keeps logic separate from routes.

---

## Step 5: Create Routes

File: routes/employeeRoutes.js

Purpose:
Define API endpoints.

Routes:

GET /employees

GET /employees/:id

POST /employees

DELETE /employees/:id

Example:

router.get("/", getEmployees)

Meaning:
When user visits /employees,
execute getEmployees controller.

---

## Step 6: Create Logger Middleware

File: middleware/logger.js

Purpose:
Logs every request.

Example Output:

GET /employees

POST /employees

DELETE /employees/1

Flow:

Request
→ Logger Middleware
→ Route
→ Controller
→ Response

Why next()?

next() passes control to the next middleware or route handler.

Without next(), request stops.

---

## Step 7: Create Error Handler Middleware

File: middleware/errorHandler.js

Purpose:
Handle application errors from one central location.

Benefits:

* Cleaner code
* Easier debugging
* Consistent error responses

---

## Step 8: Configure Server

File: server.js

Responsibilities:

1. Load environment variables.
2. Create Express app.
3. Enable JSON parsing.
4. Register middleware.
5. Register routes.
6. Start server.

Important Middleware:

app.use(express.json())

Purpose:
Convert incoming JSON data into JavaScript objects.

Without this, req.body will be undefined.

---

## APIs Tested in Postman

1. Get All Employees

Method:
GET

URL:
http://localhost:5000/employees

Purpose:
Fetch all employees.

---

2. Get Employee By ID

Method:
GET

URL:
http://localhost:5000/employees/1

Purpose:
Fetch a specific employee.

---

3. Add Employee

Method:
POST

URL:
http://localhost:5000/employees

Body:

{
"name": "Rahul",
"department": "HR",
"salary": 40000
}

Purpose:
Add a new employee.

---

4. Delete Employee

Method:
DELETE

URL:
http://localhost:5000/employees/2

Purpose:
Remove an employee.

---

## Express Request Flow

Client Request

↓

Middleware

↓

Route

↓

Controller

↓

Response

Example:

GET /employees

↓

logger.js

↓

employeeRoutes.js

↓

getEmployees()

↓

JSON Response

---

## Important Concepts Learned

### What is Express.js?

A Node.js framework used to create APIs and web servers.

---

### What is Routing?

Routing maps URLs to specific functions.

Example:

GET /employees

↓

getEmployees()

---

### What is a Controller?

A controller contains business logic.

Instead of writing logic inside routes, we keep it in separate files.

---

### What is Middleware?

A function that runs between request and response.

Example:

logger.js

---

### What is express.json()?

Built-in middleware that reads JSON data from requests.

---

### What is .env?

Stores configuration values such as:

PORT=5000

API Keys

Database URLs

---

### What is REST API?

REST API uses HTTP methods:

GET    → Read Data

POST   → Create Data

PUT    → Update Data

DELETE → Delete Data

Today we implemented:

GET

POST

DELETE

---

## Key Takeaway

Today I learned how a professional Express application is structured using:

* Routes
* Controllers
* Middleware
* Environment Variables
* REST APIs

I also built and tested an Employee Management API using Postman.
