import axios from 'axios';
import { cookies } from 'next/headers';
import { getBackendApiUrl } from './backendUrl';

export async function createServerApi() {
  const cookieStore = await cookies();

  return axios.create({
    baseURL: getBackendApiUrl(),
    // Absolute request URLs cannot override the configured trusted Backend.
    allowAbsoluteUrls: false,
    headers: {
      Cookie: cookieStore.toString(),
      'Content-Type': 'application/json',
    },
    // Do not forward request cookies if the trusted Backend redirects elsewhere.
    maxRedirects: 0,
  });
}
