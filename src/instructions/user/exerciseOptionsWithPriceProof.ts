import { Program } from "@coral-xyz/anchor";
import { Ed25519Program, PublicKey, TransactionInstruction } from "@solana/web3.js";
import { OptionsContract } from "../../idl/options_contract";
import { getOptionsAccountPdaFromArray, getSystemConfigPda, getUserTokenAta, getVaultAta, getVaultAuthorityPda } from "../../accounts";
import { AnyWallet, Options, SignedPriceProof, SystemConfig } from "../../types";
import { TOKEN_PROGRAM_ID } from "@solana/spl-token";
import { constructPriceSignatureMessage, constructPriceSignatureMessageForWeb } from "../../util";

export const runExerciseOptionsWithPriceProof = async (
    program: Program<OptionsContract>,
    wallet: AnyWallet,
    serverPublicKey: PublicKey,
    optionsId: PublicKey,
    orderId: PublicKey,
    priceProof: SignedPriceProof,
    isWeb: boolean,
) :Promise<TransactionInstruction[]>=> {
    const [systemConfigPda] = getSystemConfigPda(program.programId);
    const systemConfig: SystemConfig = await program.account.systemConfig.fetch(systemConfigPda);
    const options: Options = await program.account.options.fetch(optionsId);
    const [optionsAccountPda] = getOptionsAccountPdaFromArray(program.programId, options.symbol,options.seedsInfo);
    const oracleAccount = options.oracleAccount;
    const settlementMint = systemConfig.settlementAsset;
    const userAta = await getUserTokenAta(wallet.publicKey, settlementMint);
    const vaultAta = await getVaultAta(settlementMint, program.programId);
    const feeAta = await getUserTokenAta(systemConfig.feeAccount, settlementMint);
    const [vaultAuthorityPda] = getVaultAuthorityPda(program.programId);
    const tokenProgram = TOKEN_PROGRAM_ID;

    const message = isWeb ? constructPriceSignatureMessageForWeb(
        BigInt(priceProof.price.toString()), 
        BigInt(priceProof.timestamp.toString()), 
        optionsId, 
        orderId, 
    ) : constructPriceSignatureMessage(
        BigInt(priceProof.price.toString()), 
        BigInt(priceProof.timestamp.toString()), 
        optionsId, 
        orderId, 
    );
    
    const ed25519Instruction = Ed25519Program.createInstructionWithPublicKey(
        {
            publicKey: serverPublicKey.toBytes(), 
            message: message, 
            signature: priceProof.signature
        }
    );

    const exerciseInstruction = await program.methods.exerciseOptionsWithPriceProof(priceProof).accounts({
        payer: wallet.publicKey,
        optionsAccount: optionsAccountPda,
        orderAccount: orderId,
        userAta: userAta,
        vaultAta: vaultAta,
        feeAta: feeAta,
        vaultAuthority: vaultAuthorityPda,
        settlementMint: settlementMint,
        systemConfig: systemConfigPda,
        tokenProgram: tokenProgram,
    } as any).instruction();

    return [ed25519Instruction, exerciseInstruction];
}