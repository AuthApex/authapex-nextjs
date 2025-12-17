// @ctix-exclude
import { AuthorizationService, UserService } from '@authapex/core';

export const AUTH_URL = process.env.AUTH_URL ?? 'https://id.authapex.net';
export const AUTHORIZATION_SERVICE = new AuthorizationService(
  AUTH_URL,
  process.env.APP_NAME!,
  process.env.APP_URL! + '/api/auth',
  process.env.AUTH_API_KEY
);
export const USER_SERVICE = new UserService(AUTH_URL, process.env.APP_NAME!, process.env.AUTH_API_KEY);
