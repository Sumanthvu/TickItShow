// src/App.js

import React, { useState, useEffect, useCallback } from 'react';
import { ethers } from 'ethers';
import Header from './components/Header';
import CreateEvent from './components/CreateEvent';
import EventList from './components/EventList';
import { contractAddress, contractABI } from './utils/constants';
import './App.css';

function App() {
  const [wallet, setWallet] = useState(null);
  const [view, setView] = useState('list');
  const [events, setEvents] = useState([]);
  const [isLoadingEvents, setIsLoadingEvents] = useState(false);
  const [eventListError, setEventListError] = useState(null);

  const fetchEvents = useCallback(async () => {
    if (!wallet?.contract) return;

    setIsLoadingEvents(true);
    setEventListError(null);

    try {
      console.log("Fetching events from contract...");
      
      // Use the provider's call method to get the raw return data
      const callData = wallet.contract.interface.encodeFunctionData("getAllEvents");
      const rawResult = await wallet.provider.call({
        to: contractAddress,
        data: callData
      });

      // Handle the empty return value '0x' explicitly
      if (rawResult === '0x') {
        console.log("No events found. Returning an empty array.");
        setEvents([]);
        return;
      }
      
      // If data exists, decode it using the contract interface
      const decodedResult = wallet.contract.interface.decodeFunctionResult("getAllEvents", rawResult);
      const allEvents = decodedResult[0];

      // Format the events to handle BigInt values and other types
      const formattedEvents = allEvents.map(event => ({
        id: Number(event.id),
        name: event.name,
        description: event.description,
        date: Number(event.date),
        venue: event.venue,
        imageIPFS: event.imageIPFS,
        totalTickets: Number(event.totalTickets),
        soldTickets: Number(event.soldTickets),
        baseTicketPrice: event.baseTicketPrice,
        organizer: event.organizer,
      }));
      
      setEvents(formattedEvents);
      console.log("Events fetched:", formattedEvents);
    } catch (error) {
      console.error("Error fetching events:", error);
      setEventListError("Failed to load events. Please try refreshing the page.");
    } finally {
      setIsLoadingEvents(false);
    }
  }, [wallet]);

  useEffect(() => {
    const checkConnection = async () => {
      if (typeof window.ethereum !== 'undefined') {
        try {
          const provider = new ethers.BrowserProvider(window.ethereum);
          const accounts = await provider.listAccounts();
          if (accounts.length > 0) {
            const signer = await provider.getSigner();
            const address = await signer.getAddress();
            const contract = new ethers.Contract(contractAddress, contractABI, signer);
            setWallet({ provider, signer, address, contract });
            console.log("Wallet reconnected on refresh.");
          }
        } catch (err) {
          console.error("Failed to auto-connect wallet:", err);
        }
      }
    };
    checkConnection();
  }, []);

  useEffect(() => {
    if (wallet) {
      fetchEvents();
    }
  }, [wallet, fetchEvents]);

  const handleConnect = async ({ provider, signer, address }) => {
    const contract = new ethers.Contract(contractAddress, contractABI, signer);
    setWallet({ provider, signer, address, contract });
  };

  const handleDisconnect = () => {
    setWallet(null);
    setEvents([]);
    setView('list');
  };

  return (
    <div className="app-container">
      <Header
        walletAddress={wallet?.address}
        onConnect={handleConnect}
        onDisconnect={handleDisconnect}
      />
      <nav className="main-nav">
        <button onClick={() => setView('list')} className={view === 'list' ? 'active' : ''}>
          View Events
        </button>
        {wallet && (
          <button onClick={() => setView('create')} className={view === 'create' ? 'active' : ''}>
            Create Event
          </button>
        )}
      </nav>
      <main className="main-content">
        {!wallet ? (
          <p className="centered-text">Connect your wallet to get started.</p>
        ) : view === 'create' ? (
          <CreateEvent contract={wallet.contract} signer={wallet.signer} onEventCreated={fetchEvents} />
        ) : (
          <EventList events={events} isLoading={isLoadingEvents} error={eventListError} />
        )}
      </main>
    </div>
  );
}

export default App;