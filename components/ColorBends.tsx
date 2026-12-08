"use client";

import { useEffect, useRef } from "react";

/* Color Bends — fondo de bandas de color que se doblan.
   Shader de React Bits (reactbits.dev/backgrounds/color-bends, MIT +
   Commons Clause) portado a WebGL puro para no depender de three.js.
   Ajustes del sitio: DPR ≤ 1.5, ~60 fps como máximo, pausa fuera de
   pantalla o con la pestaña oculta, un solo cuadro con "movimiento
   reducido" y el puntero se escucha en la ventana (el texto del hero
   queda encima del lienzo). */

export type ColorBendsProps = {
  className?: string;
  rotation?: number;
  speed?: number;
  /** Hasta 8 colores hex. */
  colors?: string[];
  transparent?: boolean;
  autoRotate?: number;
  scale?: number;
  frequency?: number;
  warpStrength?: number;
  mouseInfluence?: number;
  parallax?: number;
  noise?: number;
  iterations?: number;
  intensity?: number;
  bandWidth?: number;
};

const MAX_COLORS = 8;

const VERT = `
attribute vec2 a_pos;
varying vec2 vUv;
void main() {
  vUv = a_pos * 0.5 + 0.5;
  gl_Position = vec4(a_pos, 0.0, 1.0);
}
`;

const FRAG = `
precision highp float;
#define MAX_COLORS ${MAX_COLORS}
uniform vec2 uCanvas;
uniform float uTime;
uniform float uSpeed;
uniform vec2 uRot;
uniform int uColorCount;
uniform vec3 uColors[MAX_COLORS];
uniform int uTransparent;
uniform float uScale;
uniform float uFrequency;
uniform float uWarpStrength;
uniform vec2 uPointer;
uniform float uMouseInfluence;
uniform float uParallax;
uniform float uNoise;
uniform int uIterations;
uniform float uIntensity;
uniform float uBandWidth;
varying vec2 vUv;

void main() {
  float t = uTime * uSpeed;
  vec2 p = vUv * 2.0 - 1.0;
  p += uPointer * uParallax * 0.1;
  vec2 rp = vec2(p.x * uRot.x - p.y * uRot.y, p.x * uRot.y + p.y * uRot.x);
  vec2 q = vec2(rp.x * (uCanvas.x / uCanvas.y), rp.y);
  q /= max(uScale, 0.0001);
  q /= 0.5 + 0.2 * dot(q, q);
  q += 0.2 * cos(t) - 7.56;
  vec2 shift = vec2(0.2 * cos(t) - 7.56);
  vec2 toward = (uPointer - rp);
  q += toward * uMouseInfluence * 0.2;

  for (int j = 0; j < 5; j++) {
    if (j >= uIterations - 1) break;
    vec2 rr = sin(1.5 * (q.yx * uFrequency) + 2.0 * cos(q * uFrequency));
    q += (rr - q) * 0.15;
    shift *= 0.85;
  }

  vec3 col = vec3(0.0);
  float a = 1.0;
  float kBelow = clamp(uWarpStrength, 0.0, 1.0);
  float kMix = pow(kBelow, 0.3);
  float gain = 1.0 + max(uWarpStrength - 1.0, 0.0);

  if (uColorCount > 0) {
    vec2 s = q;
    vec3 sumCol = vec3(0.0);
    float cover = 0.0;
    for (int i = 0; i < MAX_COLORS; ++i) {
      if (i >= uColorCount) break;
      s -= 0.01;
      vec2 r = sin(1.5 * (s.yx * uFrequency) + 2.0 * cos(s * uFrequency));
      float m0 = length(r + sin(5.0 * r.y * uFrequency - 3.0 * t + float(i)) / 4.0);
      vec2 disp = (r - s) * kBelow;
      vec2 warped = s + disp * gain;
      float spare = 1.0 - kBelow * gain;
      if (spare != 0.0) warped -= shift * spare;
      float m1 = length(warped + sin(5.0 * warped.y * uFrequency - 3.0 * t + float(i)) / 4.0);
      float m = mix(m0, m1, kMix);
      float w = 1.0 - exp(-uBandWidth / exp(uBandWidth * m));
      sumCol += uColors[i] * w;
      cover = max(cover, w);
    }
    col = clamp(sumCol, 0.0, 1.0);
    a = uTransparent > 0 ? cover : 1.0;
  } else {
    vec2 s = q;
    for (int k = 0; k < 3; ++k) {
      s -= 0.01;
      vec2 r = sin(1.5 * (s.yx * uFrequency) + 2.0 * cos(s * uFrequency));
      float m0 = length(r + sin(5.0 * r.y * uFrequency - 3.0 * t + float(k)) / 4.0);
      vec2 disp = (r - s) * kBelow;
      vec2 warped = s + disp * gain;
      float spare = 1.0 - kBelow * gain;
      if (spare != 0.0) warped -= shift * spare;
      float m1 = length(warped + sin(5.0 * warped.y * uFrequency - 3.0 * t + float(k)) / 4.0);
      float m = mix(m0, m1, kMix);
      float v = 1.0 - exp(-uBandWidth / exp(uBandWidth * m));
      if (k == 0) col.r = v; else if (k == 1) col.g = v; else col.b = v;
    }
    a = uTransparent > 0 ? max(max(col.r, col.g), col.b) : 1.0;
  }

  col *= uIntensity;

  if (uNoise > 0.0001) {
    float n = fract(sin(dot(gl_FragCoord.xy + vec2(uTime), vec2(12.9898, 78.233))) * 43758.5453123);
    col += (n - 0.5) * uNoise;
    col = clamp(col, 0.0, 1.0);
  }

  vec3 rgb = (uTransparent > 0) ? col * a : col;
  gl_FragColor = vec4(rgb, a);
}
`;

