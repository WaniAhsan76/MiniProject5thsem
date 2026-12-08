import Problem from '../models/Problem.js';
import { executeSingleTestCase, executeAllTestCases } from '../utils/judge0.js';
import { getAiTutorResponse } from '../utils/aiHelper.js';

// @desc    Execute code against custom input or sample test case
// @route   POST /api/execute/run
// @access  Private
export const runCodeDirect = async (req, res, next) => {
  try {
    const { code, language, stdin = '', expectedOutput = '' } = req.body;

    if (!code || !language) {
      return res.status(400).json({
        success: false,
        message: 'Code and language are required',
      });
    }

    const result = await executeSingleTestCase(code, language, stdin, expectedOutput);

    res.status(200).json({
      success: true,
      result,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get AI tutor assistance (progressive hints, code analysis, dry-runs)
// @route   POST /api/execute/ai-tutor
// @access  Private
export const getAiTutor = async (req, res, next) => {
  try {
    const { problemId, userCode, requestType, hintLevel } = req.body;

    const problem = await Problem.findById(problemId).populate('pattern');
    if (!problem) {
      return res.status(404).json({ success: false, message: 'Problem not found' });
    }

    const response = await getAiTutorResponse({
      problem,
      userCode,
      requestType: requestType || 'hint',
      hintLevel: Number(hintLevel) || 1,
    });

    res.status(200).json({
      success: true,
      response,
    });
  } catch (error) {
    next(error);
  }
};
