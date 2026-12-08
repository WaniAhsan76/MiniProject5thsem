import mongoose from 'mongoose';

const userProgressSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      unique: true,
      index: true,
    },
    solvedByDifficulty: {
      easy: { type: Number, default: 0 },
      medium: { type: Number, default: 0 },
      hard: { type: Number, default: 0 },
    },
    solvedByPattern: {
      type: Map,
      of: Number,
      default: {},
    },
    dailyActivity: {
      type: Map,
      of: Number,
      default: {},
    },
    weeklyActivity: {
      type: [Number],
      default: [0, 0, 0, 0, 0, 0, 0], // Sun - Sat
    },
    monthlySubmissions: {
      type: Number,
      default: 0,
    },
    totalTimeSpent: {
      type: Number, // in minutes
      default: 0,
    },
    currentStudyPlan: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'StudyPlan',
    },
    studyPlanProgress: {
      type: Map,
      of: [Number], // array of completed day numbers
      default: {},
    },
    lastSolvedDate: {
      type: Date,
    },
    contributionCalendar: {
      type: Map,
      of: Number, // YYYY-MM-DD -> count
      default: {},
    },
  },
  {
    timestamps: true,
  }
);

const UserProgress = mongoose.model('UserProgress', userProgressSchema);
export default UserProgress;
