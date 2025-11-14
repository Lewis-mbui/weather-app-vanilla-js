export function formatLocalDateTime(dt, timezone) {
  // dt: UTC timestamp in seconds
  // timezone: offset in seconds from UTC
  const localTimestamp = (dt + timezone) * 1000; // convert to ms
  const localDate = new Date(localTimestamp);

  // Arrays for weekday and month names
  const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  const months = ["January", "February", "March", "April", "May", "June", 
                  "July", "August", "September", "October", "November", "December"];

  // Extract date components
  const dayName = days[localDate.getUTCDay()];
  const day = String(localDate.getUTCDate()).padStart(2, "0");
  const month = months[localDate.getUTCMonth()];
  const year = localDate.getUTCFullYear();

  // Extract time components
  let hours = localDate.getUTCHours();
  const minutes = String(localDate.getUTCMinutes()).padStart(2, "0");
  const ampm = hours >= 12 ? "PM" : "AM";
  hours = hours % 12 || 12; // convert to 12-hour format

  // Format strings
  const timeStr = `${String(hours).padStart(2, "0")}:${minutes} ${ampm}`;
  const dateStr = `${dayName}, ${day} ${month} ${year}`;

  return { dateStr, timeStr, fullDateTime: `${dateStr} | ${timeStr}` };
}

export function isDay(timeStr) {
  const h = Number(timeStr[0] + timeStr[1]);
  const lower = timeStr.toLowerCase();
  
  if (lower.includes('p')) {
    return (h === 12 || h < 7)
  }
  
  if (lower.includes('a')) {
    return (h >= 6 && h < 12)
  }
}

export function getDayName(dateString) {
  const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  const date = new Date(dateString); 
  return days[date.getDay()];
}