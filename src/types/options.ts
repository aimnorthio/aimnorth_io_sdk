import { PublicKey } from "@solana/web3.js";
import { BN } from "@coral-xyz/anchor";
import { ContractOrderType, ContractProductType } from "@options-ts/types";



export interface Options {
  symbol: number[]; 
  productSymbol: number[];
  productType: ContractProductType;
  optionsId?: PublicKey;
  seedsInfo: BN;
  duration: BN;
  callPremiumRate: number;
  putPremiumRate: number;
  buyFeeRate: number;
  sellFeeRate: number;
  minOrderAmount: BN;
  maxOrderAmount: BN;
  oracleAccount: PublicKey;
  feedId: number[]; 
  isActive: boolean;
  createdAt: BN;
  earlyCloseTime: BN;
}


export interface OptionsOrder {
  optionsId: PublicKey;
  seedsInfo: BN;
  userWallet: PublicKey;
  userWallet: PublicKey;
  orderId: PublicKey;
  orderPrice: BN;
  orderAmount: BN;
  orderType: ContractOrderType;
  strikePrice: BN;
  strikePriceTime: BN;
  premiumRate: BN;
  createdAt: BN;
  exerciseTimeEstimate: BN;
  exerciseTime: BN;
  earlyCloseTime: BN;
  isExercise: boolean;
  isProfit: boolean;
  profitAmount: BN;
  frozen: boolean;
} 