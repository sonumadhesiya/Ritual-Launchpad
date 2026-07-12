import { BrowserProvider, Contract, parseUnits } from 'ethers';

const RITUAL_CHAIN_ID = '0x7bb'; // Ritual testnet chain ID (1979)

// ERC20 ABI (minimal)
const ERC20_ABI = [
  'function name() public view returns (string)',
  'function symbol() public view returns (string)',
  'function decimals() public view returns (uint8)',
  'function totalSupply() public view returns (uint256)',
  'function balanceOf(address owner) public view returns (uint256)',
  'function transfer(address to, uint256 amount) public returns (bool)',
  'function transferFrom(address from, address to, uint256 amount) public returns (bool)',
  'function approve(address spender, uint256 amount) public returns (bool)',
  'function allowance(address owner, address spender) public view returns (uint256)',
  'event Transfer(address indexed from, address indexed to, uint256 value)',
  'event Approval(address indexed owner, address indexed spender, uint256 value)',
];

export class Web3Wallet {
  constructor() {
    this.provider = null;
    this.signer = null;
    this.account = null;
    this.chainId = null;
    this.balance = null;
  }

  setupListeners() {
    if (!window.ethereum) return;
    
    // Avoid duplicate listener registration
    if (this.listenersSet) return;
    this.listenersSet = true;

    // Listen for account changes
    window.ethereum.on('accountsChanged', (accounts) => {
      if (accounts.length === 0) {
        this.disconnect();
        window.location.reload();
      } else if (accounts[0] !== this.account) {
        this.account = accounts[0];
        window.location.reload();
      }
    });

    // Listen for chain changes
    window.ethereum.on('chainChanged', () => {
      window.location.reload();
    });
  }

  async init() {
    try {
      if (!window.ethereum) return null;

      const accounts = await window.ethereum.request({
        method: 'eth_accounts',
      });

      if (accounts.length > 0) {
        this.account = accounts[0];
        this.provider = new BrowserProvider(window.ethereum);
        this.signer = await this.provider.getSigner();

        const network = await this.provider.getNetwork();
        this.chainId = network.chainId.toString();

        const balanceWei = await this.provider.getBalance(this.account);
        this.balance = balanceWei.toString();

        this.setupListeners();

        return {
          account: this.account,
          chainId: this.chainId,
          balance: this.balance,
          isConnected: true,
        };
      }
      return null;
    } catch (error) {
      console.error('Error initializing Web3Wallet:', error);
      return null;
    }
  }

  async connect() {
    try {
      if (!window.ethereum) {
        throw new Error('MetaMask is not installed. Please install MetaMask extension.');
      }

      // Request account access
      const accounts = await window.ethereum.request({
        method: 'eth_requestAccounts',
      });

      this.account = accounts[0];

      // Initialize ethers provider and signer
      this.provider = new BrowserProvider(window.ethereum);
      this.signer = await this.provider.getSigner();

      // Get chain ID
      const network = await this.provider.getNetwork();
      this.chainId = network.chainId.toString();

      // Get balance
      const balanceWei = await this.provider.getBalance(this.account);
      this.balance = balanceWei.toString();

      this.setupListeners();

      return {
        account: this.account,
        chainId: this.chainId,
        balance: this.balance,
        isConnected: true,
      };
    } catch (error) {
      console.error('Error connecting to MetaMask:', error);
      throw error;
    }
  }

  async disconnect() {
    this.provider = null;
    this.signer = null;
    this.account = null;
    this.chainId = null;
    this.balance = null;
  }

  async switchToRitualTestnet() {
    try {
      await window.ethereum.request({
        method: 'wallet_switchEthereumChain',
        params: [{ chainId: RITUAL_CHAIN_ID }],
      });
    } catch (switchError) {
      if (switchError.code === 4902) {
        // Chain not added to MetaMask, add it
        await window.ethereum.request({
          method: 'wallet_addEthereumChain',
          params: [
            {
              chainId: RITUAL_CHAIN_ID,
              chainName: 'Ritual Testnet',
              rpcUrls: ['https://rpc.ritualfoundation.org'],
              blockExplorerUrls: ['https://explorer.ritualfoundation.org'],
              nativeCurrency: {
                name: 'RITUAL',
                symbol: 'RITUAL',
                decimals: 18,
              },
            },
          ],
        });
      } else {
        throw switchError;
      }
    }
  }

  async getBalance() {
    if (!this.account || !this.provider) return null;
    const balanceWei = await this.provider.getBalance(this.account);
    return balanceWei.toString();
  }

