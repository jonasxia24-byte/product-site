"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

/**
 * Precision Quantum Astrolabe & Fibonacci Wave Field
 * Engineered for warm archival paper (#F5F2EB) with zero off-screen GPU waste:
 * - IntersectionObserver + Page Visibility pause: 0% GPU/CPU usage once scrolled past Hero
 * - Cached bounding rect (zero layout reflow on pointermove)
 * - WebGL context-loss & restore resilience for mobile / WeChat WebView
 * - Custom GLSL circular point shader + paper-colored FogExp2 depth dissolve
 */
export default function QuantumHeroCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let width = container.clientWidth || window.innerWidth;
    let height = container.clientHeight || 720;
    const isMobile = width < 768;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isMobile,
        alpha: true,
        powerPreference: "low-power",
      });
    } catch {
      return;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2);
    renderer.setPixelRatio(dpr);
    renderer.setSize(width, height);
    renderer.setClearColor(0xf5f2eb, 0);
    const canvas = renderer.domElement;
    container.appendChild(canvas);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0xf5f2eb, 0.055);

    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 80);
    camera.position.set(0, 0.2, isMobile ? 11.8 : 9.8);

    const world = new THREE.Group();
    scene.add(world);

    const sculpture = new THREE.Group();
    const getOffsetX = (w: number) => (w < 768 ? 0 : w < 1100 ? 1.85 : 2.55);
    const getOffsetY = (w: number) => (w < 768 ? 0.35 : 0.08);
    sculpture.position.set(getOffsetX(width), getOffsetY(width), 0);
    world.add(sculpture);

    const colorInk = new THREE.Color("#181715");
    const colorGold = new THREE.Color("#9A7432");
    const colorWarmGray = new THREE.Color("#8A8375");

    function createDiscPointsMaterial(sizePx: number, opacity: number) {
      return new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        uniforms: {
          uPixelRatio: { value: dpr },
          uSize: { value: sizePx },
          uOpacity: { value: opacity },
          uFogColor: { value: new THREE.Color(0xf5f2eb) },
          uFogDensity: { value: 0.072 },
        },
        vertexShader: `
          attribute vec3 color;
          attribute float aScale;
          varying vec3 vColor;
          varying float vFogDepth;
          uniform float uPixelRatio;
          uniform float uSize;
          void main() {
            vColor = color;
            vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
            vFogDepth = -mvPosition.z;
            gl_Position = projectionMatrix * mvPosition;
            gl_PointSize = uSize * aScale * uPixelRatio * (8.5 / max(1.0, -mvPosition.z));
          }
        `,
        fragmentShader: `
          varying vec3 vColor;
          varying float vFogDepth;
          uniform float uOpacity;
          uniform vec3 uFogColor;
          uniform float uFogDensity;
          void main() {
            float dist = length(gl_PointCoord - vec2(0.5));
            if (dist > 0.5) discard;
            float alpha = smoothstep(0.5, 0.18, dist) * uOpacity;
            float fogFactor = 1.0 - exp(-uFogDensity * uFogDensity * vFogDepth * vFogDepth);
            vec3 finalColor = mix(vColor, uFogColor, clamp(fogFactor, 0.0, 1.0));
            gl_FragColor = vec4(finalColor, alpha * (1.0 - fogFactor * 0.65));
          }
        `,
      });
    }

    // 1. Fibonacci Quantum Wave Horizon
    const waveCount = isMobile ? 340 : 720;
    const waveGeo = new THREE.BufferGeometry();
    const basePos = new Float32Array(waveCount * 3);
    const wavePos = new Float32Array(waveCount * 3);
    const waveColors = new Float32Array(waveCount * 3);
    const waveScales = new Float32Array(waveCount);

    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < waveCount; i++) {
      const t = i / waveCount;
      const radius = Math.sqrt(t) * (isMobile ? 7.0 : 9.2);
      const angle = i * goldenAngle;

      const cx = (isMobile ? 0 : 2.2) + Math.cos(angle) * radius;
      const cz = -0.8 + Math.sin(angle) * (radius * 0.68);
      const cy = -2.35;

      basePos[i * 3] = cx;
      basePos[i * 3 + 1] = cy;
      basePos[i * 3 + 2] = cz;

      wavePos[i * 3] = cx;
      wavePos[i * 3 + 1] = cy;
      wavePos[i * 3 + 2] = cz;

      const c = colorWarmGray.clone();
      if (i % 5 === 0) c.lerp(colorGold, 0.75);
      else if (i % 7 === 0) c.lerp(colorInk, 0.55);

      waveColors[i * 3] = c.r;
      waveColors[i * 3 + 1] = c.g;
      waveColors[i * 3 + 2] = c.b;
      waveScales[i] = (1 - t * 0.55) * (i % 5 === 0 ? 1.35 : 0.9);
    }
    waveGeo.setAttribute("position", new THREE.BufferAttribute(wavePos, 3));
    waveGeo.setAttribute("color", new THREE.BufferAttribute(waveColors, 3));
    waveGeo.setAttribute("aScale", new THREE.BufferAttribute(waveScales, 1));

    const waveMat = createDiscPointsMaterial(4.6, 0.5);
    const wavePoints = new THREE.Points(waveGeo, waveMat);
    world.add(wavePoints);

    // 2. Precision Astrolabe Gimbal Rings + Degree Ticks
    const disposables: Array<{ dispose: () => void }> = [waveGeo, waveMat];

    function buildAstrolabeRing(
      radius: number,
      color: THREE.Color,
      ringOpacity: number,
      tickCount: number,
      tiltX: number,
      tiltY: number,
      tiltZ: number
    ) {
      const group = new THREE.Group();
      group.rotation.set(tiltX, tiltY, tiltZ);

      const segs = 144;
      const circlePts: THREE.Vector3[] = [];
      for (let i = 0; i < segs; i++) {
        const a = (i / segs) * Math.PI * 2;
        circlePts.push(
          new THREE.Vector3(Math.cos(a) * radius, Math.sin(a) * radius, 0)
        );
      }
      const circleGeo = new THREE.BufferGeometry().setFromPoints(circlePts);
      const circleMat = new THREE.LineBasicMaterial({
        color,
        transparent: true,
        opacity: ringOpacity,
      });
      group.add(new THREE.LineLoop(circleGeo, circleMat));
      disposables.push(circleGeo, circleMat);

      if (tickCount > 0) {
        const tickPts: THREE.Vector3[] = [];
        for (let i = 0; i < tickCount; i++) {
          const a = (i / tickCount) * Math.PI * 2;
          const isMajor = i % 6 === 0;
          const innerR = radius - (isMajor ? 0.09 : 0.045);
          const outerR = radius + (isMajor ? 0.04 : 0.0);
          tickPts.push(
            new THREE.Vector3(Math.cos(a) * innerR, Math.sin(a) * innerR, 0),
            new THREE.Vector3(Math.cos(a) * outerR, Math.sin(a) * outerR, 0)
          );
        }
        const tickGeo = new THREE.BufferGeometry().setFromPoints(tickPts);
        const tickMat = new THREE.LineBasicMaterial({
          color,
          transparent: true,
          opacity: ringOpacity * 0.85,
        });
        group.add(new THREE.LineSegments(tickGeo, tickMat));
        disposables.push(tickGeo, tickMat);
      }

      return group;
    }

    const ringOuter = buildAstrolabeRing(2.85, colorGold, 0.46, 72, 0.98, 0.28, 0.1);
    const ringMid = buildAstrolabeRing(2.32, colorInk, 0.28, 48, -0.62, 0.82, -0.2);
    const ringInner = buildAstrolabeRing(1.72, colorGold, 0.32, 0, 0.32, -0.55, 0.75);
    sculpture.add(ringOuter, ringMid, ringInner);

    const satGeo = new THREE.SphereGeometry(0.052, 20, 20);
    const satGoldMat = new THREE.MeshBasicMaterial({ color: colorGold });
    const satInkMat = new THREE.MeshBasicMaterial({ color: colorInk });
    disposables.push(satGeo, satGoldMat, satInkMat);

    const sat1 = new THREE.Mesh(satGeo, satGoldMat);
    const sat2 = new THREE.Mesh(satGeo, satInkMat);
    ringOuter.add(sat1);
    ringMid.add(sat2);

    // 3. Sculptural Polyhedron Core + Smooth Circular Vertex Nodes
    const polyGroup = new THREE.Group();
    sculpture.add(polyGroup);

    const icoGeo = new THREE.IcosahedronGeometry(1.48, 0);
    const icoEdges = new THREE.EdgesGeometry(icoGeo);
    const icoMat = new THREE.LineBasicMaterial({
      color: colorInk,
      transparent: true,
      opacity: 0.35,
    });
    polyGroup.add(new THREE.LineSegments(icoEdges, icoMat));
    disposables.push(icoGeo, icoEdges, icoMat);

    const rawPos = icoGeo.attributes.position;
    const uniqueVerts: THREE.Vector3[] = [];
    for (let i = 0; i < rawPos.count; i++) {
      const v = new THREE.Vector3().fromBufferAttribute(rawPos, i);
      if (!uniqueVerts.some((u) => u.distanceTo(v) < 0.01)) {
        uniqueVerts.push(v);
      }
    }
    const vertGeo = new THREE.BufferGeometry();
    const vArr = new Float32Array(uniqueVerts.length * 3);
    const vCol = new Float32Array(uniqueVerts.length * 3);
    const vScale = new Float32Array(uniqueVerts.length);
    uniqueVerts.forEach((v, idx) => {
      vArr[idx * 3] = v.x;
      vArr[idx * 3 + 1] = v.y;
      vArr[idx * 3 + 2] = v.z;
      const col = idx % 3 === 0 ? colorGold : colorInk;
      vCol[idx * 3] = col.r;
      vCol[idx * 3 + 1] = col.g;
      vCol[idx * 3 + 2] = col.b;
      vScale[idx] = idx % 3 === 0 ? 1.35 : 1.05;
    });
    vertGeo.setAttribute("position", new THREE.BufferAttribute(vArr, 3));
    vertGeo.setAttribute("color", new THREE.BufferAttribute(vCol, 3));
    vertGeo.setAttribute("aScale", new THREE.BufferAttribute(vScale, 1));

    const vertMat = createDiscPointsMaterial(8.5, 0.88);
    polyGroup.add(new THREE.Points(vertGeo, vertMat));
    disposables.push(vertGeo, vertMat);

    const nucleusGeo = new THREE.SphereGeometry(0.085, 20, 20);
    const nucleusMat = new THREE.MeshBasicMaterial({ color: colorGold });
    sculpture.add(new THREE.Mesh(nucleusGeo, nucleusMat));

    const haloGeo = new THREE.RingGeometry(0.16, 0.175, 40);
    const haloMat = new THREE.MeshBasicMaterial({
      color: colorGold,
      transparent: true,
      opacity: 0.45,
      side: THREE.DoubleSide,
    });
    const halo = new THREE.Mesh(haloGeo, haloMat);
    sculpture.add(halo);
    disposables.push(nucleusGeo, nucleusMat, haloGeo, haloMat);

    // Cached bounding rect to avoid synchronous DOM reflow on pointermove
    let cachedRect = container.getBoundingClientRect();
    const refreshRect = () => {
      if (container) cachedRect = container.getBoundingClientRect();
    };

    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };
    let pulse = 0;

    function onPointerMove(e: PointerEvent) {
      if (!cachedRect.width || !cachedRect.height) return;
      const nx = ((e.clientX - cachedRect.left) / cachedRect.width) * 2 - 1;
      const ny = -(((e.clientY - cachedRect.top) / cachedRect.height) * 2 - 1);
      pointer.targetX = Math.max(-1, Math.min(1, nx));
      pointer.targetY = Math.max(-1, Math.min(1, ny));
    }

    function onPointerLeave() {
      pointer.targetX = 0;
      pointer.targetY = 0;
    }

    function onPointerDown() {
      pulse = 1.0;
    }

    container.addEventListener("pointermove", onPointerMove, { passive: true });
    container.addEventListener("pointerleave", onPointerLeave);
    container.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("scroll", refreshRect, { passive: true });

    let elapsed = 0;
    let lastTs = performance.now();
    let rafId = 0;
    let inViewport = true;
    let contextLost = false;

    function updateScene(t: number) {
      pointer.x += (pointer.targetX - pointer.x) * 0.045;
      pointer.y += (pointer.targetY - pointer.y) * 0.045;
      pulse *= 0.93;

      polyGroup.rotation.y = t * 0.11 + pointer.x * 0.48;
      polyGroup.rotation.x = t * 0.065 - pointer.y * 0.32;

      ringOuter.rotation.z = 0.1 + t * 0.045 + pointer.x * 0.15;
      ringMid.rotation.x = -0.62 + Math.sin(t * 0.22) * 0.12 - pointer.y * 0.18;
      ringInner.rotation.y = -0.55 + t * 0.08;

      halo.lookAt(camera.position);
      halo.scale.setScalar(1 + Math.sin(t * 1.6) * 0.1 + pulse * 0.45);
      sculpture.scale.setScalar(1 + pulse * 0.055);

      const a1 = t * 0.36 + pulse * 0.9;
      sat1.position.set(Math.cos(a1) * 2.85, Math.sin(a1) * 2.85, 0);
      const a2 = -t * 0.26 + 2.2 - pulse * 0.7;
      sat2.position.set(Math.cos(a2) * 2.32, Math.sin(a2) * 2.32, 0);

      world.rotation.y = pointer.x * 0.06;
      world.rotation.x = -pointer.y * 0.04;

      const posAttr = waveGeo.attributes.position as THREE.BufferAttribute;
      const arr = posAttr.array as Float32Array;
      const px = pointer.x * 6.0;
      const pz = -pointer.y * 3.8 - 0.8;

      for (let i = 0; i < waveCount; i++) {
        const bx = basePos[i * 3];
        const by = basePos[i * 3 + 1];
        const bz = basePos[i * 3 + 2];

        const distFromCore = Math.sqrt(
          (bx - 2.2) * (bx - 2.2) + (bz + 0.8) * (bz + 0.8)
        );
        const ripple = Math.sin(distFromCore * 0.85 - t * 0.85) * 0.24;
        const swell = Math.cos(bx * 0.35 + t * 0.4) * 0.14;

        const dx = bx - px;
        const dz = bz - pz;
        const lift =
          Math.exp(-(dx * dx + dz * dz) * 0.16) * (0.48 + pulse * 0.7);

        arr[i * 3 + 1] = by + ripple + swell + lift;
      }
      posAttr.needsUpdate = true;
    }

    const stopLoop = () => {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const tick = (now: number) => {
      rafId = 0;
      if (prefersReducedMotion || !inViewport || document.hidden || contextLost) {
        return;
      }
      const dt = Math.min(0.05, Math.max(0, (now - lastTs) / 1000));
      lastTs = now;
      elapsed += dt;
      updateScene(elapsed);
      renderer.render(scene, camera);
      rafId = requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (prefersReducedMotion || rafId || !inViewport || document.hidden || contextLost) {
        return;
      }
      lastTs = performance.now();
      rafId = requestAnimationFrame(tick);
    };

    const resizeObserver = new ResizeObserver(() => {
      if (!container) return;
      width = container.clientWidth || window.innerWidth;
      height = container.clientHeight || 720;
      refreshRect();
      camera.aspect = width / height;
      camera.position.z = width < 768 ? 11.8 : 9.8;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
      sculpture.position.set(getOffsetX(width), getOffsetY(width), 0);
      if (prefersReducedMotion && !contextLost) {
        renderer.render(scene, camera);
      }
    });
    resizeObserver.observe(container);

    const visibilityObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          inViewport = entry.isIntersecting;
          if (inViewport) startLoop();
          else stopLoop();
        });
      },
      { threshold: 0.01 }
    );
    visibilityObserver.observe(container);

    const onVisibilityChange = () => {
      if (document.hidden) stopLoop();
      else startLoop();
    };
    document.addEventListener("visibilitychange", onVisibilityChange);

    const onContextLost = (e: Event) => {
      e.preventDefault();
      contextLost = true;
      stopLoop();
    };
    const onContextRestored = () => {
      contextLost = false;
      if (prefersReducedMotion) {
        updateScene(1.8);
        renderer.render(scene, camera);
      } else {
        startLoop();
      }
    };
    canvas.addEventListener("webglcontextlost", onContextLost);
    canvas.addEventListener("webglcontextrestored", onContextRestored);

    if (prefersReducedMotion) {
      updateScene(1.8);
      renderer.render(scene, camera);
    } else {
      startLoop();
    }

    return () => {
      stopLoop();
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
      document.removeEventListener("visibilitychange", onVisibilityChange);
      window.removeEventListener("scroll", refreshRect);
      container.removeEventListener("pointermove", onPointerMove);
      container.removeEventListener("pointerleave", onPointerLeave);
      container.removeEventListener("pointerdown", onPointerDown);
      canvas.removeEventListener("webglcontextlost", onContextLost);
      canvas.removeEventListener("webglcontextrestored", onContextRestored);
      disposables.forEach((d) => d.dispose());
      renderer.dispose();
      if (canvas.parentNode === container) {
        container.removeChild(canvas);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="absolute inset-0 w-full h-full pointer-events-auto cursor-crosshair"
    />
  );
}
