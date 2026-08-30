"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

const TEXT = "IPSITA";
const FONT_FAMILY = '"Instrument Sans", system-ui, sans-serif';

function cssVarToColor(varName: string): THREE.Color {
  const el = document.createElement("span");
  el.style.color = `var(${varName})`;
  el.style.display = "none";
  document.body.appendChild(el);
  const rgb = getComputedStyle(el).color;
  document.body.removeChild(el);
  return new THREE.Color(rgb);
}

function getThemeColors() {
  return {
    fill: cssVarToColor("--hero-ipsita-color"),
    stroke: cssVarToColor("--hero-ipsita-stroke"),
    highlight: cssVarToColor("--hero-ipsita-highlight"),
    deep: cssVarToColor("--hero-ipsita-deep"),
  };
}

async function loadFont(size: number): Promise<void> {
  if (!("fonts" in document)) return;
  try {
    await document.fonts.load(`700 ${size}px ${FONT_FAMILY}`);
    await document.fonts.ready;
  } catch {
    /* use fallback */
  }
}

/** White-on-transparent mask — color comes from the glass shader */
async function createTextCanvas(width: number, height: number): Promise<HTMLCanvasElement> {
  const canvas = document.createElement("canvas");
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.floor(width * dpr);
  canvas.height = Math.floor(height * dpr);

  const ctx = canvas.getContext("2d");
  if (!ctx) return canvas;

  const fontSize = Math.floor(height * 0.78);
  await loadFont(fontSize);

  ctx.scale(dpr, dpr);
  ctx.clearRect(0, 0, width, height);
  ctx.fillStyle = "#ffffff";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.font = `700 ${fontSize}px ${FONT_FAMILY}`;
  ctx.fillText(TEXT, width / 2, height / 2);

  return canvas;
}

function supportsWebGL(): boolean {
  try {
    const testCanvas = document.createElement("canvas");
    return !!(
      window.WebGLRenderingContext &&
      (testCanvas.getContext("webgl") || testCanvas.getContext("experimental-webgl"))
    );
  } catch {
    return false;
  }
}

const vertexShader = `
  uniform vec2 uMouse;
  uniform float uStrength;
  uniform float uRadius;
  uniform float uTime;
  uniform float uAmbient;

  varying vec2 vUv;
  varying float vDistort;

  void main() {
    vUv = uv;
    vec3 pos = position;

    vec2 diff = uv - uMouse;
    float dist = length(diff);
    float influence = smoothstep(uRadius, 0.0, dist) * uStrength;

    // Depth-only ripple — no horizontal smear
    pos.z += influence * 0.14;

    float wave =
      sin(uTime * 0.75 + uv.x * 10.0) *
      cos(uTime * 0.55 + uv.y * 7.0) *
      uAmbient * 0.006;

    pos.z += wave;
    pos.y += wave * 0.12;

    vDistort = influence * 0.6 + abs(wave) * 12.0;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

const fragmentShader = `
  uniform sampler2D uTexture;
  uniform vec3 uColor;
  uniform vec3 uHighlight;
  uniform vec3 uStroke;
  uniform vec3 uDeep;

  varying vec2 vUv;
  varying float vDistort;

  void main() {
    vec2 refractUv = vUv + vec2(sin(vUv.y * 20.0 + vDistort) * 0.0015, 0.0);
    vec4 tex = texture2D(uTexture, refractUv);
    if (tex.a < 0.04) discard;

    float y = vUv.y;

    // Liquid glass vertical gradient
    vec3 glass = mix(uDeep, uColor, smoothstep(0.0, 0.35, y));
    glass = mix(glass, uStroke, smoothstep(0.25, 0.62, y));
    glass = mix(glass, uHighlight, smoothstep(0.52, 1.0, y));

    // Specular glass bands (kept soft — no white streak)
    float band = pow(clamp(1.0 - abs(y - 0.78) * 9.0, 0.0, 1.0), 3.0);
    float sweep = pow(clamp(1.0 - abs(vUv.x - 0.28) * 3.2, 0.0, 1.0), 4.0);
    glass += uHighlight * (band * 0.12 + sweep * 0.08);

    // Subtle liquid shimmer on hover
    glass += uHighlight * vDistort * 0.025;

    // Frosted glass edge falloff
    float edge = smoothstep(0.0, 0.08, tex.a);
    float alpha = tex.a * edge * 0.92;

    gl_FragColor = vec4(glass, alpha);
  }
