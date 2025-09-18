import { BN } from "@coral-xyz/anchor";
import { PublicKey } from "@solana/web3.js";
import { Signature } from "./common";

export interface SignedCommissionProof {
    userWallet: PublicKey;
    requestId: number[];
    commissionAmount: BN;
    timestamp: BN;
    nonce: BN;
    signature: Signature;
}