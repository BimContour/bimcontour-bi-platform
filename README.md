# BI Platform

Shared server and Vue sources for the BimContour BI products. Each product supplies its own data-source adapter and UI and pins this repository as the `platform` submodule.

From a product checkout with its submodules initialized, run `node platform/build.mjs` using Node.js 24. The script assembles the runnable application in `generated/`. Edit the product or platform sources and regenerate after changes.

BimContour BI also pins the Viewer as a sibling submodule of the platform.
For that profile the build copies the Viewer engine into the generated web app.
The product adapter supplies its transport. Other profiles retain their existing renderer.
