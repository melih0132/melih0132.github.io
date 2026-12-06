// Entry navigateur (lazy-loaded) : expose les scènes Three.js du portfolio à la demande.
import { ArchDiagram3D } from "./arch3d.ts";

declare global {
  interface Window {
    ArchDiagram3D: typeof ArchDiagram3D;
  }
}

window.ArchDiagram3D = ArchDiagram3D;
