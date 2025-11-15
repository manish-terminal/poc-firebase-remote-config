# Remote Config Frontend

## Overview
This Vite-powered React app offers a lightweight dashboard for reading and updating Firebase Remote Config through the companion Express backend. It avoids pulling the Firebase Web SDK into the browser and instead communicates via the backend REST endpoints.

## Prerequisites
- Node.js 18+ and npm
- Backend running locally on `http://localhost:3000`

## Installation
```bash
npm install
```

## Development Server
```bash
npm run dev
```
Vite starts the app on `http://localhost:5173` and automatically opens the browser.

## Project Structure
- `src/App.jsx`: top-level application logic, orchestrating fetch/update flows and UI state.
- `src/components/ConfigForm.jsx`: form inputs and controls for key/value submission.
- `src/components/JsonViewer.jsx`: formatted snapshot of the backend response.
- `src/index.css`: TailwindCSS entry point and global styles.
- `vite.config.js`: Vite and React plugin configuration.

## Usage
1. Ensure the backend server is running.
2. Start the frontend with `npm run dev`.
3. Enter a Remote Config `key` and `value`, then click **Update Config** to publish the change.
4. Click **Fetch Config** to refresh the displayed JSON template at any time.

## Use Cases
- Internal tooling to manage Remote Config parameters from a simple interface.
- Demonstration of decoupling Firebase Admin operations into a backend while keeping frontends framework-agnostic.
- Rapid testing of Remote Config updates before integrating them into production workflows.


