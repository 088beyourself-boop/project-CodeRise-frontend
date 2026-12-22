import {
  CheckSessionRequest,
  LoginRequest,
  RegisterRequest,
} from '@/types/api';
import { clientApi } from './clientApi';
import { User } from '@/types';

export const register = async (data: RegisterRequest) => {
  const res = await clientApi.post<User>('/auth/register', data);
  return res.data;
};

export const login = async (data: LoginRequest) => {
  const res = await clientApi.post<User>('/auth/login', data);
  return res.data;
};

// export const checkSession = async () => {
//   const res = await clientApi.post<CheckSessionRequest>('/auth/refresh');
//   return res.data.success;
// };

export const checkSession = async (): Promise<boolean> => {
  try {
    const res = await clientApi.post<CheckSessionRequest>('/auth/refresh');
    return res.data.success;
  } catch {
    return false;
  }
};

export const getMe = async (): Promise<User> => {
  const { data } = await clientApi.get<User>('/users/current');
  return data;
};

export const logoutRequest = async () => {
  await clientApi.post('/auth/logout');
};
