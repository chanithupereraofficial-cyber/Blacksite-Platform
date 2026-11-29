<<<<<<< HEAD
<<<<<<< HEAD
<<<<<<< HEAD
# Blacksite-Platform
=======
# BLACKSITE: 15 — Immersive First-Person Cybersecurity CTF

> *"A restricted facility. One objective. Fifteen minutes. Find the path. Capture the flag."*

**BLACKSITE: 15** is a cinematic, browser-based, first-person cyber-thriller Capture The Flag (CTF) game. Rather than interacting with a standard web dashboard, players explore a 3D nighttime luxury casino complex in full first-person 3D, investigating connected hardware, exploiting unauthenticated IoT controllers, pivoting through industrial SCADA relays, auditing security firewalls, and extracting a high-value encrypted token before the strict 15-minute lockdown expires.

---

## Technical Stack

- **Frontend Core**: React 18, TypeScript, Vite
- **3D Graphics & Engine**: Three.js, `@react-three/fiber`, `@react-three/drei`
- **Styling & UI**: Tailwind CSS, Lucide Icons, Custom Tactical CRT/Scanline Shaders
- **Audio Synthesis**: Zero-dependency procedural Web Audio API engine (ambient drone, footsteps, hydraulic solenoid hisses, terminal clicks, victory fanfares)
- **Deployment Platform**: Netlify (preconfigured with SPA redirects and security headers)

---

## 1. Prerequisites

Before running or building the project, ensure you have:
- **Node.js**: v18.0.0 or higher (v20+ recommended)
- **npm**: v9.0.0 or higher (or pnpm / yarn)
- A modern desktop web browser with WebGL 2.0 and Pointer Lock API support (Chrome, Firefox, Edge, Safari, Brave)

---

## 2. Installing Dependencies

Clone the repository and install dependencies:

```bash
git clone https://github.com/your-username/blacksite15.git
cd blacksite15
npm install
```

---

## 3. Starting the Local Development Server

Start Vite's fast HMR development server:

```bash
npm run dev
```

Open your browser to `http://localhost:5173` (or the URL displayed in your console).

---

## 4. Building for Production

Compile TypeScript and build the optimized production bundle:

```bash
npm run build
```

The output will be generated inside the `dist/` directory.

---

## 5. Previewing the Production Build Locally

To test the compiled production artifacts locally using Vite's preview server:

```bash
npm run preview
```

---

## 6. Pushing the Source to GitHub

To publish the code to your GitHub account:

```bash
# Initialize git repository if not already initialized
git init

# Add all files to staging
git add .

# Create the initial commit
git commit -m "feat: initial commit for BLACKSITE: 15"

# Link your remote GitHub repository
git remote add origin https://github.com/<your-username>/blacksite15.git

# Push to the main branch
git branch -M main
git push -u origin main
```

---

## 7. Importing the GitHub Repository into Netlify

1. Log in to [Netlify](https://app.netlify.com/).
2. Click **"Add new site"** > **"Import an existing project"**.
3. Select **GitHub** as your Git provider and authorize Netlify.
4. Search for and select your `blacksite15` repository.

---

## 8. Setting Build and Publish Options

Netlify will automatically detect the configuration in `netlify.toml`. Verify the settings:
- **Build command**: `npm run build`
- **Publish directory**: `dist`
- **Functions directory**: *(leave blank for frontend prototype)*

Click **"Deploy site"**. Netlify will build and deploy the application to a high-speed global CDN.

---

## 9. Configuring Environment Variables for Any Future Backend

In the Netlify dashboard:
1. Navigate to **Site configuration** > **Environment variables**.
2. Add variables for any future authoritative backend validation server:
   - `VITE_API_URL`: URL of the remote validation service (e.g., `https://api.blacksite15.internal/api`)
   - `VITE_CHALLENGE_INSTANCE_ID`: Dynamic session / sandbox identifier

*Note: Frontend environment variables prefixed with `VITE_` are bundled into client-accessible JavaScript. Never store server-side private keys or unhashed flags in frontend variables.*

---

## 10. Understanding the Prototype's Security Limitations

This application is designed as an interactive first-person proof-of-concept and training CTF experience:

1. **Client-Side Simulation**: All network traffic, terminal commands, files, and SCADA relays are entirely simulated inside the browser sandbox using React state.
2. **Flag Validation Isolation**: In this standalone prototype, the final flag checksum is verified client-side so that the CTF game can be deployed as an independent static site on Netlify without requiring a live database server.
3. **Production Hardening Recommendation**: For public competitive CTF tournaments, the flag validator in `src/game/gameState.ts` and `src/game/puzzleData.ts` should be connected to a remote backend endpoint (such as Netlify Serverless Functions or an isolated Docker sandbox) that validates sessions, rate limits attempts, and stores the authoritative flag token server-side.
4. **Developer Mode**: A built-in developer override (`Ctrl+Shift+D` or in-game `dev_unlock_all` command) is provided to facilitate grading, testing, and automated evaluation without requiring manual puzzle solving.

---

## Controls Reference

| Control | Action |
| :--- | :--- |
| **W, A, S, D** | Move forward, left, backward, right |
| **Mouse** | Look around (Pointer Lock) |
| **E / Click** | Interact with highlighted terminals, keypads, and consoles |
| **Shift** | Tactical Sprint |
| **Tab** | Open / Close Discovered Evidence Ledger |
| **H** | Request progressive intelligence hint (-150 pts) |
| **Esc** | Release pointer lock / Dismiss active modal |

---

## License

MIT © 2026 BLACKSITE: 15 Team. Created for cybersecurity education and immersive puzzle gaming.
>>>>>>> 55c7f54 (first commit)
=======
# Blacksite-Platform
>>>>>>> fedfb2bb6c08d0beb07c9e67964bd63858cd5e03
=======
# Blacksite-Platform
>>>>>>> 4d2d52cb48655f71f8e08695524f629ef07f1197
