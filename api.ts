const API_URL = (
  import.meta.env.VITE_API_URL || ""
).replace(/\/$/, "");

export interface Player {
  id: string;
  telegramId: string;
  username?: string | null;
  firstName?: string | null;
  sparks: number;
  tokens: number;
  level: number;
  experience: number;
}

export interface AuthResponse {
  success: boolean;
  player: Player;
}

export interface ApiError {
  error?: string;
  message?: string;
}

function getTelegramInitData(): string {
  const telegram = (
    window as Window & {
      Telegram?: {
        WebApp?: {
          initData?: string;
        };
      };
    }
  ).Telegram?.WebApp;

  return telegram?.initData || "";
}

async function request<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    const error = data as ApiError;

    throw new Error(
      error.message ||
      error.error ||
      `Ошибка сервера: ${response.status}`
    );
  }

  return data as T;
}

export async function authenticate(): Promise<AuthResponse> {
  const initData = getTelegramInitData();

  if (!initData) {
    throw new Error(
      "Открой MOONPAWS через Telegram Mini App."
    );
  }

  return request<AuthResponse>("/api/auth", {
    method: "POST",
    body: JSON.stringify({ initData }),
  });
}

export async function getPlayer(): Promise<AuthResponse> {
  return request<AuthResponse>("/api/me", {
    headers: {
      Authorization: `Bearer ${getTelegramInitData()}`,
    },
  });
}

export async function getGameData<T>(
  endpoint: string
): Promise<T> {
  return request<T>(endpoint, {
    headers: {
      Authorization: `Bearer ${getTelegramInitData()}`,
    },
  });
}

export function getApiUrl(): string {
  return API_URL;
}