export interface LoginPayload {
  usernameOrEmail: string;
  password: string;
}

export interface RegisterPayload {
  name: string;
  mobile: string;
  email: string;
  username: string;
  password: string;
  confirm: string;
}

export interface AuthUser {
  id?: string;
  name: string;
  email: string;
  role?: string;
}

export interface LoginResponseData {
  accessToken: string;
  refreshToken?: string;
  user?: AuthUser;
}

export interface ApiEnvelope<T> {
  data: T;
  message?: string;
  success?: boolean;
}
