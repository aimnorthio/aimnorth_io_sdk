import { PublicKey } from "@solana/web3.js";
import { PROGRAM_CONSTANTS } from "../../types/common";

export const getSystemConfigPda = (
    programId: PublicKey,
): [PublicKey, number] => {
    return PublicKey.findProgramAddressSync(
        [new TextEncoder().encode(PROGRAM_CONSTANTS.SEEDS.SYSTEM_CONFIG)], 
        programId
    );
}