import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import '../styles/header.css';

// Ritual Logo SVG Component - Green Ecosystem Inspired
const RitualLogo = () => (
  <svg width="36" height="36" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="logoGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#5FD04A" />
        <stop offset="50%" stopColor="#3DAE45" />
        <stop offset="100%" stopColor="#2FAF4A" />
      </linearGradient>
      <linearGradient id="logoGrad2" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#7BE95E" stopOpacity="0.8" />
        <stop offset="100%" stopColor="#3DAE45" stopOpacity="0.4" />
      </linearGradient>
      <filter id="logoGlow">
        <feGaussianBlur stdDeviation="1.5" result="blur" />
        <feMerge>
          <feMergeNode in="blur"/>
          <feMergeNode in="SourceGraphic"/>
        </feMerge>
      </filter>
    </defs>
    {/* Outer hexagon */}
    <polygon
      points="18,2 33,10 33,26 18,34 3,26 3,10"
      fill="url(#logoGrad1)"
      opacity="0.95"
      filter="url(#logoGlow)"
    />
    {/* Inner hexagon ring */}
    <polygon
      points="18,7 28,13 28,23 18,29 8,23 8,13"
      fill="none"
      stroke="url(#logoGrad2)"
      strokeWidth="2.5"
      opacity="0.9"
    />
    {/* Center node symbol */}
    <path 
      d="M14,14 L22,14 L22,22 L14,22 Z" 
      fill="rgba(255,255,255,0.15)" 
      stroke="#ffffff" 
      strokeWidth="1.5" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
    />
    {/* Core dot */}
    <circle cx="18" cy="18" r="2.5" fill="white" />
  </svg>
);

export default function Header({ account, balance, chainId, onConnect, onDisconnect, isConnecting }) {
  const [showDropdown, setShowDropdown] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [copied, setCopied] = useState(false);
  const location = useLocation();
  const dropdownRef = useRef(null);

  const isLandingPage = location.pathname === '/';
  const isRitualTestnet = chainId === '1979' || chainId === '0x7bb' || chainId === '0x7BB';

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const formatAddress = (addr) =>
    addr ? `${addr.slice(0, 6)}...${addr.slice(-4)}` : '';

  const formatBalance = (bal) => {
    try {
      return (parseFloat(bal) / 1e18).toFixed(4);
    } catch {
      return '0.0000';
    }
  };

  const getInitials = (addr) => addr ? addr.slice(2, 4).toUpperCase() : 'RL';

  const handleCopy = () => {
    if (!account) return;
    navigator.clipboard.writeText(account);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <header className={`header ${scrolled ? 'scrolled' : ''}`}>
      <div className="header-inner">
        {/* Logo */}
        <Link to="/" className="header-logo">
          <div className="logo-mark">
            <RitualLogo />
          </div>
          <div className="logo-text-group">
            <span className="logo-title">Ritual Launchpad</span>
            <span className="logo-subtitle">Ritual Token Platform</span>
          </div>
        </Link>

        {/* Nav */}
        {isLandingPage && (
          <nav className="header-nav">
            <a href="#features" className="nav-link">Features</a>
            <a href="#roadmap" className="nav-link">Roadmap</a>
            <a href="#faq" className="nav-link">FAQ</a>
          </nav>
        )}

        {/* Actions */}
        <div className="header-actions">
          {account && (
            <div className={`network-badge ${isRitualTestnet ? 'ritual' : 'wrong'}`}>
              <span className="network-badge-dot"></span>
              {isRitualTestnet ? 'Ritual Testnet' : 'Wrong Network'}
            </div>
          )}

          {account ? (
            <div className="dropdown-wrapper" ref={dropdownRef}>
              <button
                className="wallet-btn"
                onClick={() => setShowDropdown(!showDropdown)}
                id="wallet-dropdown-btn"
              >
                <div className="wallet-avatar">{getInitials(account)}</div>
                <span className="wallet-address">{formatAddress(account)}</span>
                <span className={`wallet-chevron ${showDropdown ? 'open' : ''}`}>▾</span>
              </button>

              {showDropdown && (
                <div className="dropdown-menu" role="menu">
                  {/* Dropdown status section */}
                  <div className="dropdown-section dropdown-status-section">
                    <span className={`badge ${isRitualTestnet ? 'badge-success' : 'badge-warning'}`}>
                      {isRitualTestnet ? '✓ Connected to Ritual Testnet' : '⚠ Switch to Ritual Testnet'}
                    </span>
                  </div>

                  <div className="dropdown-section">
                    <div className="dropdown-label">Connected Wallet</div>
                    <div className="dropdown-address-wrap">
                      <span className="dropdown-address">{formatAddress(account)}</span>
                      <button 
                        className="copy-addr-button" 
                        onClick={handleCopy}
                        title="Copy Address"
                      >
                        {copied ? '✓' : '⎘'}
                      </button>
                    </div>
                  </div>

                  <div className="dropdown-section">
                    <div className="dropdown-label">Wallet Balance</div>
                    <div className="dropdown-balance">
                      {formatBalance(balance)} RITUAL
                    </div>
                  </div>

                  <div className="dropdown-section info-rows">
                    <div className="info-row">
                      <span className="info-label">Network</span>
                      <span className="info-value">Ritual Testnet</span>
                    </div>
                    <div className="info-row">
                      <span className="info-label">Chain ID</span>
                      <span className="info-value font-mono">1979 (0x7BB)</span>
                    </div>
                  </div>

                  <div style={{ height: 1, background: 'var(--border-subtle)', margin: '6px 0' }} />

                  <a
                    href={`https://explorer.ritualfoundation.org/address/${account}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="dropdown-item explorer-item"
                  >
                    ↗ View on Explorer
                  </a>

                  <Link
                    to="/dashboard"
                    className="dropdown-item"
                    onClick={() => setShowDropdown(false)}
                  >
                    ▦ Dashboard
                  </Link>
                  <Link
                    to="/receive"
                    className="dropdown-item"
                    onClick={() => setShowDropdown(false)}
                  >
                    ◎ Receive Tokens
                  </Link>

                  <div style={{ height: 1, background: 'var(--border-subtle)', margin: '6px 0' }} />

                  <button
                    className="dropdown-item danger"
                    onClick={() => {
                      onDisconnect();
                      setShowDropdown(false);
                    }}
                    id="disconnect-wallet-btn"
                  >
                    ⊘ Disconnect Wallet
                  </button>
                </div>
              )}
            </div>
          ) : (
            <button
              className="btn btn-primary connect-btn"
              onClick={onConnect}
              disabled={isConnecting}
              id="connect-wallet-btn"
            >
              {isConnecting ? (
                <>
                  <span className="spinner" style={{ width: 14, height: 14, borderWidth: 2 }} />
                  Connecting...
                </>
              ) : (
                <>
                  <span>⬡</span>
                  Connect Wallet
                </>
              )}
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
