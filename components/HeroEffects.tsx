"use client";

import { useEffect, useRef } from "react";

const palettes = [
  ["#ff8b54", "#efbf9f", "#5538f1"],
  ["#b9dcf8", "#3e75a7", "#16243a"],
  ["#f6d455", "#f18b5e", "#6f3258"],
  ["#d4efc2", "#6e9b72", "#223f3b"],
  ["#f0c5d9", "#9668b7", "#29203d"],
  ["#e7e0d5", "#8f8b84", "#202123"],
] as const;

function shader(gl: WebGLRenderingContext, type: number, source: string) {
  const compiled = gl.createShader(type);
  if (!compiled) return null;
  gl.shaderSource(compiled, source);
  gl.compileShader(compiled);
  if (!gl.getShaderParameter(compiled, gl.COMPILE_STATUS)) {
    gl.deleteShader(compiled);
    return null;
  }
  return compiled;
}

function createPosterTexture(gl: WebGLRenderingContext, palette: readonly string[], index: number) {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 320;
  const context = canvas.getContext("2d");
  if (!context) return null;

  const gradient = context.createLinearGradient(0, 0, 256, 320);
  gradient.addColorStop(0, palette[0]);
  gradient.addColorStop(.58, palette[1]);
  gradient.addColorStop(1, palette[2]);
  context.fillStyle = gradient;
  context.fillRect(0, 0, 256, 320);
  context.globalAlpha = .78;
  context.strokeStyle = "rgba(255,255,255,.72)";
  context.lineWidth = 2;
  context.beginPath();
  context.roundRect(34 + index * 3, 44, 170, 224, 76);
  context.stroke();
  context.globalAlpha = .42;
  context.fillStyle = index % 2 ? "#ffffff" : "#111214";
  context.beginPath();
  context.arc(178, 88 + index * 9, 42, 0, Math.PI * 2);
  context.fill();
  context.globalAlpha = .82;
  context.fillStyle = "#ffffff";
  context.font = "500 16px Arial";
  context.fillText(`M / ${String(index + 1).padStart(2, "0")}`, 20, 296);

  const texture = gl.createTexture();
  if (!texture) return null;
  gl.bindTexture(gl.TEXTURE_2D, texture);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, canvas);
  return texture;
}

