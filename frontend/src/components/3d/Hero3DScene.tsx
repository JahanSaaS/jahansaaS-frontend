import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { ShieldCheck, Cpu, Globe2 } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';

function supportsWebGL(): boolean {
  try {
    const canvas = document.createElement('canvas');
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
    );
  } catch {
    return false;
  }
}

const Hero3DScene: React.FC = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const { theme } = useTheme();
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion || !supportsWebGL() || !containerRef.current) {
      setFallback(true);
      return;
    }

    const container = containerRef.current;
    const width = container.clientWidth || 480;
    const height = container.clientHeight || 420;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setFallback(true);
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    renderer.setSize(width, height);
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 0.2, 6.2);

    const isDark = theme === 'dark';
    const indigo = new THREE.Color('#4F46E5');
    const cyan = new THREE.Color('#06B6D4');
    const emerald = new THREE.Color('#10B981');

    const group = new THREE.Group();
    scene.add(group);

    // Core icosahedron wireframe mesh
    const coreGeo = new THREE.IcosahedronGeometry(1.55, 1);
    const wireMat = new THREE.MeshBasicMaterial({
      color: indigo,
      wireframe: true,
      transparent: true,
      opacity: isDark ? 0.55 : 0.65,
    });
    const coreMesh = new THREE.Mesh(coreGeo, wireMat);
    group.add(coreMesh);

    // Inner glowing core
    const innerGeo = new THREE.OctahedronGeometry(0.82, 0);
    const innerMat = new THREE.MeshStandardMaterial({
      color: cyan,
      emissive: indigo,
      emissiveIntensity: isDark ? 0.8 : 0.45,
      metalness: 0.7,
      roughness: 0.2,
    });
    const innerMesh = new THREE.Mesh(innerGeo, innerMat);
    group.add(innerMesh);

    // Orbital rings representing multi-industry tenants
    const ringGeo = new THREE.TorusGeometry(2.2, 0.018, 12, 96);
    const ringMat1 = new THREE.MeshBasicMaterial({
      color: cyan,
      transparent: true,
      opacity: 0.55,
    });
    const ring1 = new THREE.Mesh(ringGeo, ringMat1);
    ring1.rotation.x = Math.PI * 0.35;
    ring1.rotation.y = Math.PI * 0.15;
    group.add(ring1);

    const ringMat2 = new THREE.MeshBasicMaterial({
      color: emerald,
      transparent: true,
      opacity: 0.4,
    });
    const ring2 = new THREE.Mesh(ringGeo, ringMat2);
    ring2.rotation.x = -Math.PI * 0.28;
    ring2.rotation.z = Math.PI * 0.35;
    group.add(ring2);

    // Orbiting tenant nodes
    const nodeGeo = new THREE.SphereGeometry(0.08, 16, 16);
    const nodeColors = [cyan, emerald, indigo, cyan, emerald];
    const orbitingNodes: { mesh: THREE.Mesh; radius: number; speed: number; offset: number }[] =
      [];

    for (let i = 0; i < 5; i++) {
      const mat = new THREE.MeshBasicMaterial({ color: nodeColors[i] });
      const mesh = new THREE.Mesh(nodeGeo, mat);
      group.add(mesh);
      orbitingNodes.push({
        mesh,
        radius: 2.2,
        speed: 0.45 + i * 0.12,
        offset: (i * Math.PI * 2) / 5,
      });
    }

    // Ambient particle field
    const particleCount = 140;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 7.5;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 6;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 5;
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const particleMat = new THREE.PointsMaterial({
      color: isDark ? 0x38bdf8 : 0x4f46e5,
      size: 0.04,
      transparent: true,
      opacity: 0.55,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    const ambientLight = new THREE.AmbientLight(0xffffff, 0.9);
    scene.add(ambientLight);
    const pointLight = new THREE.PointLight(0x06b6d4, 2.2, 20);
    pointLight.position.set(3, 3, 4);
    scene.add(pointLight);

    let pointerX = 0;
    let pointerY = 0;
    const handlePointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      pointerX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      pointerY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    };
    container.addEventListener('pointermove', handlePointerMove, { passive: true });

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 480;
      const h = container.clientHeight || 420;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      group.rotation.y += (pointerX * 0.45 - group.rotation.y) * 0.04 + 0.003;
      group.rotation.x += (-pointerY * 0.35 - group.rotation.x) * 0.04;

      coreMesh.rotation.y = t * 0.18;
      coreMesh.rotation.x = t * 0.1;
      innerMesh.rotation.y = -t * 0.35;
      innerMesh.rotation.z = t * 0.22;
      ring1.rotation.z = t * 0.25;
      ring2.rotation.y = -t * 0.2;
      particles.rotation.y = t * 0.04;

      orbitingNodes.forEach((n, idx) => {
        const angle = t * n.speed + n.offset;
        n.mesh.position.set(
          Math.cos(angle) * n.radius,
          Math.sin(angle * 0.8 + idx) * 0.95,
          Math.sin(angle) * n.radius
        );
      });

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      container.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('resize', handleResize);
      coreGeo.dispose();
      wireMat.dispose();
      innerGeo.dispose();
      innerMat.dispose();
      ringGeo.dispose();
      ringMat1.dispose();
      ringMat2.dispose();
      nodeGeo.dispose();
      particleGeo.dispose();
      particleMat.dispose();
      renderer.dispose();
    };
  }, [theme]);

  if (fallback) {
    return (
      <div className="relative h-[380px] sm:h-[430px] w-full rounded-3xl surface-card p-8 flex flex-col items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/15 via-cyan-500/10 to-emerald-500/10" />
        <div className="relative z-10 text-center space-y-4">
          <div className="w-20 h-20 mx-auto rounded-2xl bg-gradient-to-br from-[#4F46E5] to-[#06B6D4] flex items-center justify-center shadow-glow">
            <Globe2 className="w-10 h-10 text-white" />
          </div>
          <h3 className="text-xl font-bold">JahanSaaS Unified Cloud Core</h3>
          <p className="text-sm text-slate-600 dark:text-slate-300 max-w-xs mx-auto">
            Zero-trust multi-tenant architecture powering pharmacies, schools, clinics &amp; enterprises.
          </p>
          <div className="flex flex-wrap justify-center gap-2 pt-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
              <ShieldCheck className="w-3.5 h-3.5" /> 99.98% SLA
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 border border-cyan-500/20">
              <Cpu className="w-3.5 h-3.5" /> RBAC Hardened
            </span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative h-[380px] sm:h-[440px] w-full rounded-3xl surface-card overflow-hidden shadow-glow">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(79,70,229,0.16),transparent_65%)] pointer-events-none" />
      <div
        ref={containerRef}
        aria-label="Interactive 3D JahanSaaS Cloud Network Visualization"
        className="w-full h-full cursor-grab active:cursor-grabbing"
      />
      <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between pointer-events-none">
        <div className="px-3 py-1.5 rounded-xl bg-slate-950/70 backdrop-blur-md border border-white/10 text-xs text-slate-200 flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse" />
          <span>Interactive 3D Tenant Mesh</span>
        </div>
        <div className="px-3 py-1.5 rounded-xl bg-slate-950/70 backdrop-blur-md border border-white/10 text-xs text-cyan-300 font-mono">
          Move pointer to orbit
        </div>
      </div>
    </div>
  );
};

export default Hero3DScene;
