import { BN, Program } from "@coral-xyz/anchor";
import { OptionsContract } from "../../idl/options_contract";
import { Ed25519Program, PublicKey, TransactionInstruction } from "@solana/web3.js";
import { SystemConfig, AnyWallet, SignedPriceProof } from "../../types";
import { ContractOrderType } from "@options-ts/types";
import { 
    getSystemConfigPda, 
    getUserTokenAta, 
    getVaultAta, 
    getVaultAuthorityPda
} from "../../accounts";
import { TOKEN_PROGRAM_ID } from "@solana/spl-token";
import { constructPriceSignatureMessageForWeb,constructPriceSignatureMessage     } from "../../util";


export const runBuyOptions = async (
    program: Program<OptionsContract>,
    wallet: AnyWallet   ,
    optionsId: PublicKey,
    orderPda:PublicKey,
    amount: BN,
    seedsInfo: BN,
    orderType:ContractOrderType,
    priceProof: SignedPriceProof,
    serverPublicKey: PublicKey,
    isWeb:boolean
) :Promise<TransactionInstruction[]>=> {
    const [systemConfigPda] = getSystemConfigPda(program.programId);
    const systemConfig: SystemConfig = await program.account.systemConfig.fetch(systemConfigPda);
    const settlementMint = systemConfig.settlementAsset;
    const userAta = await getUserTokenAta(wallet.publicKey, settlementMint);
    const feeAta = await getUserTokenAta(systemConfig.feeAccount, settlementMint);
    const vaultAta = await getVaultAta(settlementMint, program.programId);
    const [vaultAuthorityPda] = getVaultAuthorityPda(program.programId);
    const tokenProgram = TOKEN_PROGRAM_ID;

    const message = isWeb ? constructPriceSignatureMessageForWeb(
        BigInt(priceProof.price.toString()), 
        BigInt(priceProof.timestamp.toString()), 
        optionsId, 
        orderPda, 
    ) : constructPriceSignatureMessage(
        BigInt(priceProof.price.toString()), 
        BigInt(priceProof.timestamp.toString()), 
        optionsId, 
        orderPda, 
    );
    
    const ed25519Instruction = Ed25519Program.createInstructionWithPublicKey(
        {
            publicKey: serverPublicKey.toBytes(), 
            message: message, 
            signature: priceProof.signature
        }
    );

    const buyOptionsInstruction = await program.methods.buyOptions(amount, seedsInfo,orderType,priceProof).accounts({
        payer: wallet.publicKey,
        orderAccount: orderPda,
        optionsAccount: optionsId,
        userAta: userAta,
        vaultAta: vaultAta,
        feeAta: feeAta,
        vaultAuthority: vaultAuthorityPda,
        settlementMint: settlementMint,
        systemConfig: systemConfigPda,
        tokenProgram: tokenProgram,
    } as any).instruction();
    return [ed25519Instruction,buyOptionsInstruction];
}       