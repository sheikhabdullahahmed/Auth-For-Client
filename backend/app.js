import "dotenv/config";
import express from "express";
import cors from "cors";
import connectDB from "./config/db.js";
// import cookieParser from "cookie-parser";
import useRoutes from './controller/authController.js'

const app = express();

// Middleware
app.use(express.json());
app.use(
  cors({
    origin: "http://127.0.0.1:5500",
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
      allowedHeaders: ["Content-Type", "Authorization"],
  })
);



app.use("/", useRoutes)

// Connect MongoDB
connectDB();

// Test Route
app.get("/", (req, res) => {
  res.send("✅ API is running...");
});

// Error Handling Middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res
    .status(500)
    .json({ message: "Something went wrong!", error: err.message });
});

// Start Server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
