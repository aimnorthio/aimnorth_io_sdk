import { PublicKey } from "@solana/web3.js";
import { PROGRAM_CONSTANTS } from "../../types/common";
import { BN } from "@coral-xyz/anchor";

export const getOptionsAccountPdaFromArray = (
    programId: PublicKey,
    symbolSeeds: number[],
    otherSeedsInfo: BN,
): [PublicKey, number] => {
    const seedsBuffer = Uint8Array.from(symbolSeeds);
    
    const bnBuffer = new Uint8Array(8);
    const bnView = new DataView(bnBuffer.buffer);
    bnView.setBigUint64(0, BigInt(otherSeedsInfo.toString()), true);
    
    return PublicKey.findProgramAddressSync(
        [
            seedsBuffer,
            bnBuffer,
            new TextEncoder().encode(PROGRAM_CONSTANTS.SEEDS.OPTIONS_ACCOUNT)
        ],
        programId
    );
}