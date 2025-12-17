// @ctix-exclude
import { MongoClient } from 'mongodb';
import { getMongoDbClient } from '@/modules/server/mongo/getMongoDbClient';

declare global {
  var serverState: ServerState;
}

export interface ServerState {
  sessionSecret: Uint8Array<ArrayBufferLike>;
  mongoClient: MongoClient;
  mongoDbName: string;
}

export function getServerState(): ServerState {
  if (globalThis.serverState == null) {
    if (!process.env.SESSION_SECRET || !process.env.MONGODB_DB_NAME) {
      throw new Error('Env properties are not defined.');
    }
    globalThis.serverState = {
      sessionSecret: new TextEncoder().encode(process.env.SESSION_SECRET),
      mongoClient: getMongoDbClient(),
      mongoDbName: process.env.MONGODB_DB_NAME,
    };
  }
  return globalThis.serverState;
}
