import { Float, MeshDistortMaterial } from "@react-three/drei";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";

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

/** Central object: distorted glassy core, wireframe shell and orbiting rings. */
const Core = ({ detail, drift = 2.5 }) => {
  const group = useRef(null);
  const shell = useRef(null);
  const ringA = useRef(null);
  const ringB = useRef(null);
  const glow = useMemo(makeGlowTexture, []);

  useEffect(() => () => glow.dispose(), [glow]);

  useFrame((state, delta) => {
    const progress = heroScrollProgress();
    const page = pageScrollProgress();
    if (group.current) {
      // Follow the pointer with easing and spin as the visitor scrolls through the page.
      group.current.rotation.y = THREE.MathUtils.damp(group.current.rotation.y, pointer.x * 0.6 + page * Math.PI * 4, 3, delta);
      group.current.rotation.x = THREE.MathUtils.damp(group.current.rotation.x, -pointer.y * 0.35 + page * Math.PI, 3, delta);
      // After the hero, the core drifts from side to side behind the sections.
      const driftX = progress < 1 ? 0 : Math.sin(page * Math.PI * 3) * drift;
      group.current.position.x = THREE.MathUtils.damp(group.current.position.x, driftX, 2, delta);
      group.current.position.y = THREE.MathUtils.damp(group.current.position.y, progress * 0.6, 4, delta);
      const scale = 1 - progress * 0.3;
      group.current.scale.setScalar(THREE.MathUtils.damp(group.current.scale.x, scale, 4, delta));
    }
    if (shell.current) shell.current.rotation.y -= delta * 0.12;
    if (ringA.current) ringA.current.rotation.z += delta * 0.25;
    if (ringB.current) ringB.current.rotation.z -= delta * 0.18;
  });

  return (
    <group ref={group}>
      <sprite scale={[6.5, 6.5, 1]}>
        <spriteMaterial map={glow} transparent depthWrite={false} blending={THREE.AdditiveBlending} opacity={0.55} />
      </sprite>

      <mesh>
        <icosahedronGeometry args={[1.25, detail]} />
        <MeshDistortMaterial
          color="#3b4cca"
          emissive="#1e1b4b"
          emissiveIntensity={0.6}
          roughness={0.15}
          metalness={0.65}
          distort={0.38}
          speed={1.6}
        />
      </mesh>

      <mesh ref={shell} scale={1.55}>
        <icosahedronGeometry args={[1, 1]} />
        <meshBasicMaterial color="#7dd3fc" wireframe transparent opacity={0.16} />
      </mesh>

      <mesh ref={ringA} rotation={[Math.PI / 2.3, 0.2, 0]}>
        <torusGeometry args={[2.3, 0.008, 8, 160]} />
        <meshBasicMaterial color="#60a5fa" transparent opacity={0.55} />
      </mesh>
      <mesh ref={ringB} rotation={[Math.PI / 1.8, -0.5, 0.4]}>
        <torusGeometry args={[2.7, 0.006, 8, 160]} />
        <meshBasicMaterial color="#a78bfa" transparent opacity={0.4} />
      </mesh>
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

const HeroScene = ({ active = true, compact = false, reducedMotion = false }) => {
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
      <group position={compact ? [0, 0.6, 0] : [1.6, 0, 0]} scale={compact ? 0.75 : 1}>
        <Core detail={compact ? 12 : 24} drift={compact ? 0.6 : 3.2} />
      </group>
      <FloatingShapes count={compact ? 3 : SHAPES.length} />
      <Particles count={compact ? 500 : 1400} />
    </Canvas>
  );
};

export default HeroScene;
