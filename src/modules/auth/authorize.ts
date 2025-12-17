import { User } from '@authapex/core';
import { AUTHORIZATION_SERVICE } from '@/consts';
import { insertOrUpdateUserData, insertSession } from '@/modules/server/mongo/mongodb';
import { createSession, deleteSession } from '@/modules/server/session/session';

export interface AuthorizeResult {
  success: boolean;
}

export async function authorize(authCode: string): Promise<AuthorizeResult> {
  const user: User = await AUTHORIZATION_SERVICE.authorize(authCode);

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
