import React, { useRef, useEffect } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

/**
 * BuzzworthyOrganicBlob
 * Authentic monochrome 3D organic morphing visual inspired by Buzzworthy Studio.
 * Rendered using Three.js with an undulating, organic noise-deformed sphere,
 * specular metallic sheen, and subtle mouse & scroll responsiveness.
 * Strictly black, white, and grayscale.
 */
export default function BuzzworthyOrganicBlob({ className = "w-full h-full" }) {
  const mountRef = useRef(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // 1. Scene, Camera, Renderer setup
    const scene = new THREE.Scene();
    const width = container.clientWidth || 400;
    const height = container.clientHeight || 400;

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    // Pulled back so the fully-deformed blob (~1.85 radius) and halo ring (1.9) never touch the canvas edges
    camera.position.z = 5.3;

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: "high-performance",
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;
    container.appendChild(renderer.domElement);

    // Studio reflection map so the metal reads as liquid silver chrome
    const pmrem = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTexture = pmrem.fromScene(roomEnv, 0.04).texture;
    scene.environment = envTexture;

    // 2. Lights (Pure High-Contrast Monochrome Setup)
    const ambientLight = new THREE.AmbientLight(0x222222, 1.5);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 3.5);
    keyLight.position.set(5, 5, 4);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0x666666, 1.8);
    fillLight.position.set(-5, -3, -2);
    scene.add(fillLight);

    const rimLight = new THREE.PointLight(0xffffff, 4.0, 10);
    rimLight.position.set(0, 4, -2);
    scene.add(rimLight);

    // 3. Geometry & Deformed Mesh
    const geometry = new THREE.IcosahedronGeometry(1.4, 48);
    const posAttribute = geometry.attributes.position;
    const basePositions = posAttribute.array.slice(); // Copy original vertex positions

    // High-specular monochrome material
    const material = new THREE.MeshPhysicalMaterial({
      color: 0xe2e2e6,
      emissive: 0x000000,
      roughness: 0.05,
      metalness: 1.0,
      envMapIntensity: 1.4,
      clearcoat: 1.0,
      clearcoatRoughness: 0.1,
      reflectivity: 0.9,
      wireframe: false,
    });

    const blobMesh = new THREE.Mesh(geometry, material);
    scene.add(blobMesh);

    // Subtle outer halo ring
    const ringGeo = new THREE.TorusGeometry(1.9, 0.012, 16, 100);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.32,
      wireframe: true,
    });
    const ringMesh = new THREE.Mesh(ringGeo, ringMat);
    ringMesh.rotation.x = Math.PI / 3;
    scene.add(ringMesh);

    // 4. Mouse and Scroll Interaction Physics
    let targetRotX = 0;
    let targetRotY = 0;
    let mouseX = 0;
    let mouseY = 0;

    const handleMouseMove = (e) => {
      const { innerWidth, innerHeight } = window;
      mouseX = (e.clientX / innerWidth - 0.5) * 2;
      mouseY = (e.clientY / innerHeight - 0.5) * 2;
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });

    // 5. Visibility / IntersectionObserver (Stop rendering when out of view)
    let isVisible = true;
    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );
    observer.observe(container);

    // 6. Animation Loop with Organic Sine Wave Deformation
    let animId;
    let clock = new THREE.Clock();

    const animate = () => {
      animId = requestAnimationFrame(animate);
      if (!isVisible) return;

      const elapsed = clock.getElapsedTime() * 0.85;

      // Smooth camera/mesh tracking mouse
      targetRotY += (mouseX * 0.6 - targetRotY) * 0.05;
      targetRotX += (mouseY * 0.6 - targetRotX) * 0.05;

      blobMesh.rotation.y = targetRotY + elapsed * 0.15;
      blobMesh.rotation.x = targetRotX;
      ringMesh.rotation.z = elapsed * 0.08;

      // Undulate vertices with layered harmonic waves
      const positions = posAttribute.array;
      const count = posAttribute.count;

      for (let i = 0; i < count; i++) {
        const i3 = i * 3;
        const uX = basePositions[i3];
        const uY = basePositions[i3 + 1];
        const uZ = basePositions[i3 + 2];

        // Complex multi-frequency organic displacement
        const wave1 = Math.sin(uX * 2.2 + elapsed * 1.5) * 0.12;
        const wave2 = Math.cos(uY * 2.5 + elapsed * 1.8) * 0.12;
        const wave3 = Math.sin(uZ * 3.0 + elapsed * 2.1) * 0.08;
        const displacement = 1 + wave1 + wave2 + wave3;

        positions[i3] = uX * displacement;
        positions[i3 + 1] = uY * displacement;
        positions[i3 + 2] = uZ * displacement;
      }

      posAttribute.needsUpdate = true;
      geometry.computeVertexNormals();

      renderer.render(scene, camera);
    };

    animate();

    // 7. Resize handling
    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (w === 0 || h === 0) return;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener("resize", handleResize);

    // Cleanup
    return () => {
      cancelAnimationFrame(animId);
      observer.disconnect();
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("resize", handleResize);

      geometry.dispose();
      envTexture.dispose();
      pmrem.dispose();
      roomEnv.dispose?.();
      ringGeo.dispose();
      material.dispose();
      ringMat.dispose();
      renderer.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      className={`relative select-none pointer-events-none flex items-center justify-center overflow-hidden ${className}`}
      aria-hidden="true"
    />
  );
}
