import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { web3 } from '../utils/web3';
import '../styles/dashboard.css';

export default function Dashboard({ account, balance }) {
  const [tokens, setTokens] = useState([]);
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    if (!account) return;
    const loadData = async () => {
      setLoading(true);
      try {
        const tks = web3.getDeployedTokens().filter(
          (t) => t.createdBy?.toLowerCase() === account?.toLowerCase()
        );
        setTokens(tks);

        const txs = await web3.getTransactionHistory();
        setTransactions(txs.slice(0, 5));
      } catch (err) {
        console.error('Dashboard load error:', err);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, [account]);

  const fmtBalance = (bal) => {
    try { return (parseFloat(bal) / 1e18).toFixed(4); }
    catch { return '0.0000'; }
  };

  const fmtAddr = (addr) =>
    addr ? `${addr.slice(0, 10)}...${addr.slice(-8)}` : '—';

  const fmtDate = (iso) => {
    try { return new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' }); }
    catch { return '—'; }
  };

  const getTxIcon = (type) => {
    if (!type) return { icon: '⧗', cls: 'deploy' };
    const t = type.toLowerCase();
    if (t.includes('deploy')) return { icon: '⬡', cls: 'deploy' };
    if (t.includes('send') || t.includes('transfer')) return { icon: '↗', cls: 'send' };
    if (t.includes('receive')) return { icon: '↙', cls: 'receive' };
    return { icon: '⧗', cls: 'deploy' };
  };

  const stats = [
    {
      label: 'ETH Balance',
      value: `${fmtBalance(balance)} ETH`,
      icon: 'Ξ',
      color: 'purple',
      sub: 'Sepolia Testnet',
    },
    {
      label: 'Deployed Tokens',
      value: tokens.length,
      icon: '⬡',
      color: 'cyan',
      sub: 'ERC20 contracts',
    },
    {
      label: 'Transactions',
      value: transactions.length,
      icon: '⧗',
      color: 'blue',
      sub: 'Tracked activity',
    },
  ];

  const quickActions = [
    { icon: '⬡', label: 'Deploy Token', path: '/deploy', id: 'qa-deploy' },
    { icon: '↗', label: 'Send Token', path: '/send', id: 'qa-send' },
    { icon: '↙', label: 'Receive', path: '/receive', id: 'qa-receive' },
    { icon: '⧗', label: 'Transactions', path: '/transactions', id: 'qa-txs' },
  ];

  return (
    <div className="page-container dashboard-page">
      {/* Page Header */}
      <div className="page-header animate-fadeIn">
        <div className="page-title-group">
          <div className="page-eyebrow">Overview</div>
          <h1 className="page-title">Dashboard</h1>
          <p className="page-subtitle">Your Web3 portfolio at a glance</p>
        </div>
        <Link to="/deploy" className="btn btn-primary" id="dash-deploy-btn">
          + Deploy Token
        </Link>
      </div>

      {/* Stats */}
      <div className="stats-grid">
        {stats.map((s, i) => (
          <div
            key={i}
            className={`stat-card ${s.color} animate-slideInUp`}
            style={{ animationDelay: `${i * 0.1}s` }}
          >
            <div className="stat-icon-wrap">{s.icon}</div>
            <div className="stat-body">
              <div className="stat-label">{s.label}</div>
              <div className="stat-value">{s.value}</div>
              <div className="stat-sub">{s.sub}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="quick-actions-grid animate-fadeIn" style={{ animationDelay: '0.2s' }}>
        {quickActions.map((a) => (
          <Link key={a.path} to={a.path} className="quick-action-card" id={a.id}>
            <div className="quick-action-icon">{a.icon}</div>
            <span className="quick-action-label">{a.label}</span>
          </Link>
        ))}
      </div>

      {/* Main Grid */}
      <div className="dashboard-main-grid animate-fadeIn" style={{ animationDelay: '0.3s' }}>
        {/* Token Panel */}
        <div className="dash-panel">
          <div className="dash-panel-header">
            <span className="dash-panel-title">Your Tokens</span>
            <span className="dash-panel-count">{tokens.length} deployed</span>
          </div>
          <div className="dash-panel-body">
            {loading ? (
              <div className="loading-state">
                <span className="spinner" />
                Loading tokens...
              </div>
            ) : tokens.length > 0 ? (
              tokens.map((tk, i) => (
                <div key={i} className="token-list-item">
                  <div className="token-symbol-badge">
                    {tk.symbol?.slice(0, 3) || '?'}
                  </div>
                  <div className="token-info">
                    <div className="token-name-text">{tk.name}</div>
                    <div className="token-addr-text">
                      {tk.address && tk.address !== 'TBD' ? fmtAddr(tk.address) : 'Pending deployment'}
                    </div>
                  </div>
                  <div className="token-supply-text">
                    {Number(tk.initialSupply).toLocaleString()}
                  </div>
                </div>
              ))
            ) : (
              <div className="empty-state">
                <div className="empty-state-icon">⬡</div>
                <h3>No tokens yet</h3>
                <p>Deploy your first ERC20 token to get started</p>
                <Link to="/deploy" className="btn btn-primary btn-sm" style={{ marginTop: 12 }}>
                  Deploy Token
                </Link>
              </div>
            )}
          </div>
        </div>

        {/* Activity Panel */}
        <div className="dash-panel">
          <div className="dash-panel-header">
            <span className="dash-panel-title">Recent Activity</span>
            <span className="dash-panel-count">{transactions.length} txs</span>
          </div>
          <div className="dash-panel-body">
            {loading ? (
              <div className="loading-state">
                <span className="spinner" />
                Loading activity...
              </div>
            ) : transactions.length > 0 ? (
              transactions.map((tx, i) => {
                const { icon, cls } = getTxIcon(tx.type);
                return (
                  <div key={i} className="tx-list-item">
                    <div className={`tx-type-icon ${cls}`}>{icon}</div>
                    <div className="tx-info">
                      <div className="tx-type-label">{tx.type || 'Transaction'}</div>
                      <div className="tx-time">{fmtDate(tx.timestamp)}</div>
                    </div>
                    <span className={`badge badge-${tx.status === 'confirmed' ? 'success' : 'warning'}`}>
                      {tx.status || 'pending'}
                    </span>
                  </div>
                );
              })
            ) : (
              <div className="empty-state">
                <div className="empty-state-icon">⧗</div>
                <h3>No activity yet</h3>
                <p>Send or receive tokens to see your transaction history</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Wallet Info */}
      <div className="wallet-info-card animate-fadeIn" style={{ animationDelay: '0.4s' }}>
        <div className="wallet-info-item">
          <div className="wallet-info-label">Wallet Address</div>
          <div className="wallet-info-value">{fmtAddr(account)}</div>
        </div>
        <div className="wallet-info-item">
          <div className="wallet-info-label">Network</div>
          <div className="wallet-info-value green">Ethereum Sepolia ✓</div>
        </div>
        <div className="wallet-info-item">
          <div className="wallet-info-label">ETH Balance</div>
          <div className="wallet-info-value cyan">Ξ {fmtBalance(balance)}</div>
        </div>
      </div>
    </div>
  );
}
