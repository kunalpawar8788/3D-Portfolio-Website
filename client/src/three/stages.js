// How the 3D centerpiece looks while each section is on screen.
// side: which side of the screen the core floats to (-1 left, 1 right, 0 center).
export const STAGES = {
  home: { shape: "icosahedron", color: "#3b5bdb", emissive: "#1e1b4b", side: 1, distort: 0.4 },
  about: { shape: "torusKnot", color: "#7c3aed", emissive: "#2e1065", side: 1, distort: 0.25 },
  experience: { shape: "octahedron", color: "#0ea5e9", emissive: "#082f49", side: -1, distort: 0.3 },
  skills: { shape: "torus", color: "#6366f1", emissive: "#1e1b4b", side: 1, distort: 0.3 },
  "ai-workflow": { shape: "sphere", color: "#8b5cf6", emissive: "#2e1065", side: -1, distort: 0.6 },
  projects: { shape: "dodecahedron", color: "#06b6d4", emissive: "#083344", side: -1, distort: 0.35 },
  certifications: { shape: "knot2", color: "#a855f7", emissive: "#3b0764", side: 1, distort: 0.2 },
  research: { shape: "sphere", color: "#2563eb", emissive: "#172554", side: -1, distort: 0.55 },
  contact: { shape: "icosahedron", color: "#22d3ee", emissive: "#164e63", side: 1, distort: 0.45 },
};

export const STAGE_IDS = Object.keys(STAGES);
