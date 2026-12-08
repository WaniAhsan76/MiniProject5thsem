import mongoose from 'mongoose';

const submissionSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  problem: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Problem',
    required: true,
  },
  code: {
    type: String,
    required: true,
  },
  language: {
    type: String,
    required: true,
    enum: ['java', 'python', 'cpp', 'javascript'],
  },
  status: {
    type: String,
    required: true,
    enum: [
      'Accepted',
      'Wrong Answer',
      'Time Limit Exceeded',
      'Runtime Error',
      'Compilation Error',
      'Pending',
    ],
  },
  runtime: {
    type: String,
  },
  memory: {
    type: String,
  },
  testCasesPassed: {
    type: Number,
    default: 0,
  },
  totalTestCases: {
    type: Number,
    default: 0,
  },
  errorMessage: {
    type: String,
  },
  submittedAt: {
    type: Date,
    default: Date.now,
  },
});

submissionSchema.index({ user: 1 });
submissionSchema.index({ problem: 1 });
submissionSchema.index({ status: 1 });
submissionSchema.index({ submittedAt: -1 });

const Submission = mongoose.model('Submission', submissionSchema);
export default Submission;
