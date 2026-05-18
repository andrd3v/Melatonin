<p align="center">
  <img src="assets/icon.png" width="128" height="128" alt="Melatonin">
</p>

<h1 align="center">Melatonin</h1>

<p align="center">
  Fix overnight battery drain on macOS.<br>
  17 system-level interventions. Zero background noise.
</p>

<p align="center">
  <a href="https://github.com/andrd3v/Melatonin/releases/latest/download/Melatonin.pkg"><strong>Download</strong></a> · <a href="https://andrd3v.github.io/Melatonin/">Website</a>
</p>

---

Your Mac loses battery while it sleeps. Bluetooth pings, WiFi keepalives, CoreAudio phantom wakes, Apple Intelligence background tasks. Melatonin detects all of it and fixes it automatically.

**Install**

```bash
brew install --cask andrd3v/tap/melatonin
```

or [download the .pkg](https://github.com/andrd3v/Melatonin/releases/latest/download/Melatonin.pkg) directly.

Requires macOS 13 (Ventura) or later.

---

<p align="center">
  <img src="assets/screen-tonight.png" width="720" alt="Tonight dashboard">
</p>

<p align="center">
  <img src="assets/screen-history.png" width="720" alt="Sleep history">
</p>

<p align="center">
  <img src="assets/screen-menubar.png" width="360" alt="Menu bar">
</p>

---

**What it does**

- Monitors every sleep/wake cycle and records drain rate, dark wakes, and wake reasons
- Applies up to 17 targeted fixes: WiFi, Bluetooth, TCP keepalives, CoreAudio, Apple Intelligence, Time Machine, power assertions, and more
- Each fix is toggled independently and reverted cleanly on wake
- Lightweight C daemon + native Cocoa UI, near-zero CPU and memory footprint
- Auto-updates with Ed25519-signed packages

**Architecture**

- `Melatonin.app` — main GUI
- `MelatoninHelper.app` — menu bar agent
- `com.melatonin.daemon` — root-level C daemon (managed via SMAppService)

---

Free and open to use. Built by [@andrd3v](https://github.com/andrd3v) and [@nkhmelni](https://github.com/nkhmelni).
