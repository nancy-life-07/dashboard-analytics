# Dashboard Analysis

A decentralized analytics dashboard built on the Stellar blockchain using Soroban smart contracts. Record on-chain metrics, log system events, and query real-time analytics data — all secured by your Freighter wallet.

## Features

- 🔐 **Wallet-Gated Access** - Connect via Freighter to authenticate and auto-fill your reporter address
- 📈 **On-Chain Metrics** - Record and update named metrics (e.g. page views, signups, revenue) with category grouping
- 📝 **Event Logging** - Log typed system events with descriptions and Unix timestamps directly on-chain
- 🔍 **Analytics Queries** - Retrieve individual metrics, list all metrics, get category totals, and count total tracked metrics
- ⚡ **Stellar Soroban** - Powered by Soroban smart contracts on the Stellar testnet for fast, low-cost transactions
- 🌍 **Decentralized** - No backend or central authority — all data lives on-chain


## Screenshots

### Landing Page
![Landing Page](./screenshots/screen1.png)

### Dashboard
![Dashboard](./screenshots/screen2.png)

## Tech Stack

- **Frontend**: React 19 + Vite + Tailwind CSS
- **Blockchain**: Stellar SDK + Soroban Smart Contracts
- **Wallet**: Freighter Wallet Integration
- **Network**: Stellar Testnet

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm run dev
   ```

3. Connect your Freighter wallet and start managing records on the blockchain!

## Contract Address

```
https://stellar.expert/explorer/testnet/contract/CAOVMY5EALAW6YS7LDI2FXCGQZSEO56JAU2Q4CNIG7TGU6DIZVLAEKC2
```