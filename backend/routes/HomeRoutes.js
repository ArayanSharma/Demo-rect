import express from 'express';
import mongoose from 'mongoose';
import dotenv from 'dotenv';

import connectDB from '../config/db.js';
import { getHome } from '../controllers/homeController.js';

const app = express.Router();




app.get("/", getHome);

export default app;