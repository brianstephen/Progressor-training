export const DEFAULT_TAG = "Low 22mm";

export function normalizeRecord(record, defaultTag = DEFAULT_TAG) {
  if (record.g == null) {
    const match = /\((.*)\)$/.exec(record.t || "");
    record.g = match ? match[1] : "";
  }
  if (!record.g) record.g = defaultTag;
  return record;
}

export function recordKey(record) {
  return record.d + record.h + record.m + record.g;
}

export function dedupeRecords(records) {
  const seen = {};
  const result = [];
  let removed = 0;
  for (const record of records) {
    normalizeRecord(record);
    const key = recordKey(record);
    if (seen[key]) {
      removed++;
    } else {
      seen[key] = 1;
      result.push(record);
    }
  }
  return { records: result, removed };
}

export function mergeRecords(history, incoming) {
  const seen = {};
  let imported = 0;
  for (const record of history) seen[recordKey(normalizeRecord(record))] = 1;
  for (const record of incoming) {
    if (!record || !record.d) continue;
    normalizeRecord(record);
    const key = recordKey(record);
    if (!seen[key]) {
      seen[key] = 1;
      history.push(record);
      imported++;
    }
  }
  history.sort((a, b) => a.d < b.d ? -1 : a.d > b.d ? 1 : 0);
  return imported;
}

export function mean(records) {
  return records.length
    ? records.reduce((sum, record) => sum + record.kg, 0) / records.length
    : 0;
}

export function maxKg(records) {
  return records.reduce((maximum, record) => Math.max(maximum, record.kg), 0);
}

export function gap(left, right) {
  if (left && typeof left === "object") {
    right = left.R;
    left = left.L;
  }
  if (left > 0 && right > 0) return (right - left) / Math.max(left, right) * 100;
  return null;
}

export function csvRow(line) {
  const output = [];
  let cell = "";
  let quoted = false;
  for (let i = 0; i < line.length; i++) {
    const char = line[i];
    if (quoted) {
      if (char === '"') {
        if (line[i + 1] === '"') {
          cell += '"';
          i++;
        } else {
          quoted = false;
        }
      } else {
        cell += char;
      }
    } else if (char === '"') {
      quoted = true;
    } else if (char === ",") {
      output.push(cell);
      cell = "";
    } else {
      cell += char;
    }
  }
  output.push(cell);
  return output;
}
