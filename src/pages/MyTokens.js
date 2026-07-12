import React, { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { web3 } from '../utils/web3';
import '../styles/my-tokens.css';

export default function MyTokens({ account }) {
  const [tokens, setTokens] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [showAddForm, setShowAddForm] = useState(false);
  const [addForm, setAddForm] = useState({ name: '', symbol: '', address: '', supply: '' });
  const [copiedAddr, setCopiedAddr] = useState(null);

  const loadTokens = useCallback(() => {
    setLoading(true);
    try {
      const all = web3.getDeployedTokens();
      const mine = all.filter(
        (t) => !t.createdBy || t.createdBy.toLowerCase() === account?.toLowerCase()
      );
      setTokens(mine);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [account]);

  useEffect(() => {
    loadTokens();
  }, [loadTokens]);

  const handleAddToken = (e) => {
    e.preventDefault();
    web3.saveDeployedToken({
      ...addForm,
      initialSupply: addForm.supply,
      createdBy: account,
    });
    setAddForm({ name: '', symbol: '', address: '', supply: '' });
    setShowAddForm(false);
    loadTokens();
  };

  const handleRemoveToken = (index) => {
    const all = web3.getDeployedTokens();
    all.splice(index, 1);
    localStorage.setItem('deployedTokens', JSON.stringify(all));
    loadTokens();
  };

  const handleCopyAddr = (addr) => {
    navigator.clipboard.writeText(addr);
    setCopiedAddr(addr);
    setTimeout(() => setCopiedAddr(null), 2000);
  };

  const fmtAddr = (addr) => addr && addr !== 'TBD'
    ? `${addr.slice(0, 8)}...${addr.slice(-6)}`
    : 'Pending';

  const filteredTokens = tokens.filter(
    (t) =>
      t.name?.toLowerCase().includes(search.toLowerCase()) ||
      t.symbol?.toLowerCase().includes(search.toLowerCase())
  );

  const getEtherscanUrl = (addr) =>
    `https://sepolia.etherscan.io/token/${addr}`;

  return (
    <div className="page-container my-tokens-page">
      {/* Header */}
      <div className="page-header animate-fadeIn">
        <div className="page-title-group">
          <div className="page-eyebrow">Token Tools</div>
          <h1 className="page-title">My Tokens</h1>
          <p className="page-subtitle">{tokens.length} ERC20 token{tokens.length !== 1 ? 's' : ''} in your portfolio</p>
        </div>
        <Link to="/deploy" className="btn btn-primary" id="my-tokens-deploy-btn">
          + Deploy New Token
        </Link>
      </div>

      {/* Add existing token panel */}
      <div className="add-token-panel animate-fadeIn" style={{ animationDelay: '0.1s' }}>
        <button
          className="add-token-toggle"
          onClick={() => setShowAddForm(!showAddForm)}
          id="add-token-toggle"
        >
          <span>+ Add Existing Token Contract</span>
          <span className={`add-token-chevron ${showAddForm ? 'open' : ''}`}>▾</span>
        </button>

        {showAddForm && (
          <div className="add-token-form-body">
            <form onSubmit={handleAddToken} id="add-token-form">
              <div className="add-token-grid">
                <div className="form-group" style={{ marginBottom: 0 }}>
                  <label className="form-label" htmlFor="add-name">Token Name</label>
                  <input
                    id="add-name"
                    type="text"
                    placeholder="e.g., Ritual Token"
                    value={addForm.name}
                    onChange={(e) => setAddForm((p) => ({ ...p, name: e.target.value }))}
                    required
                  />
                </div>
                <div className="form-group" style={{ marginBottom: 0 }}>
                  <label className="form-label" htmlFor="add-symbol">Symbol</label>
                  <input
                    id="add-symbol"
                    type="text"
                    placeholder="RITUAL"
                    value={addForm.symbol}
                    onChange={(e) => setAddForm((p) => ({ ...p, symbol: e.target.value.toUpperCase() }))}
                    maxLength={10}
                    required
                  />
                </div>
                <div className="form-group" style={{ marginBottom: 0 }}>
                  <label className="form-label" htmlFor="add-address">Contract Address</label>
                  <input
                    id="add-address"
                    type="text"
                    placeholder="0x..."
                    value={addForm.address}
                    onChange={(e) => setAddForm((p) => ({ ...p, address: e.target.value }))}
                    required
                  />
                </div>
                <button type="submit" className="btn btn-primary" id="add-token-submit">
                  Add
                </button>
              </div>
            </form>
          </div>
        )}
      </div>

      {/* Toolbar */}
      <div className="tokens-toolbar animate-fadeIn" style={{ animationDelay: '0.2s' }}>
        <div className="search-input-wrap">
          <span className="search-icon">🔍</span>
          <input
            type="text"
            className="search-input"
            placeholder="Search tokens by name or symbol..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            id="token-search"
          />
        </div>
        <span className="badge badge-purple">
          {filteredTokens.length} token{filteredTokens.length !== 1 ? 's' : ''}
        </span>
      </div>

      {/* Deploy prompt if no tokens */}
      {!loading && tokens.length === 0 && (
        <div className="deploy-prompt animate-fadeIn">
          <span className="deploy-prompt-text">
            🚀 You haven't deployed any tokens yet. Start by deploying your first ERC20 token!
          </span>
          <Link to="/deploy" className="btn btn-primary btn-sm">
            Deploy Now
          </Link>
        </div>
      )}

      {/* Tokens Grid */}
      {loading ? (
        <div className="loading-state" style={{ padding: '60px 0' }}>
          <span className="spinner spinner-lg" />
          <span style={{ color: 'var(--text-muted)', marginLeft: 12 }}>Loading your tokens...</span>
        </div>
      ) : (
        <div className="tokens-grid">
          {filteredTokens.map((tk, i) => (
            <div
              key={i}
              className="token-card"
              style={{ animationDelay: `${i * 0.07}s` }}
            >
              <div className="token-card-header">
                <div className="token-card-icon">
                  {(tk.symbol || '?').slice(0, 4)}
                </div>
                <div className="token-card-title-group">
                  <div className="token-card-name">{tk.name || 'Unknown Token'}</div>
                  <div className="token-card-symbol">{tk.symbol}</div>
                </div>
                <span className={`badge ${tk.address && tk.address !== 'TBD' ? 'badge-success' : 'badge-warning'}`}>
                  {tk.address && tk.address !== 'TBD' ? 'Live' : 'Pending'}
                </span>
              </div>

              <div className="token-card-body">
                <div className="token-detail-row">
                  <span className="token-detail-label">Contract</span>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    <span className={`token-detail-value ${tk.address && tk.address !== 'TBD' ? 'highlight' : ''}`}>
                      {fmtAddr(tk.address)}
                    </span>
                    {tk.address && tk.address !== 'TBD' && (
                      <button
                        className={`copy-btn ${copiedAddr === tk.address ? 'copied' : ''}`}
                        onClick={() => handleCopyAddr(tk.address)}
                        title="Copy address"
                      >
                        {copiedAddr === tk.address ? '✓' : '⎘'}
                      </button>
                    )}
                  </div>
                </div>

                <div className="token-detail-row">
                  <span className="token-detail-label">Supply</span>
                  <span className="token-detail-value success">
                    {tk.initialSupply ? Number(tk.initialSupply).toLocaleString() : '—'} {tk.symbol}
                  </span>
                </div>

                <div className="token-detail-row">
                  <span className="token-detail-label">Network</span>
                  <span className="token-detail-value">Ethereum Sepolia</span>
                </div>

                <div className="token-detail-row">
                  <span className="token-detail-label">Deployed</span>
                  <span className="token-detail-value">
                    {tk.deployedAt
                      ? new Date(tk.deployedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
                      : '—'}
                  </span>
                </div>
              </div>

              <div className="token-card-footer">
                {tk.address && tk.address !== 'TBD' && (
                  <a
                    href={getEtherscanUrl(tk.address)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="token-etherscan-link"
                  >
                    ↗ Etherscan
                  </a>
                )}
                <Link
                  to="/send"
                  className="token-etherscan-link"
                  state={{ tokenAddress: tk.address, tokenSymbol: tk.symbol }}
                >
                  ↗ Send
                </Link>
                <button
                  className="token-etherscan-link"
                  onClick={() => handleRemoveToken(i)}
                  style={{ cursor: 'pointer', color: 'var(--text-error)', borderColor: 'rgba(239,68,68,0.2)' }}
                  title="Remove token"
                >
                  ✕ Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
