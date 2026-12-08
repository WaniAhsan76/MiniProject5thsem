import Note from '../models/Note.js';

// @desc    Get user's personal notes
// @route   GET /api/notes
// @access  Private
export const getNotes = async (req, res, next) => {
  try {
    const { problemId, search } = req.query;
    const query = { user: req.user.id };

    if (problemId) {
      query.problem = problemId;
    }

    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { content: { $regex: search, $options: 'i' } },
        { tags: { $in: [new RegExp(search, 'i')] } },
      ];
    }

    const notes = await Note.find(query)
      .populate('problem', 'title slug difficulty problemNumber')
      .sort({ updatedAt: -1 });

    res.status(200).json({
      success: true,
      count: notes.length,
      notes,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get note for a specific problem
// @route   GET /api/notes/problem/:problemId
// @access  Private
export const getNoteForProblem = async (req, res, next) => {
  try {
    const note = await Note.findOne({
      user: req.user.id,
      problem: req.params.problemId,
    });

    res.status(200).json({
      success: true,
      note,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Create a note
// @route   POST /api/notes
// @access  Private
export const createNote = async (req, res, next) => {
  try {
    const { problemId, title, content, codeSnippet, language, tags } = req.body;

    const note = await Note.create({
      user: req.user.id,
      problem: problemId || null,
      title,
      content,
      codeSnippet: codeSnippet || '',
      language: language || 'text',
      tags: tags || [],
    });

    res.status(201).json({
      success: true,
      note,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update a note
// @route   PUT /api/notes/:id
// @access  Private
export const updateNote = async (req, res, next) => {
  try {
    const note = await Note.findOneAndUpdate(
      { _id: req.params.id, user: req.user.id },
      req.body,
      { new: true, runValidators: true }
    );

    if (!note) {
      return res.status(404).json({ success: false, message: 'Note not found' });
    }

    res.status(200).json({
      success: true,
      note,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete a note
// @route   DELETE /api/notes/:id
// @access  Private
export const deleteNote = async (req, res, next) => {
  try {
    const note = await Note.findOneAndDelete({
      _id: req.params.id,
      user: req.user.id,
    });

    if (!note) {
      return res.status(404).json({ success: false, message: 'Note not found' });
    }

    res.status(200).json({
      success: true,
      message: 'Note deleted',
    });
  } catch (error) {
    next(error);
  }
};
