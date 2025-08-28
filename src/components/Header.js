// src/components/Header.js

import React from 'react';
import WalletConnect from './WalletConnect';

const Header = ({ walletAddress, onConnect, onDisconnect }) => {
  return (
    <header className="header-container">
      <h1>Event Ticketing DApp</h1>
      <WalletConnect
        walletAddress={walletAddress}
        onConnect={onConnect}
        onDisconnect={onDisconnect}
      />
    </header>
  );
};

export default Header;