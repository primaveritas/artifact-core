import { parseCsvStrict } from "./contracts/csv_contract.mjs";
import { sortRecordsDeterministically } from "./normalize/normalize_csv.mjs";
import { buildBundle } from "./bundle/build_bundle.mjs";

export function generateArtifact(csvText) {
  const parsed = parseCsvStrict(csvText);
  const sorted = sortRecordsDeterministically(parsed);
  return buildBundle(sorted);
}