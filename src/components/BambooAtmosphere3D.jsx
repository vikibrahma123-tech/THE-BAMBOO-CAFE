import { useEffect, useRef } from 'react';
import * as THREE from 'three';

/**
 * Lightweight Three.js atmospheric layer rendering soft warm-amber pendant embers
 * and subtle drifting bamboo-leaf tones with gentle mouse & scroll parallax.
 * Respects prefers-reduced-motion and cleans up WebGL resources cleanly.
 */
export default function BambooAtmosphere3D({ className = '' }) {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;

    let renderer;
    let frameId;
    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };

    try {
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(
        55,
        container.clientWidth / Math.max(container.clientHeight, 1),
        0.1,
        100
      );
      camera.position.z = 8;

      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'low-power' });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
      renderer.setSize(container.clientWidth, container.clientHeight);
      renderer.setClearColor(0x000000, 0);
      container.appendChild(renderer.domElement);

      // Soft circular radial texture generated in-memory
      const canvas = document.createElement('canvas');
      canvas.width = 64;
      canvas.height = 64;
      const ctx = canvas.getContext('2d');
      const grad = ctx.createRadialGradient(32, 32, 2, 32, 32, 32);
      grad.addColorStop(0, 'rgba(255, 240, 200, 1)');
      grad.addColorStop(0.35, 'rgba(227, 168, 75, 0.55)');
      grad.addColorStop(1, 'rgba(227, 168, 75, 0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 64, 64);
      const texture = new THREE.CanvasTexture(canvas);

      const count = 85;
      const positions = new Float32Array(count * 3);
      const colors = new Float32Array(count * 3);
      const speeds = new Float32Array(count);

      const amberColor = new THREE.Color('#f2c97d');
      const sageColor = new THREE.Color('#77ab84');

      for (let i = 0; i < count; i++) {
        positions[i * 3] = (Math.random() - 0.5) * 16;
        positions[i * 3 + 1] = (Math.random() - 0.5) * 10;
        positions[i * 3 + 2] = (Math.random() - 0.5) * 6;
        speeds[i] = 0.15 + Math.random() * 0.35;

        const c = i % 4 === 0 ? sageColor : amberColor;
        colors[i * 3] = c.r;
        colors[i * 3 + 1] = c.g;
        colors[i * 3 + 2] = c.b;
      }

      const geometry = new THREE.BufferGeometry();
      geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

      const material = new THREE.PointsMaterial({
        size: 0.24,
        map: texture,
        vertexColors: true,
        transparent: true,
        opacity: 0.72,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      });

      const particles = new THREE.Points(geometry, material);
      scene.add(particles);

      const handlePointerMove = (e) => {
        pointer.targetX = (e.clientX / window.innerWidth - 0.5) * 0.8;
        pointer.targetY = -(e.clientY / window.innerHeight - 0.5) * 0.5;
      };

      const handleResize = () => {
        if (!container) return;
        const w = container.clientWidth;
        const h = Math.max(container.clientHeight, 1);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      };

      window.addEventListener('pointermove', handlePointerMove, { passive: true });
      window.addEventListener('resize', handleResize);

      const clock = new THREE.Clock();
      const animate = () => {
        frameId = requestAnimationFrame(animate);
        const dt = clock.getDelta();
        const elapsed = clock.getElapsedTime();

        pointer.x += (pointer.targetX - pointer.x) * 0.04;
        pointer.y += (pointer.targetY - pointer.y) * 0.04;

        const posAttr = geometry.attributes.position;
        for (let i = 0; i < count; i++) {
          let y = posAttr.array[i * 3 + 1] + speeds[i] * dt * 0.65;
          let x = posAttr.array[i * 3] + Math.sin(elapsed * 0.4 + i) * 0.0025;
          if (y > 5.2) y = -5.2;
          posAttr.array[i * 3] = x;
          posAttr.array[i * 3 + 1] = y;
        }
        posAttr.needsUpdate = true;

        particles.rotation.y = pointer.x * 0.25;
        particles.rotation.x = pointer.y * 0.2;
        camera.position.x = pointer.x * 0.4;
        camera.position.y = pointer.y * 0.3 - window.scrollY * 0.0012;

        renderer.render(scene, camera);
      };

      animate();

      return () => {
        cancelAnimationFrame(frameId);
        window.removeEventListener('pointermove', handlePointerMove);
        window.removeEventListener('resize', handleResize);
        geometry.dispose();
        material.dispose();
        texture.dispose();
        renderer.dispose();
        if (renderer.domElement && renderer.domElement.parentNode === container) {
          container.removeChild(renderer.domElement);
        }
      };
    } catch {
      return undefined;
    }
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 z-10 ${className}`}
    />
  );
}
