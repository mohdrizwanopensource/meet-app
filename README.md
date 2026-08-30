# 📹 Google Meet Web Stack

A modern, high-performance, and resilient WebRTC video conferencing platform inspired by Google Meet. Built with a **Rust (Axum)** token service, a reactive **Svelte 5** frontend, and a dedicated **LiveKit SFU (Selective Forwarding Unit)** media server. Engineered for ultra-low latency, crystal-clear audio/video, intuitive presentation sharing, and rock-solid cross-platform support (including mobile and iPad Safari).

---

## 📑 Table of Contents

- [Overview](#-overview)
- [System Architecture](#-system-architecture)
- [How It Works](#-how-it-works)
  - [1. Pre-Call Lobby & Device Check](#1-pre-call-lobby--device-check)
  - [2. Token Generation & Authorization](#2-token-generation--authorization)
  - [3. SFU Signaling & WebRTC Negotiation](#3-sfu-signaling--webrtc-negotiation)
  - [4. Media Streaming & Adaptive Grid](#4-media-streaming--adaptive-grid)
  - [5. Active Speaker Detection](#5-active-speaker-detection)
  - [6. Screen Sharing / Presentation Mode](#6-screen-sharing--presentation-mode)
  - [7. Mobile & iPad Safari Audio Autoplay Handling](#7-mobile--ipad-safari-audio-autoplay-handling)
  - [8. LAN Cross-Device Resolution](#8-lan-cross-device-resolution)
- [Tech Stack](#-tech-stack)
- [Project Structure](#-project-structure)
- [Prerequisites](#-prerequisites)
- [Getting Up and Running](#-getting-up-and-running)
  - [Option A: Quickstart via PowerShell (Windows)](#option-a-quickstart-via-powershell-windows)
  - [Option B: Quickstart via Make (macOS / Linux / WSL)](#option-b-quickstart-via-make-macos--linux--wsl)
  - [Option C: Manual Step-by-Step Execution](#option-c-manual-step-by-step-execution)
- [Configuration & Environment Variables](#-configuration--environment-variables)
  - [Backend Configuration](#backend-configuration)
  - [LiveKit Server Configuration](#livekit-server-configuration)
  - [Frontend Configuration](#frontend-configuration)
- [API Reference](#-api-reference)
  - [`GET /health`](#get-health)
  - [`POST /api/token`](#post-apitoken)
- [Testing Across Multiple Devices & LAN](#-testing-across-multiple-devices--lan)
- [Future Roadmap](#-future-roadmap)
- [License](#-license)

---

## 🌟 Overview

Standard peer-to-peer (P2P Mesh) WebRTC implementations degrade exponentially as participants join due to $N \times (N - 1)$ upstream connections. **Meet App** solves this by utilizing an **SFU (Selective Forwarding Unit)** architecture:
- Every client uploads **one** upstream video/audio stream to the server.
- The SFU duplicates and forwards tracks down to subscribed clients based on bandwidth, viewport visibility, and dynacast layer selection.
- A secure **Rust backend** governs authentication and room admittance via cryptographically signed JWT access tokens with granular video grants.
- The **Svelte 5 frontend** delivers a snappy, zero-dependency client with reactive Runes (`$state`, `$derived`, `$effect`, `$props`), dynamic grid layouts, and automatic fallback avatars.

---

## 🏗 System Architecture

```mermaid
flowchart TB
    subgraph ClientLayer["🖥️ Frontend Clients (Svelte 5 + LiveKit Client)"]
        BrowserA["Desktop Chrome / Firefox / Edge\n(Host)"]
        BrowserB["iPad / Safari Client\n(Remote Peer)"]
        BrowserC["Mobile / Other Browser\n(Remote Peer)"]
    end

    subgraph BackendLayer["🦀 Rust Backend (Axum + Tokio)"]
        AxumApp["Axum HTTP Server\n:3000"]
        TokenGen["Token Generator\nlivekit-api (HMAC-SHA256 JWT)"]
        HealthRoute["Health & Metrics Router\n/health, /api/token"]
        AxumApp --> TokenGen
        AxumApp --> HealthRoute
    end

    subgraph SFULayer["⚡ LiveKit SFU (Media Server)"]
        LiveKitServer["LiveKit Media Server\nPorts: 7880 (WS/HTTP), 7881 (TCP), 7882 (UDP)"]
        RTCSubsystem["RTC Engine\n(Dynacast, Simulcast, Bandwidth Estimator)"]
        LiveKitServer --> RTCSubsystem
    end

    %% Auth Flow
    BrowserA -- "1. POST /api/token (Room & User)" --> AxumApp
    AxumApp -- "2. Returns Signed JWT Token" --> BrowserA
    BrowserB -- "1. POST /api/token" --> AxumApp
    AxumApp -- "2. Returns Signed JWT Token" --> BrowserB

    %% WebRTC Signaling & Media
    BrowserA <== "3. WebSocket Signaling (:7880)\n4. WebRTC UDP Media Tracks (:7882)" ==> LiveKitServer
    BrowserB <== "3. WebSocket Signaling (:7880)\n4. WebRTC UDP Media Tracks (:7882)" ==> LiveKitServer
    BrowserC <== "3. WebSocket Signaling (:7880)\n4. WebRTC UDP Media Tracks (:7882)" ==> LiveKitServer
```

---

## ⚙️ How It Works

### 1. Pre-Call Lobby & Device Check
- When the user opens the application, `meetingStore.startLobbyPreview()` requests local camera and microphone tracks using `createLocalTracks`.
- A live video feed renders immediately inside the lobby card so users can inspect lighting, framing, and mic toggles before entering.
- Device previews do not emit any network packets until the user explicitly hits **"Join now"**.

### 2. Token Generation & Authorization
1. The frontend initiates a POST request to `/api/token` with `room_name` and `participant_name`.
2. The Rust backend validates inputs, generates a unique identity string (with a microsecond timestamp suffix to prevent identity collisions), and issues an HMAC-SHA256 JWT using `livekit-api::access_token::AccessToken`.
3. The token embeds `VideoGrants`:
   - `room_join: true`
   - `room: <room_name>`
   - `can_publish: true`
   - `can_subscribe: true`
4. The signed token and the configured `livekit_url` are returned to the client in JSON format.

### 3. SFU Signaling & WebRTC Negotiation
1. Upon receiving the token, the frontend stops the lobby preview tracks to release hardware locks.
2. An instance of `Room` from `livekit-client` connects to the LiveKit server over WebSocket (`ws://localhost:7880` or local network host).
3. The client and SFU perform an SDP Offer/Answer handshake and ICE candidate exchange.
4. If enabled in lobby options, local camera and microphone tracks are published to the room.

### 4. Media Streaming & Adaptive Grid
- The layout engine calculates the number of active video tiles and dynamically switches CSS grid configurations:
  - **1 Tile**: Centered focus stage.
  - **2 Tiles**: Split-screen side-by-side.
  - **3 to 4 Tiles**: 2x2 grid.
  - **5 to 6 Tiles**: 3x2 grid.
  - **7 to 9 Tiles**: 3x3 matrix.
  - **10+ Tiles**: Responsive auto-filling responsive grid.
- When video tracks are disabled or unavailable, tiles cleanly fall back to high-contrast initials avatars.

### 5. Active Speaker Detection
- LiveKit SFU continuously analyzes audio packet levels.
- The `RoomEvent.ActiveSpeakersChanged` event fires in real time.
- The frontend marks active speakers, illuminating an emerald glowing border around the participant's video tile and updating the participant drawer.

### 6. Screen Sharing / Presentation Mode
- Toggling the **Present now** button activates `room.localParticipant.setScreenShareEnabled(true)`.
- When any participant begins screen sharing:
  - The UI transitions instantly to **Presentation Mode**.
  - The shared display occupies the main high-resolution **Presentation Stage** (`object-fit: contain`).
  - All participant camera streams (local and remote) transition to a vertical **Side Strip** on the right.

### 7. Mobile & iPad Safari Audio Autoplay Handling
- iOS and iPadOS Safari enforce strict autoplay policies that block WebAudio until an explicit user gesture is registered on the DOM.
- The client monitors `room.canPlaybackAudio` and the `RoomEvent.AudioPlaybackStatusChanged` event.
- If audio playback is blocked, an **Audio Blocked Alert** banner prompts the user to tap **"Unmute Room Audio"**, calling `room.startAudio()` and restoring audio playback immediately.

### 8. LAN Cross-Device Resolution
- When developing locally and connecting an iPad, phone, or laptop over the local Wi-Fi network, backend tokens return `ws://localhost:7880`.
- The frontend automatically inspects `window.location.hostname`. If accessed via a LAN IP (e.g., `192.168.1.50:5173`), it replaces `localhost` with the active host IP, ensuring seamless cross-device testing with zero configuration changes.

---

## 💻 Tech Stack

### Frontend
- **Framework**: [Svelte 5](https://svelte.dev/) (utilizing latest Svelte 5 Runes: `$state`, `$derived`, `$effect`, `$props`)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Bundler & Dev Server**: [Vite 8](https://vite.dev/)
- **WebRTC SDK**: [`livekit-client`](https://docs.livekit.io/client-sdk-js/)
- **Styling**: Pure CSS with responsive Flexbox/Grid, glassmorphism, and dark theme design matching Google Meet (`#202124`)

### Backend
- **Language**: [Rust](https://www.rust-lang.org/) (2024 Edition)
- **Web Framework**: [Axum 0.8](https://github.com/tokio-rs/axum)
- **Async Runtime**: [Tokio 1.x](https://tokio.rs/)
- **Middlewares**: [Tower HTTP](https://github.com/tower-rs/tower-http) (CORS, Trace/Logging)
- **Token Generation**: [`livekit-api` 0.6](https://crates.io/crates/livekit-api)
- **Serialization**: `serde` and `serde_json`

### Media Server (SFU)
- **Server**: [LiveKit Server](https://livekit.io/)
- **Protocols**: WebRTC, WebSocket (Signaling), UDP/TCP (RTP/RTCP Media)
- **Orchestration**: Docker Compose or Standalone binary

---

## 📂 Project Structure

```text
meet-app/
├── docker-compose.yml           # Docker service definition for LiveKit SFU
├── livekit.yaml                 # LiveKit server configuration (ports, dev keys)
├── Makefile                     # Make orchestration commands (macOS/Linux)
├── run.ps1                      # PowerShell orchestrator (Windows)
├── LICENSE                      # Project MIT License
├── .gitignore                   # Git ignore patterns
│
├── livekit-server/              # Optional local binary directory
│   └── livekit-server.exe       # Standalone LiveKit server binary (Windows)
│
├── meet-backend/                # Rust Token & Auth Microservice
│   ├── Cargo.toml               # Rust dependencies & metadata
│   └── src/
│       ├── main.rs              # Axum server bootstrap, CORS, and routing
│       ├── config.rs            # Environment configuration reader
│       └── handlers/
│           ├── mod.rs           # Handler module exports
│           └── token.rs         # JWT Token generator & validation logic
│
└── meet-frontend/               # Svelte 5 Single Page Application
    ├── index.html               # App shell with mobile viewport & Apple meta tags
    ├── package.json             # Frontend dependencies & npm scripts
    ├── svelte.config.js         # Svelte compiler configuration
    ├── tsconfig.json            # TypeScript base configuration
    ├── vite.config.ts           # Vite configuration with proxy to Axum backend
    └── src/
        ├── main.ts              # Svelte app mounting point
        ├── app.css              # Global styles, variables, and typography
        ├── App.svelte           # Main router & state coordinator (Lobby vs In-Call)
        ├── assets/
        │   └── icons/           # Custom SVG icon components (Mic, Cam, Screen, etc.)
        └── lib/
            ├── components/
            │   ├── Controls.svelte      # Bottom media controls bar & meeting info
            │   ├── VideoGrid.svelte     # Dynamic video matrix & presentation stage
            │   └── VideoTile.svelte     # Individual participant video tile & avatar
            └── stores/
                └── meeting.svelte.ts    # Centralized Svelte 5 meeting reactive store
```

---

## 📋 Prerequisites

Before running the application, make sure you have the following installed on your machine:

1. **Rust & Cargo**: Version `1.80+` ([Install Rust](https://www.rust-lang.org/tools/install))
2. **Node.js & pnpm**: Node `18+` or `20+`, and pnpm `8+` or `9+` ([Install pnpm](https://pnpm.io/installation))
3. **Docker**: Docker Desktop or Engine ([Install Docker](https://www.docker.com/)) *or* the standalone `livekit-server` executable.

---

## 🚀 Getting Up and Running

### Option A: Quickstart via PowerShell (Windows)

The repository provides a unified PowerShell orchestrator `run.ps1` that launches all services in parallel:

```powershell
# Launch all three components (LiveKit SFU, Rust Backend, Svelte Frontend)
.\run.ps1 all
```

You can also target individual components:
```powershell
.\run.ps1 livekit    # Starts only LiveKit server (via binary or Docker)
.\run.ps1 backend    # Runs cargo run in meet-backend
.\run.ps1 frontend   # Runs pnpm dev --host in meet-frontend
.\run.ps1 build      # Builds production binaries and frontend bundle
```

---

### Option B: Quickstart via Make (macOS / Linux / WSL)

If you are on Linux, macOS, or WSL, use the `Makefile`:

```bash
# Terminal 1: Start LiveKit SFU
make dev-livekit

# Terminal 2: Start Rust Backend
make dev-backend

# Terminal 3: Start Svelte Frontend
make dev-frontend
```

To build production artifacts:
```bash
make build
```

---

### Option C: Manual Step-by-Step Execution

#### Step 1: Start the LiveKit SFU

Using Docker:
```bash
docker compose up -d
```

Or using a standalone LiveKit binary:
```bash
livekit-server --dev --keys "devkey: secret"
```

Verify LiveKit is running:
- Signaling / HTTP: `http://localhost:7880`
- RTC TCP fallback: `localhost:7881`
- RTC UDP: `localhost:7882/udp`

#### Step 2: Start the Rust Token Backend

```bash
cd meet-backend
cargo run
```
The server will start on `http://localhost:3000`. You should see:
```text
INFO Starting meet-backend server on http://0.0.0.0:3000
```

#### Step 3: Start the Svelte 5 Frontend

```bash
cd meet-frontend
pnpm install
pnpm dev --host
```
The Vite development server will start on `http://localhost:5173`. Open your browser and navigate to:
```text
http://localhost:5173
```

---

## 🔧 Configuration & Environment Variables

### Backend Configuration

The Rust backend reads the following environment variables (with sensible defaults for local development):

| Variable | Default Value | Description |
| :--- | :--- | :--- |
| `PORT` | `3000` | Port for the Axum HTTP service |
| `LIVEKIT_URL` | `ws://localhost:7880` | WebSocket endpoint of the LiveKit server returned to clients |
| `LIVEKIT_API_KEY` | `devkey` | LiveKit API Key used to sign participant JWTs |
| `LIVEKIT_API_SECRET`| `secret` | LiveKit API Secret used for cryptographic signing |

To customize, set environment variables before running `cargo run`, or create an environment file:
```bash
export PORT=8080
export LIVEKIT_URL=wss://your-livekit-domain.com
export LIVEKIT_API_KEY=mykey
export LIVEKIT_API_SECRET=mysecret
```

### LiveKit Server Configuration

Configured in [`livekit.yaml`](file:///z:/projects/meet-app/livekit.yaml):

```yaml
port: 7880
rtc:
  tcp_port: 7881
  udp_port: 7882
  use_external_ip: false
keys:
  devkey: secret
```

### Frontend Configuration

Vite proxies `/api/*` calls to the Rust backend to prevent CORS issues during development:
- Proxy rule in [`vite.config.ts`](file:///z:/projects/meet-app/meet-frontend/vite.config.ts):
  ```ts
  server: {
    host: '0.0.0.0',
    port: 5173,
    proxy: {
      '/api': {
        target: 'http://localhost:3000',
        changeOrigin: true,
      },
    },
  }
  ```

---

## 📡 API Reference

### `GET /health`
Verifies backend service health.

- **Request**: `GET /health`
- **Response**: `200 OK`
  ```json
  {
    "service": "meet-backend",
    "status": "healthy"
  }
  ```

---

### `POST /api/token`
Generates a signed LiveKit JWT access token for a meeting participant.

- **Request**: `POST /api/token`
- **Headers**: `Content-Type: application/json`
- **Body**:
  ```json
  {
    "room_name": "engineering-sync",
    "participant_name": "Alice Smith",
    "identity": "optional-custom-identity"
  }
  ```
- **Response**: `200 OK`
  ```json
  {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "livekit_url": "ws://localhost:7880"
  }
  ```
- **Errors**:
  - `400 Bad Request` if `room_name` or `participant_name` is missing or empty.
  - `500 Internal Server Error` if token signing encounters an error.

---

## 📱 Testing Across Multiple Devices & LAN

To test calls between different devices (e.g., your laptop and an iPad or phone on the same Wi-Fi network):

1. **Find your host machine's local IP address**:
   - Windows: Run `ipconfig` (look for `IPv4 Address`, e.g., `192.168.1.100`).
   - macOS / Linux: Run `ifconfig` or `ip a`.
2. **Access the frontend from the mobile device**:
   - Open browser on iPad / phone: `http://192.168.1.100:5173`.
3. **Camera & Microphone Permissions**:
   - Modern mobile browsers restrict `getUserMedia` over plain HTTP unless accessing `localhost`.
   - **Chrome on Android**: Allows specifying flags via `chrome://flags/#unsafely-treat-insecure-origin-as-secure`.
   - **Safari on iOS**: Requires HTTPS or connecting via a tunneling tool like [ngrok](https://ngrok.com/) or [Cloudflare Tunnels](https://developers.cloudflare.com/pages/how-to/preview-with-cloudflare-tunnel/):
     ```bash
     ngrok http 5173
     ```
4. **Join the same Room Name** on both devices to verify video, audio, screen sharing, and active speaker detection.

---

## 🔮 Future Roadmap

- [ ] **In-Call Real-Time Chat**: Peer-to-peer data channel messaging with emoji reactions and file sharing.
- [ ] **End-to-End Encryption (E2EE)**: Implementation of WebRTC Insertable Streams for zero-trust encryption.
- [ ] **Cloud Egress & Recording**: Automated composite video recording to MP4 / WebM with direct S3 bucket upload.
- [ ] **Virtual Backgrounds & Blur**: Client-side background segmentation using WebAssembly and MediaPipe Selfie Segmentation.
- [ ] **Breakout Rooms**: Sub-room division with host broadcast announcements and automated timers.
- [ ] **User Authentication & Room Reservations**: PostgreSQL or SQLite persistence with OAuth / SSO for calendar-integrated scheduled meetings.
- [ ] **Noise Suppression**: WebAudio DSP noise suppression filter (RNNoise) for background chatter reduction.

---

## 📄 License

This project is licensed under the [MIT License](file:///z:/projects/meet-app/LICENSE). Feel free to use, modify, and distribute it for personal or commercial projects.
