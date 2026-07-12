import React, { useState } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import '../styles/send-receive.css';

export default function ReceiveToken({ account }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(account);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="page-container receive-page">
      {/* Header */}
      <div className="page-header animate-fadeIn">
        <div className="page-title-group">
          <div className="page-eyebrow">Transfers</div>
          <h1 className="page-title">Receive Tokens</h1>
          <p className="page-subtitle">Share your address to receive ERC20 tokens or ETH</p>
        </div>
      </div>

      <div className="receive-layout">
        {/* QR Code Panel */}
        <div className="qr-panel animate-slideInLeft">
          <div className="qr-label">Scan QR Code</div>

          <div className="qr-wrap">
            <QRCodeSVG
              value={account || '0x0000000000000000000000000000000000000000'}
              size={180}
              level="H"
              includeMargin={false}
              fgColor="#050510"
              bgColor="#ffffff"
            />
          </div>

          <div style={{ width: '100%' }}>
            <div className="qr-label" style={{ marginBottom: 8 }}>Wallet Address</div>
            <div className="qr-addr">{account}</div>
          </div>

          <button
            className={`btn btn-lg ${copied ? 'btn-success' : 'btn-primary'}`}
            style={{ width: '100%' }}
            onClick={handleCopy}
            id="copy-address-btn"
          >
            {copied ? '✓ Address Copied!' : '⎘ Copy Address'}
          </button>
        </div>

        {/* Info Panel */}
        <div className="receive-info-panel animate-slideInRight">
          <div className="receive-info-section">
            <div className="receive-info-title">Full Wallet Address</div>
            <div className="copy-addr-display">
              <div className="copy-addr-text">{account}</div>
              <button
                className={`btn btn-sm ${copied ? 'btn-success' : 'btn-secondary'}`}
                onClick={handleCopy}
                id="copy-addr-side-btn"
              >
                {copied ? '✓' : '⎘'}
              </button>
            </div>
          </div>

          <div className="receive-info-section">
            <div className="receive-info-title">Network</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span
                style={{
                  width: 8,
                  height: 8,
                  borderRadius: '50%',
                  background: 'var(--text-success)',
                  boxShadow: '0 0 8px var(--text-success)',
                  display: 'inline-block',
                }}
              />
              <span style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', fontWeight: 500 }}>
                Ethereum Sepolia Testnet
              </span>
            </div>
          </div>

          <div className="receive-info-section">
            <div className="receive-info-title">How to Receive</div>
            <div className="receive-tips">
              {[
                {
                  icon: '📋',
                  text: 'Copy your wallet address and share it with the sender.',
                },
                {
                  icon: '📱',
                  text: 'Let the sender scan the QR code using their crypto wallet app.',
                },
                {
                  icon: '✓',
                  text: 'Tokens arrive within seconds after the transaction confirms on Sepolia.',
                },
                {
                  icon: '⚠',
                  text: 'Always verify the full address before sharing. Double-check the first and last 6 characters.',
                },
              ].map((tip, i) => (
                <div key={i} className="receive-tip">
                  <span className="tip-icon">{tip.icon}</span>
                  <span>{tip.text}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="receive-info-section">
            <div className="receive-info-title">Compatible Tokens</div>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {['ETH', 'ERC20', 'RITUAL', 'USDC', 'USDT'].map((t) => (
                <span key={t} className="badge badge-purple">{t}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
