import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/footer.css';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer" aria-label="Ritual Launchpad Footer">
      <div className="container">
        <div className="footer-inner">
          {/* Brand Info */}
          <div className="footer-brand">
            <Link to="/" className="footer-logo-wrap">
              <span className="footer-logo-icon">⬡</span>
              <span className="footer-logo-text">Ritual Launchpad</span>
            </Link>
            <p className="footer-desc">
              The premier Web3 token launchpad. Deploy fully audited OpenZeppelin ERC20
              tokens on Ritual Testnet instantly with zero server setup.
            </p>
            <div className="footer-socials">
              <a href="https://x.com" target="_blank" rel="noopener noreferrer" className="footer-social-link" aria-label="X (Twitter)">𝕏</a>
              <a href="https://discord.com" target="_blank" rel="noopener noreferrer" className="footer-social-link" aria-label="Discord">◉</a>
              <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="footer-social-link" aria-label="GitHub">⬡</a>
            </div>
          </div>

          {/* Links 1 */}
          <div className="footer-links-group">
            <div className="footer-group-title">Platform</div>
            <ul className="footer-links-list">
              <li className="footer-link-item"><Link to="/">Home</Link></li>
              <li className="footer-link-item"><Link to="/dashboard">Dashboard</Link></li>
              <li className="footer-link-item"><Link to="/deploy">Deploy Token</Link></li>
              <li className="footer-link-item"><Link to="/my-tokens">My Tokens</Link></li>
            </ul>
          </div>

          {/* Links 2 */}
          <div className="footer-links-group">
            <div className="footer-group-title">Resources</div>
            <ul className="footer-links-list">
              <li className="footer-link-item"><a href="https://docs.openzeppelin.com/contracts/5.x/erc20" target="_blank" rel="noopener noreferrer">OpenZeppelin Docs</a></li>
              <li className="footer-link-item"><a href="https://remix.ethereum.org" target="_blank" rel="noopener noreferrer">Remix IDE</a></li>
              <li className="footer-link-item"><a href="https://explorer.ritualfoundation.org" target="_blank" rel="noopener noreferrer">Ritual Explorer</a></li>
              <li className="footer-link-item"><a href="https://docs.ritualfoundation.org" target="_blank" rel="noopener noreferrer">Ritual Docs</a></li>
            </ul>
          </div>

          {/* Links 3 */}
          <div className="footer-links-group">
            <div className="footer-group-title">Security</div>
            <ul className="footer-links-list">
              <li className="footer-link-item"><a href="#terms">Terms of Service</a></li>
              <li className="footer-link-item"><a href="#privacy">Privacy Policy</a></li>
              <li className="footer-link-item"><a href="#disclaimer">Disclaimer</a></li>
              <li className="footer-link-item"><a href="#safety">User Safety</a></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom-bar">
          <div className="footer-bottom-info">
            <div className="footer-bottom-text">Built on Ritual Testnet · 100% Client-Side</div>
            <div className="footer-bottom-warning">
              Disclaimer: Ritual Launchpad is provided "as is". Always review generated contract code before real mainnet deployments.
            </div>
          </div>
          <div className="footer-copy">
            © {currentYear} Ritual Launchpad. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
}
