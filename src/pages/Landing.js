import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/landing.css';

const FEATURES = [
  {
    icon: '⬡',
    title: 'Deploy ERC20 Tokens',
    desc: 'Generate and deploy OpenZeppelin-standard ERC20 contracts to Ethereum Sepolia in minutes — no coding required.',
  },
  {
    icon: '↗',
    title: 'Send Tokens',
    desc: 'Transfer any ERC20 token to any address with real-time validation and instant MetaMask confirmation.',
  },
  {
    icon: '↙',
    title: 'Receive Tokens',
    desc: 'Share your wallet address via QR code for frictionless token receiving from any sender.',
  },
  {
    icon: '▦',
    title: 'Portfolio Dashboard',
    desc: 'Track all your deployed tokens, balances, and holdings in a live Web3 portfolio overview.',
  },
  {
    icon: '⧗',
    title: 'Transaction History',
    desc: 'View complete on-chain activity directly from the blockchain — no database, fully trustless.',
  },
  {
    icon: '🔐',
    title: 'Secure & Trustless',
    desc: 'Powered by MetaMask and OpenZeppelin. Your keys never leave your wallet. 100% frontend.',
  },
];

const ROADMAP = [
  {
    phase: 'Phase 01',
    title: 'Foundation',
    status: 'complete',
    icon: '✓',
    items: [
      { label: 'Core token deployment', done: true },
      { label: 'MetaMask integration', done: true },
      { label: 'Dashboard & Portfolio UI', done: true },
      { label: 'Send & Receive flows', done: true },
    ],
  },
  {
    phase: 'Phase 02',
    title: 'Enhancement',
    status: 'active',
    icon: '◎',
    items: [
      { label: 'Multi-network support', done: false },
      { label: 'Token governance tools', done: false },
      { label: 'Advanced analytics', done: false },
      { label: 'Token vesting contracts', done: false },
    ],
  },
  {
    phase: 'Phase 03',
    title: 'Expansion',
    status: 'upcoming',
    icon: '◇',
    items: [
      { label: 'NFT collection deployment', done: false },
      { label: 'DAO creation tools', done: false },
      { label: 'Staking platform', done: false },
      { label: 'Cross-chain bridges', done: false },
    ],
  },
];

const FAQS = [
  {
    question: 'What is Ritual Launchpad?',
    answer:
      'Ritual Launchpad is a frontend-only Web3 dApp for deploying and managing ERC20 tokens on Ritual Testnet. It uses MetaMask for wallet connectivity and runs entirely in your browser — no backend, no database.',
  },
  {
    question: 'Do I need gas fees to deploy?',
    answer:
      'Yes. Deploying an ERC20 token requires gas fees paid in RITUAL. On Ritual Testnet, you can get free test RITUAL from the Ritual Faucet.',
  },
  {
    question: 'What network is supported?',
    answer:
      'Currently Ritual Testnet is supported. Mainnet and additional EVM-compatible networks will be added in Phase 2.',
  },
  {
    question: 'Is my private key safe?',
    answer:
      'Absolutely. Ritual Launchpad never has access to your private key. All signing happens within MetaMask. We use OpenZeppelin audited, battle-tested ERC20 contracts.',
  },
  {
    question: 'Can I customize the contract?',
    answer:
      'Yes! The app generates full Solidity source code you can download and modify. Deploy it via Remix IDE, Hardhat, or any other preferred tool.',
  },
  {
    question: 'How do I add tokens to MetaMask?',
    answer:
      'After deploying, copy the contract address from the My Tokens page. In MetaMask, click "Import Tokens" and paste the contract address — it will auto-fill name and symbol.',
  },
];

