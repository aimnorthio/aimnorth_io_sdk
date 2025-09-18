import { PublicKey } from "@solana/web3.js";
import { PROGRAM_CONSTANTS } from "../../types/common";

export const getVaultAuthorityPda = (
    programId: PublicKey,
): [PublicKey, number] => {
    return PublicKey.findProgramAddressSync(
        [new TextEncoder().encode(PROGRAM_CONSTANTS.SEEDS.VAULT_AUTHORITY)], 
        programId
    );
}