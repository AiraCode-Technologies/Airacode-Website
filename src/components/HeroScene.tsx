"use client";

import { useEffect, useRef } from "react";
import type * as T from "three";

// A night drive through an endless city grid: real-time 3D with Three.js, the same
// craft behind Sawari. Loaded lazily, paused when off-screen, still for reduced motion.
export default function HeroScene({ className = "" }: { className?: string }) {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    let disposed = false;
    let cleanup = () => {};

    import("three").then((THREE) => {
      if (disposed) return;
      const BG = 0x0a0c11;
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "low-power" });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setClearColor(BG, 0);
      host.appendChild(renderer.domElement);
      renderer.domElement.style.cssText = "width:100%;height:100%;display:block";

      const scene = new THREE.Scene();
      scene.fog = new THREE.Fog(BG, 18, 120);
      const camera = new THREE.PerspectiveCamera(55, 1, 0.1, 200);
      const look = new THREE.Vector3(0, 1.2, -40);

      const SPAN = 168; // length of the recycled strip of city
      const SPEED = 9;

      // ---- Ground: road edges + moving cross streets ----
      const lineMat = new THREE.LineBasicMaterial({ color: 0x2b3240, transparent: true, opacity: 0.9 });
      const edgeMat = new THREE.LineBasicMaterial({ color: 0x4a5368 });
      const edges = new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(-3, 0, 10), new THREE.Vector3(-3, 0, -SPAN),
        new THREE.Vector3(3, 0, 10), new THREE.Vector3(3, 0, -SPAN),
      ]);
      scene.add(new THREE.LineSegments(edges, edgeMat));
      const crossPts: T.Vector3[] = [];
      for (let z = 12; z > -SPAN; z -= 6) {
        crossPts.push(new THREE.Vector3(-60, 0, z), new THREE.Vector3(-3, 0, z));
        crossPts.push(new THREE.Vector3(3, 0, z), new THREE.Vector3(60, 0, z));
      }
      for (const x of [-16, -30, 16, 30]) crossPts.push(new THREE.Vector3(x, 0, 12), new THREE.Vector3(x, 0, -SPAN));
      const cross = new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(crossPts), lineMat);
      scene.add(cross);
      const road = new THREE.Mesh(
        new THREE.PlaneGeometry(6, SPAN + 30).rotateX(-Math.PI / 2).translate(0, -0.01, -SPAN / 2 + 10),
        new THREE.MeshBasicMaterial({ color: 0x10141c }),
      );
      scene.add(road);
      // centre dashes
      const dashPts: T.Vector3[] = [];
      for (let z = 12; z > -SPAN; z -= 4) dashPts.push(new THREE.Vector3(0, 0.01, z), new THREE.Vector3(0, 0.01, z - 1.6));
      const dashes = new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(dashPts), new THREE.LineBasicMaterial({ color: 0x6b6250 }));
      scene.add(dashes);

      // ---- Buildings: one instanced mesh; windows and edges drawn in the shader ----
      const rand = (a: number, b: number) => a + Math.random() * (b - a);
      const N = 96;
      const bldMat = new THREE.ShaderMaterial({
        uniforms: {
          uBg: { value: new THREE.Color(BG) },
          uNear: { value: 20 },
          uFar: { value: 125 },
        },
        vertexShader: `
          varying vec2 vUv; varying vec3 vN; varying vec2 vSize; varying float vSeed; varying float vDepth;
          void main() {
            vUv = uv; vN = normal;
            vec3 s = vec3(length(instanceMatrix[0].xyz), length(instanceMatrix[1].xyz), length(instanceMatrix[2].xyz));
            vSize = abs(normal.x) > 0.5 ? vec2(s.z, s.y) : (abs(normal.z) > 0.5 ? vec2(s.x, s.y) : vec2(s.x, s.z));
            vSeed = instanceMatrix[3].x * 13.17;
            vec4 mv = modelViewMatrix * instanceMatrix * vec4(position, 1.0);
            vDepth = -mv.z;
            gl_Position = projectionMatrix * mv;
          }`,
        fragmentShader: `
          uniform vec3 uBg; uniform float uNear; uniform float uFar;
          varying vec2 vUv; varying vec3 vN; varying vec2 vSize; varying float vSeed; varying float vDepth;
          float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
          void main() {
            float shade = vN.y > 0.5 ? 1.35 : (abs(vN.x) > 0.5 ? 1.0 : 0.78);
            vec3 col = vec3(0.07, 0.085, 0.12) * shade;
            if (vN.y < 0.5) {
              vec2 q = vUv * vSize;
              vec2 g = q / vec2(0.9, 0.85);
              vec2 cell = floor(g); vec2 f = fract(g);
              float win = step(0.28, f.x) * step(f.x, 0.72) * step(0.3, f.y) * step(f.y, 0.72);
              float inside = step(0.35, q.x) * step(q.x, vSize.x - 0.35) * step(0.9, q.y) * step(q.y, vSize.y - 0.35);
              float lit = step(0.64, hash(cell + vSeed));
              vec3 warm = mix(vec3(1.0, 0.66, 0.36), vec3(1.0, 0.92, 0.78), hash(cell + vSeed + 7.0));
              col = mix(col, col * 0.55, win * inside * (1.0 - lit));
              col = mix(col, warm, win * inside * lit);
            }
            float e = min(min(vUv.x, 1.0 - vUv.x), min(vUv.y, 1.0 - vUv.y));
            float edge = 1.0 - smoothstep(0.0, fwidth(e) * 1.3, e);
            col = mix(col, vec3(0.32, 0.37, 0.48), edge * 0.6);
            gl_FragColor = vec4(mix(col, uBg, smoothstep(uNear, uFar, vDepth)), 1.0);
          }`,
      });
      const boxes = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1).translate(0, 0.5, 0), bldMat, N);
      boxes.frustumCulled = false;
      scene.add(boxes);

      type B = { x: number; z: number; w: number; d: number; h: number };
      const blds: B[] = [];
      const m = new THREE.Matrix4();
      const placeBuilding = (i: number, z: number) => {
        const side = i % 2 ? 1 : -1;
        const row = Math.floor(i / 2) % 3; // three rows deep on each side
        const w = rand(2.4, 4.6), d = rand(2.6, 5.4);
        const h = row === 0 ? rand(3, 10) : rand(6, 20);
        const x = side * (4.4 + row * 7 + w / 2 + rand(0, 1.2));
        blds[i] = { x, z, w, d, h };
        m.makeScale(w, h, d).setPosition(x, 0, z);
        boxes.setMatrixAt(i, m);
      };
      for (let i = 0; i < N; i++) placeBuilding(i, 8 - (Math.floor(i / 6) * SPAN) / (N / 6) - rand(0, 4));
      boxes.instanceMatrix.needsUpdate = true;

      // ---- Light trails: headlights coming toward us, tail lights going away ----
      const TR = 48;
      // A thin streak, bright at one end and fading out along its length.
      const streak = (brightFront: boolean) => {
        const g = new THREE.PlaneGeometry(0.08, 2.6, 1, 8).rotateX(-Math.PI / 2);
        const pos = g.attributes.position;
        const col = new Float32Array(pos.count * 3);
        for (let i = 0; i < pos.count; i++) {
          const t = (pos.getZ(i) + 1.3) / 2.6; // 0 at the far end, 1 at the near end
          const k = Math.pow(brightFront ? t : 1 - t, 2.2);
          col[i * 3] = col[i * 3 + 1] = col[i * 3 + 2] = k;
        }
        g.setAttribute("color", new THREE.BufferAttribute(col, 3));
        return g;
      };
      const mk = (geo: T.BufferGeometry, color: number) => {
        const mesh = new THREE.InstancedMesh(
          geo,
          new THREE.MeshBasicMaterial({ color, vertexColors: true, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, fog: true }),
          TR * 2,
        );
        mesh.frustumCulled = false;
        scene.add(mesh);
        return mesh;
      };
      // Oncoming headlights: bright at the end nearest us. Our side's tail lights: bright at the far end.
      const heads = mk(streak(true), 0xfff1dc);
      const tails = mk(streak(false), 0xff3b1f);
      const cars = Array.from({ length: TR * 2 }, (_, i) => ({
        // Left-hand traffic: our side (tail lights) on the left, oncoming on the right.
        lane: i < TR ? (i % 2 ? -2.2 : -0.9) : (i % 2 ? 2.2 : 0.9),
        z: rand(-SPAN, 8),
        v: i < TR ? rand(2, 6) : rand(18, 26),
      }));
      // Two lamps per car, either side of the lane centre.
      const setCar = (mesh: T.InstancedMesh, idx: number, x: number, z: number) => {
        m.makeTranslation(x - 0.3, 0.06, z);
        mesh.setMatrixAt(idx * 2, m);
        m.makeTranslation(x + 0.3, 0.06, z);
        mesh.setMatrixAt(idx * 2 + 1, m);
      };

      // ---- Sizing, visibility, pointer parallax ----
      const resize = () => {
        const w = host.clientWidth, h = host.clientHeight;
        if (!w || !h) return;
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.fov = w / h < 1 ? 70 : 55;
        camera.updateProjectionMatrix();
      };
      resize();
      const ro = new ResizeObserver(resize);
      ro.observe(host);

      let visible = true;
      const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) loop(); });
      io.observe(host);

      let px = 0, py = 0, cx = 0, cy = 0;
      const onMove = (e: PointerEvent) => {
        px = (e.clientX / window.innerWidth) * 2 - 1;
        py = (e.clientY / window.innerHeight) * 2 - 1;
      };
      window.addEventListener("pointermove", onMove, { passive: true });

      let last = performance.now();
      let raf = 0;
      let running = false;
      const step = (dt: number) => {
        const dz = SPEED * dt;
        cross.position.z = (cross.position.z + dz) % 6;
        dashes.position.z = (dashes.position.z + dz) % 4;
        for (let i = 0; i < N; i++) {
          const b = blds[i];
          b.z += dz;
          if (b.z - b.d / 2 > 10) { placeBuilding(i, b.z - SPAN - rand(0, 3)); continue; }
          m.makeScale(b.w, b.h, b.d).setPosition(b.x, 0, b.z);
          boxes.setMatrixAt(i, m);
        }
        boxes.instanceMatrix.needsUpdate = true;
        cars.forEach((c, i) => {
          c.z += c.v * dt;
          if (c.z > 10) { c.z = -SPAN + rand(0, 20); }
          const mesh = i < TR ? tails : heads;
          setCar(mesh, i % TR, c.lane, c.z);
        });
        heads.instanceMatrix.needsUpdate = true;
        tails.instanceMatrix.needsUpdate = true;
      };
      const render = () => {
        cx += (px - cx) * 0.04;
        cy += (py - cy) * 0.04;
        camera.position.set(cx * 1.4, 2.4 - cy * 0.6, 8);
        look.x = cx * 3;
        camera.lookAt(look);
        renderer.render(scene, camera);
      };
      const loop = () => {
        if (running || disposed) return;
        running = true;
        last = performance.now();
        const tick = (now: number) => {
          if (disposed || !visible || document.hidden) { running = false; return; }
          const dt = Math.min(0.05, (now - last) / 1000);
          last = now;
          step(dt);
          render();
          raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      };
      const onVis = () => { if (!document.hidden) loop(); };
      document.addEventListener("visibilitychange", onVis);

      step(0);
      render();
      if (!reduced) loop();
      host.dataset.ready = "1";

      cleanup = () => {
        cancelAnimationFrame(raf);
        ro.disconnect();
        io.disconnect();
        window.removeEventListener("pointermove", onMove);
        document.removeEventListener("visibilitychange", onVis);
        scene.traverse((o) => {
          const any = o as T.Mesh;
          any.geometry?.dispose();
          const mat = any.material as T.Material | T.Material[] | undefined;
          if (Array.isArray(mat)) mat.forEach((x) => x.dispose());
          else mat?.dispose();
        });
        renderer.dispose();
        renderer.domElement.remove();
      };
    });

    return () => {
      disposed = true;
      cleanup();
    };
  }, []);

  return <div ref={hostRef} aria-hidden className={`opacity-0 data-[ready]:opacity-100 transition-opacity duration-1000 ${className}`} />;
}
