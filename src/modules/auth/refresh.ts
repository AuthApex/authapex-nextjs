import { isAfter, addWeeks } from 'date-fns';
import { getAuth } from '@/modules/auth/getAuth';
import { insertSession, invalidateSession } from '@/modules/server/mongo/mongodb';
import { createSession, deleteSession } from '@/modules/server/session/session';

export interface RefreshResult {
  refreshed: boolean;
  error: boolean;
}

export async function refresh(): Promise<RefreshResult> {
  const auth = await getAuth();
  if (auth.isAuth && isAfter(addWeeks(new Date(), 1), auth.expiresAt)) {
    try {
      const invalidateResult = await invalidateSession({ sessionId: auth.sessionId });
      if (!invalidateResult.success) {
        return {
          refreshed: false,
          error: true,
        };
      }
      await deleteSession();

      const session = await createSession();
      const insertResult = await insertSession({
        sessionId: session.sessionId,
        user: auth.user,
        expiresAt: session.expiresAt,
      });

      if (!insertResult.success) {
        await deleteSession();
        return {
          refreshed: false,
          error: true,
        };
      }

      return {
        refreshed: true,
        error: false,
      };
    } catch {
      return {
        refreshed: false,
        error: true,
      };
    }
  }
  return {
    refreshed: false,
    error: false,
  };
}
