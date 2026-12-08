import mongoose from 'mongoose';

const patternSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Pattern name is required'],
      trim: true,
    },
    slug: {
      type: String,
      required: [true, 'Slug is required'],
      unique: true,
      lowercase: true,
    },
    description: {
      type: String,
      required: [true, 'Description is required'],
    },
    level: {
      type: Number,
      required: [true, 'Level is required'],
      min: [1, 'Level must be at least 1'],
      max: [4, 'Level must be at most 4'],
    },
    levelName: {
      type: String,
      required: [true, 'Level name is required'],
    },
    order: {
      type: Number,
      required: [true, 'Order is required'],
    },
    icon: {
      type: String,
    },
    conceptExplanation: {
      type: String,
    },
    whenToUse: {
      type: String,
    },
    howToIdentify: {
      type: String,
    },
    importantObservations: {
      type: String,
    },
    commonMistakes: {
      type: String,
    },
    timeComplexity: {
      type: String,
    },
    spaceComplexity: {
      type: String,
    },
    pseudocode: {
      type: String,
    },
    javaImplementation: {
      type: String,
    },
    pythonImplementation: {
      type: String,
    },
    cppImplementation: {
      type: String,
    },
    javascriptImplementation: {
      type: String,
    },
    interviewQuestions: [
      {
        type: String,
      },
    ],
    problems: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Problem',
      },
    ],
    totalProblems: {
      type: Number,
      default: 0,
    },
    isPublished: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

patternSchema.index({ slug: 1 });
patternSchema.index({ level: 1 });
patternSchema.index({ order: 1 });

const Pattern = mongoose.model('Pattern', patternSchema);
export default Pattern;
