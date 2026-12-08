import mongoose from 'mongoose';

const problemSchema = new mongoose.Schema(
  {
    problemNumber: {
      type: Number,
      required: true,
      unique: true,
    },
    title: {
      type: String,
      required: true,
      trim: true,
    },
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
    },
    description: {
      type: String,
      required: true,
    },
    difficulty: {
      type: String,
      required: true,
      enum: ['Easy', 'Medium', 'Hard'],
    },
    pattern: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Pattern',
      required: true,
    },
    topicTags: [String],
    companyTags: [String],
    inputFormat: String,
    outputFormat: String,
    constraints: String,
    examples: [
      {
        input: String,
        output: String,
        explanation: String,
      },
    ],
    testCases: [
      {
        input: String,
        expectedOutput: String,
        isHidden: {
          type: Boolean,
          default: false,
        },
      },
    ],
    starterCode: {
      type: Map,
      of: String,
    },
    solutionCode: {
      type: Map,
      of: String,
    },
    hints: [String],
    editorial: String,
    expectedTimeComplexity: String,
    expectedSpaceComplexity: String,
    totalSubmissions: {
      type: Number,
      default: 0,
    },
    acceptedSubmissions: {
      type: Number,
      default: 0,
    },
    isPublished: {
      type: Boolean,
      default: true,
    },
    order: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true, toJSON: { virtuals: true }, toObject: { virtuals: true } }
);

// Virtual: acceptanceRate
problemSchema.virtual('acceptanceRate').get(function () {
  if (this.totalSubmissions === 0) return 0;
  return parseFloat(((this.acceptedSubmissions / this.totalSubmissions) * 100).toFixed(2));
});

// Indexes
problemSchema.index({ slug: 1 });
problemSchema.index({ difficulty: 1 });
problemSchema.index({ pattern: 1 });
problemSchema.index({ problemNumber: 1 });

const Problem = mongoose.model('Problem', problemSchema);
export default Problem;
