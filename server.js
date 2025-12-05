import mongoose from "mongoose";
import app from "./app.js";
import dotenv from "dotenv";
// Charger Swagger
dotenv.config();

const PORT = process.env.PORT || 5000;

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.log("Erreur MongoDB:", error);
  }
};

connectDB();



app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
  console.log(`Swagger UI: http://localhost:${PORT}/api-docs`);
});