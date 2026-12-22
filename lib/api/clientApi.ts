import axios from 'axios';
import { getBackendApiUrl } from './backendUrl';

export const clientApi = axios.create({
  baseURL: getBackendApiUrl(),
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  },
});
