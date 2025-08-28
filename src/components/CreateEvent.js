import React, { useState } from 'react';
import { ethers } from 'ethers';

const CreateEvent = ({ contract, signer, onEventCreated }) => {
  const [eventName, setEventName] = useState('');
  const [eventDesc, setEventDesc] = useState('');
  const [eventDate, setEventDate] = useState('');
  const [eventVenue, setEventVenue] = useState('');
  const [eventImage, setEventImage] = useState('');
  const [totalTickets, setTotalTickets] = useState('');
  const [ticketPrice, setTicketPrice] = useState('');
  const [status, setStatus] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const createEvent = async (e) => {
    e.preventDefault();
    if (!contract || !signer) {
      setStatus("Wallet not connected.");
      return;
    }

    setIsLoading(true);
    setStatus("Creating event... Please confirm the transaction in your wallet.");

    try {
      const parsedPrice = ethers.parseEther(ticketPrice);
      const timestamp = new Date(eventDate).getTime();
      const unixTimestamp = Math.floor(timestamp / 1000);

      const platformFee = ethers.parseEther("0.01");

      const tx = await contract.createEvent(
        eventName, 
        eventDesc, 
        unixTimestamp, 
        eventVenue,
        eventImage,
        totalTickets, 
        parsedPrice,
        { value: platformFee }
      );
      
      setStatus(`Transaction sent: ${tx.hash}. Waiting for confirmation...`);
      await tx.wait();

      setStatus(`Event "${eventName}" created successfully!`);
      
      // Call the callback function to signal to the parent to refresh the event list
      onEventCreated();

      // Clear form inputs
      setEventName('');
      setEventDesc('');
      setEventDate('');
      setEventVenue('');
      setEventImage('');
      setTotalTickets('');
      setTicketPrice('');
      
    } catch (error) {
      console.error("Error creating event:", error);
      setStatus(`Error: ${error.reason || error.message}`);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="form-container">
      <h2>Create a New Event</h2>
      <form onSubmit={createEvent}>
        <div className="form-group">
          <label>Event Name</label>
          <input type="text" value={eventName} onChange={(e) => setEventName(e.target.value)} required />
        </div>
        <div className="form-group">
          <label>Description</label>
          <textarea value={eventDesc} onChange={(e) => setEventDesc(e.target.value)} required />
        </div>
        <div className="form-group">
          <label>Date</label>
          <input type="datetime-local" value={eventDate} onChange={(e) => setEventDate(e.target.value)} required />
        </div>
        <div className="form-group">
          <label>Venue</label>
          <input type="text" value={eventVenue} onChange={(e) => setEventVenue(e.target.value)} required />
        </div>
        <div className="form-group">
          <label>Image IPFS Hash</label>
          <input type="text" value={eventImage} onChange={(e) => setEventImage(e.target.value)} required />
        </div>
        <div className="form-group">
          <label>Total Tickets</label>
          <input type="number" value={totalTickets} onChange={(e) => setTotalTickets(e.target.value)} required />
        </div>
        <div className="form-group">
          <label>Ticket Price (in ETH)</label>
          <input type="text" value={ticketPrice} onChange={(e) => setTicketPrice(e.target.value)} required />
        </div>
        <button type="submit" disabled={isLoading} className="form-button">
          {isLoading ? 'Creating...' : 'Create Event'}
        </button>
      </form>
      {status && <p className="status-text">{status}</p>}
    </div>
  );
};

export default CreateEvent;