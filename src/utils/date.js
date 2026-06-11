const MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

export const getMonthName = (index) => MONTH_NAMES[index];

export const formatEntryDate = (timestamp) => {
  const date = new Date(Number(timestamp) * 1000);
  const day = date.getDate();
  const month = MONTH_NAMES[date.getMonth()];
  const year = date.getFullYear();
  let hour = date.getHours();
  const minute = date.getMinutes();
  const amPm = hour >= 12 ? 'PM' : 'AM';
  hour = hour % 12 || 12;
  const formattedMinute = minute < 10 ? `0${minute}` : minute;
  return `${hour}:${formattedMinute} ${amPm} · ${day} ${month} ${year}`;
};

export const formatDisplayDate = () => {
  const now = new Date();
  return now.toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  });
};

export const getTimeGroup = (timestamp) => {
  const date = new Date(Number(timestamp) * 1000);
  const now = new Date();
  const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const startOfYesterday = new Date(startOfToday);
  startOfYesterday.setDate(startOfYesterday.getDate() - 1);
  const startOfWeek = new Date(startOfToday);
  startOfWeek.setDate(startOfWeek.getDate() - 7);
  const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);

  if (date >= startOfToday) return 'Today';
  if (date >= startOfYesterday) return 'Yesterday';
  if (date >= startOfWeek) return 'This Week';
  if (date >= startOfMonth) return 'This Month';
  return 'Past';
};

export const groupEntriesByTime = (entries) => {
  const groups = {};
  const order = ['Today', 'Yesterday', 'This Week', 'This Month', 'Past'];

  entries.forEach((entry) => {
    const group = getTimeGroup(entry.timestamp);
    if (!groups[group]) groups[group] = [];
    groups[group].push(entry);
  });

  return order
    .filter((key) => groups[key]?.length)
    .map((key) => ({ title: key, data: groups[key] }));
};

export const countWords = (text) => {
  if (!text?.trim()) return 0;
  return text.trim().split(/\s+/).length;
};
