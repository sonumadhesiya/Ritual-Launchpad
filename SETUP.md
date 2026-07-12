# 📖 RITUAL LAUNCHPAD - SETUP GUIDE

Complete setup instructions for Ritual Launchpad Web3 dApp.

## ✅ Prerequisites

Before starting, ensure you have:

1. **Node.js** - [Download v14+](https://nodejs.org/)

   ```bash
   node --version  # Should show v14.0.0+
   ```

2. **npm** - Comes with Node.js

   ```bash
   npm --version   # Should show 6.0.0+
   ```

3. **MetaMask** - [Install browser extension](https://metamask.io/)

4. **Code Editor** - VS Code recommended ([Download](https://code.visualstudio.com/))

## 🚀 Quick Start (5 minutes)

### Step 1: Navigate to Project

```bash
cd "Ritual Launchpad"
```

### Step 2: Install Dependencies

```bash
npm install
```

This installs all required packages:

- react (UI framework)
- react-router-dom (routing)
- ethers.js (Web3)
- qrcode.react (QR codes)

### Step 3: Start Development Server

```bash
npm start
```

The app will automatically open in your browser at `http://localhost:3000`

### Step 4: Setup MetaMask

1. Click **"Connect Wallet"** in top-right
2. Approve MetaMask popup
3. Switch to **Ethereum Sepolia** network
4. Get testnet ETH: [Alchemy Faucet](https://www.alchemy.com/faucets/ethereum-sepolia)

## 📋 Detailed Setup Instructions

### Windows Setup

```powershell
# 1. Navigate to project
cd "C:\Users\YourName\Desktop\Ritual Launchpad"

# 2. Install dependencies
npm install

# 3. Start server
npm start
```

### Mac/Linux Setup

```bash
# 1. Navigate to project
cd ~/Desktop/"Ritual Launchpad"

# 2. Install dependencies
npm install

# 3. Start server
npm start
```

## 🔐 MetaMask Configuration

### Add Sepolia Network

MetaMask should auto-add Sepolia, but if not:

1. Open MetaMask
2. Click network selector (top-left)
3. Click "Add Network"
4. Fill in:
   - **Network Name**: Ethereum Sepolia
   - **RPC URL**: https://sepolia.infura.io/v3/9aa3d95b3bc440fa88ea12eaa4456161
   - **Chain ID**: 11155111
   - **Symbol**: ETH
   - **Block Explorer**: https://sepolia.etherscan.io

### Get Testnet ETH

1. Go to [Alchemy Faucet](https://www.alchemy.com/faucets/ethereum-sepolia)
2. Connect with MetaMask
3. Click "Send me ETH"
4. Wait 30 seconds
5. Check MetaMask balance

## 🎮 Using the App

### 1. Landing Page

- View features and roadmap
- Connect wallet
- See FAQ

### 2. Dashboard

- View wallet balance
- See deployed tokens
- Check recent transactions

### 3. Deploy Token

- Create ERC20 token
- Generate contract code
- Deploy on Remix IDE

### 4. Send Token

- Transfer tokens
- Track transactions
- View history

### 5. Receive Token

- Share wallet address
- Generate QR code
- Receive tokens

### 6. Transactions

- View all transactions
- Filter by type
- Check status

## 🔧 Troubleshooting

### Issue: "Module not found"

**Solution**: Reinstall dependencies

```bash
rm -rf node_modules package-lock.json
npm install
```

### Issue: "MetaMask not detecting"

**Solution**:

- Refresh page (Cmd+R or Ctrl+R)
- Check MetaMask is installed
- Check browser compatibility

### Issue: "Cannot read property 'ethereum' of undefined"

**Solution**:

- Install MetaMask extension
- Restart browser
- Check if MetaMask is enabled

### Issue: Port 3000 already in use

**Solution**:

```bash
# Kill process on port 3000
# Windows:
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Mac/Linux:
lsof -ti :3000 | xargs kill -9
```

### Issue: Slow build/compile

**Solution**:

- Check internet connection
- Close other applications
- Clear npm cache: `npm cache clean --force`

## 📦 Building for Production

### Create Optimized Build

```bash
npm run build
```

This creates a `build/` folder with optimized files.

### Deploy to Vercel (Recommended)

1. Install Vercel CLI: `npm i -g vercel`
2. Run: `vercel`
3. Follow prompts
4. Done! App is live

### Deploy to Netlify

1. Install Netlify CLI: `npm i -g netlify-cli`
2. Run: `netlify deploy --prod --dir=build`
3. Follow prompts

### Deploy to GitHub Pages

1. Add to `package.json`:

   ```json
   "homepage": "https://yourusername.github.io/ritual-launchpad"
   ```

2. Install package: `npm i -g gh-pages`

3. Deploy: `npm run build && gh-pages -d build`

## 🧪 Testing Features

### Test Token Deployment

1. **Generate Contract**
   - Name: "Test Token"
   - Symbol: "TEST"
   - Supply: "1000000"

2. **Deploy on Remix**
   - Copy generated code
   - Go to https://remix.ethereum.org
   - Create new file
   - Paste code
   - Compile (Ctrl+S)
   - Deploy to Sepolia

3. **Verify on Etherscan**
   - Copy contract address
   - Visit https://sepolia.etherscan.io
   - Paste address
   - Confirm token created

### Test Token Transfer

1. **Get test token**
   - Deploy a token first
   - Or use an existing Sepolia token

2. **Send to another address**
   - Open Receive page
   - Get another wallet address
   - Go to Send page
   - Paste address
   - Enter amount
   - Approve in MetaMask
   - Wait for confirmation

3. **View transaction**
   - Check Transactions page
   - See transaction history
   - Verify on Etherscan

## 📚 Development

### Project Structure

```
src/
├── components/       # Reusable components
│   ├── Header.js
│   ├── Sidebar.js
│   └── Footer.js
├── pages/           # Page components
│   ├── Landing.js
│   ├── Dashboard.js
│   ├── DeployToken.js
│   ├── MyTokens.js
│   ├── SendToken.js
│   ├── ReceiveToken.js
│   └── Transactions.js
├── styles/          # CSS files
│   ├── global.css
│   ├── header.css
│   ├── dashboard.css
│   └── ...
├── utils/           # Utility functions
│   └── web3.js      # Web3 integration
├── contracts/       # Contract generation
│   └── contractGenerator.js
├── App.js           # Main app component
└── index.js         # Entry point
```

### Making Changes

1. **Edit React files** - Changes auto-reload
2. **Edit CSS** - Changes appear instantly
3. **Edit utilities** - Restart to see changes

### Adding Features

1. Create new page in `src/pages/`
2. Add route in `App.js`
3. Add styles in `src/styles/`
4. Add navigation link in `Sidebar.js`

## 🔒 Security Notes

- **Never share private keys**
- **Don't expose seed phrases**
- **Only use testnet for testing**
- **Review contracts before deployment**
- **Use reputable faucets**

## 📞 Getting Help

### Resources

- [Ethers.js Documentation](https://docs.ethers.org/)
- [OpenZeppelin Docs](https://docs.openzeppelin.com/)
- [MetaMask Support](https://support.metamask.io/)
- [Ethereum Dev Tools](https://ethereum.org/en/developers/)

### Common Questions

**Q: Do I need a backend?**
A: No! Ritual Launchpad runs entirely in your browser.

**Q: Are my private keys safe?**
A: Yes! MetaMask manages all keys locally on your device.

**Q: Can I use mainnet?**
A: Not in this version. Update network config for mainnet.

**Q: Do I need to pay for transactions?**
A: Yes, you need Sepolia ETH for gas fees.

**Q: Can I export my tokens?**
A: Yes, deployment details are saved locally.

## ✨ Next Steps

1. ✅ Complete setup
2. ✅ Get Sepolia ETH
3. ✅ Deploy your first token
4. ✅ Send test transactions
5. ✅ Explore all features
6. ✅ Deploy to production

## 🎉 You're Ready!

Your Ritual Launchpad is now running. Start deploying tokens!

Questions? Check the FAQ or documentation.

Happy building! 🚀
