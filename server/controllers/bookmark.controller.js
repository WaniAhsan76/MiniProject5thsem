import Bookmark from '../models/Bookmark.js';

// @desc    Get user's bookmarks
// @route   GET /api/bookmarks
// @access  Private
export const getBookmarks = async (req, res, next) => {
  try {
    const { list } = req.query;
    const query = { user: req.user.id };
    if (list && list !== 'All') {
      query.list = list;
    }

    const bookmarks = await Bookmark.find(query)
      .populate({
        path: 'problem',
        select: 'problemNumber title slug difficulty acceptanceRate topicTags pattern',
        populate: { path: 'pattern', select: 'name slug' },
      })
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: bookmarks.length,
      bookmarks,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Create/Add a bookmark
// @route   POST /api/bookmarks
// @access  Private
export const addBookmark = async (req, res, next) => {
  try {
    const { problemId, list } = req.body;
    const bookmark = await Bookmark.findOneAndUpdate(
      { user: req.user.id, problem: problemId },
      { list: list || 'Favorites' },
      { upsert: true, new: true }
    );
    res.status(201).json({
      success: true,
      bookmark,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Remove a bookmark
// @route   DELETE /api/bookmarks/:id
// @access  Private
export const removeBookmark = async (req, res, next) => {
  try {
    await Bookmark.findOneAndDelete({
      _id: req.params.id,
      user: req.user.id,
    });
    res.status(200).json({
      success: true,
      message: 'Bookmark removed',
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get unique bookmark lists
// @route   GET /api/bookmarks/lists
// @access  Private
export const getBookmarkLists = async (req, res, next) => {
  try {
    const lists = await Bookmark.distinct('list', { user: req.user.id });
    res.status(200).json({
      success: true,
      lists: lists.length > 0 ? lists : ['Favorites'],
    });
  } catch (error) {
    next(error);
  }
};
