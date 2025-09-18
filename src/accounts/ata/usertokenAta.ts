import { PublicKey } from "@solana/web3.js";
import { getAssociatedTokenAddress } from "@solana/spl-token";

export const getUserTokenAta = async (
    user: PublicKey,
    mint: PublicKey,
): Promise<PublicKey> => {
    return await getAssociatedTokenAddress(
        mint,
        user,
    );
}
