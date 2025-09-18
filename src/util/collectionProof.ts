declare const window: any;

import { web3 } from "@coral-xyz/anchor";
import { PublicKey } from "@solana/web3.js";
import * as ed25519 from "@noble/ed25519";
import { generateProof } from "./Proof";

if (typeof window === "undefined") {
  const { createHash } = require("crypto");
  ed25519.etc.sha512Sync = (...m: Uint8Array[]) => {
    const hash = createHash("sha512");
    for (const msg of m) {
      hash.update(msg);
    }
    return new Uint8Array(hash.digest());
  };
}

export const constructCollectionSignatureMessage = (
  userWallet: PublicKey,
  requestId: number[],
  commissionAmount: bigint,
  timestamp: bigint,
  nonce: bigint
): Uint8Array => {
  const message = new Uint8Array(32 + 36 + 8 + 8 + 8); // Total 92 bytes
  let offset = 0;

  message.set(userWallet.toBuffer(), offset);
  offset += 32;

  message.set(requestId, offset);
  offset += 36;

  const commissionView = new DataView(message.buffer, offset, 8);
  commissionView.setBigUint64(0, commissionAmount, true);
  offset += 8;

  const timestampView = new DataView(message.buffer, offset, 8);
  timestampView.setBigUint64(0, timestamp, true);
  offset += 8;

  const nonceView = new DataView(message.buffer, offset, 8);
  nonceView.setBigUint64(0, nonce, true);

  return message;
};

export const constructCollectionSignatureMessageForWeb = (
  userWallet: PublicKey,
  requestId: number[],
  commissionAmount: bigint,
  timestamp: bigint,
  nonce: bigint
): Uint8Array => {
  const arrayBuffer = new ArrayBuffer(92);
  const view = new DataView(arrayBuffer);
  let offset = 0;

  // userWallet
  new Uint8Array(arrayBuffer, offset, 32).set(userWallet.toBuffer());
  offset += 32;

  // requestId
  new Uint8Array(arrayBuffer, offset, 36).set(requestId);
  offset += 36;

  // commissionAmount
  view.setBigUint64(offset, commissionAmount, true);
  offset += 8;

  // timestamp
  view.setBigUint64(offset, timestamp, true);
  offset += 8;

  // nonce
  view.setBigUint64(offset, nonce, true);

  return new Uint8Array(arrayBuffer);
};

export const generateCollectionProof = (
  userWallet: PublicKey,
  requestId: number[],
  commissionAmount: bigint,
  timestamp: bigint,
  nonce: bigint,
  keypair: web3.Keypair
): string => {
  const message = constructCollectionSignatureMessage(
    userWallet,
    requestId,
    commissionAmount,
    timestamp,
    nonce
  );
  return generateProof(keypair, message);
};

export const generateCollectionProofFromKeyFile = async (
  userWallet: PublicKey,
  requestId: number[],
  commissionAmount: bigint,
  timestamp: bigint,
  nonce: bigint,
  privateKeyPath: string
): Promise<string> => {
  if (typeof window !== "undefined") {
    throw new Error(
      "generateCollectionProofFromKeyFile "
    );
  }

  const fs = await import("fs");
  const { promisify } = await import("util");
  const readFile = promisify(fs.readFile);

  try {
    const privateKeyContent = await readFile(privateKeyPath, "utf8");
    const privateKey: number[] = JSON.parse(privateKeyContent);

    if (!Array.isArray(privateKey) || privateKey.length !== 64) {
      throw new Error("privateKey length is not correct, should be 64 bytes");
    }

    const keypair = web3.Keypair.fromSecretKey(new Uint8Array(privateKey));
    const message = constructCollectionSignatureMessage(
      userWallet,
      requestId,
      commissionAmount,
      timestamp,
      nonce
    );
    return generateProof(keypair, message);
  } catch (error) {
    throw new Error(`generateCollectionProofFromKeyFile failed: ${error}`);
  }
};
