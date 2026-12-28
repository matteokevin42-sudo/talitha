# TALITHA – Medical Education

Interactive 3D anatomy atlas and medical education app, in Italian. Male and female body, tools to hide, fade, paint, label and dissect structures, muscle origins and insertions, bony landmarks, guided tours, radiology volumes, exercises and study cards.

This repository contains the **complete source code** and the **modified 3D models**, publicly available under [CC BY-SA 4.0](LICENSE), without further restrictions. Third-party parts keep their own licences: see [ATTRIBUTION.md](ATTRIBUTION.md).

> **Educational use only.** TALITHA is not a medical device and does not diagnose, treat, cure or prevent any medical condition. Texts were written with AI assistance and have **not** been reviewed by a health professional. Do not use it for clinical decisions.

## Build

Requires Node.js 20 or later (24 for the mobile apps).

```
npm install
npm run build
```

The app is written to `dist/`. Serve that folder with any static web server, for example `npx serve dist`.

Android and iOS: `npm run app`, then open `android/` in Android Studio or `ios/App/App.xcodeproj` in Xcode. GitHub Actions builds both at every push.

## Structure

| Path | Content |
|---|---|
| `src/` | Application code, ES modules, three.js |
| `risorse/` | 3D models (`.bin`, int16 positions and uint16 indices, gzip), names, anatomical tree, landmarks, volumes, images |
| `strumenti-dati/` | Python scripts that rebuild the model files from the Z-Anatomy Blender file |
| `android/`, `ios/` | Mobile containers (Capacitor) |
| `prove/`, `negozi/` | Simulator tests, store material |
| `legale/` | Provenance register, credits, licence notes |

## Italiano

Atlante anatomico 3D e app di formazione medico-sanitaria. Codice sorgente completo e modelli 3D modificati, con licenza CC BY-SA 4.0. Solo uso formativo: TALITHA non è un dispositivo medico e i testi, scritti con l’aiuto dell’intelligenza artificiale, non sono stati revisionati da un professionista sanitario. Per compilare: `npm install`, poi `npm run build`.
