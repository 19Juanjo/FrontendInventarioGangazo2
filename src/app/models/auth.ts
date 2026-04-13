export interface LoginRequest {
  username: string;
  password: string;
}

export interface LoginResponse {
  message: string;
  jwt: string;
}

export interface RegisterRequest {
  username: string;
  email: string;
  password: string;
}

export interface MessageResponse {
  message: string;
}

export interface RefreshTokenResponse {
  message: string;
  jwt: string;
}

export interface JwtPayload {
  userId: number;
  rolId: number;
  sub: string;
  iat: number;
  exp: number;
}