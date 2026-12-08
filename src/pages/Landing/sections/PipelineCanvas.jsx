import { useEffect, useRef } from 'react';
import * as THREE from 'three';

const STAGE_INDEX = {
  capture: 0,
  flow: 1,
  reply: 2,
};

const NODE_POSITIONS = [
  new THREE.Vector3(-3.1, -0.15, 0.25),
  new THREE.Vector3(0, 0.35, -0.15),
  new THREE.Vector3(3.1, -0.1, 0.25),
];

const NODE_COLORS = [0x1e6be8, 0x0a1628, 0x16a34a];

export default function PipelineCanvas({ activeStage = 'capture', className = '' }) {
  const containerRef = useRef(null);
  const activeIndexRef = useRef(STAGE_INDEX[activeStage] ?? 0);

  useEffect(() => {
    activeIndexRef.current = STAGE_INDEX[activeStage] ?? 0;
  }, [activeStage]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return undefined;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const scene = new THREE.Scene();

    const width = container.clientWidth || 800;
    const height = container.clientHeight || 300;
    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 50);
    camera.position.set(0, 0.45, 7.6);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    // Soft studio lighting for Luminous light theme
    const ambient = new THREE.AmbientLight(0xffffff, 1.35);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xeef4ff, 1.8);
    keyLight.position.set(4, 6, 6);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x93c5fd, 1.1);
    rimLight.position.set(-5, -2, 4);
    scene.add(rimLight);

    // Root group for subtle pointer parallax
    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // Smooth 3D spline connecting Capture -> Flow -> Reply
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-3.8, -0.35, 0.4),
      NODE_POSITIONS[0],
      new THREE.Vector3(-1.55, 0.45, 0.1),
      NODE_POSITIONS[1],
      new THREE.Vector3(1.55, 0.45, 0.1),
      NODE_POSITIONS[2],
      new THREE.Vector3(3.8, -0.3, 0.4),
    ]);

    const tubeGeo = new THREE.TubeGeometry(curve, 96, 0.055, 16, false);
    const tubeMat = new THREE.MeshPhysicalMaterial({
      color: 0x93b8f7,
      roughness: 0.2,
      metalness: 0.1,
      transparent: true,
      opacity: 0.55,
    });
    const tubeMesh = new THREE.Mesh(tubeGeo, tubeMat);
    rootGroup.add(tubeMesh);

    // Build 3 interactive stage nodes
    const coreGeo = new THREE.IcosahedronGeometry(0.46, 1);
    const ringGeo = new THREE.TorusGeometry(0.72, 0.028, 16, 64);
    const outerRingGeo = new THREE.TorusGeometry(0.92, 0.015, 12, 64);

    const nodes = NODE_POSITIONS.map((pos, idx) => {
      const group = new THREE.Group();
      group.position.copy(pos);

      const coreMat = new THREE.MeshStandardMaterial({
        color: NODE_COLORS[idx],
        roughness: 0.25,
        metalness: 0.22,
        emissive: NODE_COLORS[idx],
        emissiveIntensity: idx === 0 ? 0.22 : 0.08,
      });
      const core = new THREE.Mesh(coreGeo, coreMat);

      const ringMat = new THREE.MeshBasicMaterial({
        color: NODE_COLORS[idx],
        transparent: true,
        opacity: 0.35,
      });
      const ring = new THREE.Mesh(ringGeo, ringMat);
      ring.rotation.x = Math.PI * 0.35;

      const outerMat = new THREE.MeshBasicMaterial({
        color: NODE_COLORS[idx],
        transparent: true,
        opacity: 0.16,
      });
      const outer = new THREE.Mesh(outerRingGeo, outerMat);
      outer.rotation.y = Math.PI * 0.25;

      group.add(core, ring, outer);
      rootGroup.add(group);
      return { group, core, coreMat, ring, ringMat, outer, outerMat, baseY: pos.y };
    });

    // Flowing data packets along the spline
    const packetGeo = new THREE.SphereGeometry(0.11, 20, 20);
    const packets = [0, 0.25, 0.5, 0.75].map((offset, idx) => {
      const mat = new THREE.MeshBasicMaterial({
        color: idx % 2 === 0 ? 0x1e6be8 : 0x16a34a,
        transparent: true,
        opacity: 0.92,
      });
      const mesh = new THREE.Mesh(packetGeo, mat);
      rootGroup.add(mesh);
      return { mesh, mat, offset };
    });

    // Subtle background floating particles
    const particleCount = 48;
    const particlePositions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i += 1) {
      particlePositions[i * 3] = (Math.random() - 0.5) * 9.5;
      particlePositions[i * 3 + 1] = (Math.random() - 0.5) * 3.2;
      particlePositions[i * 3 + 2] = (Math.random() - 0.5) * 2.5 - 0.8;
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
    const particleMat = new THREE.PointsMaterial({
      color: 0x1e6be8,
      size: 0.045,
      transparent: true,
      opacity: 0.32,
    });
    const particlePoints = new THREE.Points(particleGeo, particleMat);
    rootGroup.add(particlePoints);

    // Pointer parallax
    let targetPointerX = 0;
    let targetPointerY = 0;
    function handlePointerMove(e) {
      const rect = container.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      targetPointerX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      targetPointerY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    }
    function handlePointerLeave() {
      targetPointerX = 0;
      targetPointerY = 0;
    }
    container.addEventListener('pointermove', handlePointerMove);
    container.addEventListener('pointerleave', handlePointerLeave);

    // ResizeObserver for crisp responsive sizing
    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const w = entry.contentRect.width;
        const h = entry.contentRect.height;
        if (w > 0 && h > 0) {
          camera.aspect = w / h;
          camera.updateProjectionMatrix();
          renderer.setSize(w, h);
        }
      }
    });
    resizeObserver.observe(container);

    const clock = new THREE.Clock();
    const packetPos = new THREE.Vector3();

    renderer.setAnimationLoop(() => {
      const elapsed = prefersReducedMotion ? 0 : clock.getElapsedTime();
      const activeIdx = activeIndexRef.current;

      // Smoothly pan camera slightly toward active node
      const targetCamX = NODE_POSITIONS[activeIdx].x * 0.24;
      const targetCamY = 0.45 + targetPointerY * -0.15;
      camera.position.x += (targetCamX - camera.position.x) * 0.05;
      camera.position.y += (targetCamY - camera.position.y) * 0.05;
      camera.lookAt(targetCamX * 0.35, 0.05, 0);

      // Subtle root tilt from pointer
      rootGroup.rotation.y += (targetPointerX * 0.09 - rootGroup.rotation.y) * 0.05;
      rootGroup.rotation.x += (targetPointerY * 0.05 - rootGroup.rotation.x) * 0.05;

      // Animate nodes with smooth scale & glow transitions
      nodes.forEach((node, idx) => {
        const isActive = idx === activeIdx;
        const targetScale = isActive ? 1.24 : 0.92;
        const currentScale = node.group.scale.x;
        const nextScale = currentScale + (targetScale - currentScale) * 0.08;
        node.group.scale.setScalar(nextScale);

        node.group.position.y = node.baseY + Math.sin(elapsed * 1.4 + idx * 1.3) * 0.08;
        node.core.rotation.y = elapsed * 0.55 + idx;
        node.core.rotation.x = elapsed * 0.32;
        node.ring.rotation.z = elapsed * (isActive ? 0.9 : 0.35);
        node.outer.rotation.z = -elapsed * 0.25;

        const targetEmissive = isActive ? 0.38 : 0.08;
        node.coreMat.emissiveIntensity +=
          (targetEmissive - node.coreMat.emissiveIntensity) * 0.08;

        const targetRingOpacity = isActive ? 0.65 : 0.22;
        node.ringMat.opacity += (targetRingOpacity - node.ringMat.opacity) * 0.08;
      });

      // Animate packets along the 3D curve
      packets.forEach((p) => {
        const t = (elapsed * 0.18 + p.offset) % 1;
        curve.getPointAt(t, packetPos);
        p.mesh.position.copy(packetPos);
        const pulse = 0.85 + Math.sin(elapsed * 5 + p.offset * 10) * 0.2;
        p.mesh.scale.setScalar(pulse);
      });

      particlePoints.rotation.y = elapsed * 0.03;

      renderer.render(scene, camera);
    });

    return () => {
      renderer.setAnimationLoop(null);
      resizeObserver.disconnect();
      container.removeEventListener('pointermove', handlePointerMove);
      container.removeEventListener('pointerleave', handlePointerLeave);

      tubeGeo.dispose();
      tubeMat.dispose();
      coreGeo.dispose();
      ringGeo.dispose();
      outerRingGeo.dispose();
      packetGeo.dispose();
      particleGeo.dispose();
      particleMat.dispose();
      nodes.forEach((n) => {
        n.coreMat.dispose();
        n.ringMat.dispose();
        n.outerMat.dispose();
      });
      packets.forEach((p) => p.mat.dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={containerRef} className={className} aria-hidden="true" />;
}
