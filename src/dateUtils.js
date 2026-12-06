// Small date helpers shared by the calendar, cart and baker pages.
// Dates are stored as "YYYY-MM-DD" strings (same as collectionDate in orders).

const DEFAULT_MIN_ADVANCE_DAYS = 1; // used if a cake has no minAdvanceDays
const STARTING_OPEN_DAYS = 31; // how many days ahead the baker starts with (covers a whole month)

export function formatDate(date) {
  const year = date.getFullYear();
  let month = date.getMonth() + 1;
  let day = date.getDate();
  if (month < 10) month = "0" + month;
  if (day < 10) day = "0" + day;
  return year + "-" + month + "-" + day;
}

export function addDays(date, days) {
  const newDate = new Date(date);
  newDate.setDate(newDate.getDate() + days);
  return newDate;
}

export function formatPickupDate(date) {
  return new Date(`${date}T00:00:00`).toLocaleDateString("en-SG", {
    day: "numeric",
    month: "short",
  });
}

export function getMinAdvanceDays(product) {
  return product.minAdvanceDays !== undefined ? product.minAdvanceDays : DEFAULT_MIN_ADVANCE_DAYS;
}

// minAdvanceDays = days after today that are blocked,
// so the earliest collection is (minAdvanceDays + 1) days from today.
// For a cart, the cake with the LONGEST notice decides the earliest date.
export function getEarliestDate(products) {
  let longestNotice = 0;
  products.forEach((product) => {
    const notice = getMinAdvanceDays(product);
    if (notice > longestNotice) longestNotice = notice;
  });
  return formatDate(addDays(new Date(), longestNotice + 1));
}

// Last day customers can choose: the end of THIS month
export function getEndOfMonth() {
  const today = new Date();
  return formatDate(new Date(today.getFullYear(), today.getMonth() + 1, 0));
}

// The dates open for collection: every day (open daily).
export function makeStartingAvailableDates() {
  const dates = [];
  for (let i = 1; i <= STARTING_OPEN_DAYS; i++) {
    dates.push(formatDate(addDays(new Date(), i)));
  }
  return dates;
}
