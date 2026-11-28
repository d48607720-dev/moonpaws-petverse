telegram.ts
import { createHmac, timingSafeEqual } from "node:crypto";

export type TelegramUser = {
  id: number;
  first_name: string;
  last_name?: string;
  username?: string;
  language_code?: string;
  is_premium?: boolean;
};

export type TelegramAuthResult = {
  user: TelegramUser;
  authDate: number;
};

const MAX_AUTH_AGE_SECONDS = 60 * 60 * 24;

function createHmacSha256(
  key: Buffer | string,
  data: string
): Buffer {
  return createHmac("sha256", key).update(data).digest();
}

export function verifyTelegramInitData(
  initData: string,
  botToken: string,
  now = Math.floor(Date.now() / 1000)
): TelegramAuthResult {
  if (!initData || !botToken) {
    throw new Error("Telegram authentication data is missing");
  }

  const params = new URLSearchParams(initData);
  const receivedHash = params.get("hash");

  if (!receivedHash || !/^[a-f0-9]{64}$/i.test(receivedHash)) {
    throw new Error("Invalid Telegram signature");
  }

  params.delete("hash");

  const dataCheckString = [...params.entries()]
    .sort(([keyA], [keyB]) => keyA.localeCompare(keyB))
    .map(([key, value]) => `${key}=${value}`)
    .join("\n");

  const secretKey = createHmacSha256(
    "WebAppData",
    botToken
  );

  const calculatedHash = createHmacSha256(
    secretKey,
    dataCheckString
  );

  const suppliedHash = Buffer.from(receivedHash, "hex");

  if (
    suppliedHash.length !== calculatedHash.length ||
    !timingSafeEqual(suppliedHash, calculatedHash)
  ) {
    throw new Error("Telegram signature verification failed");
  }

  const authDateRaw = params.get("auth_date");

  if (!authDateRaw || !/^\d+$/.test(authDateRaw)) {
    throw new Error("Invalid Telegram authentication date");
  }

  const authDate = Number(authDateRaw);

  if (
    !Number.isSafeInteger(authDate) ||
    authDate > now + 30 ||
    now - authDate > MAX_AUTH_AGE_SECONDS
  ) {
    throw new Error("Telegram authentication data has expired");
  }

  const userRaw = params.get("user");

  if (!userRaw) {
    throw new Error("Telegram user data is missing");
  }

  let user: TelegramUser;

  try {
    user = JSON.parse(userRaw) as TelegramUser;
  } catch {
    throw new Error("Invalid Telegram user data");
  }

  if (
    !Number.isSafeInteger(user.id) ||
    user.id <= 0 ||
    typeof user.first_name !== "string" ||
    user.first_name.length === 0
  ) {
    throw new Error("Invalid Telegram user profile");
  }

  return {
    user,
    authDate
  };
}