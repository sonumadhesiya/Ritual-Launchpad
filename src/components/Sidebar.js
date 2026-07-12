import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import '../styles/sidebar.css';

const NAV_ITEMS = [
  {
    section: 'Overview',
    items: [
      { icon: '▦', label: 'Dashboard', path: '/dashboard', id: 'nav-dashboard' },
    ],
  },
  {
    section: 'Token Tools',
    items: [
      { icon: '⬡', label: 'Deploy Token', path: '/deploy', id: 'nav-deploy' },
      { icon: '◎', label: 'My Tokens', path: '/my-tokens', id: 'nav-my-tokens' },
    ],
  },
  {
    section: 'Transfers',
    items: [
      { icon: '↗', label: 'Send Token', path: '/send', id: 'nav-send' },
      { icon: '↙', label: 'Receive', path: '/receive', id: 'nav-receive' },
    ],
  },
  {
    section: 'History',
    items: [
      { icon: '⧗', label: 'Transactions', path: '/transactions', id: 'nav-transactions' },
    ],
  },
];

export default function Sidebar({ account, onToggle }) {
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(window.innerWidth > 768);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 768) {
        setIsOpen(true);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const isActive = (path) => location.pathname === path;

  const formatAddr = (addr) =>
    addr ? `${addr.slice(0, 8)}...${addr.slice(-6)}` : '';

  const getInitials = (addr) => addr ? addr.slice(2, 4).toUpperCase() : 'RL';

  const handleNavClick = () => {
    if (window.innerWidth <= 768) {
      setIsOpen(false);
    }
  };

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && window.innerWidth <= 768 && (
        <div
          className="sidebar-overlay visible"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Mobile toggle */}
      <button
        className="sidebar-toggle"
        onClick={() => setIsOpen(!isOpen)}
        id="sidebar-toggle-btn"
        aria-label="Toggle sidebar"
      >
        {isOpen ? '✕' : '☰'}
      </button>

      <aside className={`sidebar ${isOpen ? 'open' : ''}`} aria-label="Main navigation">
        {/* Account Section */}
        {account && (
          <div className="sidebar-brand">
            <div className="sidebar-account">
              <div className="sidebar-avatar">{getInitials(account)}</div>
              <div className="sidebar-account-info">
                <div className="sidebar-account-label">Wallet</div>
                <div className="sidebar-account-addr" title={account}>
                  {formatAddr(account)}
                </div>
                <div className="sidebar-network-chip">
                  <span className="sidebar-dot" />
                  Ritual Testnet
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Navigation */}
        <nav className="sidebar-nav" aria-label="Dashboard navigation">
          {NAV_ITEMS.map((group) => (
            <div key={group.section} className="sidebar-nav-section">
              <div className="sidebar-nav-label">{group.section}</div>
              {group.items.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  id={item.id}
                  className={`sidebar-item ${isActive(item.path) ? 'active' : ''}`}
                  onClick={handleNavClick}
                  aria-current={isActive(item.path) ? 'page' : undefined}
                >
                  <span className="sidebar-icon">{item.icon}</span>
                  <span className="sidebar-label">{item.label}</span>
                </Link>
              ))}
            </div>
          ))}
        </nav>

        {/* Footer Info */}
        <div className="sidebar-footer">
          <div className="sidebar-footer-card">
            <div className="sidebar-footer-icon">🔐</div>
            <div className="sidebar-footer-title">Secure & Trustless</div>
            <div className="sidebar-footer-text">
              All operations run on-chain via MetaMask. No private keys leave your wallet.
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
