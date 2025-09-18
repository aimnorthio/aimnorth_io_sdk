import { PublicKey } from "@solana/web3.js";
import { BN } from "@coral-xyz/anchor";




export type VerificationLevel = 
  | { partial: { numSignatures: number } }
  | "full";


export type Bytes32 = Uint8Array;


export type Signature = Uint8Array; 




export const PROGRAM_CONSTANTS = {

  SEEDS: {
    ORDER: "order",
    VAULT_AUTHORITY: "vault_authority", 
    SYSTEM_CONFIG: "system_config",
    OPTIONS_ACCOUNT: "options",
    USER_COMMISSION: "user_commission",
  },


  PROGRAMS: {
    SYSTEM: "11111111111111111111111111111111",
    ASSOCIATED_TOKEN: "ATokenGPvbdGVxr1b2hvZbsiqW5xWH25efTNsLJA8knL",
    INSTRUCTIONS_SYSVAR: "Sysvar1nstructions1111111111111111111111111",
  }
} as const; 




export type ToBN<T> = T extends bigint ? BN : T extends object ? { [K in keyof T]: ToBN<T[K]> } : T;


export type FromBN<T> = T extends BN ? bigint : T extends object ? { [K in keyof T]: FromBN<T[K]> } : T;


export interface AnchorAccount<T> {
  publicKey: PublicKey;
  account: T;
}
