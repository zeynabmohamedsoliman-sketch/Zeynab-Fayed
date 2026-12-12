import {
  createCipheriv,
  createDecipheriv,
  randomBytes,
} from "node:crypto";

function getEncryptionKey() {
  const key = process.env.MAETHOR_PASSWORD_ENCRYPTION_KEY;

  if (!key || !/^[0-9a-fA-F]{64}$/.test(key)) {
    throw new Error("Password encryption key is missing or invalid.");
  }

  return Buffer.from(key, "hex");
}

export function encryptPassword(password: string) {
  const iv = randomBytes(12);
  const cipher = createCipheriv("aes-256-gcm", getEncryptionKey(), iv);

  const encrypted = Buffer.concat([
    cipher.update(password, "utf8"),
    cipher.final(),
  ]);

  return {
    encrypted_password: encrypted.toString("base64"),
    iv: iv.toString("base64"),
    auth_tag: cipher.getAuthTag().toString("base64"),
  };
}

export function decryptPassword(data: {
  encrypted_password: string;
  iv: string;
  auth_tag: string;
}) {
  const decipher = createDecipheriv(
    "aes-256-gcm",
    getEncryptionKey(),
    Buffer.from(data.iv, "base64")
  );

  decipher.setAuthTag(Buffer.from(data.auth_tag, "base64"));

  const decrypted = Buffer.concat([
    decipher.update(Buffer.from(data.encrypted_password, "base64")),
    decipher.final(),
  ]);

  return decrypted.toString("utf8");
}
