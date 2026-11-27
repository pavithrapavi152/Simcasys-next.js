import test from "node:test";
import assert from "node:assert/strict";
import crypto from "node:crypto";

// Mirrors lib/auth.ts and lib/validation.ts so security checks run with zero external deps on Node 20+
function signSessionToken(user, secret, ttlSeconds = 86400) {
  const payload = { ...user, exp: Math.floor(Date.now() / 1000) + ttlSeconds };
  const encoded = Buffer.from(JSON.stringify(payload), "utf8").toString("base64url");
  const sig = crypto.createHmac("sha256", secret).update(encoded).digest("base64url");
  return `${encoded}.${sig}`;
}

function verifySessionToken(token, secret) {
  if (!token) return null;
  const parts = token.split(".");
  if (parts.length !== 2) return null;
  const [encoded, sig] = parts;
  const expectedSig = crypto.createHmac("sha256", secret).update(encoded).digest("base64url");
  const sigBuf = Buffer.from(sig, "utf8");
  const expectedBuf = Buffer.from(expectedSig, "utf8");
  if (sigBuf.length !== expectedBuf.length || !crypto.timingSafeEqual(sigBuf, expectedBuf)) {
    return null;
  }
  const parsed = JSON.parse(Buffer.from(encoded, "base64url").toString("utf8"));
  if (!parsed.id || !parsed.email || !parsed.exp) return null;
  if (parsed.exp < Math.floor(Date.now() / 1000)) return null;
  return parsed;
}

const SECRET = "test-secret-key-32-bytes-minimum";

test("session token signs and verifies valid admin user", () => {
  const token = signSessionToken(
    { id: "550e8400-e29b-41d4-a716-446655440000", name: "Admin", email: "admin@simcasys.com", role: "admin" },
    SECRET,
  );
  const verified = verifySessionToken(token, SECRET);
  assert.ok(verified);
  assert.equal(verified.email, "admin@simcasys.com");
  assert.equal(verified.role, "admin");
});

test("session token rejects tampered payload, wrong secret, or expired token", () => {
  const token = signSessionToken(
    { id: "550e8400-e29b-41d4-a716-446655440000", name: "Admin", email: "admin@simcasys.com", role: "admin" },
    SECRET,
  );
  const [payload, sig] = token.split(".");
  assert.equal(verifySessionToken(`${payload}x.${sig}`, SECRET), null);
  assert.equal(verifySessionToken(`${payload}.tampered`, SECRET), null);
  assert.equal(verifySessionToken(token, "wrong-secret"), null);

  const expired = signSessionToken(
    { id: "550e8400-e29b-41d4-a716-446655440000", name: "Admin", email: "admin@simcasys.com", role: "admin" },
    SECRET,
    -10,
  );
  assert.equal(verifySessionToken(expired, SECRET), null);
});

test("PDF and image magic-byte validation rejects non-matching content", () => {
  const isPdf = (buf) => buf.length >= 5 && buf.subarray(0, 5).toString("ascii") === "%PDF-";
  const isPng = (buf) => buf.length >= 8 && buf[0] === 0x89 && buf[1] === 0x50 && buf[2] === 0x4e && buf[3] === 0x47;

  assert.equal(isPdf(Buffer.from("%PDF-1.7\n...")), true);
  assert.equal(isPdf(Buffer.from("<script>alert(1)</script>")), false);
  assert.equal(isPng(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])), true);
  assert.equal(isPng(Buffer.from("<svg></svg>")), false);
});