function hexARgb(hex: string): [number, number, number] {
  const h = hex.replace("#", "").trim();
  const full = h.length === 3 ? h.split("").map((c) => c + c).join("") : h;
  const n = parseInt(full, 16);
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
}

export default function ColorBends({
  className = "",
  rotation = 90,
  speed = 0.2,
  colors = [],
  transparent = true,
  autoRotate = 0,
  scale = 1,
  frequency = 1,
  warpStrength = 1,
  mouseInfluence = 1,
  parallax = 0.5,
  noise = 0.15,
  iterations = 1,
  intensity = 1.5,
  bandWidth = 6,
}: ColorBendsProps) {
  const ref = useRef<HTMLDivElement>(null);
  const colorKey = colors.join(",");

  useEffect(() => {
    const host = ref.current;
    if (!host) return;
    // El lienzo se crea aquí y se retira al limpiar: así cada montaje tiene
    // su propio contexto (en desarrollo React monta el efecto dos veces).
    const canvas = document.createElement("canvas");
    canvas.className = "block size-full";
    host.appendChild(canvas);
    const gl = canvas.getContext("webgl", { antialias: false, alpha: true, premultipliedAlpha: true });
    if (!gl) {
      canvas.remove();
      return;
    }

    const compilar = (tipo: number, src: string) => {
      const sh = gl.createShader(tipo)!;
      gl.shaderSource(sh, src);
      gl.compileShader(sh);
      if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) console.warn("ColorBends:", gl.getShaderInfoLog(sh));
      return sh;
    };
    const prog = gl.createProgram()!;
    gl.attachShader(prog, compilar(gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, compilar(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      canvas.remove();
      return;
    }
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, "a_pos");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    const u = (n: string) => gl.getUniformLocation(prog, n);
    const lista = colorKey ? colorKey.split(",").filter(Boolean).slice(0, MAX_COLORS) : [];
    const planos = new Float32Array(MAX_COLORS * 3);
    lista.forEach((c, i) => planos.set(hexARgb(c), i * 3));
    gl.uniform3fv(u("uColors[0]"), planos);
    gl.uniform1i(u("uColorCount"), lista.length);
    gl.uniform1i(u("uTransparent"), transparent ? 1 : 0);
    gl.uniform1f(u("uSpeed"), speed);
    gl.uniform1f(u("uScale"), scale);
    gl.uniform1f(u("uFrequency"), frequency);
    gl.uniform1f(u("uWarpStrength"), warpStrength);
    gl.uniform1f(u("uMouseInfluence"), mouseInfluence);
    gl.uniform1f(u("uParallax"), parallax);
    gl.uniform1f(u("uNoise"), noise);
    gl.uniform1i(u("uIterations"), iterations);
    gl.uniform1f(u("uIntensity"), intensity);
    gl.uniform1f(u("uBandWidth"), bandWidth);
    const uCanvas = u("uCanvas");
    const uTime = u("uTime");
    const uRot = u("uRot");
    const uPointer = u("uPointer");
    gl.clearColor(0, 0, 0, 0);

    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const ajustar = () => {
      const w = Math.max(1, Math.round(canvas.clientWidth * dpr));
      const h = Math.max(1, Math.round(canvas.clientHeight * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        gl.viewport(0, 0, w, h);
      }
      gl.uniform2f(uCanvas, w, h);
    };

    // Puntero suavizado, en coordenadas [-1, 1] del lienzo.
    const objetivo = { x: 0, y: 0 };
    const actual = { x: 0, y: 0 };
    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      objetivo.x = ((e.clientX - r.left) / (r.width || 1)) * 2 - 1;
      objetivo.y = -(((e.clientY - r.top) / (r.height || 1)) * 2 - 1);
    };

    const quieto = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let elapsed = 0;
    let visible = true;
    let raf = 0;
    let ultimo = 0;

    const dibujar = (dt: number) => {
      ajustar();
      elapsed += dt;
      gl.uniform1f(uTime, elapsed);
      const rad = (((rotation % 360) + autoRotate * elapsed) * Math.PI) / 180;
      gl.uniform2f(uRot, Math.cos(rad), Math.sin(rad));
      const k = Math.min(1, dt * 8);
      actual.x += (objetivo.x - actual.x) * k;
      actual.y += (objetivo.y - actual.y) * k;
      gl.uniform2f(uPointer, actual.x, actual.y);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };

    const loop = (ahora: number) => {
      raf = 0;
      if (!visible || document.hidden) return;
      if (ultimo && ahora - ultimo < 15) {
        raf = requestAnimationFrame(loop);
        return;
      }
      const dt = ultimo ? Math.min(0.05, (ahora - ultimo) / 1000) : 0;
      ultimo = ahora;
      dibujar(dt);
      raf = requestAnimationFrame(loop);
    };
    const arrancar = () => {
      if (quieto || raf || !visible || document.hidden) return;
      ultimo = 0;
      raf = requestAnimationFrame(loop);
    };

    dibujar(0);
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      arrancar();
    });
    io.observe(canvas);
    const ro = new ResizeObserver(() => dibujar(0));
    ro.observe(canvas);
    const onVis = () => arrancar();
    document.addEventListener("visibilitychange", onVis);
    if (!quieto) window.addEventListener("pointermove", onMove, { passive: true });
    arrancar();

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      window.removeEventListener("pointermove", onMove);
      gl.getExtension("WEBGL_lose_context")?.loseContext();
      canvas.remove();
    };
  }, [rotation, speed, colorKey, transparent, autoRotate, scale, frequency, warpStrength, mouseInfluence, parallax, noise, iterations, intensity, bandWidth]);

  return <div ref={ref} aria-hidden className={`size-full ${className}`} />;
}
