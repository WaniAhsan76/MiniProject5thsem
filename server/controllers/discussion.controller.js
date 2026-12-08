import Discussion from '../models/Discussion.js';

// @desc    Get discussions (all or for specific problem)
// @route   GET /api/discussions
// @access  Public (optional auth)
export const getDiscussions = async (req, res, next) => {
  try {
    const { problemId, sort = 'popular', page = 1, limit = 15 } = req.query;
    const query = { isReported: false };

    if (problemId) {
      query.problem = problemId;
    }

    let sortOption = { createdAt: -1 };
    if (sort === 'popular') sortOption = { 'likes.length': -1, createdAt: -1 };

    const discussions = await Discussion.find(query)
      .populate('user', 'fullName username avatar')
      .populate('problem', 'title slug difficulty problemNumber')
      .populate('comments.user', 'fullName username avatar')
      .sort(sortOption)
      .skip((page - 1) * limit)
      .limit(Number(limit));

    const total = await Discussion.countDocuments(query);

    let currentUserId = req.user?.id;
    const formatted = discussions.map((d) => {
      const obj = d.toObject();
      obj.isLiked = currentUserId ? (obj.likes || []).some((id) => id.toString() === currentUserId) : false;
      obj.likesCount = obj.likes?.length || 0;
      obj.commentsCount = obj.comments?.length || 0;
      return obj;
    });

    res.status(200).json({
      success: true,
      total,
      discussions: formatted,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Create discussion
// @route   POST /api/discussions
// @access  Private
export const createDiscussion = async (req, res, next) => {
  try {
    const { problemId, title, content, approach, language, code } = req.body;

    const discussion = await Discussion.create({
      user: req.user.id,
      problem: problemId,
      title,
      content,
      approach: approach || 'General',
      language: language || 'python',
      code: code || '',
    });

    const populated = await Discussion.findById(discussion._id)
      .populate('user', 'fullName username avatar')
      .populate('problem', 'title slug');

    res.status(201).json({
      success: true,
      discussion: populated,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Toggle like on discussion
// @route   POST /api/discussions/:id/like
// @access  Private
export const toggleLike = async (req, res, next) => {
  try {
    const discussion = await Discussion.findById(req.params.id);
    if (!discussion) {
      return res.status(404).json({ success: false, message: 'Discussion not found' });
    }

    const userId = req.user.id;
    const hasLiked = discussion.likes.some((id) => id.toString() === userId);

    if (hasLiked) {
      discussion.likes = discussion.likes.filter((id) => id.toString() !== userId);
    } else {
      discussion.likes.push(userId);
    }

    await discussion.save();

    res.status(200).json({
      success: true,
      isLiked: !hasLiked,
      likesCount: discussion.likes.length,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Add comment to discussion
// @route   POST /api/discussions/:id/comment
// @access  Private
export const addComment = async (req, res, next) => {
  try {
    const { content } = req.body;
    if (!content) {
      return res.status(400).json({ success: false, message: 'Comment content is required' });
    }

    const discussion = await Discussion.findById(req.params.id);
    if (!discussion) {
      return res.status(404).json({ success: false, message: 'Discussion not found' });
    }

    discussion.comments.push({
      user: req.user.id,
      content,
    });

    await discussion.save();

    const updated = await Discussion.findById(req.params.id)
      .populate('comments.user', 'fullName username avatar');

    res.status(201).json({
      success: true,
      comments: updated.comments,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Report discussion
// @route   POST /api/discussions/:id/report
// @access  Private
export const reportDiscussion = async (req, res, next) => {
  try {
    const { reason } = req.body;
    await Discussion.findByIdAndUpdate(req.params.id, {
      isReported: true,
      reportReason: reason || 'Flagged by community member',
    });

    res.status(200).json({
      success: true,
      message: 'Discussion reported for moderation',
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete discussion
// @route   DELETE /api/discussions/:id
// @access  Private
export const deleteDiscussion = async (req, res, next) => {
  try {
    const discussion = await Discussion.findById(req.params.id);
    if (!discussion) {
      return res.status(404).json({ success: false, message: 'Discussion not found' });
    }

    if (discussion.user.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Not authorized to delete' });
    }

    await Discussion.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: 'Discussion deleted',
    });
  } catch (error) {
    next(error);
  }
};