  async getTokenBalance(tokenAddress) {
    if (!this.account || !this.provider) return null;
    try {
      const contract = new Contract(tokenAddress, ERC20_ABI, this.provider);
      const balance = await contract.balanceOf(this.account);
      const decimals = await contract.decimals();
      return { balance: balance.toString(), decimals };
    } catch (error) {
      console.error('Error getting token balance:', error);
      return null;
    }
  }

  async getTokenInfo(tokenAddress) {
    if (!this.provider) return null;
    try {
      const contract = new Contract(tokenAddress, ERC20_ABI, this.provider);
      const [name, symbol, decimals, totalSupply] = await Promise.all([
        contract.name(),
        contract.symbol(),
        contract.decimals(),
        contract.totalSupply(),
      ]);
      return {
        name,
        symbol,
        decimals,
        totalSupply: totalSupply.toString(),
        address: tokenAddress,
      };
    } catch (error) {
      console.error('Error getting token info:', error);
      return null;
    }
  }

  async transferToken(tokenAddress, toAddress, amount, decimals = 18) {
    if (!this.signer) throw new Error('Wallet not connected');
    try {
      const contract = new Contract(tokenAddress, ERC20_ABI, this.signer);
      const amountWei = parseUnits(amount, decimals);
      const tx = await contract.transfer(toAddress, amountWei);
      const receipt = await tx.wait();
      return receipt;
    } catch (error) {
      console.error('Error transferring token:', error);
      throw error;
    }
  }

  async sendEth(toAddress, amount) {
    if (!this.signer) throw new Error('Wallet not connected');
    try {
      const tx = await this.signer.sendTransaction({
        to: toAddress,
        value: parseUnits(amount, 18),
      });
      const receipt = await tx.wait();
      return receipt;
    } catch (error) {
      console.error('Error sending ETH:', error);
      throw error;
    }
  }

  async deployERC20Contract(bytecode, constructorArgs) {
    if (!this.signer) throw new Error('Wallet not connected');
    try {
      const tx = await this.signer.sendTransaction({
        data: bytecode,
        value: 0,
      });
      const receipt = await tx.wait();
      return receipt;
    } catch (error) {
      console.error('Error deploying contract:', error);
      throw error;
    }
  }

  formatAddress(address) {
    if (!address) return '';
    return `${address.substring(0, 6)}...${address.substring(address.length - 4)}`;
  }

  formatBalance(balance, decimals = 18) {
    try {
      const balanceNum = parseFloat(balance) / Math.pow(10, decimals);
      return balanceNum.toFixed(4);
    } catch {
      return '0';
    }
  }

  async getTransactionHistory() {
    // Note: This is a placeholder. In a real app, you'd use The Graph API or Etherscan API
    // For now, we'll return mock data stored in localStorage
    const history = localStorage.getItem('transactionHistory');
    return history ? JSON.parse(history) : [];
  }

  async addTransactionToHistory(tx) {
    const history = await this.getTransactionHistory();
    history.unshift({
      ...tx,
      timestamp: new Date().toISOString(),
    });
    localStorage.setItem('transactionHistory', JSON.stringify(history.slice(0, 50)));
  }

  async saveDeployedToken(tokenInfo) {
    const tokens = this.getDeployedTokens();
    tokens.push({
      ...tokenInfo,
      deployedAt: new Date().toISOString(),
    });
    localStorage.setItem('deployedTokens', JSON.stringify(tokens));
  }

  getDeployedTokens() {
    const tokens = localStorage.getItem('deployedTokens');
    if (!tokens) {
      const defaultTokens = [
        {
          name: 'Ritual Wrapped Token',
          symbol: 'wRITUAL',
          address: '0x7b79995e5f793A07Bc00c21412e50ECae098E7f9',
          initialSupply: '1000000000',
          deployedAt: new Date().toISOString()
        },
        {
          name: 'Ritual USD Token',
          symbol: 'rUSD',
          address: '0x1c7D4B196Cb0C7B01d743Fbc6116a902379C7238',
          initialSupply: '1000000000',
          deployedAt: new Date().toISOString()
        },
        {
          name: 'Ritual Link Token',
          symbol: 'rLINK',
          address: '0x779877A7B0D9E8603169DdbD7836e478b4624789',
          initialSupply: '1000000000',
          deployedAt: new Date().toISOString()
        }
      ];
      localStorage.setItem('deployedTokens', JSON.stringify(defaultTokens));
      return defaultTokens;
    }
    return JSON.parse(tokens);
  }
}

export const web3 = new Web3Wallet();
