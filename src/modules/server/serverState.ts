// @ctix-exclude
import { MongoClient } from 'mongodb';
import { AuthorizationService, UserService } from '@authapex/core';

declare global {
  var authApexServerState: ServerState;
}

export interface ServerState {
  sessionSecret: Uint8Array<ArrayBufferLike>;
  mongoClient: MongoClient;
  mongoDbName: string;
  authorizationService: AuthorizationService;
  userService: UserService;
}

export function getServerState(): ServerState {
  if (globalThis.authApexServerState == null) {
    if (
      !process.env.SESSION_SECRET ||
      !process.env.MONGODB_DB_NAME ||
      !process.env.MONGODB_URI ||
      !process.env.APP_NAME ||
      !process.env.APP_URL
    ) {
      throw new Error('Env properties are not defined.');
    }
    globalThis.authApexServerState = {
      sessionSecret: new TextEncoder().encode(process.env.SESSION_SECRET),
      mongoClient: new MongoClient(process.env.MONGODB_URI, {}),
      mongoDbName: process.env.MONGODB_DB_NAME,
      authorizationService: new AuthorizationService({
        authApi: process.env.AUTH_URL ?? 'https://id.authapex.net',
        app: process.env.APP_NAME,
        redirectUrl: process.env.APP_URL + '/api/auth',
        apiKey: process.env.AUTH_API_KEY,
      }),
      userService: new UserService({
        app: process.env.APP_NAME,
        authApi: process.env.AUTH_URL ?? 'https://id.authapex.net',
        apiKey: process.env.AUTH_API_KEY,
      }),
    };
  }
  return globalThis.authApexServerState;
}
