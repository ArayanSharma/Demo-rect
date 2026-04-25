import express from 'express';
import {registerUser} from '../controllers/authController.js';
import {poducts} from '../controllers/authController.js';


const router = express.Router();

router.post("/register", registerUser);
router.post("/products",products);

export default router;