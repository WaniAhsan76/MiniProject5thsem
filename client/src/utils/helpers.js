// Format date string (e.g., "Jan 15, 2025")
export const formatDate = (dateString) => {
  if (!dateString) return 'N/A';
  const options = { year: 'numeric', month: 'short', day: 'numeric' };
  return new Date(dateString).toLocaleDateString(undefined, options);
};

// Format relative time (e.g., "2 hours ago")
export const formatRelativeTime = (dateString) => {
  if (!dateString) return '';
  const now = new Date();
  const past = new Date(dateString);
  const diffInSeconds = Math.floor((now - past) / 1000);

  if (diffInSeconds < 60) return 'just now';
  if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)}m ago`;
  if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)}h ago`;
  if (diffInSeconds < 604800) return `${Math.floor(diffInSeconds / 86400)}d ago`;
  return formatDate(dateString);
};

// Difficulty styling helpers
export const getDifficultyColor = (difficulty) => {
  switch (difficulty?.toLowerCase()) {
    case 'easy':
      return 'text-emerald-500 bg-emerald-500/10 border-emerald-500/20';
    case 'medium':
      return 'text-amber-500 bg-amber-500/10 border-amber-500/20';
    case 'hard':
      return 'text-rose-500 bg-rose-500/10 border-rose-500/20';
    default:
      return 'text-slate-400 bg-slate-500/10 border-slate-500/20';
  }
};

export const getDifficultyBadgeClass = (difficulty) => {
  switch (difficulty?.toLowerCase()) {
    case 'easy':
      return 'badge-easy';
    case 'medium':
      return 'badge-medium';
    case 'hard':
      return 'badge-hard';
    default:
      return 'bg-slate-700 text-slate-300';
  }
};

// Motivational messages for streaks and progress
export const getStreakMessage = (streak) => {
  if (streak === 0) return "Start your journey today! Solve a problem to begin your streak.";
  if (streak === 1) return "Great start! Keep the momentum going tomorrow.";
  if (streak < 7) return `${streak} days in a row! You're building a solid coding habit.`;
  if (streak < 30) return `Amazing! ${streak} days continuous streak. Consistency is key!`;
  if (streak < 100) return `Unstoppable! ${streak}-day streak! You are in the top 1% of dedicated learners.`;
  return `Legendary! ${streak} days of non-stop DSA mastery!`;
};

// Status styling for submissions
export const getSubmissionStatusColor = (status) => {
  switch (status?.toLowerCase()) {
    case 'accepted':
      return 'text-emerald-400 bg-emerald-500/10 border-emerald-500/30';
    case 'wrong answer':
      return 'text-rose-400 bg-rose-500/10 border-rose-500/30';
    case 'time limit exceeded':
      return 'text-amber-400 bg-amber-500/10 border-amber-500/30';
    case 'compilation error':
      return 'text-orange-400 bg-orange-500/10 border-orange-500/30';
    case 'runtime error':
      return 'text-purple-400 bg-purple-500/10 border-purple-500/30';
    default:
      return 'text-slate-400 bg-slate-800 border-slate-700';
  }
};

// Truncate text with ellipsis
export const truncateText = (text, maxLength = 100) => {
  if (!text) return '';
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength) + '...';
};

// Generate slug from title
export const slugify = (text) => {
  return text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/\s+/g, '-')
    .replace(/[^\w-]+/g, '')
    .replace(/--+/g, '-');
};
