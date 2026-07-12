# 🚀 Ritual Launchpad

**Ritual Launchpad** is a completely frontend-only Web3 dApp for deploying and managing ERC20 tokens on Ethereum Sepolia Testnet.

## ✨ Features

- 🔗 **MetaMask Integration** - Secure wallet connection
- ⚙️ **Deploy ERC20 Tokens** - Generate and deploy standard ERC20 tokens
- 💳 **Send Tokens** - Transfer tokens to any Ethereum address
- 📍 **Receive Tokens** - Share your address with QR code
- 📊 **Transaction History** - View all transactions and activity
- 💼 **Portfolio Dashboard** - Monitor your tokens and balance
- 🎨 **Ritual-Inspired Design** - Purple neon glow aesthetic
- 📱 **Fully Responsive** - Works on desktop, tablet, and mobile
- 🌐 **Frontend-Only** - No backend server required
- 🔒 **Zero Database** - Everything runs in your browser

## 🛠️ Tech Stack

- **React.js** - Frontend framework
- **React Router** - Page routing
- **Ethers.js** - Web3 library
- **MetaMask** - Wallet connection
- **Pure CSS** - Styling (no frameworks)
- **QR Code** - Address sharing

## 📦 Installation

### Prerequisites

- Node.js (v14+)
- npm or yarn
- MetaMask browser extension

### Setup

1. **Clone or navigate to the project**

   ```bash
   cd "Ritual Launchpad"
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Start the development server**

   ```bash
   npm start
   ```

4. **Open in browser**
   ```
   http://localhost:3000
   ```

## 🚀 Getting Started

### 1. Connect Your Wallet

- Click **"Connect Wallet"** button
- Approve MetaMask connection
- Select **Ethereum Sepolia** testnet
- Get testnet ETH from [Sepolia Faucet](https://www.alchemy.com/faucets/ethereum-sepolia)

### 2. Deploy Your First Token

1. Navigate to **Deploy Token**
2. Fill in token details:
   - **Token Name**: e.g., "My Token"
   - **Symbol**: e.g., "MTK"
   - **Initial Supply**: e.g., "1000000"
3. Click **"Generate Contract Code"**
4. Copy the Solidity code
5. Go to [Remix IDE](https://remix.ethereum.org)
6. Create new file and paste code
7. Compile and deploy to Sepolia
8. Copy contract address and save in Ritual Launchpad

### 3. Send Tokens

1. Go to **Send Token**
2. Enter recipient address
3. Specify amount
4. Approve transaction in MetaMask
5. Wait for confirmation

### 4. Receive Tokens

1. Go to **Receive Token**
2. Share your address or QR code
3. Others send tokens to your address
4. Check **Transaction History** to see incoming tokens

## 📁 Project Structure

```
Ritual Launchpad/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Header.js
│   │   ├── Sidebar.js
│   │   └── Footer.js
│   ├── pages/
│   │   ├── Landing.js
│   │   ├── Dashboard.js
│   │   ├── DeployToken.js
│   │   ├── MyTokens.js
│   │   ├── SendToken.js
│   │   ├── ReceiveToken.js
│   │   └── Transactions.js
│   ├── styles/
│   │   ├── global.css
│   │   ├── header.css
│   │   ├── sidebar.css
│   │   ├── footer.css
│   │   ├── landing.css
│   │   ├── dashboard.css
│   │   ├── deploy.css
│   │   ├── my-tokens.css
│   │   ├── send-receive.css
│   │   └── transactions.css
│   ├── utils/
│   │   ├── web3.js
│   ├── contracts/
│   │   └── contractGenerator.js
│   ├── App.js
│   └── index.js
├── package.json
└── README.md
```

## 🎨 Design Features

- **Deep Black Background** (#0a0e27)
- **Purple Neon Glow** (Primary color: #9d4edd)
- **Blue Accents** (Secondary: #3a86ff)
- **Cyan Highlights** (Accent: #00d9ff)
- **Glassmorphism Cards** - Frosted glass effect
- **Smooth Animations** - CSS transitions and keyframes
- **Responsive Grid Layout** - Flexbox and CSS Grid

## 🔐 Security

- ✅ OpenZeppelin audited ERC20 contracts
- ✅ No private keys stored
- ✅ MetaMask handles all signing
- ✅ Frontend-only, no backend
- ✅ No database or user data storage
- ✅ All transactions on-chain

## 📝 Smart Contract Features

The generated ERC20 tokens include:

```solidity
- transfer()           // Send tokens
- approve()           // Grant spending approval
- transferFrom()      // Transferring approved tokens
- mint()             // Create new tokens (owner only)
- burn()             // Destroy tokens
- balanceOf()        // Check balance
- totalSupply()      // Total token supply
```

## 🌐 Network Support

Currently supports:

- **Ethereum Sepolia Testnet** (PRIMARY)

Future support:

- Ethereum Mainnet
- Polygon
- Arbitrum
- Optimism

## 📚 Resources

- [Ethers.js Docs](https://docs.ethers.org/)
- [OpenZeppelin ERC20](https://docs.openzeppelin.com/contracts/4.x/erc20)
- [Remix IDE](https://remix.ethereum.org)
- [MetaMask](https://metamask.io/)
- [Sepolia Faucet](https://www.alchemy.com/faucets/ethereum-sepolia)
- [Etherscan Sepolia](https://sepolia.etherscan.io)

## 🐛 Troubleshooting

### MetaMask Not Connecting

- Ensure MetaMask extension is installed
- Check if you're on supported network
- Try refreshing the page

### Transactions Failing

- Confirm you have sufficient Sepolia ETH for gas
- Check token contract address is correct
- Verify recipient address format

### Wallet Balance Not Showing

- Disconnect and reconnect MetaMask
- Clear browser cache
- Ensure you're on Sepolia testnet

### Contract Deployment Issues

- Use Remix IDE for easier deployment
- Verify contract code in Remix
- Check gas fees
- Ensure sufficient ETH balance

## 🚀 Deployment

### Build for Production

```bash
npm run build
```

This creates an optimized build in the `build/` folder.

### Deploy to Hosting

Deploy the `build/` folder to:

- Vercel
- Netlify
- GitHub Pages
- AWS S3 + CloudFront
- Your own server

### Environment Setup

No environment variables needed - everything runs client-side!

## 📄 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Contributions welcome! Feel free to:

- Report bugs
- Suggest features
- Submit pull requests
- Improve documentation

## 💬 Support

For questions or issues:

1. Check the FAQ on landing page
2. Review documentation
3. Open a GitHub issue

## 🎉 Credits

Built with ❤️ for the Web3 community using:

- React
- Ethers.js
- OpenZeppelin
- MetaMask

---

**Built on Ethereum Sepolia Testnet**

Start deploying your tokens today with Ritual Launchpad! 🚀
