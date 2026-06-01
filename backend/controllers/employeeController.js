const employees = require("../data/employees");

// Get all employees
const getEmployees = (req, res) => {
  res.status(200).json(employees);
};

// Get employee by ID
const getEmployeeById = (req, res) => {
  const employee = employees.find(
    (emp) => emp.id === parseInt(req.params.id)
  );

  if (!employee) {
    return res.status(404).json({
      message: "Employee not found",
    });
  }

  res.status(200).json(employee);
};

// Add employee
const addEmployee = (req, res) => {
  const { name, department, salary } = req.body;

  const newEmployee = {
    id: employees.length + 1,
    name,
    department,
    salary,
  };

  employees.push(newEmployee);

  res.status(201).json({
    message: "Employee added successfully",
    employee: newEmployee,
  });
};

// Delete employee
const deleteEmployee = (req, res) => {
  const index = employees.findIndex(
    (emp) => emp.id === parseInt(req.params.id)
  );

  if (index === -1) {
    return res.status(404).json({
      message: "Employee not found",
    });
  }

  employees.splice(index, 1);

  res.status(200).json({
    message: "Employee deleted successfully",
  });
};

module.exports = {
  getEmployees,
  getEmployeeById,
  addEmployee,
  deleteEmployee,
};