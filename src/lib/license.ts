// Offline Device-Locked HMAC-SHA256 License Verification (Compatible with SOHAN-IT SK2-HMAC Keygen)

const SIGNING_SECRET = 'SOHAN-IT::PHARMACARE-PRO::2026::KEY-SIGN';
const DEVICE_ID_KEY = 'pc_device_mid';
const LICENSE_KEY_STORAGE = 'pc_license_key';
const TRIAL_STORAGE_KEY = 'pc_trial_record';

export interface LicensePayload {
  kid?: string;
  mid: string;
  shop: string;
  exp: string; // 'LIFETIME' or 'YYYY-MM-DD'
  maxUsers?: number | 'UNLIMITED';
  issuedAt?: string;
  isTrial?: boolean;
}

export interface LicenseStatus {
  valid: boolean;
  expired: boolean;
  isTrial: boolean;
  trialUsed: boolean;
  deviceId: string;
  reason: string;
  info: LicensePayload | null;
  daysLeft: number | null;
}

const K256 = new Uint32Array([
  0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
  0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
  0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
  0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
  0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
  0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
  0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
  0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2,
]);

function utf8Bytes(str: string): Uint8Array {
  return new TextEncoder().encode(str);
}

function bytesToB64(bytes: Uint8Array): string {
  let bin = '';
  for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
  return btoa(bin);
}

function utf8ToB64(str: string): string {
  return bytesToB64(utf8Bytes(str));
}

function b64ToUtf8(b64: string): string {
  const bin = atob(b64);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return new TextDecoder().decode(bytes);
}

function sha256Bytes(msgBytes: Uint8Array): Uint8Array {
  const l = msgBytes.length;
  const bitLenHi = Math.floor((l * 8) / 0x100000000);
  const bitLenLo = (l * 8) >>> 0;
  const padLen = (l + 9 + 63) & ~63;
  const padded = new Uint8Array(padLen);
  padded.set(msgBytes);
  padded[l] = 0x80;
  const dv = new DataView(padded.buffer);
  dv.setUint32(padLen - 8, bitLenHi, false);
  dv.setUint32(padLen - 4, bitLenLo, false);

  const H = new Uint32Array([
    0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a,
    0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19,
  ]);
  const W = new Uint32Array(64);
  const rotr = (x: number, n: number) => (x >>> n) | (x << (32 - n));

  for (let off = 0; off < padLen; off += 64) {
    for (let i = 0; i < 16; i++) W[i] = dv.getUint32(off + i * 4, false);
    for (let i = 16; i < 64; i++) {
      const s0 = rotr(W[i - 15], 7) ^ rotr(W[i - 15], 18) ^ (W[i - 15] >>> 3);
      const s1 = rotr(W[i - 2], 17) ^ rotr(W[i - 2], 19) ^ (W[i - 2] >>> 10);
      W[i] = (W[i - 16] + s0 + W[i - 7] + s1) >>> 0;
    }
    let a = H[0], b = H[1], c = H[2], d = H[3], e = H[4], f = H[5], g = H[6], h = H[7];
    for (let i = 0; i < 64; i++) {
      const S1 = rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25);
      const ch = (e & f) ^ (~e & g);
      const temp1 = (h + S1 + ch + K256[i] + W[i]) >>> 0;
      const S0 = rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22);
      const maj = (a & b) ^ (a & c) ^ (b & c);
      const temp2 = (S0 + maj) >>> 0;
      h = g; g = f; f = e; e = (d + temp1) >>> 0;
      d = c; c = b; b = a; a = (temp1 + temp2) >>> 0;
    }
    H[0] = (H[0] + a) >>> 0; H[1] = (H[1] + b) >>> 0; H[2] = (H[2] + c) >>> 0; H[3] = (H[3] + d) >>> 0;
    H[4] = (H[4] + e) >>> 0; H[5] = (H[5] + f) >>> 0; H[6] = (H[6] + g) >>> 0; H[7] = (H[7] + h) >>> 0;
  }

  const out = new Uint8Array(32);
  const outDv = new DataView(out.buffer);
  for (let i = 0; i < 8; i++) outDv.setUint32(i * 4, H[i], false);
  return out;
}

