require("dotenv").config();

const express = require("express");
const logger = require("./middleware/logger");
const errorHandler = require("./middleware/errorHandler");
const employeeRoutes = require("./routes/employeeRoutes");

const app = express();

// Middleware
app.use(express.json());
app.use(logger);

// Routes
app.use("/employees", employeeRoutes);

// Error Handler
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});