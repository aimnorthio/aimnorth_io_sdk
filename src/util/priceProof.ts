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


export const constructPriceSignatureMessage = (
  price: bigint,
  timestamp: bigint,
  optionsAccount: PublicKey,
  orderAccount: PublicKey
): Uint8Array => {
  const message = new Uint8Array(8 + 8 + 32 + 32);
  let offset = 0;

  const priceView = new DataView(message.buffer, offset, 8);
  priceView.setBigUint64(0, price, true);
  offset += 8;

  const timestampView = new DataView(message.buffer, offset, 8);
  timestampView.setBigUint64(0, timestamp, true);
  offset += 8;

  message.set(optionsAccount.toBuffer(), offset);
  offset += 32;

  message.set(orderAccount.toBuffer(), offset);

  return message;
};

export const constructPriceSignatureMessageForWeb = (
  price: bigint,
  timestamp: bigint,
  optionsAccount: PublicKey,
  orderAccount: PublicKey
): Uint8Array => {
  const arrayBuffer = new ArrayBuffer(80);
  const view = new DataView(arrayBuffer);
  let offset = 0;

  view.setBigUint64(offset, price, true);
  offset += 8;

  view.setBigUint64(offset, timestamp, true);
  offset += 8;

  new Uint8Array(arrayBuffer, offset, 32).set(optionsAccount.toBuffer());
  offset += 32;

  new Uint8Array(arrayBuffer, offset, 32).set(orderAccount.toBuffer());

  return new Uint8Array(arrayBuffer);
};

export const generatePriceProof = (
  price: bigint,
  timestamp: bigint,
  optionsAccount: PublicKey,
  orderAccount: PublicKey,
  keypair: web3.Keypair
): string => {
  const message = constructPriceSignatureMessage(
    price,
    timestamp,
    optionsAccount,
    orderAccount
  );
  return generateProof(keypair, message);
};


export const generatePriceProofFromKeyFile = async (
  price: bigint,
  timestamp: bigint,
  optionsAccount: PublicKey,
  orderAccount: PublicKey,
  privateKeyPath: string
): Promise<string> => {
  if (typeof window !== "undefined") {
    throw new Error(
      "generatePriceProofFromKeyFile "
    );
    return "";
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
    const message = constructPriceSignatureMessage(
      price,
      timestamp,
      optionsAccount,
      orderAccount
    );
    return generateProof(keypair, message);
  } catch (error) {
    throw new Error(`generatePriceProofFromKeyFile failed: ${error}`);
  }
};
