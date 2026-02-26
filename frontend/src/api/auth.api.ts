import { http } from './http';

export type RegisterPayload = { email: string; password: string };
export type LoginPayload = { email: string; password: string };
export type LoginResponse = { token: string };

export async function register(payload: RegisterPayload) {
  const res = await http.post('/auth/register', payload);
  return res.data as { id: string; email: string };
}

export async function login(payload: LoginPayload) {
  const res = await http.post<LoginResponse>('/auth/login', payload);
  return res.data;
}