`;

type RenderMode = "pending" | "webgl" | "fallback";

interface LiquidIpsitaTextProps {
  className?: string;
}

export function LiquidIpsitaText({ className = "" }: LiquidIpsitaTextProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [mode, setMode] = useState<RenderMode>("pending");
  const [webglReady, setWebglReady] = useState(false);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion || !supportsWebGL()) {
      setMode("fallback");
      return;
    }
    setMode("webgl");
  }, []);

  useEffect(() => {
    if (mode !== "webgl") return;

    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    let rafId = 0;
    let isHovering = false;
    let isVisible = true;
    let disposed = false;
    let ready = false;

    const targetMouse = new THREE.Vector2(0.5, 0.5);
    const currentMouse = new THREE.Vector2(0.5, 0.5);
    let targetStrength = 0.12;
    let currentStrength = 0;
    let time = 0;

    const isTouchDevice = "ontouchstart" in window || navigator.maxTouchPoints > 0;

    const renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setClearColor(0x000000, 0);

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 10);
    camera.position.z = 2;

    const colors = getThemeColors();
    const segmentsX = window.innerWidth < 768 ? 64 : 80;
    const segmentsY = window.innerWidth < 768 ? 12 : 16;

    const geometry = new THREE.PlaneGeometry(2, 2, segmentsX, segmentsY);
    let texture = new THREE.CanvasTexture(document.createElement("canvas"));

    const material = new THREE.ShaderMaterial({
      uniforms: {
        uTexture: { value: texture },
        uMouse: { value: new THREE.Vector2(0.5, 0.5) },
        uStrength: { value: 0 },
        uRadius: { value: 0.38 },
        uTime: { value: 0 },
        uAmbient: { value: 1 },
        uColor: { value: colors.fill.clone() },
        uHighlight: { value: colors.highlight.clone() },
        uStroke: { value: colors.stroke.clone() },
        uDeep: { value: colors.deep.clone() },
      },
      vertexShader,
      fragmentShader,
      transparent: true,
      depthWrite: false,
    });

    const mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);

    const updateThemeColors = () => {
      const c = getThemeColors();
      material.uniforms.uColor.value.copy(c.fill);
      material.uniforms.uHighlight.value.copy(c.highlight);
      material.uniforms.uStroke.value.copy(c.stroke);
      material.uniforms.uDeep.value.copy(c.deep);
    };

    const rebuildTexture = async (width: number, height: number) => {
      const textCanvas = await createTextCanvas(Math.max(width, 512), Math.max(height, 128));
      texture.dispose();
      texture = new THREE.CanvasTexture(textCanvas);
      texture.minFilter = THREE.LinearFilter;
      texture.magFilter = THREE.LinearFilter;
      texture.needsUpdate = true;
      material.uniforms.uTexture.value = texture;
    };

    const resize = async () => {
      const rect = container.getBoundingClientRect();
      const w = Math.max(rect.width, 1);
      const h = Math.max(rect.height, 1);
      renderer.setSize(w, h, false);

      // Fill the orthographic view so text is never squashed into a streak
      const aspect = w / h;
      camera.left = -aspect;
      camera.right = aspect;
      camera.top = 1;
      camera.bottom = -1;
      camera.updateProjectionMatrix();
      mesh.scale.set(aspect, 1, 1);

      await rebuildTexture(Math.floor(w * 2.5), Math.floor(h * 2.5));
    };

    const clientToUV = (clientX: number, clientY: number) => {
      const rect = container.getBoundingClientRect();
      return {
        x: Math.max(0, Math.min(1, (clientX - rect.left) / rect.width)),
        y: Math.max(0, Math.min(1, 1 - (clientY - rect.top) / rect.height)),
      };
    };

    const scheduleFrame = () => {
      if (!rafId && !disposed) {
        rafId = requestAnimationFrame(tick);
      }
    };

    const tick = () => {
      if (disposed) return;

      time += 0.016;
      currentStrength += (targetStrength - currentStrength) * 0.08;
      currentMouse.x += (targetMouse.x - currentMouse.x) * 0.12;
      currentMouse.y += (targetMouse.y - currentMouse.y) * 0.12;

      material.uniforms.uStrength.value = currentStrength;
      material.uniforms.uMouse.value.copy(currentMouse);
      material.uniforms.uTime.value = time;
      material.uniforms.uAmbient.value = isVisible ? 1 : 0;

      renderer.render(scene, camera);

      if (!ready && texture.image && (texture.image as HTMLCanvasElement).width > 0) {
        ready = true;
        setWebglReady(true);
      }

      const settling =
        Math.abs(targetStrength - currentStrength) > 0.001 ||
        Math.abs(targetMouse.x - currentMouse.x) > 0.001 ||
        Math.abs(targetMouse.y - currentMouse.y) > 0.001;

      if (isVisible && (isHovering || settling || !isTouchDevice)) {
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = 0;
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      const uv = clientToUV(e.clientX, e.clientY);
      targetMouse.set(uv.x, uv.y);
      targetStrength = 0.85;
      isHovering = true;
      scheduleFrame();
    };

    const onPointerLeave = () => {
      isHovering = false;
      targetStrength = isTouchDevice ? 0.15 : 0.12;
      scheduleFrame();
    };

    const onTouchMove = (e: TouchEvent) => {
      if (e.touches.length === 0) return;
      const touch = e.touches[0];
      const uv = clientToUV(touch.clientX, touch.clientY);
      targetMouse.set(uv.x, uv.y);
      targetStrength = 0.85;
      scheduleFrame();
    };

    const onTouchEnd = () => {
      targetStrength = 0.15;
      scheduleFrame();
    };

    const resizeObserver = new ResizeObserver(() => {
      void resize().then(scheduleFrame);
    });

    const intersectionObserver = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible) scheduleFrame();
      },
      { threshold: 0.05 }
    );

    const themeObserver = new MutationObserver(() => {
      updateThemeColors();
      scheduleFrame();
    });

    void resize().then(() => {
      scheduleFrame();
    });

    container.addEventListener("pointermove", onPointerMove);
    container.addEventListener("pointerleave", onPointerLeave);
    container.addEventListener("touchmove", onTouchMove, { passive: true });
    container.addEventListener("touchend", onTouchEnd);
    resizeObserver.observe(container);
    intersectionObserver.observe(container);
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    return () => {
      disposed = true;
      if (rafId) cancelAnimationFrame(rafId);
      container.removeEventListener("pointermove", onPointerMove);
      container.removeEventListener("pointerleave", onPointerLeave);
      container.removeEventListener("touchmove", onTouchMove);
      container.removeEventListener("touchend", onTouchEnd);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      themeObserver.disconnect();
      geometry.dispose();
      material.dispose();
      texture.dispose();
      renderer.dispose();
    };
  }, [mode]);

  const showStatic = mode === "fallback" || !webglReady;

  return (
    <div className={`relative w-full ${className}`}>
      <h1 className="sr-only">Ipsita Mondal</h1>

      {showStatic && (
        <p
          aria-hidden={mode === "webgl" && webglReady}
          className="hero-ipsita-static text-[clamp(4rem,24vw,18rem)] font-sans font-bold tracking-[-0.04em] leading-[0.85] select-none pointer-events-none"
        >
          {TEXT}
        </p>
      )}

      {mode !== "fallback" && (
        <div
          ref={containerRef}
          aria-hidden="true"
          className={`relative w-full h-[clamp(5rem,24vw,16rem)] cursor-default select-none ${
            webglReady ? "opacity-100" : "opacity-0 absolute inset-0"
          }`}
        >
          <canvas ref={canvasRef} className="block w-full h-full" />
        </div>
      )}
    </div>
  );
}
