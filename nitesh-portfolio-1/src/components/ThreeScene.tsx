import { useEffect, useRef } from "react";
import * as THREE from "three";

type ThreeSceneProps = {
  className?: string;
};

const ThreeScene = ({ className = "" }: ThreeSceneProps) => {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
    camera.position.z = 8;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    renderer.setClearColor(0x000000, 0);
    mount.appendChild(renderer.domElement);

    const orbit = new THREE.Group();
    scene.add(orbit);

    const starGeometry = new THREE.BufferGeometry();
    const starPositions = new Float32Array(420 * 3);
    for (let i = 0; i < starPositions.length; i += 3) {
      starPositions[i] = (Math.random() - 0.5) * 18;
      starPositions[i + 1] = (Math.random() - 0.5) * 11;
      starPositions[i + 2] = (Math.random() - 0.5) * 8 - 2;
    }
    starGeometry.setAttribute("position", new THREE.BufferAttribute(starPositions, 3));
    const stars = new THREE.Points(
      starGeometry,
      new THREE.PointsMaterial({
        color: 0xb8c8ff,
        size: 0.035,
        transparent: true,
        opacity: 0.72,
        sizeAttenuation: true,
      }),
    );
    scene.add(stars);

    const globe = new THREE.Mesh(
      new THREE.IcosahedronGeometry(1.55, 2),
      new THREE.MeshBasicMaterial({
        color: 0x9f8cff,
        wireframe: true,
        transparent: true,
        opacity: 0.3,
      }),
    );
    orbit.add(globe);

    const core = new THREE.Mesh(
      new THREE.IcosahedronGeometry(1.15, 1),
      new THREE.MeshBasicMaterial({
        color: 0x6d5dfc,
        transparent: true,
        opacity: 0.12,
        wireframe: false,
      }),
    );
    orbit.add(core);

    const nodes = new THREE.Group();
    const nodeMaterial = new THREE.MeshBasicMaterial({ color: 0x9eeaff });
    const nodeGeometry = new THREE.SphereGeometry(0.045, 8, 8);
    const nodePositions: THREE.Vector3[] = [];

    for (let i = 0; i < 24; i += 1) {
      const phi = Math.acos(-1 + (2 * i) / 24);
      const theta = Math.sqrt(24 * Math.PI) * phi;
      const position = new THREE.Vector3(
        1.7 * Math.cos(theta) * Math.sin(phi),
        1.7 * Math.sin(theta) * Math.sin(phi),
        1.7 * Math.cos(phi),
      );
      nodePositions.push(position);
      const node = new THREE.Mesh(nodeGeometry, nodeMaterial);
      node.position.copy(position);
      nodes.add(node);
    }
    orbit.add(nodes);

    const linePositions: number[] = [];
    nodePositions.forEach((start, index) => {
      nodePositions.slice(index + 1).forEach((end) => {
        if (start.distanceTo(end) < 1.35) {
          linePositions.push(start.x, start.y, start.z, end.x, end.y, end.z);
        }
      });
    });

    const lineGeometry = new THREE.BufferGeometry();
    lineGeometry.setAttribute(
      "position",
      new THREE.Float32BufferAttribute(linePositions, 3),
    );
    const lines = new THREE.LineSegments(
      lineGeometry,
      new THREE.LineBasicMaterial({
        color: 0x6ee7f9,
        transparent: true,
        opacity: 0.16,
      }),
    );
    orbit.add(lines);

    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(2.05, 0.012, 8, 96),
      new THREE.MeshBasicMaterial({
        color: 0x8b5cf6,
        transparent: true,
        opacity: 0.5,
      }),
    );
    ring.rotation.set(0.9, 0.2, -0.35);
    orbit.add(ring);

    const secondRing = new THREE.Mesh(
      new THREE.TorusGeometry(2.45, 0.018, 8, 96),
      new THREE.MeshBasicMaterial({
        color: 0x67e8f9,
        transparent: true,
        opacity: 0.34,
      }),
    );
    secondRing.rotation.set(-0.45, 0.85, 0.2);
    orbit.add(secondRing);

    const shardGroup = new THREE.Group();
    const shardGeometry = new THREE.OctahedronGeometry(0.18, 0);
    const shardMaterial = new THREE.MeshBasicMaterial({
      color: 0x6ee7f9,
      wireframe: true,
      transparent: true,
      opacity: 0.62,
    });
    for (let i = 0; i < 12; i += 1) {
      const shard = new THREE.Mesh(shardGeometry, shardMaterial);
      const angle = (i / 12) * Math.PI * 2;
      const radius = 3.2 + (i % 3) * 0.5;
      shard.position.set(
        Math.cos(angle) * radius,
        Math.sin(angle * 1.7) * 2.1,
        Math.sin(angle) * radius - 1,
      );
      shard.scale.setScalar(0.65 + (i % 4) * 0.18);
      shardGroup.add(shard);
    }
    scene.add(shardGroup);

    const pointer = new THREE.Vector2();
    const targetRotation = new THREE.Vector2();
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
      const motionScale = reducedMotion.matches ? 0.12 : 1;
      targetRotation.x += (pointer.y * 0.25 - targetRotation.x) * 0.035;
      targetRotation.y += (pointer.x * 0.25 - targetRotation.y) * 0.035;
      orbit.rotation.x = targetRotation.x;
      orbit.rotation.y += 0.0022 * motionScale;
      orbit.rotation.z += 0.0007 * motionScale;
      core.rotation.x -= 0.0035 * motionScale;
      core.rotation.y += 0.0045 * motionScale;
      ring.rotation.z += 0.003 * motionScale;
      secondRing.rotation.x += 0.0018 * motionScale;
      secondRing.rotation.z -= 0.0024 * motionScale;
      camera.position.x += (pointer.x * 0.34 - camera.position.x) * 0.02;
      camera.position.y += (-pointer.y * 0.24 - camera.position.y) * 0.02;
      camera.lookAt(0, 0, 0);
      stars.rotation.y += 0.00015 * motionScale;
      shardGroup.rotation.y -= 0.0015 * motionScale;
      shardGroup.rotation.x += 0.0005 * motionScale;
      shardGroup.children.forEach((shard, index) => {
        shard.rotation.x += (0.004 + index * 0.0001) * motionScale;
        shard.rotation.y += 0.006 * motionScale;
      });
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
      globe.geometry.dispose();
      (globe.material as THREE.Material).dispose();
      core.geometry.dispose();
      (core.material as THREE.Material).dispose();
      nodeGeometry.dispose();
      nodeMaterial.dispose();
      lineGeometry.dispose();
      (lines.material as THREE.Material).dispose();
      ring.geometry.dispose();
      (ring.material as THREE.Material).dispose();
      secondRing.geometry.dispose();
      (secondRing.material as THREE.Material).dispose();
      starGeometry.dispose();
      (stars.material as THREE.Material).dispose();
      shardGeometry.dispose();
      shardMaterial.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 z-0 h-full w-full ${className}`}
    />
  );
};

export default ThreeScene;
