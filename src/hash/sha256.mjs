import { createHash } from "crypto";

/**
 * Deterministic SHA-256 hash.
 *
 * Input:
 *   Exact UTF-8 string (already canonicalized).
 *
 * Output:
 *   Lowercase hexadecimal string.
 *
 * Rules:
 *   - No salting
 *   - No randomness
 *   - No mutation
 *   - No implicit encoding assumptions
 */
export function sha256(input) {
  if (typeof input !== "string") {
    throw new TypeError("sha256: input must be a string");
  }

  return createHash("sha256")
    .update(Buffer.from(input, "utf8"))
    .digest("hex");
}