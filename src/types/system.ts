import { PublicKey } from "@solana/web3.js";
import { BN } from "@coral-xyz/anchor";

export interface SystemConfig {
  initialize: boolean;
  managerAddress: PublicKey;
  feeAccount: PublicKey;
  priceServerPubkey: PublicKey;
  settlementAsset: PublicKey;
  settlementAssetDecimals: BN;
  pause: boolean;
} 