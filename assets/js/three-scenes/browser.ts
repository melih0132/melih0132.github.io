// Entry navigateur (lazy-loaded) : expose ArchDiagram3D pour les fiches projets.
import { ArchDiagram3D } from "./arch3d.ts";

declare global {
  interface Window {
    ArchDiagram3D: typeof ArchDiagram3D;
  }
}

window.ArchDiagram3D = ArchDiagram3D;
