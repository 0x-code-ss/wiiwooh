# Setup

> Commands below become available once the project scaffold is merged. Until then this page is a preview.

## Requirements

- Node.js 22+ (`nvm use` reads `.nvmrc`)
- Git
- A computer and a motion-capable phone on the **same Wi-Fi** (not a guest or isolated network)
- OpenSSL (used to create the local HTTPS certificate)

## 1. Get the code

```bash
git clone https://github.com/<your-username>/wiiwooh.git
cd wiiwooh
```
(Contributors clone **their fork**. See CONTRIBUTING.md.)

## 2. Install and run

```bash
npm ci
npm run dev
```

This starts the server and the web app together.

## 3. Open the host

Open the HTTPS address printed in the terminal on your computer (for example `https://localhost:8443/host`).

## 4. Join from a phone

1. Scan the QR code on the host screen, or open the **LAN address** printed in the terminal and enter the room code.
2. Accept the certificate warning (self-signed certificate).
3. Tap **Enable Motion Controls** and allow access.
4. Hold the phone in landscape and tap **Calibrate**.

Do not use `localhost` on the phone. Use the computer's LAN address.

## No phone? Use the mock input

Open `/dev/mock` on the host to send simulated pointer and swing inputs from the mouse and keyboard. Game work does not need a phone.

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Server and web app in watch mode |
| `npm run build` | Production build |
| `npm run typecheck` | TypeScript check across workspaces |
| `npm run lint` | Lint |
| `npm test` | Unit tests |

## Troubleshooting

- **Phone cannot connect:** same Wi-Fi? Allow Node.js through the firewall. Avoid guest networks.
- **Motion does not work:** the page must be HTTPS and permission must be granted. iPhone Safari asks only after a tap.
- **Certificate warning every time:** expected with a self-signed certificate.
