# cSavings Frontend

[![React](https://img.shields.io/badge/React-19.2.3-blue.svg)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8.3-blue.svg)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-5.4.19-646CFF.svg)](https://vitejs.dev/)
[![Celo](https://img.shields.io/badge/Celo-Sepolia_Testnet-35D07F.svg)](https://celo.org/)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

A modern, decentralized savings platform frontend built on Celo Sepolia Testnet. Earn rewards on your cUSD deposits with a beautiful, responsive interface designed for Web3 users.

![cSavings Frontend Preview](assets/cSaving1.PNG)

## 📋 Table of Contents

- [Features](#-features)
- [Architecture](#-architecture)
- [Tech Stack](#-tech-stack)
- [Prerequisites](#-prerequisites)
- [Installation](#-installation)
- [Environment Setup](#-environment-setup)
- [Usage](#-usage)
- [Project Structure](#-project-structure)
- [Smart Contracts](#-smart-contracts)
- [Contributing](#-contributing)
- [Testing](#-testing)
- [Deployment](#-deployment)
- [Security](#-security)
- [Support](#-support)
- [License](#-license)

## ✨ Features

### 🚀 Core Functionality
- **Decentralized Savings**: Deposit cUSD tokens and earn rewards
- **Wallet Integration**: Seamless connection with MetaMask, WalletConnect, and other Web3 wallets
- **Real-time Balance Tracking**: Live updates of deposits, rewards, and portfolio value
- **Claim & Withdraw**: Easy claiming of earned rewards and withdrawal of funds

### 🎨 User Experience
- **Responsive Design**: Optimized for desktop, tablet, and mobile devices
- **Dark/Light Theme**: Automatic theme switching based on user preference
- **Intuitive UI**: Clean, modern interface built with shadcn/ui components
- **Real-time Notifications**: Toast notifications for transaction status and updates

### 🔒 Security & Reliability
- **Type-Safe**: Full TypeScript implementation for enhanced security
- **Environment Configuration**: Secure environment variable management
- **Error Handling**: Comprehensive error boundaries and user feedback
- **Network Validation**: Automatic network switching and validation

## 🏗️ Architecture

### System Architecture

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│                 │    │                 │    │                 │
│   User Browser  │◄──►│  cSavings      │◄──►│  Celo Sepolia   │
│                 │    │  Frontend      │    │  Testnet        │
└─────────────────┘    └─────────────────┘    └─────────────────┘
         │                       │                       │
         │                       │                       │
         ▼                       ▼                       ▼
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│                 │    │                 │    │                 │
│  Web3 Wallet    │    │  Smart Contracts│    │  cUSD Token     │
│  (MetaMask)     │    │  (cSavings)     │    │  Contract       │
└─────────────────┘    └─────────────────┘    └─────────────────┘
```

### Frontend Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    cSavings Frontend                        │
├─────────────────────────────────────────────────────────────┤
│  ┌─────────────────┐  ┌─────────────────┐  ┌─────────────┐  │
│  │   Components    │  │     Pages       │  │   Hooks     │  │
│  │                 │  │                 │  │             │  │
│  │ • ConnectWallet │  │ • Index (Home)  │  │ • useCSavings│  │
│  │ • DepositCard   │  │ • NotFound      │  │ • useToast   │  │
│  │ • WithdrawCard  │  │                 │  │ • useMobile  │  │
│  │ • OverviewCards │  │                 │  │             │  │
│  │ • AdminPanel    │  └─────────────────┘  └─────────────┘  │
│  └─────────────────┘                                         │
├─────────────────────────────────────────────────────────────┤
│  ┌─────────────────┐  ┌─────────────────┐  ┌─────────────┐  │
│  │   Libraries     │  │   State Mgmt    │  │   Routing   │  │
│  │                 │  │                 │  │             │  │
│  │ • React 19      │  │ • React Query   │  │ • React     │  │
│  │ • TypeScript    │  │ • Wagmi         │  │   Router    │  │
│  │ • Vite          │  │ • Viem          │  │             │  │
│  │ • Tailwind CSS  │  └─────────────────┘  └─────────────┘  │
│  └─────────────────┘                                         │
├─────────────────────────────────────────────────────────────┤
│  ┌─────────────────┐  ┌─────────────────┐  ┌─────────────┐  │
│  │   UI Framework  │  │   Blockchain     │  │   Utils    │  │
│  │                 │  │   Integration    │  │             │  │
│  │ • shadcn/ui     │  │ • Reown AppKit   │  │ • Constants │  │
│  │ • Radix UI      │  │ • Celo Network   │  │ • Formatters│  │
│  │ • Lucide Icons  │  │                 │  │             │  │
│  └─────────────────┘  └─────────────────┘  └─────────────┘  │
└─────────────────────────────────────────────────────────────┘
```

### Component Hierarchy

```
App
├── Router
│   ├── Index (Home Page)
│   │   ├── NavLink
│   │   ├── OverviewCards
│   │   │   ├── DepositCard
│   │   │   ├── WithdrawCard
│   │   │   ├── ClaimExitCard
│   │   │   └── AdminPanel
│   │   └── Footer
│   └── NotFound
├── AppKitProvider (Wallet)
├── QueryClient (Data fetching)
└── ThemeProvider
```

### Data Flow

```
User Action → Component → Hook → Wagmi/Viem → Smart Contract
                                      ↓
                                Transaction Hash
                                      ↓
                            Blockchain Confirmation
                                      ↓
                                UI Update (React Query)
```

## 🛠️ Tech Stack

### Frontend Framework
- **React 19.2.3** - Latest React with concurrent features
- **TypeScript 5.8.3** - Type-safe JavaScript
- **Vite 5.4.19** - Fast build tool and dev server

### UI & Styling
- **shadcn/ui** - Modern component library
- **Tailwind CSS 3.4.17** - Utility-first CSS framework
- **Radix UI** - Accessible component primitives
- **Lucide React** - Beautiful icon library

### Blockchain Integration
- **Reown AppKit 1.8.15** - Wallet connection and management
- **Wagmi 3.1.0** - React hooks for Ethereum
- **Viem 2.43.1** - TypeScript interface for Ethereum

### State Management & Data Fetching
- **TanStack React Query 5.83.0** - Powerful data synchronization
- **React Hook Form 7.61.1** - Performant forms with validation

### Development Tools
- **ESLint 9.32.0** - Code linting
- **PostCSS 8.5.6** - CSS processing
- **Autoprefixer 10.4.21** - CSS vendor prefixing

## 📋 Prerequisites

Before running this project, ensure you have:

- **Node.js** >= 18.0.0
- **pnpm** >= 8.0.0 (recommended) or npm >= 9.0.0
- **Git** >= 2.30.0
- **Web3 Wallet** (MetaMask, Trust Wallet, etc.)

### Recommended Development Environment
- **VS Code** with extensions:
  - TypeScript and JavaScript Language Features
  - Tailwind CSS IntelliSense
  - Prettier
  - ESLint

## 🚀 Installation

1. **Clone the repository**
   ```bash
   git clone <YOUR_GIT_URL>
   cd cSavings-Frontend
   ```

2. **Install dependencies**
   ```bash
   pnpm install
   ```

3. **Environment setup** (see [Environment Setup](#-environment-setup))

4. **Start development server**
   ```bash
   pnpm run dev
   ```

5. **Open your browser**
   ```
   http://localhost:8080
   ```

## ⚙️ Environment Setup

### 1. Copy Environment Template
```bash
cp .env.example .env
```

### 2. Configure Required Variables

Edit `.env` with your actual values:

```env
# Celo Network Configuration
VITE_CHAIN_ID=11142220
VITE_CELO_SEPOLIA_RPC=https://forno.celo-sepolia.celo-testnet.org
VITE_CELO_SEPOLIA_EXPLORER=https://celo-sepolia.blockscout.com

# Contract Addresses (Update with your deployed contracts)
VITE_CSAVINGS_ADDRESS=0x3EEa6861f1e749b35126f2A633237a9950dDc09d
VITE_CUSD_ADDRESS=0x874069Fa1Eb16D44d622F2e0Ca25eeA172369bC1

# Token Configuration
VITE_CUSD_DECIMALS=18

# Wallet Configuration
VITE_REOWN_PROJECT_ID=your_reown_project_id_here

# App Configuration
VITE_APP_URL=https://csavings.app
VITE_APP_ICON=https://avatars.githubusercontent.com/u/37784886
```

### 3. Get Reown Project ID
1. Visit [Reown Cloud](https://cloud.reown.com)
2. Create a new project
3. Copy the Project ID to `VITE_REOWN_PROJECT_ID`

### 4. Update Contract Addresses
Deploy your smart contracts on Celo Sepolia Testnet and update the addresses in `.env`.

## 📖 Usage

### Connecting a Wallet
1. Click "Connect Wallet" button
2. Select your preferred wallet
3. Approve the connection request
4. Switch to Celo Sepolia Testnet if prompted

### Depositing Funds
1. Ensure you have cUSD tokens
2. Enter deposit amount
3. Click "Deposit"
4. Confirm transaction in wallet
5. Wait for confirmation

### Claiming Rewards
1. View available rewards in Overview
2. Click "Claim Rewards"
3. Confirm transaction
4. Rewards will be added to your balance

### Withdrawing Funds
1. Enter withdrawal amount
2. Click "Withdraw"
3. Confirm transaction
4. Funds will be transferred to your wallet

## 📁 Project Structure

```
cSavings-Frontend/
├── assets/                  # Project images and media
│   └── cSaving1.PNG
├── public/                    # Static assets
│   ├── placeholder.svg
│   └── robots.txt
├── src/
│   ├── abi/                   # Smart contract ABIs
│   │   ├── cSavingsAbi.ts
│   │   └── erc20Abi.ts
│   ├── components/            # Reusable UI components
│   │   ├── ui/               # shadcn/ui components
│   │   ├── AdminPanel.tsx
│   │   ├── ClaimExitCard.tsx
│   │   ├── ConnectWalletButton.tsx
│   │   ├── DepositCard.tsx
│   │   ├── NavLink.tsx
│   │   ├── OverviewCards.tsx
│   │   └── WithdrawCard.tsx
│   ├── hooks/                # Custom React hooks
│   │   ├── use-mobile.tsx
│   │   ├── use-toast.ts
│   │   └── useCSavings.ts
│   ├── lib/                  # Utilities and constants
│   │   ├── constants.ts
│   │   ├── format.ts
│   │   └── utils.ts
│   ├── pages/                # Page components
│   │   ├── Index.tsx
│   │   └── NotFound.tsx
│   ├── appkit.tsx            # Wallet configuration
│   ├── App.css               # Global styles
│   ├── App.tsx               # Main app component
│   ├── index.css             # CSS imports
│   ├── main.tsx              # App entry point
│   └── vite-env.d.ts         # Vite type definitions
├── .env.example              # Environment template
├── .gitignore               # Git ignore rules
├── components.json          # shadcn/ui configuration
├── eslint.config.js         # ESLint configuration
├── index.html               # HTML template
├── package.json             # Dependencies and scripts
├── postcss.config.js        # PostCSS configuration
├── README.md                # This file
├── tailwind.config.ts       # Tailwind configuration
├── tsconfig.app.json        # TypeScript config (app)
├── tsconfig.json            # TypeScript config (base)
├── tsconfig.node.json       # TypeScript config (node)
└── vite.config.ts           # Vite configuration
```

## 📄 Smart Contracts

### cSavings Contract
- **Purpose**: Main savings contract handling deposits, withdrawals, and rewards
- **Address**: Configurable via `VITE_CSAVINGS_ADDRESS`
- **Network**: Celo Sepolia Testnet

### cUSD Token Contract
- **Purpose**: Stablecoin used for deposits
- **Address**: Configurable via `VITE_CUSD_ADDRESS`
- **Network**: Celo Sepolia Testnet

### Contract Functions
- `deposit(uint256 amount)` - Deposit cUSD tokens
- `withdraw(uint256 amount)` - Withdraw deposited tokens
- `claimRewards()` - Claim accumulated rewards
- `getUserBalance(address user)` - Get user deposit balance
- `getPendingRewards(address user)` - Get pending rewards

## 🤝 Contributing

We welcome contributions! Please follow these guidelines:

### Development Workflow

1. **Fork the repository**
2. **Create a feature branch**
   ```bash
   git checkout -b feature/your-feature-name
   ```
3. **Make your changes**
4. **Run tests and linting**
   ```bash
   pnpm run lint
   ```
5. **Commit your changes**
   ```bash
   git commit -m "feat: add your feature description"
   ```
6. **Push to your branch**
   ```bash
   git push origin feature/your-feature-name
   ```
7. **Create a Pull Request**

### Code Standards

- **TypeScript**: Strict type checking enabled
- **ESLint**: Follow the configured linting rules
- **Prettier**: Code formatting will be enforced
- **Conventional Commits**: Use conventional commit messages

### Commit Message Format
```
type(scope): description

[optional body]

[optional footer]
```

Types: `feat`, `fix`, `docs`, `style`, `refactor`, `test`, `chore`

## 🧪 Testing

### Running Tests
```bash
pnpm run test
```

### Test Coverage
```bash
pnpm run test:coverage
```

### E2E Testing
```bash
pnpm run test:e2e
```

## 🚀 Deployment

### Build for Production
```bash
pnpm run build
```

### Preview Production Build
```bash
pnpm run preview
```

### Deployment Platforms

#### Vercel (Recommended)
1. Connect your GitHub repository
2. Configure environment variables
3. Deploy automatically on push

#### Netlify
1. Drag and drop the `dist` folder
2. Configure environment variables
3. Set up continuous deployment

#### Manual Deployment
1. Build the project: `pnpm run build`
2. Upload `dist` folder to your hosting provider
3. Configure environment variables on the server

## 🔒 Security

### Best Practices
- **Environment Variables**: Never commit secrets to version control
- **Input Validation**: All user inputs are validated
- **Type Safety**: TypeScript prevents runtime errors
- **Code Review**: All changes require review before merging

### Security Considerations
- **Wallet Security**: Users are responsible for their wallet security
- **Smart Contract Risks**: Only interact with audited contracts
- **Network Security**: Always verify you're on the correct network

### Reporting Security Issues
Please report security vulnerabilities to: security@csavings.app

## 📞 Support

### Documentation
- [API Documentation](./docs/api.md)
- [User Guide](./docs/user-guide.md)
- [Developer Guide](./docs/developer-guide.md)

### Community
- **Discord**: [Join our community](https://discord.gg/csavings)
- **Twitter**: [@cSavingsApp](https://twitter.com/cSavingsApp)
- **Forum**: [Community discussions](https://forum.csavings.app)

### Getting Help
1. Check the [FAQ](./docs/faq.md)
2. Search existing [GitHub Issues](https://github.com/csavings/frontend/issues)
3. Create a new issue with detailed information

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

**Built with ❤️ on Celo Sepolia Testnet**

*Empowering decentralized savings for everyone*

### Technologies Used

- Vite
- TypeScript
- React 19
- shadcn-ui
- Tailwind CSS
- Wagmi
- Viem

## Deployment

Build the project and deploy the `dist` folder to your hosting provider.
