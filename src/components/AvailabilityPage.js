// Baker page - Collection dates
// The baker clicks a date to open or close it for collection.
// Customers can only pick OPEN dates in their cart (closed dates are grey).
import React from "react";
import PageHeader from "./PageHeader";
import Card from "./Card";
import CollectionCalendar from "./CollectionCalendar";
import { formatDate, addDays } from "../dateUtils";

export default function AvailabilityPage({ availableDates, onToggleDate }) {
  const tomorrow = formatDate(addDays(new Date(), 1));

  // Only future dates that are open, sorted from soonest
  const upcomingOpenDates = availableDates.filter((date) => date >= tomorrow).sort();

  return (
    <div className="baker-page">
      <PageHeader
        title="Collection dates"
        subtitle="Click a date to open or close it. Customers can only choose open dates."
      />

      <div className="baker-grid">
        <Card title="Calendar">
          <CollectionCalendar
            isClickable={(date) => date >= tomorrow}
            isAvailable={(date) => availableDates.includes(date)}
            isSelected={() => false}
            onPick={onToggleDate}
          />
          <div className="calendar-legend">
            <span><i className="legend-box available" /> Open</span>
            <span><i className="legend-box unavailable" /> Closed</span>
          </div>
        </Card>

        <Card title={"Open dates (" + upcomingOpenDates.length + ")"}>
          {upcomingOpenDates.length === 0 ? (
            <p className="muted">No open dates. Customers can't place orders until you open some.</p>
          ) : (
            <div className="tag-list">
              {upcomingOpenDates.map((date) => (
                <span key={date} className="tag">
                  {date}
                </span>
              ))}
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}
