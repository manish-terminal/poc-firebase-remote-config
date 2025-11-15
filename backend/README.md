# Remote Config Backend

## Overview
This Express + Firebase Admin microservice exposes a minimal REST API for managing Firebase Remote Config parameters without shipping the Firebase Web SDK to clients. It authenticates with Firebase using a service account and forwards two endpoints to fetch the full Remote Config template and publish parameter updates.

## Prerequisites
- Node.js 18+ and npm
- A Firebase project with Remote Config enabled
- A service account JSON key with permission to manage Remote Config, saved as `serviceAccountKey.json` in this directory

## Installation
```bash
npm install
```

## Running the Server
```bash
node index.js
```
The server listens on `http://localhost:3000` by default.

## Environment & Files
- `serviceAccountKey.json`: Firebase Admin SDK credentials (never commit this file).
- `index.js`: Express server entry point.

## API Reference

### GET `/get-config`
Returns the latest Remote Config template directly from Firebase.

### POST `/update-config`
Body:
```json
{
  "key": "string",
  "value": "string"
}
```
Publishes an updated template with the provided key/value under `defaultValue`. Responds with the new Remote Config version identifier.

## Use Cases
- Prototype a CMS-like workflow to let internal tools change Remote Config without using the Firebase Console.
- Provide a trusted bridge for a frontend client to read and update Remote Config safely.
- Explore Firebase Admin Remote Config APIs during experimentation or learning.


