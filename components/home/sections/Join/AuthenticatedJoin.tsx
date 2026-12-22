import { cookies } from 'next/headers';
import { Join } from './Join';

export async function AuthenticatedJoin() {
  const cookieStore = await cookies();
  const isAuthenticated = Boolean(cookieStore.get('accessToken')?.value);

  return <Join isAuthenticated={isAuthenticated} />;
}
