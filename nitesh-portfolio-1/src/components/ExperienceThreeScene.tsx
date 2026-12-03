import { useEffect, useRef } from "react";
import * as THREE from "three";

const ExperienceThreeScene = () => {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
    camera.position.set(0, 0, 10);

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.setClearColor(0x000000, 0);
    mount.appendChild(renderer.domElement);

    const orbitalField = new THREE.Group();
    orbitalField.position.set(3.2, 0.25, -1.5);
    scene.add(orbitalField);

    const core = new THREE.Mesh(
      new THREE.IcosahedronGeometry(1.05, 2),
      new THREE.MeshBasicMaterial({
        color: 0xa78bfa,
        wireframe: true,
        transparent: true,
        opacity: 0.24,
      }),
    );
    orbitalField.add(core);

    const orbitGroup = new THREE.Group();
    orbitalField.add(orbitGroup);

    const orbitMaterials = [
      new THREE.MeshBasicMaterial({
        color: 0x67e8f9,
        transparent: true,
        opacity: 0.28,
      }),
      new THREE.MeshBasicMaterial({
        color: 0xa78bfa,
        transparent: true,
        opacity: 0.24,
      }),
    ];
    const orbits = [
      new THREE.Mesh(new THREE.TorusGeometry(1.7, 0.012, 6, 100), orbitMaterials[0]),
      new THREE.Mesh(new THREE.TorusGeometry(2.2, 0.01, 6, 120), orbitMaterials[1]),
      new THREE.Mesh(new THREE.TorusGeometry(2.65, 0.008, 6, 140), orbitMaterials[0]),
    ];
    orbits[0].rotation.set(0.9, 0.2, 0.15);
    orbits[1].rotation.set(0.2, 1.05, -0.4);
    orbits[2].rotation.set(1.35, 0.4, 0.7);
    orbits.forEach((orbit) => orbitGroup.add(orbit));

    const satelliteGeometry = new THREE.SphereGeometry(0.045, 8, 8);
    const satelliteMaterials = [
      new THREE.MeshBasicMaterial({ color: 0x67e8f9 }),
      new THREE.MeshBasicMaterial({ color: 0xc4b5fd }),
    ];
    const satellites: THREE.Mesh[] = [];
    for (let i = 0; i < 10; i += 1) {
      const satellite = new THREE.Mesh(
        satelliteGeometry,
        satelliteMaterials[i % satelliteMaterials.length],
      );
      const angle = (i / 10) * Math.PI * 2;
      const radius = 1.85 + (i % 3) * 0.38;
      satellite.position.set(
        Math.cos(angle) * radius,
        Math.sin(angle * 1.4) * 1.45,
        Math.sin(angle) * radius * 0.45,
      );
      satellites.push(satellite);
      orbitalField.add(satellite);
    }

    const starGeometry = new THREE.BufferGeometry();
    const starPositions = new Float32Array(220 * 3);
    for (let i = 0; i < starPositions.length; i += 3) {
      starPositions[i] = (Math.random() - 0.5) * 22;
      starPositions[i + 1] = (Math.random() - 0.5) * 12;
      starPositions[i + 2] = (Math.random() - 0.5) * 8 - 3;
    }
    starGeometry.setAttribute("position", new THREE.BufferAttribute(starPositions, 3));
    const stars = new THREE.Points(
      starGeometry,
      new THREE.PointsMaterial({
        color: 0xc4b5fd,
        size: 0.025,
        transparent: true,
        opacity: 0.48,
        sizeAttenuation: true,
      }),
    );
    scene.add(stars);

    const pointer = new THREE.Vector2();
    const orbitAxis = new THREE.Vector3(0, 1, 0);
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let animationFrame = 0;

    const resize = () => {
      const { width, height } = mount.getBoundingClientRect();
      if (!width || !height) return;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height, false);
    };

    const handlePointerMove = (event: PointerEvent) => {
      pointer.set(
        (event.clientX / window.innerWidth - 0.5) * 2,
        (event.clientY / window.innerHeight - 0.5) * 2,
      );
    };

    const animate = () => {
      const motionScale = reducedMotion.matches ? 0.08 : 1;
      orbitalField.rotation.x += (pointer.y * 0.08 - orbitalField.rotation.x) * 0.025;
      orbitalField.rotation.y += 0.0015 * motionScale;
      core.rotation.x += 0.002 * motionScale;
      core.rotation.y -= 0.0025 * motionScale;
      orbitGroup.rotation.y += 0.0018 * motionScale;
      orbitGroup.rotation.z -= 0.001 * motionScale;
      satellites.forEach((satellite, index) => {
        satellite.position.applyAxisAngle(
          orbitAxis,
          (index % 2 === 0 ? 1 : -1) * 0.0018 * motionScale,
        );
      });
      stars.rotation.y += 0.00012 * motionScale;
      camera.position.x += (pointer.x * 0.18 - camera.position.x) * 0.015;
      camera.position.y += (-pointer.y * 0.12 - camera.position.y) * 0.015;
      camera.lookAt(0, 0, 0);
      renderer.render(scene, camera);
      animationFrame = requestAnimationFrame(animate);
    };

    resize();
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(mount);
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    animate();

    return () => {
      cancelAnimationFrame(animationFrame);
      resizeObserver.disconnect();
      window.removeEventListener("pointermove", handlePointerMove);
      renderer.dispose();
      core.geometry.dispose();
      (core.material as THREE.Material).dispose();
      orbits.forEach((orbit) => orbit.geometry.dispose());
      orbitMaterials.forEach((material) => material.dispose());
      satelliteGeometry.dispose();
      satelliteMaterials.forEach((material) => material.dispose());
      starGeometry.dispose();
      (stars.material as THREE.Material).dispose();
      renderer.domElement.remove();
    };
  }, []);

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 h-full w-full opacity-55"
    />
  );
};

export default ExperienceThreeScene;
