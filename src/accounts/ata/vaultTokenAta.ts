import { PublicKey } from "@solana/web3.js";
import { getAssociatedTokenAddress } from "@solana/spl-token";
import { getVaultAuthorityPda } from "../pda/vaultAuthorityPda";

export const getVaultAta = async (
    mint: PublicKey,
    programId: PublicKey,
): Promise<PublicKey> => {
    const [vaultAuthority] = getVaultAuthorityPda(programId);
    return await getAssociatedTokenAddress(
        mint,
        vaultAuthority,
        true 
    );
}