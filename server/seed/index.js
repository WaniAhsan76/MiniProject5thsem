import dotenv from 'dotenv';
dotenv.config({ path: '../.env' });

import mongoose from 'mongoose';
import connectDB from '../config/db.js';
import Pattern from '../models/Pattern.js';
import Problem from '../models/Problem.js';
import StudyPlan from '../models/StudyPlan.js';
import Achievement from '../models/Achievement.js';
import User from '../models/User.js';
import UserProgress from '../models/UserProgress.js';

import { patterns } from './seedPatterns.js';
import { problemsPart1 } from './seedProblems1.js';
import { problemsPart2 } from './seedProblems2.js';
import { studyPlans } from './seedStudyPlans.js';
import { achievements } from './seedAchievements.js';

const seedDatabase = async () => {
  try {
    await connectDB();
    console.log('🔄 Connected to database for seeding...');

    // 1. Clear existing collections
    console.log('🧹 Clearing old collections...');
    await Promise.all([
      Pattern.deleteMany({}),
      Problem.deleteMany({}),
      StudyPlan.deleteMany({}),
      Achievement.deleteMany({}),
      User.deleteMany({ email: 'admin@dsahub.com' }),
    ]);

    // 2. Insert Patterns
    console.log(`📦 Seeding ${patterns.length} DSA Patterns...`);
    const insertedPatterns = await Pattern.insertMany(patterns);
    const patternMap = {};
    for (const pat of insertedPatterns) {
      patternMap[pat.slug] = pat._id;
    }

    // 3. Prepare and Insert Problems (all 100 problems)
    const allProblems = [...problemsPart1, ...problemsPart2];
    console.log(`🧩 Preparing ${allProblems.length} Problems with Pattern References...`);

    const formattedProblems = allProblems.map((prob) => {
      const patternId = patternMap[prob.pattern] || insertedPatterns[0]._id;
      return {
        ...prob,
        pattern: patternId,
      };
    });

    const insertedProblems = await Problem.insertMany(formattedProblems);
    console.log(`✅ Successfully seeded ${insertedProblems.length} real DSA problems!`);

    // 4. Update Pattern references with their problem IDs
    for (const pat of insertedPatterns) {
      const relatedProblemIds = insertedProblems
        .filter((p) => p.pattern.toString() === pat._id.toString())
        .map((p) => p._id);

      await Pattern.findByIdAndUpdate(pat._id, {
        problems: relatedProblemIds,
        totalProblems: relatedProblemIds.length,
      });
    }
    console.log('🔗 Linked problems to patterns successfully.');

    // 5. Insert Study Plans with linked problem IDs
    console.log(`📅 Seeding ${studyPlans.length} Study Plans...`);
    const formattedPlans = studyPlans.map((plan) => {
      const planCopy = { ...plan };
      // Distribute some problems across the days
      planCopy.days = (plan.days || []).map((day, idx) => ({
        ...day,
        problems: insertedProblems.slice(idx * 2, idx * 2 + 2).map((p) => p._id),
      }));
      return planCopy;
    });
    await StudyPlan.insertMany(formattedPlans);

    // 6. Insert Achievements
    console.log(`🏆 Seeding ${achievements.length} Achievement Badges...`);
    await Achievement.insertMany(achievements);

    // 7. Seed Default Admin User
    console.log('👤 Creating default Administrator account...');
    const adminUser = await User.create({
      fullName: 'DSA Hub Administrator',
      email: 'admin@dsahub.com',
      password: 'admin123',
      username: 'admin',
      role: 'admin',
      isEmailVerified: true,
      educationLevel: 'professional',
      preferredLanguage: 'python',
      experienceLevel: 'advanced',
      bio: 'Platform administrator and lead curriculum designer at DSA Hub.',
    });

    await UserProgress.create({
      user: adminUser._id,
      solvedByDifficulty: { easy: 0, medium: 0, hard: 0 },
    });

    console.log('\n==================================================');
    console.log('🎉 DSA HUB SEEDING COMPLETED SUCCESSFULLY!');
    console.log(`   • 35 DSA Patterns Created across 4 Levels`);
    console.log(`   • ${insertedProblems.length} Production-Ready Problems Seeded`);
    console.log(`   • 5 Structured Study Plans Created`);
    console.log(`   • 15 Achievement Badges Configured`);
    console.log(`   • Admin Account: admin@dsahub.com | admin123`);
    console.log('==================================================\n');

    process.exit(0);
  } catch (err) {
    console.error('❌ Seeding failed with error:', err);
    process.exit(1);
  }
};

seedDatabase();
