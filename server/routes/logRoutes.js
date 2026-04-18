import express from 'express';
import { body } from 'express-validator';
import { getLogs, createLog } from '../controllers/logController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/', protect, getLogs);

router.post(
  '/',
  protect,
  [
    body('mealInput', 'Please provide a description of your meal or activity').notEmpty(),
  ],
  createLog
);

export default router;
