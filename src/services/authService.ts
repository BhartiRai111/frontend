import apiClient from "../api/apiClient";
import type {
  ApiEnvelope,
  LoginPayload,
  LoginResponseData,
  RegisterPayload,
} from "../types/auth";

const AUTH_BASE = "/auth";

/**
 * Logs a user in. Backend endpoint is not implemented yet — this is the
 * prepared shape the UI expects once it is:
 *   POST /auth/login -> { data: { accessToken, refreshToken?, user? } }
 */
export function login(payload: LoginPayload) {
  return apiClient.post<ApiEnvelope<LoginResponseData>>(
    `${AUTH_BASE}/login`,
    payload,
  );
}

/**
 * Registers a new user. Backend endpoint is not implemented yet.
 *   POST /auth/register -> { data: { accessToken, refreshToken?, user? } }
 */
export function register(payload: RegisterPayload) {
  return apiClient.post<ApiEnvelope<LoginResponseData>>(
    `${AUTH_BASE}/register`,
    payload,
  );
}

/** Clears the locally-stored JWT. */
export function logout() {
  localStorage.removeItem("token");
}

export function getToken(): string | null {
  return localStorage.getItem("token");
}

export function isAuthenticated(): boolean {
  return Boolean(getToken());
}

const authService = { login, register, logout, getToken, isAuthenticated };

export default authService;
