import { AnchorProvider, BN, Program, Provider, web3 } from "@coral-xyz/anchor";
import { OptionsContract as OptionsContractIdl } from "../idl/options_contract";
import { PublicKey, Transaction, TransactionInstruction } from "@solana/web3.js";
import { SignedPriceProof, Options, IOptionsContractClient ,SystemConfig, SignedCommissionProof, AnyWallet} from "../types";
import { ContractOrderType } from "@options-ts/types";

import { 
    runBuyOptions, 
    runExerciseOptionsWithPriceProof, 
    runCloseUserOptionsOrderPda, 
} from "../instructions";
import { options_contract_idl, OptionsContractType } from "../idl";


export class OptionsContractClient implements IOptionsContractClient{
    private readonly program: Program<OptionsContractIdl>;
    private readonly provider: Provider;
    private readonly wallet: AnyWallet;
    private readonly payer: web3.Keypair | null;

    constructor(
        provider: AnchorProvider,
        wallet: AnyWallet,
        payer: web3.Keypair | null = null,
    ) {
        this.program = new Program<OptionsContractType>(options_contract_idl, provider);
        this.provider = provider;
        this.wallet = wallet;
        this.payer = payer;
    }

    async buyOptions(
        optionsId: PublicKey, 
        orderPda: PublicKey,
        amount: BN, 
        seedsInfo: BN, 
        orderType: ContractOrderType, 
        priceProof: SignedPriceProof, 
        serverPublicKey: PublicKey,
        isWeb: boolean = false
    ): Promise<Transaction> {
        const instructions = await runBuyOptions(
            this.program, 
            this.wallet, 
            optionsId, 
            orderPda,
            amount, 
            seedsInfo, 
            orderType, 
            priceProof, 
            serverPublicKey,
            isWeb
        );
        return this.buildTransaction(instructions);
    }

    async exerciseOptionsWithPriceProof(
        serverPublicKey: PublicKey, 
        optionsId: PublicKey, 
        orderId: PublicKey, 
        signedPriceProof: SignedPriceProof, 
        isWeb: boolean = false
    ): Promise<Transaction> {
        const instructionsList = await runExerciseOptionsWithPriceProof(this.program, this.wallet, serverPublicKey, optionsId, orderId, signedPriceProof, isWeb);
        const closePdaInstructions = await runCloseUserOptionsOrderPda(this.program, this.wallet, orderId);
        instructionsList.push(closePdaInstructions);
        return this.buildTransaction(instructionsList);
    }

    async buildTransaction(instructions: TransactionInstruction[]): Promise<Transaction> {
        const transaction = new web3.Transaction().add(...instructions);
        transaction.feePayer = this.wallet.publicKey;
        return transaction;
    }

    async sendTransaction(transaction: web3.Transaction, keypairs: web3.Keypair[]): Promise<web3.TransactionSignature> {
        let signers: web3.Keypair[];
        
        if (keypairs.length > 0) {
            signers = [...keypairs];
        } else if (this.payer) {
            signers = [this.payer];
        } else {
            throw new Error('signTransaction error');
        }

        const { blockhash, lastValidBlockHeight } = await this.provider.connection.getLatestBlockhash();
        transaction.recentBlockhash = blockhash;
        transaction.lastValidBlockHeight = lastValidBlockHeight;

        const tx = await web3.sendAndConfirmTransaction(
            this.provider.connection,
            transaction,
            signers,
        )
        return tx;
    }

    async signServerTransaction(transaction: web3.Transaction): Promise<web3.Transaction> {
        if (!this.wallet.signTransaction) {
            throw new Error('wallet does not support signing transactions');
        }
        
        const { blockhash } = await this.provider.connection.getLatestBlockhash();
        transaction.recentBlockhash = blockhash;
        
        return await this.wallet.signTransaction(transaction);
    }

    async sendSignedTransaction(signedTransaction: web3.Transaction): Promise<web3.TransactionSignature> {
        const tx = await this.provider.connection.sendRawTransaction(
            signedTransaction.serialize(),
            {
                skipPreflight: false,
                preflightCommitment: this.provider.connection.commitment,
            }
        );
        
        const confirmation = await this.provider.connection.confirmTransaction({
            signature: tx,
            blockhash: signedTransaction.recentBlockhash!,
            lastValidBlockHeight: signedTransaction.lastValidBlockHeight!,
        });
        
        if (confirmation.value.err) {
            throw new Error(`transaction failed: ${confirmation.value.err}`);
        }
        
        return tx;
    }

    getProgram(): Program<OptionsContractIdl> {
        return this.program;
    }
}   


export const createServerOptionsContractClient = (
    provider: AnchorProvider,
    wallet: AnyWallet,
    payer: web3.Keypair | null = null,
) => new OptionsContractClient(provider, wallet, payer);

export const createBrowserOptionsContractClient = (
    provider: AnchorProvider,
    wallet: AnyWallet,
) => new OptionsContractClient(provider, wallet, null);