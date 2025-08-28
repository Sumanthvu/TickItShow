// src/components/WalletConnect.js

import React, { useState, useEffect } from 'react';
import { ethers } from 'ethers';
import { contractAddress, contractABI } from '../utils/constants';

const WalletConnect = ({ onConnect, onDisconnect, walletAddress }) => {
  const [status, setStatus] = useState('');

  const connectWallet = async () => {
    if (typeof window.ethereum === 'undefined') {
      setStatus('Please install MetaMask to connect.');
      return;
    }

    try {
      const provider = new ethers.BrowserProvider(window.ethereum);
      const signer = await provider.getSigner();
      const address = await signer.getAddress();
      const contract = new ethers.Contract(contractAddress, contractABI, signer);

      onConnect({ provider, signer, address, contract });
      setStatus('Wallet connected successfully!');
    } catch (error) {
      console.error('Connection failed:', error);
      setStatus('Failed to connect wallet.');
    }
  };

  useEffect(() => {
    if (window.ethereum) {
      window.ethereum.on('accountsChanged', (accounts) => {
        if (accounts.length > 0) {
          connectWallet();
        } else {
          onDisconnect();
        }
      });
      window.ethereum.on('chainChanged', () => {
        onDisconnect();
        window.location.reload();
      });
    }
  }, []);

  return (
    <div className="wallet-container">
      {walletAddress ? (
        <p className="status-text connected">Connected: {walletAddress.substring(0, 6)}...{walletAddress.substring(38)}</p>
      ) : (
        <>
          <button className="connect-button" onClick={connectWallet}>
            Connect Wallet
          </button>
          {status && <p className="status-text">{status}</p>}
        </>
      )}
    </div>
  );
};

export default WalletConnect;