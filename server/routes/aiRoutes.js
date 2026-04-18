import express from 'express';
import { body } from 'express-validator';
import { parseMeal } from '../controllers/aiController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/parse-meal', protect, [
  body('mealInput', 'Meal input is required').notEmpty()
], parseMeal);

export default router;
