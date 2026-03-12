import { sha256 } from "../hash/sha256.mjs";

/**
 * Render canonical JSONL
 *
 * Rules:
 * - UTF-8 string
 * - LF only
 * - No trailing newline
 * - Exactly N lines for N events
 */

export function renderJsonl(records) {
  if (!Array.isArray(records)) {
    throw new TypeError("renderJsonl: array required");
  }

  const lines = records.map((r) =>
    JSON.stringify({
      timestamp_utc: r.timestamp_utc,
      stream_id: r.stream_id,
      event_type: r.event_type,
      actor: r.actor,
      object: r.object,
      notes: r.notes,
      row_index: r.row_index,
    })
  );

  return lines.join("\n"); // no trailing newline
}

export function buildBundle(records) {
  const eventsJsonl = renderJsonl(records);
  const artifact_hash = sha256(eventsJsonl);

  const manifest = {
    artifact_core_version: "1.0.0",
    event_count: records.length,
    artifact_hash,
  };

  const verifyReport = {
    status: "deterministic",
    event_count: records.length,
    artifact_hash,
  };

  return {
    manifest,
    eventsJsonl,
    verifyReport,
  };
}