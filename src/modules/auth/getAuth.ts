import { User } from '@authapex/core';
import { getRawSession } from '@/modules/server/session/session';
import { getUserBySession } from '@/modules/server/mongodb';

export type AuthResponse = AuthResponseLoggedOut | AuthResponseLoggedIn;

export interface AuthResponseLoggedOut {
  isAuth: false;
  sessionId: null;
  expiresAt: null;
  user: null;
}

export interface AuthResponseLoggedIn {
  isAuth: true;
  sessionId: string;
  expiresAt: Date;
  user: User;
}

export async function getAuth(): Promise<AuthResponse> {
  const session = await getRawSession();

  if (!session?.sessionId) {
    return { isAuth: false, sessionId: null, user: null, expiresAt: null };
  }

  const user = await getUserBySession(session.sessionId);
  if (!user) {
    return { isAuth: false, sessionId: null, user: null, expiresAt: null };
  }

  return {
    isAuth: true,
    sessionId: session.sessionId,
    expiresAt: new Date(session.expiresAt),
    user: {
      userId: user.userId,
      email: user.email,
      displayName: user.displayName,
      username: user.username,
      roles: user.roles,
      profileImageId: user.profileImageId,
      profileImageUrl: user.profileImageUrl,
    },
  };
}