export function hmacSha256Base64(secret: string, message: string): string {
  let key = utf8Bytes(secret);
  if (key.length > 64) key = sha256Bytes(key);
  const kIpad = new Uint8Array(64);
  const kOpad = new Uint8Array(64);
  for (let i = 0; i < 64; i++) {
    const kb = i < key.length ? key[i] : 0;
    kIpad[i] = kb ^ 0x36;
    kOpad[i] = kb ^ 0x5c;
  }
  const msg = utf8Bytes(message);
  const inner = new Uint8Array(64 + msg.length);
  inner.set(kIpad, 0);
  inner.set(msg, 64);
  const innerHash = sha256Bytes(inner);

  const outer = new Uint8Array(64 + 32);
  outer.set(kOpad, 0);
  outer.set(innerHash, 64);
  return bytesToB64(sha256Bytes(outer));
}

export function getOrCreateDeviceId(): string {
  try {
    const existing = localStorage.getItem(DEVICE_ID_KEY);
    if (existing && existing.length >= 8) return existing.toUpperCase();
  } catch {
    // ignore
  }
  const arr = new Uint8Array(8);
  if (typeof crypto !== 'undefined' && crypto.getRandomValues) {
    crypto.getRandomValues(arr);
  } else {
    for (let i = 0; i < 8; i++) arr[i] = Math.floor(Math.random() * 256);
  }
  const id = Array.from(arr)
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('')
    .toUpperCase();
  try {
    localStorage.setItem(DEVICE_ID_KEY, id);
  } catch {
    // ignore
  }
  return id;
}

export function signLicensePayload(payload: LicensePayload): string {
  const str = JSON.stringify(payload);
  const sig = 'SK2-' + hmacSha256Base64(SIGNING_SECRET, str);
  return utf8ToB64(str) + '.' + sig;
}

export function verifyLicenseKey(rawKey: string, deviceId: string): {
  ok: boolean;
  expired: boolean;
  reason: string;
  info: LicensePayload | null;
  daysLeft: number | null;
} {
  const cleaned = String(rawKey || '').trim();
  if (!cleaned || !cleaned.includes('.')) {
    return {ok: false, expired: false, reason: 'Invalid license key format.', info: null, daysLeft: null};
  }
  try {
    const dotIdx = cleaned.indexOf('.');
    const pB64 = cleaned.slice(0, dotIdx);
    const sig = cleaned.slice(dotIdx + 1).trim();
    const payloadStr = b64ToUtf8(pB64);
    const expectedSig = 'SK2-' + hmacSha256Base64(SIGNING_SECRET, payloadStr);

    if (sig !== expectedSig) {
      return {ok: false, expired: false, reason: 'License key signature is invalid.', info: null, daysLeft: null};
    }

    const info = JSON.parse(payloadStr) as LicensePayload;
    const targetMid = String(info.mid || '').trim().toUpperCase();
    if (targetMid !== 'ALL' && targetMid !== deviceId.trim().toUpperCase()) {
      return {
        ok: false,
        expired: false,
        reason: `This key belongs to Device ID ${targetMid}, not ${deviceId}.`,
        info,
        daysLeft: null,
      };
    }

    if (info.exp === 'LIFETIME') {
      return {ok: true, expired: false, reason: 'Lifetime License Active', info, daysLeft: null};
    }

    const expMs = Date.parse(`${info.exp}T23:59:59`);
    if (Number.isNaN(expMs)) {
      return {ok: false, expired: false, reason: 'Invalid expiry date inside key.', info, daysLeft: null};
    }
    const daysLeft = Math.ceil((expMs - Date.now()) / 86400000);
    if (daysLeft <= 0) {
      return {
        ok: false,
        expired: true,
        reason: `License expired on ${info.exp}. Please renew.`,
        info,
        daysLeft: 0,
      };
    }

    return {
      ok: true,
      expired: false,
      reason: `Active (${daysLeft} day${daysLeft === 1 ? '' : 's'} remaining)`,
      info,
      daysLeft,
    };
  } catch {
    return {ok: false, expired: false, reason: 'Corrupted or unreadable license key.', info: null, daysLeft: null};
  }
}

