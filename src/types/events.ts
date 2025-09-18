import { PublicKey } from "@solana/web3.js";
import { Options, OptionsOrder } from "./options";
import { BN } from "@coral-xyz/anchor";

export interface OptionsEvent {
  options: Options;
}

export interface OrderEvent {
  order: OptionsOrder;
}

export interface ExerciseEvent {
  order: OptionsOrder;
}

export interface SystemInitialized {
  managerAddress: PublicKey;
  timestamp: BN;
} 