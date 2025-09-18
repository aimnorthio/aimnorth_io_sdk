import { Program } from "@coral-xyz/anchor";
import { OptionsContract } from "../../idl/options_contract";
import { TransactionInstruction,Ed25519Program, PublicKey } from "@solana/web3.js";
import { AnyWallet, SignedCommissionProof, SystemConfig } from "../../types";
import { 
    getSystemConfigPda, 
    getUserCommissionPda, 
    getUserTokenAta, 
    getVaultAta, 
    getVaultAuthorityPda 
} from "../../accounts";
import { TOKEN_PROGRAM_ID } from "@solana/spl-token";
import { constructCollectionSignatureMessage, constructCollectionSignatureMessageForWeb } from "../../util";

export const runCommission = async (
    program: Program<OptionsContract>,
    wallet: AnyWallet,
    serverPublicKey: PublicKey,
    commissionProof: SignedCommissionProof,
    isWeb: boolean,
) :Promise<TransactionInstruction[]>=> {
    const [systemConfigPda] = getSystemConfigPda(program.programId);
    const systemConfig: SystemConfig = await program.account.systemConfig.fetch(systemConfigPda);
    const settlementMint = systemConfig.settlementAsset;
    const userAta = await getUserTokenAta(wallet.publicKey, settlementMint);
    const vaultAta = await getVaultAta(settlementMint, program.programId);
    const [vaultAuthorityPda] = getVaultAuthorityPda(program.programId);
    const tokenProgram = TOKEN_PROGRAM_ID;
    const [userCommissionPda] = getUserCommissionPda(program.programId, wallet.publicKey);

    const message = isWeb ? constructCollectionSignatureMessageForWeb(
        wallet.publicKey, 
        commissionProof.requestId, 
        BigInt(commissionProof.commissionAmount.toString()), 
        BigInt(commissionProof.timestamp.toString()), 
        BigInt(commissionProof.nonce.toString()), 
    ) : constructCollectionSignatureMessage(
        wallet.publicKey, 
        commissionProof.requestId, 
        BigInt(commissionProof.commissionAmount.toString()), 
        BigInt(commissionProof.timestamp.toString()), 
        BigInt(commissionProof.nonce.toString()), 
    );
    
    const ed25519Instruction = Ed25519Program.createInstructionWithPublicKey(
        {
            publicKey: serverPublicKey.toBytes(), 
            message: message, 
            signature: commissionProof.signature
        }
    );

    const commissionIx =  await program.methods.commission(commissionProof).accounts({
        payer: wallet.publicKey,
        userCommission: userCommissionPda,
        systemConfig: systemConfigPda,
        userAta: userAta,
        vaultAta: vaultAta,
        vaultAuthority: vaultAuthorityPda,
        settlementMint: settlementMint,
        tokenProgram: tokenProgram,
    } as any).instruction();

    return [ed25519Instruction,commissionIx];
}