export function getLicenseState(): LicenseStatus {
  const deviceId = getOrCreateDeviceId();
  let trialUsed = false;
  let storedKey = '';
  let trialExp = '';

  try {
    storedKey = localStorage.getItem(LICENSE_KEY_STORAGE) || '';
    const trialRaw = localStorage.getItem(TRIAL_STORAGE_KEY);
    if (trialRaw) {
      const parsed = JSON.parse(trialRaw) as {exp?: string; used?: boolean};
      trialUsed = Boolean(parsed.used);
      trialExp = parsed.exp || '';
    }
  } catch {
    // ignore
  }

  if (storedKey) {
    const res = verifyLicenseKey(storedKey, deviceId);
    return {
      valid: res.ok,
      expired: res.expired,
      isTrial: false,
      trialUsed,
      deviceId,
      reason: res.reason,
      info: res.info,
      daysLeft: res.daysLeft,
    };
  }

  if (trialExp) {
    const expMs = Date.parse(`${trialExp}T23:59:59`);
    const daysLeft = Number.isNaN(expMs) ? 0 : Math.ceil((expMs - Date.now()) / 86400000);
    if (daysLeft > 0) {
      return {
        valid: true,
        expired: false,
        isTrial: true,
        trialUsed: true,
        deviceId,
        reason: `3-Day Demo Trial (${daysLeft} day${daysLeft === 1 ? '' : 's'} left)`,
        info: {
          kid: 'TRIAL',
          mid: deviceId,
          shop: 'PharmaCare Pro (Trial)',
          exp: trialExp,
          maxUsers: 2,
          isTrial: true,
        },
        daysLeft,
      };
    }
    return {
      valid: false,
      expired: true,
      isTrial: true,
      trialUsed: true,
      deviceId,
      reason: 'Demo trial expired. Enter a License Key to continue.',
      info: null,
      daysLeft: 0,
    };
  }

  return {
    valid: false,
    expired: false,
    isTrial: false,
    trialUsed,
    deviceId,
    reason: 'License activation required for this device.',
    info: null,
    daysLeft: null,
  };
}

export function activateLicenseKey(rawKey: string): LicenseStatus {
  const deviceId = getOrCreateDeviceId();
  const check = verifyLicenseKey(rawKey, deviceId);
  if (!check.ok) {
    return {
      valid: false,
      expired: check.expired,
      isTrial: false,
      trialUsed: getLicenseState().trialUsed,
      deviceId,
      reason: check.reason,
      info: check.info,
      daysLeft: check.daysLeft,
    };
  }
  try {
    localStorage.setItem(LICENSE_KEY_STORAGE, rawKey.trim());
  } catch {
    // ignore
  }
  return getLicenseState();
}

export function startThreeDayTrial(): LicenseStatus {
  const current = getLicenseState();
  if (current.trialUsed) return current;
  const d = new Date();
  d.setDate(d.getDate() + 3);
  const exp = d.toISOString().slice(0, 10);
  try {
    localStorage.setItem(TRIAL_STORAGE_KEY, JSON.stringify({used: true, exp}));
  } catch {
    // ignore
  }
  return getLicenseState();
}

export function clearLicenseKey(): void {
  try {
    localStorage.removeItem(LICENSE_KEY_STORAGE);
  } catch {
    // ignore
  }
}
