import { Float, MeshDistortMaterial } from "@react-three/drei";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";

import { STAGES } from "./stages";

// Pointer position shared by everything in the scene, in normalized device coords (-1..1).
// Tracked on window so HTML layered over the canvas doesn't block it.
const pointer = { x: 0, y: 0 };

const usePointerTracking = () => {
  useEffect(() => {
    const onMove = (event) => {
      pointer.x = (event.clientX / window.innerWidth) * 2 - 1;
      pointer.y = -((event.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);
};

// 0 at the top of the page, 1 once the hero has scrolled out of view.
const heroScrollProgress = () => Math.min(1, Math.max(0, window.scrollY / window.innerHeight));
// 0..1 across the whole page, used to keep the scene moving as you scroll through every section.
const pageScrollProgress = () => {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  return max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
};

const makeGlowTexture = () => {
  const size = 256;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const context = canvas.getContext("2d");
  const gradient = context.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  gradient.addColorStop(0, "rgba(140, 160, 255, 0.85)");
  gradient.addColorStop(0.35, "rgba(99, 102, 241, 0.35)");
  gradient.addColorStop(1, "rgba(0, 0, 0, 0)");
  context.fillStyle = gradient;
  context.fillRect(0, 0, size, size);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
};

const CoreGeometry = ({ shape, detail }) => {
  switch (shape) {
    case "torusKnot":
      return <torusKnotGeometry args={[0.85, 0.3, detail * 8, detail * 2]} />;
    case "knot2":
      return <torusKnotGeometry args={[0.8, 0.22, detail * 8, detail * 2, 3, 4]} />;
    case "octahedron":
      return <octahedronGeometry args={[1.35, detail]} />;
    case "torus":
      return <torusGeometry args={[0.95, 0.42, detail * 3, detail * 6]} />;
    case "dodecahedron":
      return <dodecahedronGeometry args={[1.3, detail]} />;
    case "sphere":
      return <sphereGeometry args={[1.2, detail * 5, detail * 5]} />;
    default:
      return <icosahedronGeometry args={[1.25, detail]} />;
  }
};

/**
 * Central object: a glassy core that morphs into a new shape and colour for each
 * section, wrapped in a wireframe shell and orbiting rings.
 */
const Core = ({ detail, stage, compact }) => {
  const group = useRef(null);
  const morph = useRef(null);
  const shell = useRef(null);
  const ringA = useRef(null);
  const ringB = useRef(null);
  const material = useRef(null);
  const glowMaterial = useRef(null);
  const glow = useMemo(makeGlowTexture, []);
  const [shownShape, setShownShape] = useState(stage.shape);
  const targetColor = useMemo(() => new THREE.Color(), []);
  const targetEmissive = useMemo(() => new THREE.Color(), []);
  const pulse = useRef(0);

  useEffect(() => () => glow.dispose(), [glow]);

  // Click anywhere in the hero to send a pulse through the core.
  useEffect(() => {
    const onClick = (event) => {
      if (window.scrollY < window.innerHeight * 0.8 && !event.target.closest?.("a, button, input, textarea, select")) {
        pulse.current = 1;
      }
    };
    window.addEventListener("pointerdown", onClick);
    return () => window.removeEventListener("pointerdown", onClick);
  }, []);

  useFrame((state, delta) => {
    const progress = heroScrollProgress();
    const page = pageScrollProgress();
    const t = state.clock.elapsedTime;
    pulse.current = Math.max(0, pulse.current - delta * 1.6);

    if (group.current) {
      group.current.rotation.y = THREE.MathUtils.damp(group.current.rotation.y, pointer.x * 0.6 + page * Math.PI * 4, 3, delta);
      group.current.rotation.x = THREE.MathUtils.damp(group.current.rotation.x, -pointer.y * 0.35 + page * Math.PI, 3, delta);
      // Glide to this section's side of the screen.
      const inHero = progress < 0.85;
      const targetX = compact ? (inHero ? 0 : stage.side * 0.9) : inHero ? 1.8 : stage.side * 3.1;
      const targetY = compact ? (inHero ? 0.7 : 0.4) : inHero ? 0 : 0.3 + Math.sin(t * 0.5) * 0.15;
      group.current.position.x = THREE.MathUtils.damp(group.current.position.x, targetX, 2.2, delta);
      group.current.position.y = THREE.MathUtils.damp(group.current.position.y, targetY, 2.2, delta);
      const baseScale = (compact ? 0.75 : 1) * (inHero ? 1 : 0.8);
      group.current.scale.setScalar(THREE.MathUtils.damp(group.current.scale.x, baseScale + pulse.current * 0.25, 5, delta));
    }

    // Morph: shrink out, swap geometry, spring back in with a twist.
    if (morph.current) {
      const needsSwap = shownShape !== stage.shape;
      const target = needsSwap ? 0 : 1;
      const next = THREE.MathUtils.damp(morph.current.scale.x, target, needsSwap ? 9 : 5, delta);
      morph.current.scale.setScalar(next);
      morph.current.rotation.z += delta * (needsSwap ? 8 : 0.15);
      if (needsSwap && next < 0.04) setShownShape(stage.shape);
    }

    if (material.current) {
      const k = 1 - Math.exp(-3 * delta);
      material.current.color.lerp(targetColor.set(stage.color), k);
      material.current.emissive.lerp(targetEmissive.set(stage.emissive), k);
      material.current.distort = THREE.MathUtils.damp(material.current.distort, stage.distort + pulse.current * 0.5, 3, delta);
      material.current.emissiveIntensity = 0.6 + pulse.current * 2;
    }
    if (glowMaterial.current) {
      glowMaterial.current.color.lerp(targetColor.set(stage.color).offsetHSL(0, 0, 0.25), 1 - Math.exp(-3 * delta));
      glowMaterial.current.opacity = 0.55 + pulse.current * 0.4 + Math.sin(t * 1.5) * 0.05;
    }
    if (shell.current) shell.current.rotation.y -= delta * 0.12;
    if (ringA.current) ringA.current.rotation.z += delta * 0.25;
    if (ringB.current) ringB.current.rotation.z -= delta * 0.18;
  });

  return (
    <group ref={group}>
      <sprite scale={[7, 7, 1]}>
        <spriteMaterial ref={glowMaterial} map={glow} transparent depthWrite={false} blending={THREE.AdditiveBlending} opacity={0.55} />
      </sprite>

      <group ref={morph}>
        <mesh>
          <CoreGeometry shape={shownShape} detail={detail} />
          <MeshDistortMaterial
            ref={material}
            color={stage.color}
            emissive={stage.emissive}
            emissiveIntensity={0.6}
            roughness={0.12}
            metalness={0.7}
            distort={stage.distort}
            speed={1.8}
          />
        </mesh>
      </group>

      <mesh ref={shell} scale={1.6}>
        <icosahedronGeometry args={[1, 1]} />
        <meshBasicMaterial color="#7dd3fc" wireframe transparent opacity={0.14} />
      </mesh>

      <mesh ref={ringA} rotation={[Math.PI / 2.3, 0.2, 0]}>
        <torusGeometry args={[2.3, 0.008, 8, 160]} />
        <meshBasicMaterial color="#60a5fa" transparent opacity={0.55} />
      </mesh>
      <mesh ref={ringB} rotation={[Math.PI / 1.8, -0.5, 0.4]}>
        <torusGeometry args={[2.7, 0.006, 8, 160]} />
        <meshBasicMaterial color="#a78bfa" transparent opacity={0.4} />
      </mesh>

      <NeuralOrbit compact={compact} />
    </group>
  );
};

/**
 * A "neural network" shell around the core: glowing nodes on a sphere, links between
 * neighbours, and signals that travel along the links.
 */
const NeuralOrbit = ({ compact }) => {
  const group = useRef(null);
  const linkMaterial = useRef(null);
  const signals = useRef([]);
  const glow = useMemo(makeGlowTexture, []);
  useEffect(() => () => glow.dispose(), [glow]);

  const { nodePositions, linePositions, edges } = useMemo(() => {
    const count = compact ? 22 : 40;
    const radius = 3.1;
    const nodes = [];
    const golden = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < count; i += 1) {
      const y = 1 - (i / (count - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const theta = golden * i;
      const jitter = 0.85 + Math.random() * 0.3;
      nodes.push(new THREE.Vector3(Math.cos(theta) * r * radius * jitter, y * radius * jitter, Math.sin(theta) * r * radius * jitter));
    }
    const pairs = [];
    for (let a = 0; a < nodes.length; a += 1) {
      for (let b = a + 1; b < nodes.length; b += 1) {
        if (nodes[a].distanceTo(nodes[b]) < radius * 0.62) pairs.push([a, b]);
      }
    }
    const lines = new Float32Array(pairs.length * 6);
    pairs.forEach(([a, b], index) => {
      lines.set([nodes[a].x, nodes[a].y, nodes[a].z, nodes[b].x, nodes[b].y, nodes[b].z], index * 6);
    });
    const points = new Float32Array(nodes.length * 3);
    nodes.forEach((node, index) => points.set([node.x, node.y, node.z], index * 3));
    return { nodePositions: points, linePositions: lines, edges: pairs.map(([a, b]) => [nodes[a], nodes[b]]) };
  }, [compact]);

  const signalCount = compact ? 5 : 10;
  const signalState = useMemo(
    () => Array.from({ length: signalCount }, () => ({ edge: Math.floor(Math.random() * edges.length), t: Math.random(), speed: 0.4 + Math.random() * 0.6 })),
    [edges.length, signalCount]
  );

  useFrame((state, delta) => {
    if (group.current) {
      group.current.rotation.y += delta * 0.06;
      group.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.1) * 0.2;
    }
    if (linkMaterial.current) linkMaterial.current.opacity = 0.16 + Math.sin(state.clock.elapsedTime * 1.2) * 0.05;
    signalState.forEach((signal, index) => {
      signal.t += delta * signal.speed;
      if (signal.t > 1) {
        signal.t = 0;
        signal.edge = Math.floor(Math.random() * edges.length);
      }
      const mesh = signals.current[index];
      const edge = edges[signal.edge];
      if (mesh && edge) mesh.position.lerpVectors(edge[0], edge[1], signal.t);
    });
  });

  return (
    <group ref={group}>
      <lineSegments>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" count={linePositions.length / 3} array={linePositions} itemSize={3} />
        </bufferGeometry>
        <lineBasicMaterial ref={linkMaterial} color="#818cf8" transparent opacity={0.18} depthWrite={false} blending={THREE.AdditiveBlending} />
      </lineSegments>
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" count={nodePositions.length / 3} array={nodePositions} itemSize={3} />
        </bufferGeometry>
        <pointsMaterial map={glow} color="#bae6fd" size={0.32} sizeAttenuation transparent depthWrite={false} blending={THREE.AdditiveBlending} />
      </points>
      {signalState.map((_, index) => (
        <sprite key={index} ref={(node) => (signals.current[index] = node)} scale={[0.35, 0.35, 1]}>
          <spriteMaterial map={glow} color="#67e8f9" transparent depthWrite={false} blending={THREE.AdditiveBlending} />
        </sprite>
      ))}
    </group>
  );
};

const SHAPES = [
  { type: "octahedron", position: [-5.4, 2.6, -3], scale: 0.42, color: "#60a5fa" },
  { type: "torus", position: [3.7, 1.4, -2], scale: 0.38, color: "#a78bfa" },
  { type: "tetrahedron", position: [-5.2, -2.8, -3], scale: 0.45, color: "#22d3ee" },
  { type: "box", position: [3.3, -1.7, -1], scale: 0.36, color: "#818cf8" },
  { type: "dodecahedron", position: [1.4, 3, -3], scale: 0.3, color: "#38bdf8" },
  { type: "torusKnot", position: [1.2, -3.1, -2.5], scale: 0.24, color: "#c4b5fd" },
];

const ShapeGeometry = ({ type }) => {
  switch (type) {
    case "octahedron":
      return <octahedronGeometry args={[1, 0]} />;
    case "torus":
      return <torusGeometry args={[1, 0.32, 16, 48]} />;
    case "tetrahedron":
      return <tetrahedronGeometry args={[1, 0]} />;
    case "box":
      return <boxGeometry args={[1.2, 1.2, 1.2]} />;
    case "dodecahedron":
      return <dodecahedronGeometry args={[1, 0]} />;
    default:
      return <torusKnotGeometry args={[1, 0.3, 64, 8]} />;
  }
};

/** Floating geometric shapes with a parallax offset driven by the pointer. */
const FloatingShapes = ({ count }) => {
  const group = useRef(null);

  useFrame((state, delta) => {
    if (!group.current) return;
    group.current.position.x = THREE.MathUtils.damp(group.current.position.x, pointer.x * 0.5, 2, delta);
    group.current.position.y = THREE.MathUtils.damp(group.current.position.y, pointer.y * 0.3, 2, delta);
  });

  return (
    <group ref={group}>
      {SHAPES.slice(0, count).map((shape, index) => (
        <Float key={shape.type} speed={1.2 + index * 0.15} rotationIntensity={1.2} floatIntensity={1.4}>
          <mesh position={shape.position} scale={shape.scale}>
            <ShapeGeometry type={shape.type} />
            <meshStandardMaterial
              color={shape.color}
              emissive={shape.color}
              emissiveIntensity={0.35}
              roughness={0.25}
              metalness={0.7}
              wireframe={index % 2 === 1}
            />
          </mesh>
        </Float>
      ))}
    </group>
  );
};

const particleVertex = /* glsl */ `
  uniform float uTime;
  uniform vec2 uMouse;
  uniform float uPixelRatio;
  attribute float aScale;
  attribute vec3 aColor;
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    vec3 p = position;
    // Gentle drift
    p.y += sin(uTime * 0.25 + position.x * 0.6) * 0.12;
    p.x += cos(uTime * 0.2 + position.y * 0.5) * 0.12;

    vec4 modelPosition = modelMatrix * vec4(p, 1.0);

    // Push particles away from the pointer (projected roughly onto the scene plane).
    vec2 toMouse = modelPosition.xy - uMouse;
    float dist = length(toMouse);
    float force = smoothstep(1.8, 0.0, dist);
    modelPosition.xy += normalize(toMouse + 0.0001) * force * 0.6;

    vec4 viewPosition = viewMatrix * modelPosition;
    gl_Position = projectionMatrix * viewPosition;
    gl_PointSize = aScale * 26.0 * uPixelRatio * (1.0 / -viewPosition.z);
    vColor = aColor;
    vAlpha = 0.35 + force * 0.65;
  }
`;

const particleFragment = /* glsl */ `
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    float d = length(gl_PointCoord - 0.5);
    float strength = smoothstep(0.5, 0.0, d);
    if (strength < 0.01) discard;
    gl_FragColor = vec4(vColor, strength * vAlpha);
  }
`;

/** GPU particle field that parts around the pointer. One draw call. */
const Particles = ({ count }) => {
  const material = useRef(null);
  const points = useRef(null);
  const { viewport } = useThree();

  const { positions, scales, colors } = useMemo(() => {
    const palette = [new THREE.Color("#60a5fa"), new THREE.Color("#a78bfa"), new THREE.Color("#22d3ee"), new THREE.Color("#e0e7ff")];
    const positionArray = new Float32Array(count * 3);
    const scaleArray = new Float32Array(count);
    const colorArray = new Float32Array(count * 3);
    for (let i = 0; i < count; i += 1) {
      positionArray[i * 3] = (Math.random() - 0.5) * 18;
      positionArray[i * 3 + 1] = (Math.random() - 0.5) * 11;
      positionArray[i * 3 + 2] = (Math.random() - 0.5) * 8 - 1.5;
      scaleArray[i] = 0.4 + Math.random() * 1.2;
      const color = palette[i % palette.length];
      colorArray[i * 3] = color.r;
      colorArray[i * 3 + 1] = color.g;
      colorArray[i * 3 + 2] = color.b;
    }
    return { positions: positionArray, scales: scaleArray, colors: colorArray };
  }, [count]);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector2(99, 99) },
      uPixelRatio: { value: Math.min(window.devicePixelRatio, 1.5) },
    }),
    []
  );

  useFrame((state, delta) => {
    if (points.current) {
      // The particle field turns slowly as you scroll, giving depth to every section.
      points.current.rotation.y = THREE.MathUtils.damp(points.current.rotation.y, pageScrollProgress() * Math.PI * 0.6, 2, delta);
    }
    if (!material.current) return;
    material.current.uniforms.uTime.value = state.clock.elapsedTime;
    const target = material.current.uniforms.uMouse.value;
    target.x = THREE.MathUtils.lerp(target.x, (pointer.x * viewport.width) / 2, 0.08);
    target.y = THREE.MathUtils.lerp(target.y, (pointer.y * viewport.height) / 2, 0.08);
  });

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
        <bufferAttribute attach="attributes-aScale" count={count} array={scales} itemSize={1} />
        <bufferAttribute attach="attributes-aColor" count={count} array={colors} itemSize={3} />
      </bufferGeometry>
      <shaderMaterial
        ref={material}
        vertexShader={particleVertex}
        fragmentShader={particleFragment}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
};

