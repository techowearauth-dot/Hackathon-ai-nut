import Log from '../models/Log.js';
import { parseMealInput } from '../services/aiService.js';
import { validationResult } from 'express-validator';

// @desc    Get all logs for a user
// @route   GET /api/logs
// @access  Private
export const getLogs = async (req, res, next) => {
  try {
    const logs = await Log.find({ user: req.user.id }).sort({ createdAt: -1 });
    res.json(logs);
  } catch (error) {
    next(error);
  }
};

// @desc    Parse string via AI and create a log entry
// @route   POST /api/logs
// @access  Private
export const createLog = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { mealInput } = req.body;

    // Call our AI Orchestrator service to parse the natural language
    const aiData = await parseMealInput(mealInput);

    // Defaulting to "meal" type, assuming the prompt to Gemini is meal-oriented right now
    const log = await Log.create({
      user: req.user.id,
      title: mealInput,
      type: 'meal',
      calories: aiData.calories || 0,
      protein: aiData.protein || 0,
      carbs: aiData.carbs || 0,
      fats: aiData.fats || 0,
    });

    res.status(201).json(log);
  } catch (error) {
    next(error);
  }
};
