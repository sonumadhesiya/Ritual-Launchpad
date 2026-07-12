import React, { useState, useEffect, useCallback } from 'react';
import { useLocation } from 'react-router-dom';
import { BrowserProvider, Contract, parseUnits, isAddress } from 'ethers';
import { web3 } from '../utils/web3';
import '../styles/send-receive.css';

const ERC20_ABI = [
  'function name() public view returns (string)',
  'function symbol() public view returns (string)',
  'function decimals() public view returns (uint8)',
  'function balanceOf(address) public view returns (uint256)',
  'function transfer(address to, uint256 amount) public returns (bool)',
];

export default function SendToken({ account }) {
  const location = useLocation();
  const [tokens, setTokens] = useState([]);
  const [form, setForm] = useState({
    tokenAddress: location.state?.tokenAddress || '',
    recipient: '',
    amount: '',
  });
  const [selectedToken, setSelectedToken] = useState(null);
  const [tokenBalance, setTokenBalance] = useState(null);
  const [status, setStatus] = useState(null); // null | 'loading' | 'success' | 'error'
  const [statusMsg, setStatusMsg] = useState('');
  const [txHash, setTxHash] = useState('');
  const [addrValid, setAddrValid] = useState(null);

  const fetchTokenBalance = useCallback(async (tokenAddr) => {
    try {
      if (!window.ethereum || !account) return;
      const provider = new BrowserProvider(window.ethereum);
      const contract = new Contract(tokenAddr, ERC20_ABI, provider);
      const [bal, dec, sym] = await Promise.all([
        contract.balanceOf(account),
        contract.decimals(),
        contract.symbol(),
      ]);
      const formatted = (Number(bal) / Math.pow(10, Number(dec))).toFixed(4);
      setTokenBalance({ balance: formatted, symbol: sym });
    } catch (err) {
      setTokenBalance(null);
    }
  }, [account]);

  useEffect(() => {
    const stored = web3.getDeployedTokens();
    setTokens(stored);
    const stateAddr = location.state?.tokenAddress;
    if (stateAddr) {
      const found = stored.find((t) => t.address === stateAddr);
      if (found) setSelectedToken(found);
    }
  }, [location.state]);

  useEffect(() => {
    if (form.tokenAddress && isAddress(form.tokenAddress)) {
      fetchTokenBalance(form.tokenAddress);
    } else {
      setTokenBalance(null);
    }
  }, [form.tokenAddress, fetchTokenBalance]);

  useEffect(() => {
    if (form.recipient) {
      setAddrValid(isAddress(form.recipient));
    } else {
      setAddrValid(null);
    }
  }, [form.recipient]);

  const handleTokenSelect = (e) => {
    const addr = e.target.value;
    const found = tokens.find((t) => t.address === addr);
    setForm((p) => ({ ...p, tokenAddress: addr, amount: '' }));
    setSelectedToken(found || null);
    if (addr && isAddress(addr)) fetchTokenBalance(addr);
  };

  const handlePasteRecipient = async () => {
    try {
      const text = await navigator.clipboard.readText();
      setForm((p) => ({ ...p, recipient: text }));
    } catch {}
  };

  const handleMaxAmount = () => {
    if (tokenBalance) {
      setForm((p) => ({ ...p, amount: tokenBalance.balance }));
    }
  };

  const handleSend = async (e) => {
    e.preventDefault();
    if (!window.ethereum || !account) return;

    if (!isAddress(form.recipient)) {
      setStatus('error');
      setStatusMsg('Invalid recipient address. Please enter a valid Ethereum address.');
      return;
    }

    setStatus('loading');
    setStatusMsg('Confirm the transaction in MetaMask...');
    setTxHash('');

    try {
      const provider = new BrowserProvider(window.ethereum);
      const signer = await provider.getSigner();
      const contract = new Contract(form.tokenAddress, ERC20_ABI, signer);
      const decimals = await contract.decimals();
      const amountWei = parseUnits(form.amount, decimals);

      const tx = await contract.transfer(form.recipient, amountWei);
      setStatusMsg(`Transaction submitted. Waiting for confirmation...`);
      setTxHash(tx.hash);

      await tx.wait();

      await web3.addTransactionToHistory({
        type: 'Send Token',
        hash: tx.hash,
        to: form.recipient,
        amount: `${form.amount} ${tokenBalance?.symbol || ''}`,
        status: 'confirmed',
      });

      setStatus('success');
      setStatusMsg(`Successfully sent ${form.amount} ${tokenBalance?.symbol || 'tokens'} to ${form.recipient.slice(0, 8)}...`);
      setForm((p) => ({ ...p, recipient: '', amount: '' }));
      setTokenBalance(null);
      if (form.tokenAddress) fetchTokenBalance(form.tokenAddress);
    } catch (err) {
      setStatus('error');
      setStatusMsg(err.reason || err.message || 'Transaction failed. Please try again.');
    }
  };

  const canSend =
    form.tokenAddress &&
    isAddress(form.tokenAddress) &&
    form.recipient &&
    isAddress(form.recipient) &&
    form.amount &&
    parseFloat(form.amount) > 0 &&
    status !== 'loading';

  return (
    <div className="page-container send-page">
      {/* Header */}
      <div className="page-header animate-fadeIn">
        <div className="page-title-group">
          <div className="page-eyebrow">Transfers</div>
          <h1 className="page-title">Send Token</h1>
          <p className="page-subtitle">Transfer ERC20 tokens to any Ethereum address</p>
        </div>
      </div>

      {/* Status Banner */}
      {status && (
        <div className={`status-banner ${status} animate-fadeIn`}>
          <span className="status-banner-icon">
            {status === 'success' ? '✓' : status === 'error' ? '✕' : <span className="spinner" style={{ width: 16, height: 16 }} />}
          </span>
          <div>
            <div className="status-banner-text">{statusMsg}</div>
            {txHash && (
              <a
                href={`https://sepolia.etherscan.io/tx/${txHash}`}
                target="_blank"
                rel="noopener noreferrer"
                className="status-banner-link"
              >
                ↗ View on Etherscan
              </a>
            )}
          </div>
        </div>
      )}

      {/* Transfer Card */}
      <div className="transfer-card animate-slideInUp" style={{ animationDelay: '0.1s' }}>
        <div className="transfer-card-header">
          <div className="transfer-icon-wrap send-icon">↗</div>
          <div className="transfer-header-info">
            <h2>Transfer Tokens</h2>
            <p>Send tokens from your connected wallet</p>
          </div>
        </div>

        <div className="transfer-card-body">
          <form onSubmit={handleSend} id="send-token-form">
            {/* Token Selection */}
            <div className="form-group">
              <div className="token-select-label">
                <label className="form-label" htmlFor="token-select">Select Token</label>
                {tokenBalance && (
                  <span className="token-balance-hint">
                    Balance: {tokenBalance.balance} {tokenBalance.symbol}
                  </span>
                )}
              </div>
              {tokens.filter((t) => t.address && t.address !== 'TBD').length > 0 ? (
                <select
                  id="token-select"
                  value={form.tokenAddress}
                  onChange={handleTokenSelect}
                >
                  <option value="">-- Select a token --</option>
                  {tokens
                    .filter((t) => t.address && t.address !== 'TBD')
                    .map((tk, i) => (
                      <option key={i} value={tk.address}>
                        {tk.name} ({tk.symbol}) — {tk.address.slice(0, 8)}...
                      </option>
                    ))}
                </select>
              ) : null}
              <div style={{ marginTop: 8 }}>
                <label className="form-label" style={{ marginBottom: 6 }}>
                  Or enter contract address manually
                </label>
                <input
                  type="text"
                  id="token-address-input"
                  placeholder="0x..."
                  value={form.tokenAddress}
                  onChange={(e) => setForm((p) => ({ ...p, tokenAddress: e.target.value }))}
                />
              </div>
            </div>

            {/* Recipient */}
            <div className="form-group">
              <label className="form-label" htmlFor="recipient-input">Recipient Address</label>
              <div className="address-input-wrap">
                <input
                  id="recipient-input"
                  type="text"
                  placeholder="0x..."
                  value={form.recipient}
                  onChange={(e) => setForm((p) => ({ ...p, recipient: e.target.value }))}
                  style={{
                    borderColor: addrValid === false
                      ? 'rgba(239,68,68,0.5)'
                      : addrValid === true
                      ? 'rgba(16,185,129,0.5)'
                      : undefined,
                    paddingRight: 80,
                  }}
                />
                <button
                  type="button"
                  className="address-paste-btn"
                  onClick={handlePasteRecipient}
                >
                  Paste
                </button>
              </div>
              {addrValid === false && (
                <span className="form-hint" style={{ color: 'var(--text-error)' }}>
                  Invalid Ethereum address
                </span>
              )}
            </div>

            {/* Amount */}
            <div className="form-group">
              <label className="form-label" htmlFor="amount-input">Amount</label>
              <div className="amount-input-wrap">
                <input
                  id="amount-input"
                  type="number"
                  placeholder="0.00"
                  value={form.amount}
                  onChange={(e) => setForm((p) => ({ ...p, amount: e.target.value }))}
                  min="0"
                  step="any"
                  style={{ paddingRight: 70 }}
                />
                {tokenBalance && (
                  <button
                    type="button"
                    className="max-btn"
                    onClick={handleMaxAmount}
                  >
                    MAX
                  </button>
                )}
              </div>
            </div>

            {/* Summary */}
            {form.amount && form.recipient && form.tokenAddress && (
              <div className="tx-summary">
                <div className="tx-summary-title">Transaction Summary</div>
                <div className="tx-summary-row">
                  <span className="tx-summary-key">Sending</span>
                  <span className="tx-summary-val cyan">
                    {form.amount} {tokenBalance?.symbol || selectedToken?.symbol || ''}
                  </span>
                </div>
                <div className="tx-summary-row">
                  <span className="tx-summary-key">To</span>
                  <span className="tx-summary-val">{form.recipient.slice(0, 14)}...</span>
                </div>
                <div className="tx-summary-row">
                  <span className="tx-summary-key">Network</span>
                  <span className="tx-summary-val">Ethereum Sepolia</span>
                </div>
                <div className="tx-summary-row">
                  <span className="tx-summary-key">Gas</span>
                  <span className="tx-summary-val warning">~$0.00 (testnet)</span>
                </div>
              </div>
            )}

            <button
              type="submit"
              className="btn btn-primary btn-lg send-action-btn"
              disabled={!canSend}
              id="send-token-btn"
            >
              {status === 'loading' ? (
                <>
                  <span className="spinner" style={{ width: 16, height: 16, borderWidth: 2 }} />
                  Processing...
                </>
              ) : (
                <>↗ Send Tokens</>
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
