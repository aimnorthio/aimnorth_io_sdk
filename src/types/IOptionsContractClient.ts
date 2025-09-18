import { BN, Program, web3 } from "@coral-xyz/anchor";
import { PublicKey, Signer, TransactionInstruction, VersionedTransaction } from "@solana/web3.js";
import { SystemConfig } from "./system";
import { Options } from "./options";
import { ContractOrderType } from "@options-ts/types";
import { SignedPriceProof } from "./price";
import { OptionsContract as OptionsContractIdl } from "../idl/options_contract";
import { SignedCommissionProof } from "./commission";

export interface IOptionsContractClient {
    initialize(systemConfig: SystemConfig): Promise<web3.Transaction>

    buyOptions(optionsId: PublicKey, orderPda: PublicKey, amount: BN, seedsInfo: BN, orderType: ContractOrderType, priceProof: SignedPriceProof, serverPublicKey: PublicKey,isWeb?: boolean): Promise<web3.Transaction>

    exerciseOptionsWithPriceProof(serverPublicKey: PublicKey, optionsId: PublicKey, orderId: PublicKey, signedPriceProof: SignedPriceProof,isWeb?: boolean): Promise<web3.Transaction>
    
    commission(serverPublicKey: PublicKey,commissionProof: SignedCommissionProof,isWeb?: boolean): Promise<web3.Transaction>

    sendTransaction(transaction: web3.Transaction, keypairs: web3.Keypair[]): Promise<web3.TransactionSignature>  

    buildTransaction(instructions: TransactionInstruction[]): Promise<web3.Transaction>
    
    getProgram(): Program<OptionsContractIdl>
}