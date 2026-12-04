// Entry navigateur (lazy-loaded) : expose les scènes Three.js du portfolio à la demande.
import { ArchDiagram3D } from "./arch3d.ts";
import { OceanDepth3D } from "./ocean-depth3d.ts";

declare global {
  interface Window {
    ArchDiagram3D: typeof ArchDiagram3D;
    OceanDepth3D: typeof OceanDepth3D;
  }
}

window.ArchDiagram3D = ArchDiagram3D;
window.OceanDepth3D = OceanDepth3D;