export default function Landing({ account, onConnect }) {
  const navigate = useNavigate();
  const [openFaq, setOpenFaq] = useState(null);

  const handleLaunch = () => {
    if (account) navigate('/deploy');
    else onConnect();
  };

  const handleDashboard = () => {
    if (account) navigate('/dashboard');
    else onConnect();
  };

  return (
    <div className="landing">
      {/* ── HERO ──────────────────────────────────── */}
      <section className="hero">
        <div className="hero-bg">
          <div className="hero-orb hero-orb-1" />
          <div className="hero-orb hero-orb-2" />
          <div className="hero-orb hero-orb-3" />
          <div className="hero-grid-bg" />
        </div>

        <div className="hero-inner">
          {/* Left: Content */}
          <div className="hero-content">
            <div className="hero-eyebrow">
              <span className="eyebrow-dot" />
              Built on Ethereum · Powered by OpenZeppelin
            </div>

            <h1 className="hero-title">
              <span className="line-1">Launch Your</span>
              <span className="line-2">Token Empire</span>
            </h1>

            <p className="hero-description">
              Deploy, manage, and scale ERC20 tokens on Ethereum with zero backend
              infrastructure. Connect MetaMask, configure your token, and launch
              in minutes.
            </p>

            <div className="hero-actions">
              <button
                className="hero-btn-primary"
                onClick={handleLaunch}
                id="hero-launch-btn"
              >
                🚀 Launch Token
              </button>
              <button
                className="hero-btn-secondary"
                onClick={onConnect}
                disabled={!!account}
                id="hero-connect-btn"
              >
                {account ? '✓ Wallet Connected' : '⬡ Connect MetaMask'}
              </button>
            </div>

            <div className="hero-stats">
              <div className="hero-stat">
                <span className="hero-stat-value">ERC20</span>
                <span className="hero-stat-label">Standard</span>
              </div>
              <div className="hero-stat">
                <span className="hero-stat-value">0%</span>
                <span className="hero-stat-label">Platform Fee</span>
              </div>
              <div className="hero-stat">
                <span className="hero-stat-value">100%</span>
                <span className="hero-stat-label">Trustless</span>
              </div>
            </div>
          </div>

          {/* Right: Visual */}
          <div className="hero-visual animate-slideInRight">
            <div className="hero-card-cluster">
              {/* Main card */}
              <div className="floating-card card-main">
                <div className="card-main-label">Your Portfolio</div>
                <div className="card-main-value">2,418.2 RITUAL</div>
                <div className="card-token-row">
                  <span className="card-token-name">RITUAL</span>
                  <span className="card-token-val">1,000,000</span>
                </div>
                <div className="card-token-row">
                  <span className="card-token-name">GENESIS</span>
                  <span className="card-token-val">500,000</span>
                </div>
                <div className="card-token-row">
                  <span className="card-token-name">INFIN</span>
                  <span className="card-token-val">250,000</span>
                </div>
              </div>

              {/* Side card 1 */}
              <div className="floating-card card-side-1">
                <div className="card-side-label">Contract Address</div>
                <div className="card-side-value">0x7b2f...9e3d</div>
                <div style={{ marginTop: 8, fontSize: '0.7rem', color: 'var(--text-success)' }}>
                  ✓ Deployed on Ritual Testnet
                </div>
              </div>

              {/* Side card 2 */}
              <div className="floating-card card-side-2">
                <div className="card-tx-icon">↗</div>
                <div className="card-tx-value">+10,000 RITUAL</div>
                <div className="card-tx-sub">Transfer confirmed · 2s ago</div>
              </div>

              {/* SVG connector */}
              <svg
                className="card-connector"
                viewBox="0 0 300 300"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: 300, height: 300, pointerEvents: 'none', zIndex: 0 }}
              >
                <circle
                  cx="150"
                  cy="150"
                  r="120"
                  stroke="rgba(95,208,74,0.15)"
                  strokeWidth="1.5"
                  strokeDasharray="6 4"
                />
                <circle
                  cx="150"
                  cy="150"
                  r="80"
                  stroke="rgba(61,174,69,0.1)"
                  strokeWidth="1.5"
                  strokeDasharray="4 6"
                />
              </svg>
            </div>
          </div>
        </div>
      </section>

      {/* ── FEATURES ──────────────────────────────── */}
      <section id="features" className="features">
        <div className="container">
          <div className="features-header">
            <div className="section-badge">✦ Platform Features</div>
            <h2 className="section-title">Everything You Need to<br />Launch Web3 Tokens</h2>
            <p className="section-subtitle">
              A complete Web3 token management suite — fully frontend, completely trustless,
              powered by MetaMask and Ethereum.
            </p>
          </div>

          <div className="features-grid">
            {FEATURES.map((f, i) => (
              <div
                key={i}
                className="feature-card animate-fadeIn"
                style={{ animationDelay: `${i * 0.08}s` }}
              >
                <div className="feature-icon-wrap">{f.icon}</div>
                <div className="feature-title">{f.title}</div>
                <p className="feature-desc">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── ROADMAP ───────────────────────────────── */}
      <section id="roadmap" className="roadmap">
        <div className="container">
          <div className="roadmap-header">
            <div className="section-badge">◈ Roadmap</div>
            <h2 className="section-title">Development Timeline</h2>
            <p className="section-subtitle">
              Building the future of permissionless token deployment.
            </p>
          </div>

          <div className="roadmap-timeline">
            {ROADMAP.map((phase, i) => (
              <div key={i} className="roadmap-phase animate-fadeIn" style={{ animationDelay: `${i * 0.15}s` }}>
                <div className="roadmap-marker-wrap">
                  <div className={`roadmap-dot ${phase.status}`}>{phase.icon}</div>
                  <div>
                    <div className="roadmap-phase-label">{phase.phase}</div>
                    <div className="roadmap-phase-title">{phase.title}</div>
                    <ul className="roadmap-items">
                      {phase.items.map((item, j) => (
                        <li key={j} className="roadmap-item">
                          <span className={`roadmap-item-dot ${item.done ? 'done' : i === 1 ? 'pending' : 'future'}`} />
                          {item.label}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ ───────────────────────────────────── */}
      <section id="faq" className="faq">
        <div className="container">
          <div className="faq-header">
            <div className="section-badge">? FAQ</div>
            <h2 className="section-title">Frequently Asked Questions</h2>
          </div>

          <div className="faq-grid">
            {FAQS.map((faq, i) => (
              <div
                key={i}
                className={`faq-item animate-fadeIn ${openFaq === i ? 'open' : ''}`}
                style={{ animationDelay: `${i * 0.06}s` }}
                onClick={() => setOpenFaq(openFaq === i ? null : i)}
                id={`faq-item-${i}`}
              >
                <div className="faq-question">
                  <h3>{faq.question}</h3>
                  <span className="faq-chevron">▾</span>
                </div>
                <div className="faq-answer">{faq.answer}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ───────────────────────────────────── */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-card">
            <div className="cta-orb cta-orb-left" />
            <div className="cta-orb cta-orb-right" />
            <div className="cta-content">
              <h2 className="cta-title">Ready to Deploy Your Token?</h2>
              <p className="cta-subtitle">
                Join the next generation of Web3 creators. Launch your ERC20 token on
                Ethereum Sepolia in minutes — for free.
              </p>
              <div className="cta-actions">
                <button
                  className="btn btn-primary btn-xl"
                  onClick={handleLaunch}
                  id="cta-launch-btn"
                >
                  🚀 Get Started Free
                </button>
                {account && (
                  <button
                    className="btn btn-ghost btn-xl"
                    onClick={handleDashboard}
                    id="cta-dashboard-btn"
                  >
                    ▦ Go to Dashboard
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
