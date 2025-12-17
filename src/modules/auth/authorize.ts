import { User } from '@authapex/core';
import { insertOrUpdateUserData, insertSession } from '@/modules/server/mongodb';
import { createSession, deleteSession } from '@/modules/server/session/session';
import { getServerState } from '@/modules/server/serverState';

export interface AuthorizeResult {
  success: boolean;
}

export async function authorize(authCode: string): Promise<AuthorizeResult> {
  const user: User = await getServerState().authorizationService.authorize(authCode);

  const updateResult = await insertOrUpdateUserData({ user });
  if (!updateResult.success) {
    return { success: false };
  }

  const session = await createSession();

  const insertResult = await insertSession({
    sessionId: session.sessionId,
    user: user,
    expiresAt: session.expiresAt,
  });

  if (!insertResult.success) {
    await deleteSession();
    return { success: false };
  }

  return { success: true };
}
