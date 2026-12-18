const fallbackBackendApiUrl = 'http://localhost:3000/api';

export function getBackendApiUrl() {
  const configuredUrl =
    process.env.NEXT_PUBLIC_API_URL ?? fallbackBackendApiUrl;
  const url = new URL(configuredUrl);

  if (url.protocol !== 'http:' && url.protocol !== 'https:') {
    throw new Error('NEXT_PUBLIC_API_URL must use HTTP or HTTPS');
  }

  return url.toString().replace(/\/$/, '');
}