export function HeroEffects({ variant = "home" }: { variant?: string }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const trailRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const canvas = canvasRef.current;
    const trail = trailRef.current;
    if (!root || !canvas || !trail) return;

    const reducedQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const desktopQuery = window.matchMedia("(min-width: 901px) and (hover: hover) and (pointer: fine)");
    if (reducedQuery.matches || !desktopQuery.matches) return;

    const gl = canvas.getContext("webgl", { alpha: true, antialias: true, premultipliedAlpha: true });
    if (!gl) return;

    const vertex = shader(gl, gl.VERTEX_SHADER, `
      attribute vec2 a_position;
      attribute vec2 a_uv;
      uniform vec3 u_transform;
      uniform float u_rotation;
      uniform float u_aspect;
      varying vec2 v_uv;
      void main() {
        float c = cos(u_rotation);
        float s = sin(u_rotation);
        vec2 card = a_position * vec2(1.34, 1.72);
        card = mat2(c, -s, s, c) * card;
        vec3 point = vec3(card + u_transform.xy, u_transform.z);
        float perspective = 1.72 / max(1.2, -point.z);
        gl_Position = vec4(point.x * perspective / u_aspect, point.y * perspective, 0.0, 1.0);
        v_uv = a_uv;
      }
    `);
    const fragment = shader(gl, gl.FRAGMENT_SHADER, `
      precision mediump float;
      uniform sampler2D u_texture;
      uniform float u_alpha;
      varying vec2 v_uv;
      void main() {
        vec2 edge = smoothstep(vec2(0.0), vec2(0.035), v_uv) * smoothstep(vec2(0.0), vec2(0.035), 1.0 - v_uv);
        float mask = edge.x * edge.y;
        vec4 color = texture2D(u_texture, v_uv);
        gl_FragColor = vec4(color.rgb, color.a * mask * u_alpha);
      }
    `);
    if (!vertex || !fragment) return;

    const program = gl.createProgram();
    if (!program) return;
    gl.attachShader(program, vertex);
    gl.attachShader(program, fragment);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
    gl.useProgram(program);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([
      -.5, -.5, 0, 1,  .5, -.5, 1, 1,  -.5, .5, 0, 0,
      -.5, .5, 0, 0,   .5, -.5, 1, 1,   .5, .5, 1, 0,
    ]), gl.STATIC_DRAW);
    const position = gl.getAttribLocation(program, "a_position");
    const uv = gl.getAttribLocation(program, "a_uv");
    gl.enableVertexAttribArray(position);
    gl.enableVertexAttribArray(uv);
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 16, 0);
    gl.vertexAttribPointer(uv, 2, gl.FLOAT, false, 16, 8);
    const transform = gl.getUniformLocation(program, "u_transform");
    const rotation = gl.getUniformLocation(program, "u_rotation");
    const aspect = gl.getUniformLocation(program, "u_aspect");
    const alpha = gl.getUniformLocation(program, "u_alpha");

    const variantOffset = Array.from(variant).reduce((total, character) => total + character.charCodeAt(0), 0) % palettes.length;
    const textures = palettes.map((_, index) => createPosterTexture(gl, palettes[(index + variantOffset) % palettes.length], index)).filter(Boolean) as WebGLTexture[];
    if (!textures.length) return;

    const cards = Array.from({ length: 14 }, (_, index) => ({
      z: -2.4 - index * 1.24,
      phase: index * 1.47 + variantOffset,
      texture: textures[index % textures.length],
    }));
    let pointerX = 0;
    let pointerY = 0;
    let running = true;
    let frame = 0;
    let previous = performance.now();
    let lastTrail = { x: -1000, y: -1000 };
    let trailIndex = 0;

    const resize = () => {
      const bounds = root.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.max(1, Math.round(bounds.width * dpr));
      canvas.height = Math.max(1, Math.round(bounds.height * dpr));
      canvas.style.width = `${bounds.width}px`;
      canvas.style.height = `${bounds.height}px`;
      gl.viewport(0, 0, canvas.width, canvas.height);
    };

    const render = (now: number) => {
      const delta = Math.min((now - previous) / 1000, .05);
      previous = now;
      if (running) {
        gl.clearColor(0, 0, 0, 0);
        gl.clear(gl.COLOR_BUFFER_BIT);
        gl.enable(gl.BLEND);
        gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
        gl.uniform1f(aspect, canvas.width / canvas.height);
        for (const card of cards) card.z += delta * .62;
        for (const card of cards) if (card.z > -1.45) card.z -= cards.length * 1.24;
        for (const card of [...cards].sort((a, b) => a.z - b.z)) {
          const depth = -card.z;
          const x = Math.sin(card.phase + depth * .36) * 2.6 + pointerX * .42;
          const y = Math.cos(card.phase * .74 + depth * .28) * 1.42 + pointerY * .26;
          gl.bindTexture(gl.TEXTURE_2D, card.texture);
          gl.uniform3f(transform, x, y, card.z);
          gl.uniform1f(rotation, Math.sin(card.phase) * .24 + pointerX * .08);
          gl.uniform1f(alpha, Math.min(1, Math.max(0, (20 - depth) / 5)) * .78);
          gl.drawArrays(gl.TRIANGLES, 0, 6);
        }
      }
      frame = window.requestAnimationFrame(render);
    };

    const addTrailCard = (event: PointerEvent) => {
      const bounds = root.getBoundingClientRect();
      if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) return;
      pointerX = ((event.clientX - bounds.left) / bounds.width - .5) * 2;
      pointerY = -((event.clientY - bounds.top) / bounds.height - .5) * 2;
      const distance = Math.hypot(event.clientX - lastTrail.x, event.clientY - lastTrail.y);
      if (distance < 82) return;
      lastTrail = { x: event.clientX, y: event.clientY };
      const card = document.createElement("span");
      card.className = `trailCard trailCard-${trailIndex % palettes.length}`;
      card.style.left = `${event.clientX - bounds.left}px`;
      card.style.top = `${event.clientY - bounds.top}px`;
      card.style.setProperty("--trail-rotation", `${-12 + (trailIndex % 5) * 6}deg`);
      card.textContent = `M/${String((trailIndex % 9) + 1).padStart(2, "0")}`;
      trail.append(card);
      trailIndex += 1;
      card.animate([
        { opacity: 0, transform: "translate(-50%, -42%) scale(.72) rotate(var(--trail-rotation))" },
        { opacity: .96, offset: .18, transform: "translate(-50%, -50%) scale(1) rotate(var(--trail-rotation))" },
        { opacity: 0, transform: "translate(-50%, -72%) scale(.88) rotate(var(--trail-rotation))" },
      ], { duration: 940, easing: "cubic-bezier(.16,1,.3,1)" }).finished.finally(() => card.remove());
    };

    const observer = new IntersectionObserver(([entry]) => { running = entry.isIntersecting && !document.hidden; }, { threshold: .02 });
    const visibility = () => { running = !document.hidden && root.getBoundingClientRect().bottom > 0; };
    resize();
    root.dataset.enhanced = "true";
    observer.observe(root);
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", addTrailCard, { passive: true });
    document.addEventListener("visibilitychange", visibility);
    frame = window.requestAnimationFrame(render);

    return () => {
      observer.disconnect();
      window.cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", addTrailCard);
      document.removeEventListener("visibilitychange", visibility);
      textures.forEach((texture) => gl.deleteTexture(texture));
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
    };
  }, [variant]);

  return (
    <div className="heroEffects" ref={rootRef} aria-hidden="true">
      <canvas className="heroTunnel" ref={canvasRef} />
      <div className="heroTrail" ref={trailRef} />
      <span className="heroStaticCard heroStaticCard-a" />
      <span className="heroStaticCard heroStaticCard-b" />
      <span className="heroStaticCard heroStaticCard-c" />
      <span className="heroStaticCard heroStaticCard-d" />
    </div>
  );
}
