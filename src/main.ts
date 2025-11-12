// Imports and runs the Flick main-thread renderer
import { renderer } from "@flick/core/renderer";

// This file only needs to do one thing:
// Create the worker that will run your *actual* app.
const worker = new Worker(new URL("./app.worker.ts", import.meta.url), {
  type: "module",
});

// Connect the renderer to the worker
renderer(worker);
