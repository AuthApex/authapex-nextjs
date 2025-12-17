# AuthApex Core

A core authentification library for AuthApex platform.

[![][npm-version]][npm-url] [![][gitlab-last-release]][npm-url] [![][npm-downloads]][npm-url]

## Libraries used
* axios

[npm-version]: https://badgen.net/npm/v/@authapex/nextjs?label=version&color=green
[npm-downloads]: https://badgen.net/npm/dt/@authapex/nextjs
[npm-url]: https://www.npmjs.com/package/@authapex/nextjs
[gitlab-last-release]: https://badgen.net/github/release/stanek-r/@authapex/nextjs/babel

## How to use

The library requires the following environment variables:

```
APP_NAME=sample-app
APP_URL=http://127.0.0.1:5173

JWT_SECRET=123456789
JWT_EXPIRES_IN=7d

MONGODB_URI=mongodb://user:password@127.0.0.1:27017?retryWrites=true&w=majority
MONGODB_DB_NAME=sample-app-db
```

Optionally, you can set the following environment variables:

```
DEVELOPMENT=true

AUTH_URL=https://id.authapex.net
AUTH_API_KEY=123456789
```