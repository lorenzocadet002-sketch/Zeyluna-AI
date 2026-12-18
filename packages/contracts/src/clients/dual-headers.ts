/**
 * Zeyluna bridge headers: new clients send `x-zeyluna-*`, older clients send
 * `x-rakazo-*`. Both forms are accepted on receipt; conflicting values are
 * rejected instead of silently choosing one.
 */
export function dualHeader(headers: Headers, suffix: string): string | null {
  const current = headers.get(`x-zeyluna-${suffix}`);
  const legacy = headers.get(`x-rakazo-${suffix}`);
  if (current !== null && legacy !== null && current !== legacy) {
    throw new Error(`Conflicting x-zeyluna-${suffix} and x-rakazo-${suffix} headers.`);
  }
  return current ?? legacy;
}

export function setDualHeader(headers: Headers, suffix: string, value: string): void {
  headers.set(`x-zeyluna-${suffix}`, value);
  headers.set(`x-rakazo-${suffix}`, value);
}
