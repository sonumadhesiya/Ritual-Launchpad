import React, { useState } from 'react';
import { generateERC20Contract } from '../contracts/contractGenerator';
import { web3 } from '../utils/web3';
import '../styles/deploy.css';

const GUIDE_STEPS = [
  {
    text: (
      <>
        Copy the Solidity code above, then open{' '}
        <a href="https://remix.ethereum.org" target="_blank" rel="noopener noreferrer">
          Remix IDE
        </a>
      </>
    ),
  },
  {
    text: 'In Remix, create a new file named after your token symbol (e.g., RITUAL.sol) and paste the code.',
  },
  {
    text: 'Go to the Solidity Compiler tab, select version 0.8.20+, and click "Compile".',
  },
  {
    text: 'Go to "Deploy & Run Transactions", select "Injected Provider - MetaMask", and ensure Sepolia is selected.',
  },
  {
    text: 'Click "Deploy", confirm the transaction in MetaMask, and wait for confirmation.',
  },
  {
    text: 'Copy the deployed contract address and save it in My Tokens page.',
  },
];

export default function DeployToken({ account }) {
  const [form, setForm] = useState({
    tokenName: '',
    symbol: '',
    initialSupply: '',
  });
  const [contractCode, setContractCode] = useState('');
  const [showGuide, setShowGuide] = useState(false);
  const [copied, setCopied] = useState(false);
  const [generating, setGenerating] = useState(false);
  const [saved, setSaved] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleGenerate = (e) => {
    e.preventDefault();
    setGenerating(true);
    setSaved(false);
    setTimeout(() => {
      const code = generateERC20Contract(form.tokenName, form.symbol, form.initialSupply);
      setContractCode(code);
      setGenerating(false);
    }, 600);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(contractCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const el = document.createElement('a');
    const file = new Blob([contractCode], { type: 'text/plain' });
    el.href = URL.createObjectURL(file);
    el.download = `${form.symbol || 'Token'}.sol`;
    document.body.appendChild(el);
    el.click();
    document.body.removeChild(el);
  };

  const handleSave = () => {
    if (!contractCode || !account) return;
    web3.saveDeployedToken({
      name: form.tokenName,
      symbol: form.symbol,
      initialSupply: form.initialSupply,
      address: 'TBD',
      contractCode,
      createdBy: account,
    });
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const isFormValid = form.tokenName && form.symbol && form.initialSupply > 0;

  return (
    <div className="page-container deploy-page">
      {/* Page Header */}
      <div className="page-header animate-fadeIn">
        <div className="page-title-group">
          <div className="page-eyebrow">Token Tools</div>
          <h1 className="page-title">Deploy ERC20 Token</h1>
          <p className="page-subtitle">Generate and deploy an OpenZeppelin ERC20 contract on Ethereum Sepolia</p>
        </div>
        <div className="badge badge-purple" style={{ padding: '8px 16px' }}>
          ✓ Sepolia Testnet
        </div>
      </div>

      {/* Live Preview Badge */}
      {form.tokenName || form.symbol ? (
        <div className="token-preview-badge animate-fadeIn">
          {form.symbol && <span className="token-preview-sym">{form.symbol}</span>}
          {form.symbol && form.tokenName && <span className="token-preview-sep">·</span>}
          {form.tokenName && <span className="token-preview-name">{form.tokenName}</span>}
          {form.initialSupply && (
            <>
              <span className="token-preview-sep">·</span>
              <span className="token-preview-name">
                {Number(form.initialSupply).toLocaleString()} supply
              </span>
            </>
          )}
        </div>
      ) : null}

      <div className="deploy-layout">
        {/* Form Panel */}
        <div className="form-panel animate-slideInLeft">
          <div className="panel-header">
            <h2>Token Configuration</h2>
            <p>Fill in your token details below</p>
          </div>
          <div className="panel-body">
            <form onSubmit={handleGenerate} className="deploy-form" id="deploy-token-form">
              <div className="form-group">
                <label className="form-label" htmlFor="tokenName">
                  Token Name <span className="form-required">*</span>
                </label>
                <input
                  id="tokenName"
                  type="text"
                  name="tokenName"
                  value={form.tokenName}
                  onChange={handleChange}
                  placeholder="e.g., Ritual Protocol Token"
                  maxLength={50}
                  required
                />
                <span className="form-hint">The full display name of your token (max 50 chars)</span>
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="symbol">
                  Symbol <span className="form-required">*</span>
                </label>
                <input
                  id="symbol"
                  type="text"
                  name="symbol"
                  value={form.symbol}
                  onChange={handleChange}
                  placeholder="e.g., RITUAL"
                  maxLength={10}
                  required
                  style={{ textTransform: 'uppercase' }}
                />
                <span className="form-hint">Ticker symbol, 2–10 chars, uppercase recommended</span>
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="initialSupply">
                  Initial Supply <span className="form-required">*</span>
                </label>
                <div className="input-suffix">
                  <input
                    id="initialSupply"
                    type="number"
                    name="initialSupply"
                    value={form.initialSupply}
                    onChange={handleChange}
                    placeholder="1000000"
                    min="1"
                    required
                  />
                  <span className="suffix-label">{form.symbol || 'TOKEN'}</span>
                </div>
                <span className="form-hint">Total tokens minted to your wallet on deployment</span>
              </div>

              <div className="contract-info-box">
                <div className="contract-info-title">⬡ Contract Specifications</div>
                <div className="contract-info-items">
                  <div className="contract-info-item">OpenZeppelin ERC20 Standard (v5)</div>
                  <div className="contract-info-item">Ethereum Sepolia Testnet</div>
                  <div className="contract-info-item">Functions: Transfer, Approve, Mint, Burn</div>
                  <div className="contract-info-item">Decimals: 18 (ERC20 standard)</div>
                  <div className="contract-info-item">Fully audited & open-source</div>
                </div>
              </div>

              <button
                type="submit"
                className="btn btn-primary btn-lg deploy-submit-btn"
                disabled={!isFormValid || generating}
                id="generate-contract-btn"
              >
                {generating ? (
                  <>
                    <span className="spinner" style={{ width: 16, height: 16, borderWidth: 2 }} />
                    Generating...
                  </>
                ) : (
                  <>
                    <span>⬡</span>
                    Generate Contract Code
                  </>
                )}
                {!generating && <span className="btn-shimmer" />}
              </button>
            </form>
          </div>
        </div>

        {/* Contract Output Panel */}
        <div className={`contract-panel animate-slideInRight ${!contractCode ? 'empty' : ''}`}>
          {!contractCode ? (
            <div className="contract-placeholder">
              <div className="placeholder-hex">⬡</div>
              <div className="placeholder-title">Contract Preview</div>
              <div className="placeholder-sub">
                Fill in the form and click "Generate" to see your Solidity contract here.
              </div>
            </div>
          ) : (
            <>
              <div className="contract-preview-header">
                <div className="contract-file-name">
                  <span className="contract-file-dot" />
                  {form.symbol || 'Token'}.sol
                </div>
                <div className="contract-actions">
                  <button
                    className={`code-action-btn ${copied ? 'copied' : ''}`}
                    onClick={handleCopy}
                    id="copy-contract-btn"
                  >
                    {copied ? '✓ Copied' : '📋 Copy'}
                  </button>
                  <button
                    className="code-action-btn"
                    onClick={handleDownload}
                    id="download-contract-btn"
                  >
                    ↓ Download
                  </button>
                </div>
              </div>

              <div className="contract-code-block">
                <pre className="contract-code">{contractCode}</pre>
              </div>

              <div className="contract-footer-bar">
                <span className="contract-status">
                  ✓ Ready for Remix IDE deployment
                </span>
                <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                  Solidity ^0.8.20
                </span>
              </div>

              <div className="contract-panel-actions">
                <button
                  className="btn btn-ghost btn-sm"
                  onClick={() => setShowGuide(!showGuide)}
                  id="toggle-guide-btn"
                >
                  {showGuide ? '▲ Hide Guide' : '▼ Deployment Guide'}
                </button>
                <button
                  className={`btn btn-sm ${saved ? 'btn-success' : 'btn-primary'}`}
                  onClick={handleSave}
                  id="save-token-btn"
                >
                  {saved ? '✓ Saved!' : '💾 Save Token Info'}
                </button>
              </div>

              {showGuide && (
                <div className="deploy-guide">
                  <div className="deploy-guide-header">📖 Step-by-Step Deployment Guide</div>
                  <div className="deploy-guide-body">
                    {GUIDE_STEPS.map((s, i) => (
                      <div key={i} className="deploy-guide-step">
                        <span className="step-num">{i + 1}</span>
                        <span className="step-text">{s.text}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>

      {/* Benefits */}
      <div className="benefits-section animate-fadeIn" style={{ animationDelay: '0.3s' }}>
        <h2 className="section-title" style={{ fontSize: '1.3rem' }}>Why Ritual Launchpad?</h2>
        <div className="benefits-grid">
          {[
            { icon: '🔒', title: 'Battle-Tested', desc: 'OpenZeppelin ERC20 contracts — the industry gold standard' },
            { icon: '⚡', title: 'No Backend', desc: 'Fully frontend. No servers, no databases, no custody risk' },
            { icon: '🎯', title: 'Zero Code', desc: 'Simple form → production-ready Solidity in seconds' },
            { icon: '🚀', title: 'Instant Deploy', desc: 'From idea to live token in under 5 minutes on Sepolia' },
          ].map((b, i) => (
            <div key={i} className="benefit-item">
              <div className="benefit-icon">{b.icon}</div>
              <div className="benefit-title">{b.title}</div>
              <div className="benefit-desc">{b.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
