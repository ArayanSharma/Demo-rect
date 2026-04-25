import express from 'express';
const app = express();
app.use(express.json());

import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

import connectDB from './config/db.js';
import HomeRoutes from "./routes/HomeRoutes.js";
import authRoutes from "./routes/authRoutes.js";





connectDB();



app.use("/",HomeRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/product",authRoutes);





const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
