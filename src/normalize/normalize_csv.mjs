/**
 * Deterministic ordering layer.
 *
 * Input:
 *   Array of validated records from csv_contract
 *
 * Output:
 *   Deterministically ordered array
 *
 * Rules:
 *   - Stable comparator
 *   - Explicit timestamp comparison
 *   - Original row_index used only as tie-breaker
 *   - Canonical row_index reassigned after sort
 */

export function sortRecordsDeterministically(records) {
  if (!Array.isArray(records)) {
    throw new TypeError("sortRecordsDeterministically: array required");
  }

  // clone to avoid mutation
  const copy = [...records];

  // Sort using original row_index as stable secondary key
  copy.sort((a, b) => {
    // Compare timestamp strings (already canonical UTC format)
    if (a.timestamp_utc < b.timestamp_utc) return -1;
    if (a.timestamp_utc > b.timestamp_utc) return 1;

    // Secondary key: original row_index
    if (a.row_index < b.row_index) return -1;
    if (a.row_index > b.row_index) return 1;

    return 0;
  });

  // Reassign canonical row_index after sort
  return copy.map((r, idx) => ({
    ...r,
    row_index: idx,
  }));
}