import { PublicKey } from "@solana/web3.js";
import { PROGRAM_CONSTANTS } from "../../types/common";
import { BN } from "@coral-xyz/anchor";

export const getOrderAccountPda = (
    programId: PublicKey,
    payer: PublicKey,
    optionsId: PublicKey,
    seedsInfo: BN,
): [PublicKey, number] => {
    const bnBuffer = new Uint8Array(8);
    const bnView = new DataView(bnBuffer.buffer);
    bnView.setBigUint64(0, BigInt(seedsInfo.toString()), true);
    
    return PublicKey.findProgramAddressSync(
        [
            new TextEncoder().encode(PROGRAM_CONSTANTS.SEEDS.ORDER),
            payer.toBuffer(),
            optionsId.toBuffer(),
            bnBuffer
        ],
        programId
    );
}