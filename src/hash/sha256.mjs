/*
Prima Veritas Artifact Engine
Module: SHA-256 Hashing

Description:
Computes the deterministic artifact verification hash.

Responsibilities:
• generate SHA-256 digest from canonical events.jsonl
• enforce UTF-8 byte input
• return lowercase hexadecimal hash

Deterministic Guarantees:
• no salting
• no randomness
• no implicit encoding
• identical input produces identical hash

Artifact Core Version: 1.0.0
*/

import { createHash } from "crypto";
export function sha256(input) {
  if (typeof input !== "string") {
    throw new TypeError("sha256: input must be a string");
  }

  return createHash("sha256")
    .update(Buffer.from(input, "utf8"))
    .digest("hex");
}