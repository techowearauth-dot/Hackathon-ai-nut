import { validationResult } from 'express-validator';
import { parseMealInput } from '../services/aiService.js';

// @desc    Parse natural language meal input to macros JSON
// @route   POST /api/ai/parse-meal
// @access  Private (Assume protected by auth middleware)
export const parseMeal = async (req, res, next) => {
  try {
    // Validate request body
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { mealInput } = req.body;

    if (!mealInput) {
       return res.status(400).json({ message: 'mealInput is required' });
    }

    // Pass logic up to the AI Service (orchestration decoupling)
    const macroData = await parseMealInput(mealInput);

    // AI logic resolves clean, pure JSON. 
    // e.g., { calories: 156, protein: 12, carbs: 2, fats: 10 }
    res.json(macroData);
    
  } catch (error) {
    // Pass errors down to the global error-handling middleware
    next(error);
  }
};
