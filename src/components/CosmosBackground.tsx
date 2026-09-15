"use client";

import { useEffect, useRef } from "react";

// Layers packed into the same buffer: 0 = galaxy stars + core, 1 = distant
// starfield (doesn't rotate with the galaxy), 2 = soft nebula haze.
const VERTEX_SHADER = `
attribute vec3 aPosition;
attribute vec3 aColor;
attribute float aSize;
attribute float aSeed;
attribute float aLayer;

uniform mat4 uProjection;
uniform mat4 uView;
uniform mat4 uGalaxy;
uniform float uTime;
uniform float uScale;
uniform float uAspect;
uniform vec2 uMouse;
uniform float uMouseActive;
uniform float uTwinkle;
uniform float uGalaxyIntensity;
uniform float uStarIntensity;

varying vec3 vColor;
varying float vAlpha;
varying float vSoft;

void main() {
  float isStarfield = step(0.5, aLayer) * (1.0 - step(1.5, aLayer));
  float isNebula = step(1.5, aLayer);

  vec4 local = vec4(aPosition, 1.0);
  vec4 world = mix(uGalaxy * local, local, isStarfield);
  vec4 mv = uView * world;
  vec4 clip = uProjection * mv;
  vec2 ndc = clip.xy / clip.w;
  vec2 aspect = vec2(uAspect, 1.0);

  // A gravitational lens at the cursor: nearby stars bow outward and
  // brighten, as if a dense mass were passing under the pointer.
  vec2 rel = (ndc - uMouse) * aspect;
  float dist = length(rel);
  float boost = 0.0;
  if (uMouseActive > 0.001 && dist > 0.0001) {
    float falloff = 1.0 - smoothstep(0.05, 0.5, dist);
    float push = min(0.0022 / (dist + 0.02), 0.08) * falloff * uMouseActive;
    rel += (rel / dist) * push;
    float ringDist = dist + push - 0.11;
    boost += exp(-ringDist * ringDist / 0.0025) * 0.9 * uMouseActive;
  }

  ndc = uMouse + rel / aspect;
  clip.xy = ndc * clip.w;
  gl_Position = clip;

  float depth = max(-mv.z, 0.1);
  float twinkle = 1.0 - uTwinkle * (0.5 + 0.5 * sin(uTime * (0.4 + aSeed * 1.8) + aSeed * 60.0));
  float layerIntensity = mix(uGalaxyIntensity, uStarIntensity, isStarfield);

  gl_PointSize = aSize * uScale / depth * (1.0 + boost * 0.35);
  vColor = aColor;
  vAlpha = mix(twinkle, 1.0, isNebula) * layerIntensity * (1.0 + boost);
  vSoft = isNebula;
}
`;

const FRAGMENT_SHADER = `
precision mediump float;
varying vec3 vColor;
varying float vAlpha;
varying float vSoft;

void main() {
  vec2 c = gl_PointCoord * 2.0 - 1.0;
  float d = dot(c, c);
  if (d > 1.0) discard;
  float star = exp(-d * 9.0) + exp(-d * 40.0) * 0.5;
  float haze = (1.0 - d) * (1.0 - d);
  float f = mix(star, haze, vSoft) * vAlpha;
  gl_FragColor = vec4(vColor * f, 1.0);
}
`;

const STRIDE = 9;

type Vec3 = [number, number, number];
type Mat4 = Float32Array;

const identity = (): Mat4 => {
  const m = new Float32Array(16);
  m[0] = m[5] = m[10] = m[15] = 1;
  return m;
};

// Column-major a * b, matching WebGL's uniformMatrix4fv layout.
const multiply = (a: Mat4, b: Mat4): Mat4 => {
  const out = new Float32Array(16);
  for (let c = 0; c < 4; c++) {
    for (let r = 0; r < 4; r++) {
      out[c * 4 + r] =
        a[r] * b[c * 4] + a[4 + r] * b[c * 4 + 1] + a[8 + r] * b[c * 4 + 2] + a[12 + r] * b[c * 4 + 3];
    }
  }
  return out;
};

