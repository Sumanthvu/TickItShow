import React from 'react';
import EventCard from './EventCard';

const EventList = ({ events, isLoading, error }) => {
  if (isLoading) return <p className="status-text">Loading events...</p>;
  if (error) return <p className="status-text error">Error: {error}</p>;
  if (events.length === 0) return <p className="status-text">No events found. Create one to see it here!</p>;

  return (
    <div className="event-list-container">
      {events.map((event, index) => (
        <EventCard key={index} event={event} />
      ))}
    </div>
  );
};

export default EventList;