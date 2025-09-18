import { web3 } from "@coral-xyz/anchor";
import * as ed25519 from "@noble/ed25519";

export const generateProof = (
    serverKeypair: web3.Keypair,
    message: Uint8Array
): string => {
    try {
        const privateKey = serverKeypair.secretKey.slice(0, 32);
        const signature = ed25519.sign(message, privateKey);
        
        return Array.from(signature)
            .map(b => b.toString(16).padStart(2, '0'))
            .join('');
    } catch (error) {
        throw new Error(`${error}`);
    }
};
