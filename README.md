# AimNorth SDK

[![License](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![TypeScript](https://img.shields.io/badge/TypeScript-Ready-blue.svg)](https://www.typescriptlang.org/)

A comprehensive TypeScript SDK for interacting with the AimNorth Options Contract on the Solana blockchain. This SDK provides seamless integration for trading binary options, managing orders, and subscribing to blockchain events.

## 🚀 Features

- **Binary Options Trading**: Support for both Call and Put options
- **Batch Operations**: Execute multiple operations efficiently in single transactions
- **Event Subscription**: Real-time blockchain event monitoring
- **Type Safety**: Full TypeScript support with comprehensive type definitions
- **Price Verification**: Cryptographic price proof validation using Ed25519 signatures
- **Commission Management**: Built-in commission tracking and withdrawal
- **Multi-Product Support**: Trade across Equity, Metal, Crypto, and CryptoIndex markets
- **Oracle Integration**: Pyth Network price feed integration

## 📦 Installation

```bash
git clone git@github.com:aimnorthio/aimnorth_io_sdk.git
```
## 🔧 Prerequisites

- Node.js 16+
- Solana Web3.js
- Anchor Framework
- TypeScript (recommended)

## 🏗️ Quick Start

### Initialize the Client

```typescript
import { AnchorProvider } from "@coral-xyz/anchor";
import { Connection, PublicKey } from "@solana/web3.js";
import { createBrowserOptionsContractClient } from "@aimnorth/aimnorth-contract-sdk";

// For browser environments
const connection = new Connection("https://api.mainnet-beta.solana.com");
const provider = new AnchorProvider(connection, wallet, {});
const client = createBrowserOptionsContractClient(provider, wallet);

// For server environments with keypair
const client = createServerOptionsContractClient(provider, wallet, keypair);
```

### Buy Options

```typescript
import { BN } from "@coral-xyz/anchor";
import { ContractOrderType } from "@options-ts/types";

const transaction = await client.buyOptions(
  optionsId,           // PublicKey of the options contract
  orderPda,           // PublicKey of the order account
  new BN(1000000),    // Amount in lamports
  new BN(123456),     // Seeds info for PDA generation
  ContractOrderType.Call, // Order type (Call or Put)
  signedPriceProof,   // Cryptographically signed price proof
  serverPublicKey,    // Server's public key for verification
  true               // isWeb flag for browser compatibility
);

// Sign and send the transaction
const signature = await client.sendTransaction(transaction, []);
```

### Exercise Options

```typescript
const transaction = await client.exerciseOptionsWithPriceProof(
  serverPublicKey,
  optionsId,
  orderId,
  signedPriceProof,
  true // isWeb flag
);

const signature = await client.sendTransaction(transaction, []);
```

### Batch Operations

```typescript
// Execute multiple operations in a single transaction
const instructions = [];

// Add buy options instruction
const buyInstructions = await runBuyOptions(
  program,
  wallet,
  optionsId,
  orderPda,
  amount,
  seedsInfo,
  orderType,
  priceProof,
  serverPublicKey,
  true
);
instructions.push(...buyInstructions);

// Build and send batch transaction
const transaction = await client.buildTransaction(instructions);
const signature = await client.sendTransaction(transaction, []);
```

## 📊 Event Subscription

The SDK supports real-time event monitoring for various contract events:

```typescript
// Subscribe to order events
const program = client.getProgram();

program.addEventListener("OrderEvent", (event, slot) => {
  console.log("New order:", event);
  console.log("Slot:", slot);
});

// Subscribe to exercise events
program.addEventListener("ExerciseEventWithProof", (event, slot) => {
  console.log("Option exercised:", event);
  console.log("Proof:", event.proof);
});

// Subscribe to commission events
program.addEventListener("CommissionWithdrawn", (event, slot) => {
  console.log("Commission withdrawn:", event);
});
```

## 🏛️ Contract Architecture

### Core Components

- **Options Contract**: Main contract for binary options trading
- **System Config**: Global configuration and parameters
- **Order Management**: Individual order tracking and lifecycle
- **Commission System**: Referral and fee management
- **Oracle Integration**: Price feed validation and verification

### Account Types

- `Options`: Options contract configuration and parameters
- `OptionsOrder`: Individual order state and metadata
- `SystemConfig`: Global system configuration
- `UserCommission`: User commission tracking

### Supported Operations

- `buy_options`: Purchase binary options
- `exercise_options_with_price_proof`: Exercise options with price verification
- `commission`: Withdraw earned commissions
- `create_options`: Deploy new options contracts
- `update_options`: Modify options parameters
- `freeze_order`: Pause/unpause orders
- `withdraw_funds`: Administrative fund withdrawal

## 🔐 Security Features

- **Ed25519 Signature Verification**: All price proofs are cryptographically verified
- **PDA (Program Derived Address) Security**: Secure account derivation
- **Multi-signature Support**: Enhanced security for critical operations
- **Nonce Management**: Replay attack prevention
- **Oracle Validation**: Price feed integrity verification

## 🛠️ Utility Functions

### Price Proof Construction

```typescript
import { constructPriceSignatureMessage } from "@aimnorth/aimnorth-contract-sdk";

const message = constructPriceSignatureMessage(
  price,     // BigInt
  timestamp, // BigInt
  optionsId, // PublicKey
  orderPda   // PublicKey
);
```

### Account Derivation

```typescript
import { 
  getSystemConfigPda,
  getUserTokenAta,
  getVaultAta,
  getVaultAuthorityPda 
} from "@aimnorth/aimnorth-contract-sdk";

const [systemConfigPda] = getSystemConfigPda(programId);
const userAta = await getUserTokenAta(userPublicKey, mintAddress);
const vaultAta = await getVaultAta(mintAddress, programId);
```

## 📚 API Reference

### Client Methods

- `buyOptions()`: Purchase binary options
- `exerciseOptionsWithPriceProof()`: Exercise options with price verification
- `commission()`: Withdraw earned commissions
- `buildTransaction()`: Construct transaction from instructions
- `sendTransaction()`: Sign and broadcast transaction
- `getProgram()`: Access underlying Anchor program

### Types

- `Options`: Options contract configuration
- `OptionsOrder`: Order state and metadata
- `SignedPriceProof`: Cryptographically signed price data
- `SignedCommissionProof`: Commission withdrawal proof
- `SystemConfig`: Global system parameters

## 🌐 Supported Networks

- Solana Mainnet Beta
- Solana Devnet
- Solana Testnet
- Custom RPC endpoints

## 📖 Examples

Check out the `/examples` directory for comprehensive usage examples:

- Basic options trading
- Batch operations
- Event subscription
- Commission management
- Oracle integration

## 🤝 Contributing

We welcome contributions! Please see our [Contributing Guidelines](CONTRIBUTING.md) for details.

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🔗 Links
- [AimNorth](https://www.aimnorth.io)
- [Documentation](https://docs.aimnorth.io)
- [GitHub Repository](https://github.com/aimnorthio/aimnorth-sdk)
- [Discord Community](https://discord.gg/aimnorthio)

## ⚠️ Disclaimer

This SDK is for interacting with binary options contracts. Trading binary options involves significant risk and may not be suitable for all investors. Please ensure you understand the risks involved and consider seeking independent financial advice.

---

**Built with ❤️ by the AimNorth Team**
