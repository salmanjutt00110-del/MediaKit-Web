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
    scene.fog = new THREE.FogExp2(0x060911, 0.065);

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || 680;
    const camera = new THREE.PerspectiveCamera(48, width / height, 0.1, 80);
    camera.position.set(0, 0.4, 12);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    // Volumetric AAA 3-Point Rim Lighting
    const ambientLight = new THREE.AmbientLight(0x16223f, 1.2);
    scene.add(ambientLight);

    const blueLight = new THREE.PointLight(0x0099ff, 38, 26);
    blueLight.position.set(-5.5, 3.2, 4.5);
    scene.add(blueLight);

    const crimsonLight = new THREE.PointLight(0xff1e45, 34, 24);
    crimsonLight.position.set(5.5, -2.6, 3.8);
    scene.add(crimsonLight);

    const topRimLight = new THREE.DirectionalLight(0x7dd3fc, 1.6);
    topRimLight.position.set(0, 6, -4);
    scene.add(topRimLight);

    // Sleek Lit Metallic 3D Shards & Precision Energy Rings (no retro grid)
    const shardGeo = new THREE.OctahedronGeometry(0.75, 0);
    const shardMat = new THREE.MeshStandardMaterial({
      color: 0x0e172e,
      metalness: 0.88,
      roughness: 0.22,
    });

    const shards: Array<{
      mesh: THREE.Mesh;
      baseY: number;
      rx: number;
      ry: number;
      phase: number;
    }> = [];

    const shardCoords: Array<[number, number, number, number]> = [
      [-6.8, 2.5, -3.6, 1.15],
      [-5.1, -2.2, -5.2, 0.78],
      [6.4, 2.9, -4.4, 0.92],
      [7.1, -2.1, -3.2, 1.2],
      [-1.8, 3.6, -6.5, 0.65],
      [1.9, -3.4, -5.8, 0.72],
    ];

    shardCoords.forEach(([x, y, z, scale], i) => {
      const m = new THREE.Mesh(shardGeo, shardMat);
      m.position.set(x, y, z);
      m.scale.setScalar(scale);
      scene.add(m);
      shards.push({
        mesh: m,
        baseY: y,
        rx: 0.18 + i * 0.05,
        ry: 0.24 + i * 0.04,
        phase: i * 1.1,
      });
    });

    // Precision Glowing Orbital Rings in deep background
    const ringGeoA = new THREE.TorusGeometry(4.9, 0.018, 12, 120);
    const ringMatA = new THREE.MeshBasicMaterial({
      color: 0x0099ff,
      transparent: true,
      opacity: 0.3,
    });
    const ringA = new THREE.Mesh(ringGeoA, ringMatA);
    ringA.position.set(3.4, 0.1, -3.8);
    ringA.rotation.set(1.15, 0.35, 0);
    scene.add(ringA);

    const ringGeoB = new THREE.TorusGeometry(3.8, 0.015, 12, 100);
    const ringMatB = new THREE.MeshBasicMaterial({
      color: 0xff1f45,
      transparent: true,
      opacity: 0.28,
    });
    const ringB = new THREE.Mesh(ringGeoB, ringMatB);
    ringB.position.set(3.4, 0.1, -3.8);
    ringB.rotation.set(-1.1, -0.42, 0.3);
    scene.add(ringB);

    // Subtle Atmospheric Ember Particles
    const count = 110;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const cBlue = new THREE.Color(0x38bdf8);
    const cRed = new THREE.Color(0xff2a55);

    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 24;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 12;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 10 - 3;
      const col = i % 4 === 0 ? cRed : cBlue;
      colors[i * 3] = col.r;
      colors[i * 3 + 1] = col.g;
      colors[i * 3 + 2] = col.b;
    }

    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    pGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    const pMat = new THREE.PointsMaterial({
      size: 0.055,
      vertexColors: true,
      transparent: true,
      opacity: 0.65,
    });
    const embers = new THREE.Points(pGeo, pMat);
    scene.add(embers);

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
      const nh = container.clientHeight || 680;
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
          shards.forEach((s) => {
            s.mesh.rotation.x = t * s.rx;
            s.mesh.rotation.y = t * s.ry;
            s.mesh.position.y = s.baseY + Math.sin(t * 0.75 + s.phase) * 0.28;
          });

          ringA.rotation.z = t * 0.16;
          ringB.rotation.z = -t * 0.21;
          embers.rotation.y = t * 0.022;
        }

        camera.position.x += (pointerX * 0.6 - camera.position.x) * 0.035;
        camera.position.y += (0.4 - pointerY * 0.4 - camera.position.y) * 0.035;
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
      shardGeo.dispose();
      shardMat.dispose();
      ringGeoA.dispose();
      ringMatA.dispose();
      ringGeoB.dispose();
      ringMatB.dispose();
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