const perspective = (fovy: number, aspect: number, near: number, far: number): Mat4 => {
  const f = 1 / Math.tan(fovy / 2);
  const nf = 1 / (near - far);
  const m = new Float32Array(16);
  m[0] = f / aspect;
  m[5] = f;
  m[10] = (far + near) * nf;
  m[11] = -1;
  m[14] = 2 * far * near * nf;
  return m;
};

const translate = (x: number, y: number, z: number): Mat4 => {
  const m = identity();
  m[12] = x;
  m[13] = y;
  m[14] = z;
  return m;
};

const rotateX = (a: number): Mat4 => {
  const c = Math.cos(a);
  const s = Math.sin(a);
  const m = identity();
  m[5] = c;
  m[6] = s;
  m[9] = -s;
  m[10] = c;
  return m;
};

const rotateY = (a: number): Mat4 => {
  const c = Math.cos(a);
  const s = Math.sin(a);
  const m = identity();
  m[0] = c;
  m[2] = -s;
  m[8] = s;
  m[10] = c;
  return m;
};

const mix3 = (a: Vec3, b: Vec3, t: number): Vec3 => [
  a[0] + (b[0] - a[0]) * t,
  a[1] + (b[1] - a[1]) * t,
  a[2] + (b[2] - a[2]) * t,
];

const gaussian = () => {
  const u = Math.random() || 1e-6;
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * Math.random());
};

// Signed, heavily centre-weighted offset: most stars sit on the arm, a few stray.
const scatter = () => Math.pow(Math.random(), 3) * (Math.random() < 0.5 ? -1 : 1);

function buildParticles(small: boolean) {
  const galaxyCount = small ? 30000 : 85000;
  const coreCount = small ? 2500 : 5000;
  const nebulaCount = small ? 420 : 900;
  const starCount = small ? 2000 : 4000;
  const total = galaxyCount + coreCount + nebulaCount + starCount;
  const data = new Float32Array(total * STRIDE);
  let o = 0;
  const push = (p: Vec3, c: Vec3, size: number, layer: number) => {
    data[o++] = p[0];
    data[o++] = p[1];
    data[o++] = p[2];
    data[o++] = c[0];
    data[o++] = c[1];
    data[o++] = c[2];
    data[o++] = size;
    data[o++] = Math.random();
    data[o++] = layer;
  };

  // Large enough that the arms and haze reach every edge of a 16:9 screen.
  const RADIUS = 9;
  const BRANCHES = 4;
  // Keeps the arms' total winding the same whatever the radius.
  const SPIN = 5.75 / RADIUS;
  const warm: Vec3 = [1.0, 0.86, 0.66];
  const blue: Vec3 = [0.62, 0.76, 1.0];
  const violet: Vec3 = [0.56, 0.38, 1.0];
  const hot: Vec3 = [0.85, 0.92, 1.0];

  for (let i = 0; i < galaxyCount; i++) {
    const r = Math.pow(Math.random(), 1.35) * RADIUS;
    const angle = ((i % BRANCHES) / BRANCHES) * Math.PI * 2 + r * SPIN;
    const spread = 0.25 + r * 0.16;
    const t = r / RADIUS;
    let color = t < 0.4 ? mix3(warm, blue, t / 0.4) : mix3(blue, violet, (t - 0.4) / 0.6);
    if (Math.random() < 0.04) color = hot;
    const bright = Math.random() < 0.018;
    const k = bright ? 1 : 0.4 + Math.random() * 0.45;
    push(
      [
        Math.cos(angle) * r + scatter() * spread * 1.4,
        scatter() * spread * 0.35,
        Math.sin(angle) * r + scatter() * spread * 1.4,
      ],
      [color[0] * k, color[1] * k, color[2] * k],
      bright ? 12 + Math.random() * 8 : 5 + Math.random() * 6,
      0,
    );
  }

  for (let i = 0; i < coreCount; i++) {
    const c = mix3([1, 0.93, 0.8], [1, 0.8, 0.55], Math.random());
    const k = 0.08 + Math.random() * 0.12;
    push(
      [gaussian() * 0.8, gaussian() * 0.4, gaussian() * 0.8],
      [c[0] * k, c[1] * k, c[2] * k],
      6 + Math.random() * 10,
      0,
    );
  }

  // Violet and blue only: a restrained palette reads as deep space rather than confetti.
  const nebulaPalette: Vec3[] = [
    [0.49, 0.23, 0.93],
    [0.15, 0.39, 0.92],
    [0.3, 0.3, 0.85],
  ];
  for (let i = 0; i < nebulaCount; i++) {
    const r = 0.6 + Math.random() * RADIUS * 0.95;
    const angle = ((i % BRANCHES) / BRANCHES) * Math.PI * 2 + r * SPIN + (Math.random() - 0.5) * 0.6;
    const c = nebulaPalette[Math.floor(Math.random() * nebulaPalette.length)];
    const k = 0.035 + Math.random() * 0.04;
    push(
      [Math.cos(angle) * r + scatter() * 0.8, scatter() * 0.3, Math.sin(angle) * r + scatter() * 0.8],
      [c[0] * k, c[1] * k, c[2] * k],
      220 + Math.random() * 320,
      2,
    );
  }

  // Spread wide enough to fill ultrawide screens, not just 16:10.
  for (let i = 0; i < starCount; i++) {
    const depth = 25 + Math.random() * 45;
    const k = 0.3 + Math.random() * 0.55;
    const c = mix3([1, 1, 1], [0.75, 0.85, 1], Math.random());
    push(
      [(Math.random() * 2 - 1) * depth * 1.4, (Math.random() * 2 - 1) * depth * 0.75, -depth],
      [c[0] * k, c[1] * k, c[2] * k],
      30 + Math.random() * 40,
      1,
    );
  }

  return { data, count: total };
}

