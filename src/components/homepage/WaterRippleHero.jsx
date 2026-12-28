import React, { useEffect, useRef } from "react";

const MAX_RIPPLES = 16;

const VERTEX_SHADER = `
  attribute vec2 a_pos;
  varying vec2 v_uv;
  void main() {
    v_uv = a_pos * 0.5 + 0.5;
    v_uv.y = 1.0 - v_uv.y;
    gl_Position = vec4(a_pos, 0.0, 1.0);
  }
`;

const FRAGMENT_SHADER = `
  precision mediump float;
  varying vec2 v_uv;

  uniform sampler2D u_tex;
  uniform vec2 u_res;
  uniform vec2 u_imgRes;
  uniform float u_objPosX;
  uniform float u_time;
  // x, y = normalized UV center, z = startTime, w = strength
  uniform vec4 u_ripples[${MAX_RIPPLES}];

  vec2 coverUv(vec2 uv, vec2 canvasSize, vec2 imgSize, float posX) {
    float canvasAspect = canvasSize.x / max(canvasSize.y, 1.0);
    float imgAspect = imgSize.x / max(imgSize.y, 1.0);
    vec2 scale = vec2(1.0);
    if (canvasAspect > imgAspect) {
      scale.y = imgAspect / canvasAspect;
    } else {
      scale.x = canvasAspect / imgAspect;
    }
    vec2 offset = vec2((1.0 - scale.x) * posX, (1.0 - scale.y) * 0.5);
    return uv * scale + offset;
  }

  void main() {
    float aspect = u_res.x / max(u_res.y, 1.0);
    vec2 disp = vec2(0.0);
    float spec = 0.0;

    for (int i = 0; i < ${MAX_RIPPLES}; i++) {
      vec4 rp = u_ripples[i];
      float strength = rp.w;
      if (strength <= 0.0) continue;

      float age = u_time - rp.z;
      if (age < 0.0 || age > 2.6) continue;

      vec2 diff = v_uv - rp.xy;
      vec2 diffAspect = vec2(diff.x * aspect, diff.y);
      float dist = length(diffAspect);

      // Wavefront expands outward smoothly like liquid water
      float speed = 0.42;
      float radius = age * speed;
      float band = dist - radius;
      float width = mix(0.045, 0.13, clamp(age / 2.4, 0.0, 1.0));

      float envelope = exp(-(band * band) / (width * width));
      float timeFade = exp(-age * 1.45);
      float distFade = 1.0 / (1.0 + dist * 2.2);

      // Concentric multi-crest sinusoidal wave
      float wave = sin(band * 56.0) * envelope * timeFade * distFade * strength;
      float slope = cos(band * 56.0) * envelope * timeFade * distFade * strength;

      vec2 dir = dist > 0.0005 ? normalize(diffAspect) : vec2(0.0);
      vec2 dirUv = vec2(dir.x / aspect, dir.y);

      disp += dirUv * wave * 0.022;
      // Subtle specular caustic shimmer on wave crests
      spec += max(slope, 0.0) * 0.14;
    }

    vec2 baseUv = coverUv(v_uv, u_res, u_imgRes, u_objPosX);
    vec2 finalUv = clamp(baseUv + disp, 0.002, 0.998);

    // Subtle chromatic shimmer only where ripples bend light strongly
    float shift = length(disp) * 0.25;
    float r = texture2D(u_tex, clamp(finalUv + vec2(shift, 0.0), 0.002, 0.998)).r;
    float g = texture2D(u_tex, finalUv).g;
    float b = texture2D(u_tex, clamp(finalUv - vec2(shift, 0.0), 0.002, 0.998)).b;

    vec3 color = vec3(r, g, b);
    // Cool crisp water-light specular highlight
    color += vec3(0.72, 0.88, 1.0) * clamp(spec, 0.0, 0.34);

    gl_FragColor = vec4(color, 1.0);
  }
`;

