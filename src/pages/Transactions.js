import React, { useState, useEffect } from 'react';
import { web3 } from '../utils/web3';
import '../styles/transactions.css';

export default function Transactions({ account }) {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    loadTransactions();
    const interval = setInterval(loadTransactions, 8000);
    return () => clearInterval(interval);
  }, [account]);

  const loadTransactions = async () => {
    try {
      const txHistory = await web3.getTransactionHistory();
      setTransactions(txHistory);
    } catch (error) {
      console.error('Error loading transactions:', error);
    } finally {
      setLoading(false);
    }
  };

  const getTxClass = (type) => {
    if (!type) return 'deploy';
    const t = type.toLowerCase();
    if (t.includes('deploy')) return 'deploy';
    if (t.includes('send') || t.includes('transfer')) return 'send';
    if (t.includes('receive')) return 'receive';
    return 'deploy';
  };

  const getTxIcon = (type) => {
    if (!type) return '⬡';
    const t = type.toLowerCase();
    if (t.includes('deploy')) return '⬡';
    if (t.includes('send') || t.includes('transfer')) return '↗';
    if (t.includes('receive')) return '↙';
    return '⧗';
  };

  const filteredTransactions = transactions.filter((tx) => {
    if (filter === 'all') return true;
    const type = tx.type?.toLowerCase() || '';
    if (filter === 'sent') return type.includes('send') || type.includes('transfer');
    if (filter === 'received') return type.includes('receive');
    return true;
  });

  const formatDate = (dateString) => {
    try {
      const date = new Date(dateString);
      return {
        date: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
        time: date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
      };
    } catch {
      return { date: '—', time: '' };
    }
  };

  const fmtShortAddr = (addr) =>
    addr ? `${addr.slice(0, 8)}...${addr.slice(-6)}` : 'N/A';

  return (
    <div className="page-container transactions-page">
      {/* Page Header */}
      <div className="page-header animate-fadeIn">
        <div className="page-title-group">
          <div className="page-eyebrow">History</div>
          <h1 className="page-title">Transactions</h1>
          <p className="page-subtitle">View on-chain events and transfer history</p>
        </div>
        <div className="badge badge-purple" style={{ padding: '8px 16px' }}>
          ✓ Live Tracker
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="filter-tabs animate-fadeIn" style={{ animationDelay: '0.1s' }}>
        <button
          className={`tab-button ${filter === 'all' ? 'active' : ''}`}
          onClick={() => setFilter('all')}
          id="tx-filter-all"
        >
          All Activity
        </button>
        <button
          className={`tab-button ${filter === 'sent' ? 'active' : ''}`}
          onClick={() => setFilter('sent')}
          id="tx-filter-sent"
        >
          Sent
        </button>
        <button
          className={`tab-button ${filter === 'received' ? 'active' : ''}`}
          onClick={() => setFilter('received')}
          id="tx-filter-received"
        >
          Received
        </button>
      </div>

      {loading ? (
        <div className="loading-state" style={{ padding: '60px 0' }}>
          <span className="spinner spinner-lg" />
          <span style={{ color: 'var(--text-muted)', marginLeft: 12 }}>Loading transaction history...</span>
        </div>
      ) : filteredTransactions.length === 0 ? (
        <div className="empty-state-tx animate-slideInUp">
          <div className="empty-icon">⧗</div>
          <h2>No Transactions</h2>
          <p>
            {filter === 'all'
              ? 'Deploy, send, or receive tokens to populate your transaction history.'
              : `You don't have any ${filter} transactions.`}
          </p>
          <div className="empty-actions">
            <a href="/send" className="btn btn-primary" id="tx-empty-send">
              Send Token
            </a>
            <a href="/receive" className="btn btn-secondary" id="tx-empty-receive">
              Receive Address
            </a>
          </div>
        </div>
      ) : (
        <div className="transactions-container">
          {/* Desktop Table View */}
          <div className="transactions-table-wrapper animate-fadeIn" style={{ animationDelay: '0.2s' }}>
            <table className="transactions-table">
              <thead>
                <tr>
                  <th>Event / Action</th>
                  <th>Timestamp</th>
                  <th>Hash</th>
                  <th>Recipient / Counterparty</th>
                  <th>Amount</th>
                  <th>Status</th>
                  <th style={{ textAlign: 'right' }}>Explorer</th>
                </tr>
              </thead>
              <tbody>
                {filteredTransactions.map((tx, idx) => {
                  const { date, time } = formatDate(tx.timestamp);
                  const cls = getTxClass(tx.type);
                  return (
                    <tr key={idx}>
                      <td className="tx-type">
                        <span className={`tx-icon-circle ${cls}`}>{getTxIcon(tx.type)}</span>
                        <span className="tx-label">{tx.type}</span>
                      </td>
                      <td className="tx-date">
                        <div className="date-part">{date}</div>
                        <div className="time-part">{time}</div>
                      </td>
                      <td className="tx-address">
                        <code>{tx.hash ? `${tx.hash.slice(0, 10)}...` : 'N/A'}</code>
                      </td>
                      <td className="tx-address">
                        <code>{tx.to ? fmtShortAddr(tx.to) : 'N/A'}</code>
                      </td>
                      <td className="tx-amount">{tx.amount || '—'}</td>
                      <td>
                        <span className={`badge badge-${tx.status === 'confirmed' ? 'success' : 'warning'}`}>
                          {tx.status || 'Pending'}
                        </span>
                      </td>
                      <td className="tx-action">
                        {tx.hash ? (
                          <a
                            href={`https://sepolia.etherscan.io/tx/${tx.hash}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="action-link"
                          >
                            Verify ↗
                          </a>
                        ) : (
                          '—'
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Mobile Card View */}
          <div className="transactions-cards">
            {filteredTransactions.map((tx, idx) => {
              const { date, time } = formatDate(tx.timestamp);
              const cls = getTxClass(tx.type);
              return (
                <div key={idx} className="tx-card">
                  <div className="card-header-row">
                    <div className="card-type-group">
                      <span className={`tx-icon-circle ${cls}`} style={{ width: 32, height: 32, fontSize: '0.75rem' }}>
                        {getTxIcon(tx.type)}
                      </span>
                      <div>
                        <div className="card-type-name">{tx.type}</div>
                        <div className="card-type-time">{date} · {time}</div>
                      </div>
                    </div>
                    <span className={`badge badge-${tx.status === 'confirmed' ? 'success' : 'warning'}`}>
                      {tx.status || 'Pending'}
                    </span>
                  </div>

                  <div className="card-details-list">
                    <div className="card-detail-row">
                      <span className="card-detail-label">Hash</span>
                      <span className="card-detail-val">
                        <code>{tx.hash ? `${tx.hash.slice(0, 12)}...` : '—'}</code>
                      </span>
                    </div>
                    <div className="card-detail-row">
                      <span className="card-detail-label">Recipient</span>
                      <span className="card-detail-val">
                        <code>{tx.to ? fmtShortAddr(tx.to) : '—'}</code>
                      </span>
                    </div>
                    <div className="card-detail-row">
                      <span className="card-detail-label">Amount</span>
                      <span className="card-detail-val cyan">{tx.amount || '—'}</span>
                    </div>
                    {tx.hash && (
                      <div className="card-detail-row" style={{ marginTop: 6, paddingTop: 6, borderTop: '1px solid var(--border-subtle)' }}>
                        <span className="card-detail-label">Action</span>
                        <a
                          href={`https://sepolia.etherscan.io/tx/${tx.hash}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="action-link"
                        >
                          View on Etherscan ↗
                        </a>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Activity Metrics */}
          <div className="tx-summary-panel animate-fadeIn" style={{ animationDelay: '0.3s' }}>
            <h3>Activity Metrics</h3>
            <div className="summary-cards-grid">
              <div className="summary-item-card">
                <div className="summary-item-label">Total Recorded Events</div>
                <div className="summary-item-val">{filteredTransactions.length}</div>
              </div>
              <div className="summary-item-card">
                <div className="summary-item-label">Confirmed on Sepolia</div>
                <div className="summary-item-val" style={{ color: 'var(--text-success)' }}>
                  {filteredTransactions.filter((tx) => tx.status === 'confirmed').length}
                </div>
              </div>
              <div className="summary-item-card">
                <div className="summary-item-label">Unconfirmed / Pending</div>
                <div className="summary-item-val" style={{ color: 'var(--text-warning)' }}>
                  {filteredTransactions.filter((tx) => tx.status === 'pending').length}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Info Boxes */}
      <div className="help-section animate-fadeIn" style={{ animationDelay: '0.4s' }}>
        <h3>💡 Transaction Lifecycle</h3>
        <div className="help-cards-grid">
          {[
            { title: '1. Broadcast', desc: 'Transactions are broadcast from your MetaMask to Sepolia nodes.' },
            { title: '2. Mempool', desc: 'Events stay in the mempool waiting for validators to verify gas fees.' },
            { title: '3. Inclusion', desc: 'Validators pack the transaction into a block. Status changes to Confirmed.' },
            { title: '4. Verification', desc: 'Use the Sepolia Etherscan link to inspect detailed logs and receipts.' },
          ].map((h, i) => (
            <div key={i} className="help-card-item">
              <div className="help-card-title">{h.title}</div>
              <div className="help-card-desc">{h.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
