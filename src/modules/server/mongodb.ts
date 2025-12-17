// @ctix-exclude
import 'server-only';
import { User } from '@authapex/core';
import { getServerState } from '@/modules/server/serverState';

export interface DbUpdateResult {
  success: boolean;
}

export async function invalidateSession({ sessionId }: { sessionId: string }): Promise<DbUpdateResult> {
  try {
    const serverState = getServerState();
    const db = serverState.mongoClient.db(serverState.mongoDbName);
    await db.collection('sessions').deleteOne({ sessionId });
    return { success: true };
  } catch {
    return { success: false };
  }
}

export async function insertSession({
  user,
  sessionId,
  expiresAt,
}: {
  user: User;
  sessionId: string;
  expiresAt: Date;
}): Promise<DbUpdateResult> {
  try {
    const serverState = getServerState();
    const db = serverState.mongoClient.db(serverState.mongoDbName);
    await db.collection('sessions').insertOne({ userId: user.userId, sessionId, expiresAt });

    getServerState().userService.addSessionToCache(sessionId, user);

    return { success: true };
  } catch {
    return { success: false };
  }
}

export async function insertOrUpdateUserData({ user }: { user: User }): Promise<DbUpdateResult> {
  try {
    const serverState = getServerState();
    const db = serverState.mongoClient.db(serverState.mongoDbName);

    const userData = await db.collection('userData').findOne({ userId: user.userId });
    if (userData) {
      await db.collection('userData').updateOne({ userId: user.userId }, { $set: { user } });
    } else {
      await db.collection('userData').insertOne({ userId: user.userId, user });
    }

    return { success: true };
  } catch {
    return { success: false };
  }
}

export async function getUserBySession(sessionId: string): Promise<User | null> {
  try {
    const cachedUser = getServerState().userService.getUserFromCacheBySessionId(sessionId);
    if (cachedUser) {
      return cachedUser;
    }

    const serverState = getServerState();
    const db = serverState.mongoClient.db(serverState.mongoDbName);
    const session = await db.collection('sessions').findOne({ sessionId, expiresAt: { $gt: new Date() } });

    if (!session) {
      return null;
    }
    const userData = await db.collection('userData').findOne({ userId: session.userId });
    if (!userData) {
      return null;
    }

    getServerState().userService.addSessionToCache(session.userId, userData.user);

    return {
      userId: userData.userId,
      email: userData.user.email,
      displayName: userData.user.displayName,
      username: userData.user.username,
      roles: userData.user.roles,
      profileImageId: userData.user.profileImageId,
      profileImageUrl: userData.user.profileImageUrl,
    };
  } catch {
    return null;
  }
}
