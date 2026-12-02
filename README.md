# HND GEST — 3D Gesture Control Studio

**EXPLORE THE DIGITAL WORLD WITH YOUR HANDS.**

HND GEST (`HND = Hand · GEST = Gesture`) is an interactive 3D spatial computing and exploration web application powered by **React**, **TypeScript**, **Three.js / React Three Fiber**, **MediaPipe Tasks Vision**, **Tailwind CSS**, and **Framer Motion**.

## Website Preview

![Landing Hero](docs/media/01-landing-hero.png)

| Lab Explorer | Automotive Lab (Exploded) |
|---|---|
| ![Lab Explorer](docs/media/02-lab-explorer.png) | ![Automotive Lab](docs/media/03-automotive-exploded.png) |

| Jet Engine Lab (Exploded) | Spacecraft Lab — ISS (Exploded) |
|---|---|
| ![Jet Engine Lab](docs/media/04-jet-engine-exploded.png) | ![Spacecraft Lab](docs/media/05-spacecraft-iss-exploded.png) |

> **3D Showcase Video**: [Watch Website 3D Walkthrough (`docs/media/hnd-gest-showcase.webm`)](docs/media/hnd-gest-showcase.webm)

## Features

- **Real-Time Webcam Hand Tracking**: Local in-browser MediaPipe hand landmark detection supporting 1-hand and 2-hand gestures with 1-Euro smoothing and zero video uploads.
- **Spatial Gesture Controls**:
  - **Open Palm**: Orbit 360° & expand spatial field
  - **Closed Fist**: Pose Lock (freeze angle & separation state)
  - **Pinch**: Precision pan & object grab
  - **Two-Hand Distance**: Continuous real-time 3D exploded-view separation (`0%–100%`) & zoom
  - **Pointing**: GPU-composited spatial selection cursor
  - **Thumbs Up**: Reset model & camera view
- **Interactive 3D Environments**:
  - **Automotive Lab**: Realistic PBR GLB vehicle with 51-mesh hierarchical exploded view & interior cockpit view
  - **Jet Engine Lab**: High-bypass aerospace turbofan with 22 twisted titanium blades, axial compressor, combustor & axial exploded view
  - **Spacecraft Lab (ISS Orbital)**: Multi-tier International Space Station with merged-geometry Integrated Truss, Photovoltaic Arrays & iROSA, HRS Radiators, USOS & Russian modules, and spinning thermal/avionics motion fans
  - **Cosmic Universe**: Central Energy Sphere, interactive planets & reactive particle formations
- **Futuristic Cyber-Blue Studio UI**:
  - Animated character/word reveal typography, React Bits `CircularText` orbital trigger, `TrueFocus` footer, floating Vision Telemetry panel, and Dark/Light theme support.

## Local Development

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
```

---

CREATED BY DINESH
