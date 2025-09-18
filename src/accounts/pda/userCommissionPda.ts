import { PublicKey } from "@solana/web3.js";
import { PROGRAM_CONSTANTS } from "../../types/common";

export const getUserCommissionPda = (programId: PublicKey, payer: PublicKey): [PublicKey, number] => {
    return PublicKey.findProgramAddressSync(
        [
            new TextEncoder().encode(PROGRAM_CONSTANTS.SEEDS.USER_COMMISSION), 
            payer.toBuffer()
        ], 
        programId
    );
}