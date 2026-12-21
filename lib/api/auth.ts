import { LoginRequest, RegisterRequest, User } from '@/types/api';
import { clientApi } from './clientApi';

export const register = async (data: RegisterRequest) => {
  const res = await clientApi.post<User>('/auth/register', data);
  return res.data;
};

export const login = async (data: LoginRequest) => {
  const res = await clientApi.post<User>('/auth/login', data);
  return res.data;
};
