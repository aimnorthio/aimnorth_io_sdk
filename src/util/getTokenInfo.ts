import { Connection, PublicKey } from "@solana/web3.js";
import { getMint, Mint } from "@solana/spl-token";

export const getTokenInfo = async (
    connection: Connection,
    mintAddress: PublicKey
): Promise<Mint> => {
    const mintInfo = await getMint(connection, mintAddress);
    return mintInfo;
}
