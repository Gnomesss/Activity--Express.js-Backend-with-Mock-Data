import express from "express";
import dotenv from "dotenv";
import userRoutes from "./routes/userRoute.js";

dotenv.config();
// inen for initialize express app
const app = express();
const PORT = process.env.PORT;

//ine for checking if working it api
app.get("/", (req, res) => {
  res.send("this API is working");
});
// pag gamit an atun routes
app.use("/api", userRoutes);

// pag gamit it port 3000
app.listen(PORT, () => {
  console.log(`Server is running on port localhost:${PORT}`);
});