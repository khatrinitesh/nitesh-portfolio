import { useEffect, useRef } from "react";
import * as THREE from "three";

const AboutThreeScene = () => {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
    camera.position.set(0, 0, 9);

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    renderer.setClearColor(0x000000, 0);
    mount.appendChild(renderer.domElement);

    const helix = new THREE.Group();
    helix.rotation.z = -0.18;
    scene.add(helix);

    const dotGeometry = new THREE.SphereGeometry(0.055, 10, 10);
    const cyanMaterial = new THREE.MeshBasicMaterial({
      color: 0x67e8f9,
      transparent: true,
      opacity: 0.9,
    });
    const violetMaterial = new THREE.MeshBasicMaterial({
      color: 0xa78bfa,
      transparent: true,
      opacity: 0.9,
    });

    const leftNodes: THREE.Vector3[] = [];
    const rightNodes: THREE.Vector3[] = [];
    for (let i = 0; i < 52; i += 1) {
      const y = (i - 26) * 0.17;
      const angle = i * 0.31;
      const left = new THREE.Vector3(Math.cos(angle) * 1.75, y, Math.sin(angle) * 1.75);
      const right = new THREE.Vector3(
        Math.cos(angle + Math.PI) * 1.75,
        y,
        Math.sin(angle + Math.PI) * 1.75,
      );
      leftNodes.push(left);
      rightNodes.push(right);

      const leftNode = new THREE.Mesh(dotGeometry, cyanMaterial);
      leftNode.position.set(left.x, left.y, left.z);
      helix.add(leftNode);

      const rightNode = new THREE.Mesh(dotGeometry, violetMaterial);
      rightNode.position.set(right.x, right.y, right.z);
      helix.add(rightNode);
    }

    const rungPositions: number[] = [];
    leftNodes.forEach((left, index) => {
      const right = rightNodes[index];
      rungPositions.push(left.x, left.y, left.z, right.x, right.y, right.z);
    });

    const rungGeometry = new THREE.BufferGeometry();
    rungGeometry.setAttribute("position", new THREE.Float32BufferAttribute(rungPositions, 3));
    const rungs = new THREE.LineSegments(
      rungGeometry,
      new THREE.LineBasicMaterial({
        color: 0xc4b5fd,
        transparent: true,
        opacity: 0.22,
      }),
    );
    helix.add(rungs);

    const spiralGeometry = new THREE.TorusKnotGeometry(3.15, 0.018, 220, 6, 2, 3);
    const spiral = new THREE.Mesh(
      spiralGeometry,
      new THREE.MeshBasicMaterial({
        color: 0x7dd3fc,
        transparent: true,
        opacity: 0.16,
        wireframe: true,
      }),
    );
    spiral.scale.set(1.05, 0.72, 1);
    spiral.rotation.set(0.4, 0.2, 0.8);
    scene.add(spiral);

    const pointer = new THREE.Vector2();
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
      helix.rotation.y += 0.004 * motionScale;
      helix.rotation.x = pointer.y * 0.08;
      helix.rotation.z = -0.18 + pointer.x * 0.04;
      spiral.rotation.x += 0.0012 * motionScale;
      spiral.rotation.y -= 0.002 * motionScale;
      spiral.rotation.z += 0.0015 * motionScale;
      camera.position.x += (pointer.x * 0.22 - camera.position.x) * 0.025;
      camera.position.y += (-pointer.y * 0.16 - camera.position.y) * 0.025;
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
      dotGeometry.dispose();
      cyanMaterial.dispose();
      violetMaterial.dispose();
      rungGeometry.dispose();
      (rungs.material as THREE.Material).dispose();
      spiralGeometry.dispose();
      (spiral.material as THREE.Material).dispose();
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

export default AboutThreeScene;
