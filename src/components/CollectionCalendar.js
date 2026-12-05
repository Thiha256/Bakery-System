// A calendar for THIS month only (no next / previous month), used in two places:
//   - Cake details (customer): only dates the baker opened AND far enough ahead can be clicked.
//                              Every other date is grey and cannot be clicked.
//   - Collection dates (baker): click a date to open / close it.
// The parent decides the rules by passing three functions:
//   isClickable(date) -> can this date be clicked?
//   isAvailable(date) -> show it as open (white) or closed (grey)?
//   isSelected(date)  -> highlight it?
import React from "react";
import { formatDate } from "../dateUtils";

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

export default function CollectionCalendar({ isClickable, isAvailable, isSelected, onPick }) {
  const today = new Date();
  const year = today.getFullYear();
  const month = today.getMonth();

  // Empty boxes before day 1, so day 1 lines up under the right weekday
  const firstWeekday = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const blanks = [];
  for (let i = 0; i < firstWeekday; i++) {
    blanks.push(<span key={"blank-" + i} className="calendar-blank" />);
  }

  const days = [];
  for (let day = 1; day <= daysInMonth; day++) {
    const date = formatDate(new Date(year, month, day));

    let className = "calendar-day";
    if (isSelected(date)) className += " selected";
    else if (isAvailable(date)) className += " available";
    else className += " unavailable";

    days.push(
      <button
        type="button"
        key={date}
        className={className}
        disabled={!isClickable(date)}
        onClick={() => onPick(date)}
      >
        {day}
      </button>
    );
  }

  return (
    <div className="calendar">
      <div className="calendar-head">
        <strong>
          {MONTHS[month]} {year}
        </strong>
      </div>

      <div className="calendar-grid">
        {WEEKDAYS.map((weekday) => (
          <span key={weekday} className="calendar-weekday">
            {weekday}
          </span>
        ))}
        {blanks}
        {days}
      </div>
    </div>
  );
}
