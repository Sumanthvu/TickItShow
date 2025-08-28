// src/components/EventCard.js

import React from 'react';
import { ethers } from 'ethers';

const EventCard = ({ event }) => {
  return (
    <div className="event-card">
      <h3>{event.name}</h3>
      <p><strong>Description:</strong> {event.description}</p>
      <p><strong>Tickets:</strong> {event.soldTickets} / {event.totalTickets}</p>
      <p><strong>Price:</strong> {ethers.formatEther(event.baseTicketPrice)} ETH</p>
      <p><strong>Organizer:</strong> {event.organizer}</p>
    </div>
  );
};

export default EventCard;