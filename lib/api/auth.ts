import {
  LoginRequest,
  RegisterRequest,
} from '@/types/api';
import { clientApi, refreshSessionOnce } from './clientApi';
import { User } from '@/types';
import type { AxiosRequestConfig } from 'axios';

export const register = async (data: RegisterRequest) => {
  const res = await clientApi.post<User>('/auth/register', data);
  return res.data;
};

export const login = async (data: LoginRequest) => {
  const res = await clientApi.post<User>('/auth/login', data);
  return res.data;
};

export const refreshSession = async (): Promise<void> => {
  await refreshSessionOnce();
};

export const getMe = async (
  config?: AxiosRequestConfig,
): Promise<User> => {
  const { data } = await clientApi.get<User>('/auth/me', config);
  return data;
};

export const logoutRequest = async () => {
  await clientApi.post('/auth/logout');
};
