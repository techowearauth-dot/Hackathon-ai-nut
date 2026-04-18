import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from './models/User.js';
import Log from './models/Log.js';

dotenv.config();

const seedData = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);

        // 1. Find your test user (make sure you've registered once)
        const testUser = await User.findOne({ email: 'test@example.com' });

        if (!testUser) {
            console.log("Please register test@example.com first!");
            process.exit();
        }

        // 2. Clear old logs for this user so you don't have duplicates
        await Log.deleteMany({ userId: testUser._id });

        // 3. Create mock data
        const mockLogs = [
            {
                userId: testUser._id,
                type: 'Meal',
                rawText: 'Grilled Chicken and Quinoa',
                nutrients: { calories: 600, protein: 50, carbs: 40, fats: 12 }
            },
            {
                userId: testUser._id,
                type: 'Meal',
                rawText: 'Protein Shake and Banana',
                nutrients: { calories: 300, protein: 30, carbs: 25, fats: 5 }
            },
            {
                userId: testUser._id,
                type: 'Workout',
                rawText: 'Heavy Leg Day - 60 mins',
                nutrients: { calories: 450, protein: 0, carbs: 0, fats: 0 }
            }
        ];

        // 4. Insert into DB
        await Log.insertMany(mockLogs);
        console.log('Database Seeded Successfully! 🌱');
        process.exit();
    } catch (error) {
        console.error('Seeding failed:', error);
        process.exit(1);
    }
};

seedData();