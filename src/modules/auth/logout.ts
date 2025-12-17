import { getAuth } from '@/modules/auth/getAuth';
import { invalidateSession } from '@/modules/server/mongo/mongodb';
import { deleteSession } from '@/modules/server/session/session';

export async function logout(): Promise<void> {
  const auth = await getAuth();
  if (auth.isAuth) {
    await invalidateSession({ sessionId: auth.sessionId });
  }
  await deleteSession();
}
