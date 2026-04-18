import jwt from 'jsonwebtoken';
import User from '../models/User.js';

export const protect = async (req, res, next) => {
  // ==========================================
  // 🚨 MVP BYPASS: TEMPORARILY IGNORING TOKENS
  // ==========================================
  req.user = { id: "111111111111111111111111" };
  return next();
};
