import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { web3 } from './utils/web3';

// Components
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import Footer from './components/Footer';

// Pages
import Landing from './pages/Landing';
import Dashboard from './pages/Dashboard';
import DeployToken from './pages/DeployToken';
import MyTokens from './pages/MyTokens';
import SendToken from './pages/SendToken';
import ReceiveToken from './pages/ReceiveToken';
import Transactions from './pages/Transactions';

// Styles
import './styles/global.css';
import './styles/app.css';
import './styles/responsive-fixes.css';


export default function App() {
  const [account, setAccount] = useState(null);
  const [balance, setBalance] = useState('0');
  const [chainId, setChainId] = useState(null);
  const [isConnecting, setIsConnecting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    checkWalletConnection();
  }, []);

  const checkWalletConnection = async () => {
    try {
      const result = await web3.init();
      if (result) {
        setAccount(result.account);
        setBalance(result.balance);
        setChainId(result.chainId);
      }
    } catch (err) {
      console.error('Error checking wallet connection:', err);
    }
  };

  const handleConnectWallet = async () => {
    if (!window.ethereum) {
      setError('MetaMask is not installed. Please install it to use Ritual Launchpad.');
      setTimeout(() => setError(''), 6000);
      return;
    }

    setIsConnecting(true);
    setError('');

    try {
      const result = await web3.connect();
      setAccount(result.account);
      setBalance(result.balance);
      setChainId(result.chainId);
      await web3.switchToRitualTestnet();
      // Reload balance and chainId after potential network switch
      const bal = await web3.getBalance();
      if (bal) setBalance(bal);
      if (web3.chainId) setChainId(web3.chainId);
    } catch (err) {
      setError(err.message || 'Failed to connect wallet');
      setTimeout(() => setError(''), 6000);
    } finally {
      setIsConnecting(false);
    }
  };

  const handleDisconnectWallet = async () => {
    await web3.disconnect();
    setAccount(null);
    setBalance('0');
    setChainId(null);
  };

  return (
    <Router>
      <div className="app">
        <Header
          account={account}
          balance={balance}
          chainId={chainId}
          onConnect={handleConnectWallet}
          onDisconnect={handleDisconnectWallet}
          isConnecting={isConnecting}
        />

        {error && (
          <div
            style={{
              padding: '14px 20px',
              background: 'rgba(239, 68, 68, 0.15)',
              borderBottom: '1px solid rgba(239, 68, 68, 0.3)',
              color: '#ef4444',
              textAlign: 'center',
              position: 'fixed',
              top: 'var(--header-height)',
              left: 0,
              right: 0,
              zIndex: 999,
              fontSize: '0.875rem',
              fontWeight: 600,
              backdropFilter: 'blur(10px)',
            }}
          >
            ⚠️ {error}
          </div>
        )}

        <div className="app-content">
          {account && <Sidebar account={account} />}

          <main className={`main-content ${account ? 'with-sidebar' : ''}`}>
            <Routes>
              <Route
                path="/"
                element={<Landing account={account} onConnect={handleConnectWallet} />}
              />

              {/* Dashboard Routes (require wallet connection) */}
              {account ? (
                <>
                  <Route
                    path="/dashboard"
                    element={<Dashboard account={account} balance={balance} />}
                  />
                  <Route
                    path="/deploy"
                    element={<DeployToken account={account} />}
                  />
                  <Route
                    path="/my-tokens"
                    element={<MyTokens account={account} />}
                  />
                  <Route
                    path="/send"
                    element={<SendToken account={account} />}
                  />
                  <Route
                    path="/receive"
                    element={<ReceiveToken account={account} />}
                  />
                  <Route
                    path="/transactions"
                    element={<Transactions account={account} />}
                  />
                  {/* Fallback to dashboard if path not found but logged in */}
                  <Route path="*" element={<Navigate to="/dashboard" replace />} />
                </>
              ) : (
                <Route path="*" element={<Navigate to="/" replace />} />
              )}
            </Routes>
          </main>
        </div>

        <Footer />
      </div>
    </Router>
  );
}