function compileShader(gl, type, source) {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

export default function WaterRippleHero({ src, containerRef }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef?.current;
    if (!canvas || !container) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const gl = canvas.getContext("webgl", {
      alpha: true,
      antialias: false,
      depth: false,
      stencil: false,
      powerPreference: "high-performance",
    });
    if (!gl) return;

    const vs = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER);
    const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    if (!vs || !fs) return;

    const program = gl.createProgram();
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;

    gl.useProgram(program);

    const posBuf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, posBuf);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );

    const posLoc = gl.getAttribLocation(program, "a_pos");
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

    const uTex = gl.getUniformLocation(program, "u_tex");
    const uRes = gl.getUniformLocation(program, "u_res");
    const uImgRes = gl.getUniformLocation(program, "u_imgRes");
    const uObjPosX = gl.getUniformLocation(program, "u_objPosX");
    const uTime = gl.getUniformLocation(program, "u_time");
    const uRipples = gl.getUniformLocation(program, "u_ripples");

    const texture = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);

    let imgW = 1920;
    let imgH = 720;
    let textureReady = false;
    let destroyed = false;
    let rafId = null;

    const rippleData = new Float32Array(MAX_RIPPLES * 4);
    let rippleCursor = 0;
    let lastActiveTime = -10;
    const startClock = performance.now();

    const nowSec = () => (performance.now() - startClock) * 0.001;

    const resize = () => {
      const rect = container.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      const w = Math.max(1, Math.round(rect.width * dpr));
      const h = Math.max(1, Math.round(rect.height * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      gl.viewport(0, 0, canvas.width, canvas.height);
    };

    const draw = () => {
      if (destroyed || !textureReady) {
        rafId = null;
        return;
      }
      const t = nowSec();
      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.uniform2f(uImgRes, imgW, imgH);
      gl.uniform1f(uObjPosX, window.innerWidth >= 1024 ? 1.0 : 0.76);
      gl.uniform1f(uTime, t);
      gl.uniform4fv(uRipples, rippleData);
      gl.uniform1i(uTex, 0);

      gl.drawArrays(gl.TRIANGLES, 0, 6);

      if (t - lastActiveTime < 2.75) {
        rafId = requestAnimationFrame(draw);
      } else {
        rafId = null;
      }
    };

    const ensureAnimating = () => {
      if (!rafId && textureReady && !destroyed) {
        rafId = requestAnimationFrame(draw);
      }
    };

    const spawnRipple = (clientX, clientY, strength) => {
      const rect = container.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      const x = (clientX - rect.left) / rect.width;
      const y = (clientY - rect.top) / rect.height;
      if (x < 0 || x > 1 || y < 0 || y > 1) return;

      const t = nowSec();
      const idx = rippleCursor * 4;
      rippleData[idx] = x;
      rippleData[idx + 1] = y;
      rippleData[idx + 2] = t;
      rippleData[idx + 3] = strength;
      rippleCursor = (rippleCursor + 1) % MAX_RIPPLES;
      lastActiveTime = t;
      ensureAnimating();
    };

    let lastMoveTime = 0;
    let lastMoveX = -999;
    let lastMoveY = -999;

    const handlePointerMove = (e) => {
      const now = performance.now();
      const dx = e.clientX - lastMoveX;
      const dy = e.clientY - lastMoveY;
      if (now - lastMoveTime < 55 && dx * dx + dy * dy < 625) return;
      lastMoveTime = now;
      lastMoveX = e.clientX;
      lastMoveY = e.clientY;
      spawnRipple(e.clientX, e.clientY, 0.72);
    };

    const handlePointerDown = (e) => {
      spawnRipple(e.clientX, e.clientY, 1.45);
    };

    const handlePointerEnter = (e) => {
      spawnRipple(e.clientX, e.clientY, 0.95);
    };

    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      if (destroyed) return;
      imgW = img.naturalWidth || 1920;
      imgH = img.naturalHeight || 720;
      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
      textureReady = true;
      resize();
      // Single gentle opening drop ripple so users immediately notice the liquid sheen
      const rect = container.getBoundingClientRect();
      spawnRipple(rect.left + rect.width * 0.72, rect.top + rect.height * 0.52, 0.9);
      canvas.style.opacity = "1";
    };
    img.src = src;

    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(() => {
      resize();
      if (textureReady) draw();
    }) : null;
    if (ro) ro.observe(container);
    window.addEventListener("resize", resize);

    container.addEventListener("pointerenter", handlePointerEnter, { passive: true });
    container.addEventListener("pointermove", handlePointerMove, { passive: true });
    container.addEventListener("pointerdown", handlePointerDown, { passive: true });

    return () => {
      destroyed = true;
      if (rafId) cancelAnimationFrame(rafId);
      if (ro) ro.disconnect();
      window.removeEventListener("resize", resize);
      container.removeEventListener("pointerenter", handlePointerEnter);
      container.removeEventListener("pointermove", handlePointerMove);
      container.removeEventListener("pointerdown", handlePointerDown);
      gl.deleteTexture(texture);
      gl.deleteBuffer(posBuf);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, [src, containerRef]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full opacity-0 transition-opacity duration-500"
    />
  );
}
