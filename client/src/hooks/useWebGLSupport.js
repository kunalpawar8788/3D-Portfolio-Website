import { useState } from "react";

let cached = null;

export const detectWebGL = () => {
  if (cached !== null) return cached;
  try {
    const canvas = document.createElement("canvas");
    const context =
      canvas.getContext("webgl2") || canvas.getContext("webgl") || canvas.getContext("experimental-webgl");
    cached = Boolean(window.WebGLRenderingContext && context);
  } catch {
    cached = false;
  }
  return cached;
};

export const useWebGLSupport = () => {
  const [supported] = useState(() => (typeof window === "undefined" ? false : detectWebGL()));
  return supported;
};
