import { api } from './axios';
import type { PatientProfile } from '../types/medication';

interface AuthResponse {
  success: boolean;
  user: PatientProfile & { id: string; createdAt: string };
}

export interface LoginPayload {
  email: string;
  password: string;
}

export interface RegisterPayload {
  fullName: string;
  email: string;
  password: string;
  timezone: string;
}

export async function registerUser(payload: RegisterPayload) {
  const { data } = await api.post<AuthResponse>('/auth/register', payload);
  return data.user;
}

export async function loginUser(payload: LoginPayload) {
  const { data } = await api.post<AuthResponse>('/auth/login', payload);
  return data.user;
}

export async function logoutUser() {
  await api.post('/auth/logout');
}

export async function fetchCurrentUser() {
  const { data } = await api.get<AuthResponse>('/auth/me');
  return data.user;
}
