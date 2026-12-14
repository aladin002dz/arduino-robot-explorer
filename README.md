# Rover Lab · Arduino Robot Explorer

[**Launch Rover Lab ↗**](https://mahfoudh.dev/arduino-robot-explorer/) · [Build and deployment](https://github.com/aladin002dz/arduino-robot-explorer/actions/workflows/pages.yml)

How does a robot decide which way to turn? Take apart a four-wheel Arduino rover in 3D, then follow the sensor readings that guide it around an obstacle.

[![Rover Lab showing the assembled rover and its eight selectable components](docs/explorer.jpg)](https://mahfoudh.dev/arduino-robot-explorer/)

Use the language menu to switch between **English**, **Français** and **العربية**. Arabic uses a right-to-left layout. Your browser remembers the choice.

## Explore the hardware

Drag to orbit and scroll or pinch to zoom. Select a component on the model or in the list to learn what it does.

- **Explode** separates the assemblies. Find the servo beneath the ultrasonic sensor.
- **X-ray** reveals the battery pack between the chassis plates.
- **Eye icons** hide individual parts. The curved arrow restores the complete model and camera.

## Try a navigation experiment

1. Choose **Watch demo** and then **Next step**. The rover stops when the gap reaches 25 cm.
2. Step through the left and right scans. Compare the two distances and predict the turn.
3. Advance once more to check your prediction. Select **Mirror course and restart** to see how the decision changes.

![Rover stopped in front of an obstacle with the sensor distance and decision steps visible](docs/simulation.jpg)

The simulation measures distance along a single ray at an illustrative scale. A physical ultrasonic sensor measures the round-trip travel time of a sound pulse. The model omits wiring, some mounting hardware and electrical behavior.

## Run locally

Use Node.js 24 and npm. The viewer requires a browser with WebGL 2.

```sh
git clone https://github.com/aladin002dz/arduino-robot-explorer.git
cd arduino-robot-explorer
npm ci
npm run dev
```

| Command | Purpose |
| --- | --- |
| `npm run build` | Build the static site in `dist/` with relative asset paths |
| `npx vite preview` | Serve the production build locally |
| `node check.mjs` | Exercise both turn directions and capture desktop and mobile screenshots using installed Google Chrome |

## Project guide

- [main.js](main.js) builds the rover from Three.js geometry and handles selection, camera controls and model views.
- [demo.js](demo.js) runs the course, sensor measurements and steering decisions.
- [i18n.js](i18n.js) manages translations, reading direction and language preferences.
- [index.html](index.html) and [style.css](style.css) define the interface and responsive layout.

[GitHub Actions](.github/workflows/pages.yml) builds pull requests and deploys successful builds from `main` to GitHub Pages.