function compile(gl: WebGLRenderingContext, type: number, source: string) {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    console.error(gl.getShaderInfoLog(shader));
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

// A WebGL spiral galaxy fixed behind the whole page. It's at full strength and
// most responsive in the hero, then fades to a faint backdrop behind the
// sections so it's felt everywhere without competing with the content.
export function CosmosBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const gl = canvas.getContext("webgl", { alpha: false, antialias: false, powerPreference: "high-performance" });
    if (!gl) return;

    const vs = compile(gl, gl.VERTEX_SHADER, VERTEX_SHADER);
    const fs = compile(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    if (!vs || !fs) return;
    const program = gl.createProgram();
    if (!program) return;
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      console.error(gl.getProgramInfoLog(program));
      return;
    }
    gl.useProgram(program);

    const small = window.innerWidth < 768;
    const { data, count } = buildParticles(small);
    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);

    const bytes = STRIDE * 4;
    const attributes: [string, number, number][] = [
      ["aPosition", 3, 0],
      ["aColor", 3, 12],
      ["aSize", 1, 24],
      ["aSeed", 1, 28],
      ["aLayer", 1, 32],
    ];
    for (const [name, size, offset] of attributes) {
      const loc = gl.getAttribLocation(program, name);
      gl.enableVertexAttribArray(loc);
      gl.vertexAttribPointer(loc, size, gl.FLOAT, false, bytes, offset);
    }

    const u = (name: string) => gl.getUniformLocation(program, name);
    const uniforms = {
      projection: u("uProjection"),
      view: u("uView"),
      galaxy: u("uGalaxy"),
      time: u("uTime"),
      scale: u("uScale"),
      aspect: u("uAspect"),
      mouse: u("uMouse"),
      mouseActive: u("uMouseActive"),
      twinkle: u("uTwinkle"),
      galaxyIntensity: u("uGalaxyIntensity"),
      starIntensity: u("uStarIntensity"),
    };

    gl.disable(gl.DEPTH_TEST);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE);
    // Same as the page background, so anything uncovered matches.
    gl.clearColor(10 / 255, 10 / 255, 10 / 255, 1);

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let cameraDistance = 9;
    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, small ? 1.25 : 1.75);
      canvas.width = Math.max(1, Math.round(rect.width * dpr));
      canvas.height = Math.max(1, Math.round(rect.height * dpr));
      gl.viewport(0, 0, canvas.width, canvas.height);
      const aspect = rect.width / Math.max(rect.height, 1);
      // Pull back on narrow screens so the galaxy's width still fits.
      cameraDistance = aspect < 1 ? 9 + (1 - aspect) * 9 : 9;
      gl.uniformMatrix4fv(uniforms.projection, false, perspective((55 * Math.PI) / 180, aspect, 0.1, 200));
      gl.uniform1f(uniforms.aspect, aspect);
      gl.uniform1f(uniforms.scale, (canvas.height / 1000) * 3);
    };
    resize();
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);

    const mouseTarget = { x: 0, y: 0, active: 0 };
    const mouse = { x: 0, y: 0, active: 0 };

    const handlePointerMove = (e: PointerEvent) => {
      mouseTarget.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouseTarget.y = -((e.clientY / window.innerHeight) * 2 - 1);
      mouseTarget.active = 1;
    };
    const handlePointerLeave = () => {
      mouseTarget.active = 0;
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", handlePointerLeave);

    let frame = 0;
    const render = (now: number) => {
      const t = now / 1000;
      mouse.x += (mouseTarget.x - mouse.x) * 0.045;
      mouse.y += (mouseTarget.y - mouse.y) * 0.045;
      mouse.active += (mouseTarget.active - mouse.active) * 0.05;

      // 0 in the hero, 1 once it has scrolled away. Motion and brightness are
      // full in the hero and settle down behind the sections.
      const p = Math.min(Math.max(window.scrollY / (window.innerHeight * 0.9), 0), 1);
      const eased = p * p * (3 - 2 * p);
      const inHero = 1 - eased;

      const tilt = 1.02 + mouse.y * 0.15 * inHero + eased * 0.3;
      const yaw = mouse.x * 0.3 * inHero + window.scrollY * 0.00006;
      const spin = reduceMotion ? 0 : t * 0.035;
      // In the hero the core sits just below the CTA row, so the glass buttons
      // catch its glow without it washing out their labels. Past the hero the
      // bright core slides just off the right edge, leaving only the faint
      // arms sweeping behind the sections.
      const model = multiply(
        multiply(multiply(translate(eased * 8, -3.35 + eased * 3.45, 0), rotateY(yaw)), rotateX(tilt)),
        rotateY(spin),
      );
      // A slight camera shift with the cursor gives the near galaxy and far
      // starfield different parallax, which sells the depth.
      const view = translate(-mouse.x * 0.2 * inHero, -mouse.y * 0.12 * inHero, -cameraDistance);

      gl.uniformMatrix4fv(uniforms.galaxy, false, model);
      gl.uniformMatrix4fv(uniforms.view, false, view);
      gl.uniform1f(uniforms.time, t);
      gl.uniform2f(uniforms.mouse, mouse.x, mouse.y);
      gl.uniform1f(uniforms.mouseActive, mouse.active * inHero);
      gl.uniform1f(uniforms.twinkle, reduceMotion ? 0 : 0.3 - eased * 0.15);
      gl.uniform1f(uniforms.galaxyIntensity, 1 - eased * 0.78);
      gl.uniform1f(uniforms.starIntensity, 1 - eased * 0.45);

      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.drawArrays(gl.POINTS, 0, count);
      frame = requestAnimationFrame(render);
    };
    frame = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      window.removeEventListener("pointermove", handlePointerMove);
      document.documentElement.removeEventListener("pointerleave", handlePointerLeave);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, []);

  return (
    <>
      <canvas ref={canvasRef} aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 h-full w-full" />
      {/* Page-level vignette (not per-section) so there's no seam where the hero ends. */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10"
        style={{
          background: "radial-gradient(ellipse 90% 80% at 50% 45%, transparent 55%, rgba(10, 10, 10, 0.7) 100%)",
        }}
      />
    </>
  );
}
