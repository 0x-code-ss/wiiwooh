
# 🕹️ wiiwooh

**Your phone is the controller. Your computer runs the games.**

wiiwooh is a browser-based motion arcade. Open the host page on a computer, scan the QR code (or type the room code) on your phone, and your phone becomes a motion controller. No app to install. Up to 4 players per room.

> Inspired by [OpenWii](https://github.com/pattssun/openwii). This is an independent fan project and is not affiliated with or endorsed by Nintendo.

## Status

🚧 Under active development as part of **OpenCode '26**, an open-source event (13 Dec 2026 to about 27 Jan 2027). See [ISSUES.md](ISSUES.md) for the roadmap and how to contribute.

## Planned features

- Join by QR code or room code, pick a name and colour
- Phone motion engine: permission flow, calibration, recenter, sensitivity
- Two games: **Fruit Slash** (swing) and **Target Rush** (tilt and fire)
- Party mode (individual scores) and, if time permits, co-op
- Host lobby, results screen and local high scores

## Tech stack

React + Vite + TypeScript • Tailwind • Zustand • Phaser • Node.js + Express + Socket.IO • Zod • npm workspaces

## Quick start

Setup instructions will appear here once the scaffold is merged. Requirements:

- Node.js 22+
- A computer and a motion-capable phone on the **same Wi-Fi**
- Phone motion sensors need **HTTPS** (a self-signed certificate is used on the LAN)

## Contributing

Read [CONTRIBUTING.md](CONTRIBUTING.md), [ARCHITECTURE.md](ARCHITECTURE.md) and [SETUP.md](SETUP.md), pick an issue from [ISSUES.md](ISSUES.md), comment to claim it, and open a pull request. Join us on Discord: https://discord.com/invite/SxBATvUPnC

## Security note

wiiwooh is a LAN party project. It is not hardened for the public internet. See [SECURITY.md](SECURITY.md).

## License

[MIT](LICENSE)
=======

