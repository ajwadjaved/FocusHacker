// Everything the Analysis page shows, worked out from the work diary.
export const toSeconds = (time) =>
  String(time || '0').split(':').reduce((total, part) => total * 60 + (Number(part) || 0), 0);

export const formatDuration = (seconds) => {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  if (hours) return `${hours}h ${minutes}m`;
  return minutes ? `${minutes}m` : `${seconds}s`;
};

const dayKey = (date) => `${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()}`;

export function analyse(entries, now = new Date()) {
  const tags = {};
  const days = {};
  const hours = Array(24).fill(0);
  let total = 0;
  let longest = 0;

  entries.forEach((entry) => {
    const seconds = toSeconds(entry.time_taken ?? entry.time);
    total += seconds;
    longest = Math.max(longest, seconds);
    const tag = entry.tag || 'No tag';
    tags[tag] = (tags[tag] || 0) + seconds;
    if (entry.created_at) {
      const date = new Date(entry.created_at);
      days[dayKey(date)] = (days[dayKey(date)] || 0) + seconds;
      hours[date.getHours()] += seconds;
    }
  });

  const daysAgo = (n) => new Date(now.getFullYear(), now.getMonth(), now.getDate() - n);
  const week = [6, 5, 4, 3, 2, 1, 0].map((n) => {
    const date = daysAgo(n);
    return { label: date.toLocaleDateString('en-GB', { weekday: 'short' }), seconds: days[dayKey(date)] || 0 };
  });

  // A streak survives until the end of a day with nothing logged yet.
  let streak = 0;
  for (let n = days[dayKey(now)] ? 0 : 1; days[dayKey(daysAgo(n))]; n += 1) streak += 1;

  const best = Math.max(...hours);
  return {
    total,
    longest,
    streak,
    week,
    bestHour: best ? hours.indexOf(best) : null,
    tags: Object.entries(tags).sort((a, b) => b[1] - a[1]),
  };
}
