import { PublicKey } from "@solana/web3.js";


export interface AnyWallet {
    publicKey: PublicKey;
    signTransaction?: (tx: any) => Promise<any>;
    signAllTransactions?: (txs: any[]) => Promise<any[]>;
}