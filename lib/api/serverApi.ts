import axios from 'axios';
import { cookies } from 'next/headers';
import { getBackendApiUrl } from './backendUrl';

export async function createServerApi(cookieHeader?: string) {
  const cookieStore = await cookies();
  const resolvedCookieHeader =
    cookieHeader ?? cookieStore.toString();

  return axios.create({
    baseURL: getBackendApiUrl(),
    // Absolute request URLs cannot override the configured trusted Backend.
    allowAbsoluteUrls: false,
    headers: {
      Cookie: resolvedCookieHeader,
      'Content-Type': 'application/json',
    },
    // Do not forward request cookies if the trusted Backend redirects elsewhere.
    maxRedirects: 0,
  });
}
