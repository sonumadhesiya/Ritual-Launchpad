// ERC20 Contract Generator - Creates Solidity code for deployment

export const generateERC20Contract = (tokenName, symbol, initialSupply) => {
  const contract = `// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import "@openzeppelin/contracts/token/ERC20/extensions/ERC20Burnable.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

/**
 * @title ${tokenName}
 * @dev ${tokenName} Token Implementation
 * @notice This token was created using Ritual Launchpad
 */
contract ${symbol} is ERC20, ERC20Burnable, Ownable {
    constructor() ERC20("${tokenName}", "${symbol}") {
        _mint(msg.sender, ${initialSupply} * 10 ** decimals());
    }

    /**
     * @dev Mint new tokens - only owner
     * @param to The address to mint to
     * @param amount The amount to mint
     */
    function mint(address to, uint256 amount) public onlyOwner {
        _mint(to, amount);
    }

    /**
     * @dev Burn tokens - anyone can burn
     * @param amount The amount to burn
     */
    function burn(uint256 amount) public override {
        _burn(msg.sender, amount);
    }

    /**
     * @dev Burn tokens from a specific address - requires approval
     * @param account The account to burn from
     * @param amount The amount to burn
     */
    function burnFrom(address account, uint256 amount) public override {
        uint256 currentAllowance = allowance(account, _msgSender());
        require(currentAllowance >= amount, "ERC20: burn amount exceeds allowance");
        unchecked {
            _approve(account, _msgSender(), currentAllowance - amount);
        }
        _burn(account, amount);
    }

    /**
     * @dev See {IERC20-transferFrom}.
     */
    function transferFrom(
        address from,
        address to,
        uint256 amount
    ) public override(ERC20) returns (bool) {
        address spender = _msgSender();
        _spendAllowance(from, spender, amount);
        _transfer(from, to, amount);
        return true;
    }

    /**
     * @dev Withdraw ETH from the contract
     */
    function withdrawETH() public onlyOwner {
        (bool success, ) = payable(msg.sender).call{value: address(this).balance}("");
        require(success, "Transfer failed");
    }

    /**
     * @dev Receive ETH
     */
    receive() external payable {}
}
`;
  return contract;
};

// Deployment guide text
export const getDeploymentGuide = () => {
  return `
RITUAL LAUNCHPAD - ERC20 TOKEN DEPLOYMENT GUIDE

==============================================

PREREQUISITES:

1. Have Ethereum Sepolia testnet ETH
2. Install MetaMask extension
3. Connect to Sepolia testnet

==============================================

DEPLOYMENT STEPS:

1. COPY CONTRACT CODE
   - Copy the generated Solidity contract
   - Visit Remix IDE: https://remix.ethereum.org

2. CREATE NEW FILE
   - Click "Create New File"
   - Name it: Token.sol
   - Paste the contract code

3. COMPILE CONTRACT
   - Select Solidity Compiler (0.8.20+)
   - Click "Compile Token.sol"
   - Verify no errors

4. DEPLOY CONTRACT
   - Go to "Deploy & Run Transactions"
   - Select "Injected Provider - MetaMask"
   - Make sure you're on Sepolia testnet
   - Select your contract from dropdown
   - Click "Deploy"
   - Approve transaction in MetaMask
   - Wait for confirmation

5. VERIFY DEPLOYMENT
   - Copy the contract address from deployment
   - View on Sepolia Etherscan
   - Your tokens are now live!

==============================================

AFTER DEPLOYMENT:

- Add token to MetaMask with the contract address
- Transfer tokens to other addresses
- Use Ritual Launchpad to manage your tokens

==============================================

SECURITY NOTES:

- This is an OpenZeppelin ERC20 standard contract
- Fully auditable and secure
- Deployed on Sepolia testnet
- Always verify contract code before deployment

==============================================

NEED MORE INFO?

Visit: https://docs.openzeppelin.com/contracts/4.x/erc20
Remix: https://remix.ethereum.org
Sepolia Faucet: https://www.alchemy.com/faucets/ethereum-sepolia
  `;
};

export const contractTemplates = {
  ERC20: {
    name: 'ERC20 Token (Standard)',
    description: 'Basic ERC20 token with mint and burn capabilities',
    functions: ['transfer', 'approve', 'transferFrom', 'mint', 'burn'],
  },
  ERC20Capped: {
    name: 'ERC20 Capped Token',
    description: 'ERC20 token with a supply cap',
    functions: ['transfer', 'approve', 'transferFrom', 'mint (capped)'],
  },
  ERC20Pausable: {
    name: 'ERC20 Pausable Token',
    description: 'ERC20 token that can be paused',
    functions: ['transfer', 'approve', 'transferFrom', 'pause', 'unpause'],
  },
};

// Common token examples
export const tokenExamples = [
  {
    name: 'Ritual Token',
    symbol: 'RITUAL',
    supply: '1000000',
    description: 'Official Ritual protocol token',
  },
  {
    name: 'Infinity Coin',
    symbol: 'INFIN',
    supply: '10000000',
    description: 'Sample token for testing',
  },
  {
    name: 'Genesis Token',
    symbol: 'GENESIS',
    supply: '5000000',
    description: 'Genesis protocol token',
  },
];
