import { PublicKey } from "@solana/web3.js";
import { Bytes32, Signature } from "./common";
import { BN } from "@coral-xyz/anchor";


export interface PriceFeedMessage {
  feedId: Bytes32;
  price: BN;
  conf: BN;
  exponent: number;
  publishTime: BN;
  prevPublishTime: BN;
  emaPrice: BN;
  emaConf: BN;
}



export interface SignedPriceProof {
  price: BN;
  timestamp: BN;
  optionsAccount: PublicKey;
  orderAccount: PublicKey;
  signature: Signature;
} 
