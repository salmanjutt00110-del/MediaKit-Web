'use client';

import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function GamingScene3D() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    const scene = new THREE.Scene();
    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || 640;

    const camera = new THREE.PerspectiveCamera(55, width / height, 0.1, 100);
    camera.position.set(0, 2.2, 11);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    // 1. Perspective 3D cyber wave grid
    const gridGeo = new THREE.PlaneGeometry(42, 26, 36, 22);
    gridGeo.rotateX(-Math.PI / 2.2);
    const gridPositions = gridGeo.attributes.position;
    const baseY = new Float32Array(gridPositions.count);
    for (let i = 0; i < gridPositions.count; i++) {
      baseY[i] = gridPositions.getY(i);
    }
    const gridMat = new THREE.MeshBasicMaterial({
      color: 0x0088ff,
      wireframe: true,
      transparent: true,
      opacity: 0.16,
    });
    const gridMesh = new THREE.Mesh(gridGeo, gridMat);
    gridMesh.position.set(0, -3.4, -4);
    scene.add(gridMesh);

    // 2. Orbiting Dual Torus Energy Rings (Blue & Crimson)
    const ringGeo1 = new THREE.TorusGeometry(4.2, 0.035, 16, 100);
    const ringMat1 = new THREE.MeshBasicMaterial({
      color: 0x00c6ff,
      transparent: true,
      opacity: 0.42,
    });
    const ring1 = new THREE.Mesh(ringGeo1, ringMat1);
    ring1.position.set(3.2, 0.4, -2.5);
    ring1.rotation.set(1.1, 0.3, 0);
    scene.add(ring1);

    const ringGeo2 = new THREE.TorusGeometry(3.4, 0.035, 16, 90);
    const ringMat2 = new THREE.MeshBasicMaterial({
      color: 0xff1e42,
      transparent: true,
      opacity: 0.42,
    });
    const ring2 = new THREE.Mesh(ringGeo2, ringMat2);
    ring2.position.set(3.2, 0.4, -2.5);
    ring2.rotation.set(-1.1, -0.4, 0.4);
    scene.add(ring2);

    // 3. Floating 3D Geometric Polyhedron Crystals
    const crystalGeo = new THREE.IcosahedronGeometry(0.65, 0);
    const crystalMatBlue = new THREE.MeshBasicMaterial({
      color: 0x00a2ff,
      wireframe: true,
      transparent: true,
      opacity: 0.34,
    });
    const crystalMatRed = new THREE.MeshBasicMaterial({
      color: 0xff1e42,
      wireframe: true,
      transparent: true,
      opacity: 0.34,
    });

    const crystals: Array<{ mesh: THREE.Mesh; speed: number; baseY: number }> = [];
    const coords: Array<[number, number, number, boolean]> = [
      [-6.5, 2.4, -3.5, true],
      [-4.2, -1.2, -5.0, false],
      [6.8, -1.5, -3.8, true],
      [0.4, 3.2, -6.5, false],
    ];
    coords.forEach(([x, y, z, isBlue], i) => {
      const m = new THREE.Mesh(crystalGeo, isBlue ? crystalMatBlue : crystalMatRed);
      m.position.set(x, y, z);
      scene.add(m);
      crystals.push({ mesh: m, speed: 0.35 + i * 0.12, baseY: y });
    });

    // 4. 3D Particle Starfield
    const particleCount = 160;
    const pPositions = new Float32Array(particleCount * 3);
    const pColors = new Float32Array(particleCount * 3);
    const blueCol = new THREE.Color(0x00b7ff);
    const redCol = new THREE.Color(0xff2a55);
    for (let i = 0; i < particleCount; i++) {
      pPositions[i * 3] = (Math.random() - 0.5) * 28;
      pPositions[i * 3 + 1] = (Math.random() - 0.5) * 14;
      pPositions[i * 3 + 2] = (Math.random() - 0.5) * 14 - 2;
      const col = i % 3 === 0 ? redCol : blueCol;
      pColors[i * 3] = col.r;
      pColors[i * 3 + 1] = col.g;
      pColors[i * 3 + 2] = col.b;
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(pPositions, 3));
    pGeo.setAttribute('color', new THREE.BufferAttribute(pColors, 3));
    const pMat = new THREE.PointsMaterial({
      size: 0.08,
      vertexColors: true,
      transparent: true,
      opacity: 0.72,
    });
    const particles = new THREE.Points(pGeo, pMat);
    scene.add(particles);

    let pointerX = 0;
    let pointerY = 0;
    const onPointerMove = (e: PointerEvent) => {
      pointerX = (e.clientX / window.innerWidth - 0.5) * 2;
      pointerY = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    const onResize = () => {
      if (!container || !renderer) return;
      const nw = container.clientWidth || window.innerWidth;
      const nh = container.clientHeight || 640;
      camera.aspect = nw / nh;
      camera.updateProjectionMatrix();
      renderer.setSize(nw, nh);
    };
    window.addEventListener('resize', onResize);

    let isVisible = true;
    let observer: IntersectionObserver | null = null;
    if (typeof IntersectionObserver !== 'undefined') {
      observer = new IntersectionObserver(
        (entries) => {
          isVisible = entries[0]?.isIntersecting ?? true;
        },
        { threshold: 0.02 }
      );
      observer.observe(container);
    }

    let animId = 0;
    const clock = new THREE.Clock();

    const renderFrame = () => {
      if (!renderer) return;
      if (isVisible && !document.hidden) {
        const t = clock.getElapsedTime();

        if (!prefersReduced) {
          for (let i = 0; i < gridPositions.count; i++) {
            const x = gridPositions.getX(i);
            const z = gridPositions.getZ(i);
            const wave = Math.sin(x * 0.35 + t * 1.15) * 0.25 + Math.cos(z * 0.4 + t * 0.9) * 0.25;
            gridPositions.setY(i, baseY[i] + wave);
          }
          gridPositions.needsUpdate = true;

          ring1.rotation.z = t * 0.28;
          ring1.rotation.y = 0.3 + Math.sin(t * 0.4) * 0.15;
          ring2.rotation.z = -t * 0.34;
          ring2.rotation.x = -1.1 + Math.cos(t * 0.35) * 0.15;

          crystals.forEach((c, idx) => {
            c.mesh.rotation.x = t * c.speed;
            c.mesh.rotation.y = t * (c.speed * 0.8);
            c.mesh.position.y = c.baseY + Math.sin(t * 1.1 + idx) * 0.35;
          });

          particles.rotation.y = t * 0.035;
        }

        camera.position.x += (pointerX * 0.85 - camera.position.x) * 0.04;
        camera.position.y += (2.2 - pointerY * 0.55 - camera.position.y) * 0.04;
        camera.lookAt(0, 0, -2);

        renderer.render(scene, camera);
      }
      if (!prefersReduced) {
        animId = window.requestAnimationFrame(renderFrame);
      }
    };

    renderFrame();

    return () => {
      if (animId) window.cancelAnimationFrame(animId);
      observer?.disconnect();
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);

      gridGeo.dispose();
      gridMat.dispose();
      ringGeo1.dispose();
      ringMat1.dispose();
      ringGeo2.dispose();
      ringMat2.dispose();
      crystalGeo.dispose();
      crystalMatBlue.dispose();
      crystalMatRed.dispose();
      pGeo.dispose();
      pMat.dispose();
      if (renderer) {
        renderer.dispose();
        renderer.domElement.remove();
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      style={{
        position: 'absolute',
        inset: 0,
        zIndex: 0,
        pointerEvents: 'none',
        overflow: 'hidden',
      }}
    />
  );
}
