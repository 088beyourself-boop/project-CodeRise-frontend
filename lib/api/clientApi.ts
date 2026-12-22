import axios from 'axios';
import type { User } from '@/types';
import { getBackendApiUrl } from './backendUrl';

export const clientApi = axios.create({
  baseURL: getBackendApiUrl(),
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const getMe = async (): Promise<User> => {
  const { data } = await clientApi.get<User>('/users/current');
  return data;
};

export const logoutRequest = async () => {
  await clientApi.post('/auth/logout');
};