/** Camera eases toward the pointer and dollies back as the hero scrolls away. */
const CameraRig = () => {
  useFrame((state, delta) => {
    const progress = heroScrollProgress();
    const page = pageScrollProgress();
    const { camera } = state;
    camera.position.x = THREE.MathUtils.damp(camera.position.x, pointer.x * 0.6, 2.5, delta);
    camera.position.y = THREE.MathUtils.damp(camera.position.y, pointer.y * 0.4 + Math.sin(page * Math.PI * 2) * 1.2, 2.5, delta);
    camera.position.z = THREE.MathUtils.damp(camera.position.z, 7 + progress * 2.5, 3, delta);
    camera.lookAt(0, 0, 0);
  });
  return null;
};

const HeroScene = ({ active = true, compact = false, reducedMotion = false, stageId = "home" }) => {
  const stage = STAGES[stageId] || STAGES.home;
  usePointerTracking();

  // Offscreen: stop rendering entirely. Reduced motion: render on demand only.
  const frameloop = !active ? "never" : reducedMotion ? "demand" : "always";

  return (
    <Canvas
      frameloop={frameloop}
      dpr={compact ? [1, 1.25] : [1, 1.6]}
      camera={{ position: [0, 0, 7], fov: compact ? 55 : 45 }}
      gl={{ antialias: !compact, alpha: true, powerPreference: "high-performance" }}
      aria-hidden="true"
    >
      <ambientLight intensity={0.35} />
      <pointLight position={[4, 3, 4]} intensity={40} color="#60a5fa" />
      <pointLight position={[-4, -2, 3]} intensity={30} color="#8b5cf6" />
      <pointLight position={[0, 4, -3]} intensity={18} color="#22d3ee" />
      {!reducedMotion && <CameraRig />}
      <Core detail={compact ? 8 : 16} stage={stage} compact={compact} />
      <FloatingShapes count={compact ? 3 : SHAPES.length} />
      <Particles count={compact ? 500 : 1400} />
    </Canvas>
  );
};

export default HeroScene;
