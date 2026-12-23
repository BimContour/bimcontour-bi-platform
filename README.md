# BI Platform

Shared server and Vue sources for the BimContour BI products. Each product supplies its own data-source adapter and UI and pins this repository as the `platform` submodule.

From a product checkout with its submodules initialized, run `node platform/build.mjs` using Node.js 24. The script assembles the runnable application in `generated/`. Edit the product or platform sources and regenerate after changes.
