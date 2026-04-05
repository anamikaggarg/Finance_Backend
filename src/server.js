const express = require("express");
const dotenv = require("dotenv");
const connectDB = require("../config/db.js");

dotenv.config();
connectDB();

const app = express();

app.use(express.json());

// ✅ Import routes FIRST
const userRoutes = require("../routes/userRoutes");
const recordRoutes = require("../routes/recordRoutes");
const dashboardRoutes = require("../routes/dashboardRoutes");

// ✅ Debug (optional)
console.log("userRoutes:", typeof userRoutes);
console.log("recordRoutes:", typeof recordRoutes);
console.log("dashboardRoutes:", typeof dashboardRoutes);

// ✅ Use routes
app.use("/api/users", userRoutes);
app.use("/api/records", recordRoutes);
app.use("/api/dashboard", dashboardRoutes);

app.listen(process.env.PORT, () => {
  console.log(`Server running on port ${process.env.PORT}`);
});