import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

interface InstanceMeta {
  baseX: number;
  baseY: number;
  baseZ: number;
  rotX: number;
  rotY: number;
  rotZ: number;
  speedX: number;
  speedY: number;
  bobSpeed: number;
  bobAmp: number;
  phase: number;
  scale: number;
}

// Pre-allocated scratch helpers for zero-GC render loop
const _dummy = new THREE.Object3D();
const _color = new THREE.Color();

function detectSoftwareWebGL(): boolean {
  try {
    const probeCanvas = document.createElement('canvas');
    const gl = probeCanvas.getContext('webgl2');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return false;
  }
}

export class PortfolioScene {
  private container: HTMLElement;
  private renderer: THREE.WebGLRenderer;
  private scene: THREE.Scene;
  private camera: THREE.PerspectiveCamera;
  private pmremTexture: THREE.Texture;
  private isSoftwareGl: boolean;
  private reducedMotion: boolean;

  private clock = new THREE.Clock();
  private frameId = 0;
  private disposed = false;

  // Dynamic input targets
  private targetScroll = 0;
  private currentScroll = 0;
  private targetPointerX = 0;
  private targetPointerY = 0;
  private currentPointerX = 0;
  private currentPointerY = 0;

  // Scene objects & materials for updates + disposal
  private particleMaterial!: THREE.ShaderMaterial;
  private waveMaterial!: THREE.MeshStandardMaterial;
  private heroGroup!: THREE.Group;
  private midGroup!: THREE.Group;
  private lowerGroup!: THREE.Group;
  private heroSatellites: THREE.Mesh[] = [];
  private instancedPolyhedra!: THREE.InstancedMesh;
  private instanceMeta: InstanceMeta[] = [];
  private keyLight!: THREE.DirectionalLight;
  private violetLight!: THREE.PointLight;
  private cyanLight!: THREE.PointLight;

  private disposables: Array<{ dispose: () => void }> = [];

  constructor(container: HTMLElement) {
    this.container = container;
    this.isSoftwareGl = detectSoftwareWebGL();
    this.reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    const width = Math.max(container.clientWidth, window.innerWidth);
    const height = Math.max(container.clientHeight, window.innerHeight);

    this.renderer = new THREE.WebGLRenderer({
      antialias: !this.isSoftwareGl,
      alpha: true,
      powerPreference: 'high-performance',
    });
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.1;
    this.renderer.setPixelRatio(
      this.isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2),
    );
    this.renderer.setSize(width, height);
    this.renderer.setClearColor(0x090b18, 1);
    this.renderer.domElement.style.display = 'block';
    this.renderer.domElement.style.width = '100%';
    this.renderer.domElement.style.height = '100%';

    container.appendChild(this.renderer.domElement);

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x090b18);
    this.scene.fog = new THREE.FogExp2(0x090b18, 0.025);

    this.camera = new THREE.PerspectiveCamera(48, width / height, 0.1, 140);
    this.camera.position.set(0, 1.5, 13.5);

    // Procedural Studio Environment Map for metallic/glass reflections
    const pmremGenerator = new THREE.PMREMGenerator(this.renderer);
    const roomEnv = new RoomEnvironment();
    this.pmremTexture = pmremGenerator.fromScene(roomEnv, 0.04).texture;
    this.scene.environment = this.pmremTexture;
    roomEnv.dispose();
    pmremGenerator.dispose();

    this.setupLighting();
    this.createShaderParticleField();
    this.createSculptures();
    this.createInstancedPolyhedra();
    this.createWaveRibbon();

    if (!this.isSoftwareGl) {
      this.renderer.compile(this.scene, this.camera);
    }

    this.bindEvents();
    this.updateScrollTarget();

    if (this.reducedMotion) {
      this.renderer.render(this.scene, this.camera);
    } else {
      this.tick();
    }
  }

  private setupLighting(): void {
    const hemiLight = new THREE.HemisphereLight(0x7dd3fc, 0x090b18, 0.85);
    this.scene.add(hemiLight);

    this.keyLight = new THREE.DirectionalLight(0xddd6fe, 1.8);
    this.keyLight.position.set(8, 14, 10);
    this.scene.add(this.keyLight);

    const rimLight = new THREE.DirectionalLight(0x38bdf8, 1.1);
    rimLight.position.set(-10, -4, -8);
    this.scene.add(rimLight);

    this.violetLight = new THREE.PointLight(0x8b5cf6, 22, 34, 1.6);
    this.violetLight.position.set(5, 3, 4);
    this.scene.add(this.violetLight);

    this.cyanLight = new THREE.PointLight(0x22d3ee, 16, 32, 1.6);
    this.cyanLight.position.set(-6, -12, 3);
    this.scene.add(this.cyanLight);
  }

  private createShaderParticleField(): void {
    const count = this.isSoftwareGl ? 900 : 1600;
    const positions = new Float32Array(count * 3);
    const scales = new Float32Array(count);
    const phases = new Float32Array(count);
    const colors = new Float32Array(count * 3);

    const palette = [
      new THREE.Color('#a78bfa'),
      new THREE.Color('#818cf8'),
      new THREE.Color('#67e8f9'),
      new THREE.Color('#e2e8f0'),
      new THREE.Color('#c4b5fd'),
    ];

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      positions[i3] = (Math.random() - 0.5) * 44;
      positions[i3 + 1] = 15 - Math.random() * 54; // spans from hero (+15) down to footer (-39)
      positions[i3 + 2] = -34 + Math.random() * 38;

      scales[i] = 0.5 + Math.random() * 1.9;
      phases[i] = Math.random() * Math.PI * 2;

      const c = palette[Math.floor(Math.random() * palette.length)];
      colors[i3] = c.r;
      colors[i3 + 1] = c.g;
      colors[i3 + 2] = c.b;
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('aScale', new THREE.BufferAttribute(scales, 1));
    geometry.setAttribute('aPhase', new THREE.BufferAttribute(phases, 1));
    geometry.setAttribute('aColor', new THREE.BufferAttribute(colors, 3));
    this.disposables.push(geometry);

    this.particleMaterial = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uPixelRatio: {
          value: this.isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2),
        },
        uPointer: { value: new THREE.Vector2(0, 0) },
      },
      vertexShader: `
        attribute float aScale;
        attribute float aPhase;
        attribute vec3 aColor;

        uniform float uTime;
        uniform float uPixelRatio;
        uniform vec2 uPointer;

        varying vec3 vColor;
        varying float vAlpha;

        void main() {
          vColor = aColor;
          vec3 pos = position;

          pos.y += sin(uTime * 0.45 + aPhase) * 0.45;
          pos.x += cos(uTime * 0.32 + aPhase * 1.3) * 0.35;
          pos.x += uPointer.x * (0.4 + (pos.z + 34.0) * 0.025);
          pos.y += uPointer.y * (0.35 + (pos.z + 34.0) * 0.02);

          vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
          float dist = max(-mvPosition.z, 1.0);
          gl_PointSize = aScale * 34.0 * uPixelRatio / dist;
          gl_Position = projectionMatrix * mvPosition;

          float depthFade = smoothstep(55.0, 6.0, dist);
          float twinkle = 0.65 + 0.35 * sin(uTime * 1.2 + aPhase * 2.0);
          vAlpha = depthFade * twinkle * 0.82;
        }
      `,
      fragmentShader: `
        varying vec3 vColor;
        varying float vAlpha;

        void main() {
          vec2 uv = gl_PointCoord - vec2(0.5);
          float d = length(uv);
          if (d > 0.5) discard;

          float core = smoothstep(0.5, 0.04, d);
          float glow = pow(core, 1.8);
          gl_FragColor = vec4(vColor, glow * vAlpha);
        }
      `,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    this.disposables.push(this.particleMaterial);

    const points = new THREE.Points(geometry, this.particleMaterial);
    points.frustumCulled = false;
    this.scene.add(points);
  }

  private createSculptures(): void {
    const brushedVioletMat = new THREE.MeshPhysicalMaterial({
      color: 0x8b5cf6,
      metalness: 0.92,
      roughness: 0.22,
      anisotropy: 0.8,
      clearcoat: 0.6,
      clearcoatRoughness: 0.2,
    });

    const brushedCyanMat = new THREE.MeshPhysicalMaterial({
      color: 0x22d3ee,
      metalness: 0.88,
      roughness: 0.28,
      anisotropy: 0.75,
    });

    const slateChromeMat = new THREE.MeshStandardMaterial({
      color: 0x334155,
      metalness: 0.95,
      roughness: 0.45,
    });

    const crystalCoreMat = new THREE.MeshPhysicalMaterial({
      color: 0x6d28d9,
      emissive: 0x3b0764,
      emissiveIntensity: 0.45,
      metalness: 0.25,
      roughness: 0.1,
      clearcoat: 1.0,
      clearcoatRoughness: 0.08,
      iridescence: 0.85,
      iridescenceIOR: 1.45,
    });

    const wireframeMat = new THREE.MeshBasicMaterial({
      color: 0xa78bfa,
      wireframe: true,
      transparent: true,
      opacity: 0.22,
    });

    this.disposables.push(
      brushedVioletMat,
      brushedCyanMat,
      slateChromeMat,
      crystalCoreMat,
      wireframeMat,
    );

    // 1. Hero / About Gyroscopic Composite Sculpture (6+ distinct parts)
    this.heroGroup = new THREE.Group();
    this.heroGroup.position.set(5.4, 1.3, -5.5);

    const coreGeo = new THREE.IcosahedronGeometry(1.35, 1);
    const coreMesh = new THREE.Mesh(coreGeo, crystalCoreMat);
    const coreWireGeo = new THREE.IcosahedronGeometry(1.52, 1);
    const coreWire = new THREE.Mesh(coreWireGeo, wireframeMat);

    const ringGeo1 = new THREE.TorusGeometry(2.35, 0.055, 20, 96);
    const ring1 = new THREE.Mesh(ringGeo1, brushedVioletMat);
    ring1.rotation.x = Math.PI * 0.35;

    const ringGeo2 = new THREE.TorusGeometry(2.95, 0.04, 18, 96);
    const ring2 = new THREE.Mesh(ringGeo2, brushedCyanMat);
    ring2.rotation.y = Math.PI * 0.28;
    ring2.rotation.x = -Math.PI * 0.2;

    const ringGeo3 = new THREE.TorusGeometry(3.45, 0.028, 16, 96);
    const ring3 = new THREE.Mesh(ringGeo3, slateChromeMat);
    ring3.rotation.z = Math.PI * 0.4;

    const satGeo = new THREE.OctahedronGeometry(0.18, 0);
    for (let i = 0; i < 4; i++) {
      const sat = new THREE.Mesh(
        satGeo,
        i % 2 === 0 ? brushedCyanMat : brushedVioletMat,
      );
      const angle = (i / 4) * Math.PI * 2;
      sat.position.set(Math.cos(angle) * 2.95, Math.sin(angle) * 2.95, 0);
      this.heroSatellites.push(sat);
      this.heroGroup.add(sat);
    }

    this.heroGroup.add(coreMesh, coreWire, ring1, ring2, ring3);
    this.scene.add(this.heroGroup);
    this.disposables.push(
      coreGeo,
      coreWireGeo,
      ringGeo1,
      ringGeo2,
      ringGeo3,
      satGeo,
    );

    // 2. Mid-Scroll Architectural Torus-Knot Core (Skills & Experience sections)
    this.midGroup = new THREE.Group();
    this.midGroup.position.set(-6.2, -11.5, -7.2);

    const knotGeo = new THREE.TorusKnotGeometry(1.45, 0.36, 120, 20, 2, 3);
    const knotMesh = new THREE.Mesh(knotGeo, crystalCoreMat);

    const midWireGeo = new THREE.TorusKnotGeometry(1.65, 0.42, 64, 10, 2, 3);
    const midWire = new THREE.Mesh(midWireGeo, wireframeMat);

    const midRingGeo = new THREE.TorusGeometry(2.9, 0.045, 16, 84);
    const midRing = new THREE.Mesh(midRingGeo, brushedCyanMat);
    midRing.rotation.x = Math.PI * 0.42;

    this.midGroup.add(knotMesh, midWire, midRing);
    this.scene.add(this.midGroup);
    this.disposables.push(knotGeo, midWireGeo, midRingGeo);

    // 3. Lower-Scroll Constellation Lattice (Projects, Contact, Resume sections)
    this.lowerGroup = new THREE.Group();
    this.lowerGroup.position.set(5.8, -23.5, -6.4);

    const octGeo = new THREE.OctahedronGeometry(1.7, 0);
    const octMesh = new THREE.Mesh(octGeo, crystalCoreMat);

    const octWireGeo = new THREE.OctahedronGeometry(2.1, 1);
    const octWire = new THREE.Mesh(octWireGeo, wireframeMat);

    const lowRingGeo1 = new THREE.TorusGeometry(2.7, 0.05, 16, 84);
    const lowRing1 = new THREE.Mesh(lowRingGeo1, brushedVioletMat);
    lowRing1.rotation.y = Math.PI * 0.3;

    const lowRingGeo2 = new THREE.TorusGeometry(3.25, 0.035, 16, 84);
    const lowRing2 = new THREE.Mesh(lowRingGeo2, brushedCyanMat);
    lowRing2.rotation.x = Math.PI * 0.45;

    this.lowerGroup.add(octMesh, octWire, lowRing1, lowRing2);
    this.scene.add(this.lowerGroup);
    this.disposables.push(octGeo, octWireGeo, lowRingGeo1, lowRingGeo2);
  }

  private createInstancedPolyhedra(): void {
    const count = 52;
    const geo = new THREE.OctahedronGeometry(0.32, 0);
    const mat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      metalness: 0.78,
      roughness: 0.28,
      flatShading: true,
    });
    this.disposables.push(geo, mat);

    this.instancedPolyhedra = new THREE.InstancedMesh(geo, mat, count);
    this.instancedPolyhedra.frustumCulled = false;

    const palette = [0x8b5cf6, 0x6366f1, 0x22d3ee, 0xc4b5fd, 0x475569];

    for (let i = 0; i < count; i++) {
      // Keep center text lane clearer by biasing X away from 0 slightly
      const side = i % 2 === 0 ? 1 : -1;
      const baseX = side * (3.2 + Math.random() * 12.5);
      const baseY = 12 - (i / count) * 44 + (Math.random() - 0.5) * 3;
      const baseZ = -18 + Math.random() * 14;
      const scale = 0.55 + Math.random() * 1.15;

      const meta: InstanceMeta = {
        baseX,
        baseY,
        baseZ,
        rotX: Math.random() * Math.PI * 2,
        rotY: Math.random() * Math.PI * 2,
        rotZ: Math.random() * Math.PI * 2,
        speedX: (Math.random() - 0.5) * 0.5,
        speedY: (Math.random() - 0.5) * 0.65,
        bobSpeed: 0.4 + Math.random() * 0.7,
        bobAmp: 0.25 + Math.random() * 0.45,
        phase: Math.random() * Math.PI * 2,
        scale,
      };
      this.instanceMeta.push(meta);

      _dummy.position.set(baseX, baseY, baseZ);
      _dummy.rotation.set(meta.rotX, meta.rotY, meta.rotZ);
      _dummy.scale.setScalar(scale);
      _dummy.updateMatrix();
      this.instancedPolyhedra.setMatrixAt(i, _dummy.matrix);

      _color.setHex(palette[i % palette.length]);
      this.instancedPolyhedra.setColorAt(i, _color);
    }

    this.instancedPolyhedra.instanceMatrix.needsUpdate = true;
    if (this.instancedPolyhedra.instanceColor) {
      this.instancedPolyhedra.instanceColor.needsUpdate = true;
    }
    this.instancedPolyhedra.computeBoundingSphere();
    this.scene.add(this.instancedPolyhedra);
  }

  private createWaveRibbon(): void {
    const planeGeo = new THREE.PlaneGeometry(58, 72, 48, 56);
    planeGeo.rotateX(-Math.PI * 0.42);
    this.disposables.push(planeGeo);

    this.waveMaterial = new THREE.MeshStandardMaterial({
      color: 0x312e81,
      emissive: 0x1e1b4b,
      emissiveIntensity: 0.45,
      wireframe: true,
      transparent: true,
      opacity: 0.24,
      metalness: 0.65,
      roughness: 0.35,
    });

    this.waveMaterial.onBeforeCompile = (shader) => {
      shader.uniforms.uWaveTime = { value: 0 };
      this.waveMaterial.userData.shader = shader;

      shader.vertexShader =
        'uniform float uWaveTime;\n' +
        shader.vertexShader.replace(
          '#include <begin_vertex>',
          `
          #include <begin_vertex>
          float waveA = sin(transformed.x * 0.22 + uWaveTime * 0.75) * 1.15;
          float waveB = cos(transformed.y * 0.18 - uWaveTime * 0.55) * 1.05;
          transformed.z += waveA + waveB;
          `,
        );
    };
    this.disposables.push(this.waveMaterial);

    const waveMesh = new THREE.Mesh(planeGeo, this.waveMaterial);
    waveMesh.position.set(0, -14, -14);
    this.scene.add(waveMesh);
  }

  private onResize = (): void => {
    if (this.disposed) return;
    const width = Math.max(this.container.clientWidth, window.innerWidth);
    const height = Math.max(this.container.clientHeight, window.innerHeight);

    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(width, height);
    this.renderer.setPixelRatio(
      this.isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2),
    );
    this.particleMaterial.uniforms.uPixelRatio.value = this.isSoftwareGl
      ? 1
      : Math.min(window.devicePixelRatio, 2);

    if (this.reducedMotion) {
      this.renderer.render(this.scene, this.camera);
    }
  };

  private updateScrollTarget = (): void => {
    const doc = document.documentElement;
    const maxScroll = Math.max(doc.scrollHeight - window.innerHeight, 1);
    this.targetScroll = THREE.MathUtils.clamp(window.scrollY / maxScroll, 0, 1);
    if (this.reducedMotion) {
      this.currentScroll = this.targetScroll;
      this.camera.position.y = 1.5 - this.currentScroll * 27.5;
      this.renderer.render(this.scene, this.camera);
    }
  };

  private onPointerMove = (e: PointerEvent): void => {
    this.targetPointerX = (e.clientX / Math.max(window.innerWidth, 1) - 0.5) * 2;
    this.targetPointerY = -(e.clientY / Math.max(window.innerHeight, 1) - 0.5) * 2;
  };

  private onContextLost = (e: Event): void => {
    e.preventDefault();
    cancelAnimationFrame(this.frameId);
    window.clearTimeout(this.frameId);
  };

  private onContextRestored = (): void => {
    if (!this.disposed && !this.reducedMotion) {
      this.tick();
    }
  };

  private bindEvents(): void {
    window.addEventListener('resize', this.onResize, { passive: true });
    window.addEventListener('scroll', this.updateScrollTarget, { passive: true });
    window.addEventListener('pointermove', this.onPointerMove, { passive: true });
    this.renderer.domElement.addEventListener(
      'webglcontextlost',
      this.onContextLost,
    );
    this.renderer.domElement.addEventListener(
      'webglcontextrestored',
      this.onContextRestored,
    );
  }

  private afterDraw(cb: () => void): void {
    const gl = this.renderer.getContext() as WebGL2RenderingContext;
    if (!gl.fenceSync) {
      this.frameId = window.setTimeout(cb, 80);
      return;
    }
    const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
    gl.flush();
    const poll = () => {
      if (this.disposed) {
        if (sync) gl.deleteSync(sync);
        return;
      }
      const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
      if (state === gl.UNSIGNALED) {
        this.frameId = window.setTimeout(poll, 5);
      } else {
        if (sync) gl.deleteSync(sync);
        this.frameId = window.setTimeout(cb, 80);
      }
    };
    this.frameId = window.setTimeout(poll, 5);
  }

  private tick = (): void => {
    if (this.disposed) return;

    const delta = Math.min(this.clock.getDelta(), 0.05);
    const elapsed = this.clock.getElapsedTime();

    // Smooth exponential damping for scroll and pointer parallax
    this.currentScroll = THREE.MathUtils.damp(
      this.currentScroll,
      this.targetScroll,
      4.5,
      delta,
    );
    this.currentPointerX = THREE.MathUtils.damp(
      this.currentPointerX,
      this.targetPointerX,
      4,
      delta,
    );
    this.currentPointerY = THREE.MathUtils.damp(
      this.currentPointerY,
      this.targetPointerY,
      4,
      delta,
    );

    // Camera travels vertically through all sections with gentle horizontal arc
    const targetCamY = 1.5 - this.currentScroll * 27.5;
    const targetCamX =
      Math.sin(this.currentScroll * Math.PI * 2) * 1.15 +
      this.currentPointerX * 0.75;
    const targetCamZ = 13.5 + Math.sin(this.currentScroll * Math.PI) * 1.2;

    this.camera.position.x = THREE.MathUtils.damp(
      this.camera.position.x,
      targetCamX,
      5,
      delta,
    );
    this.camera.position.y = THREE.MathUtils.damp(
      this.camera.position.y,
      targetCamY + this.currentPointerY * 0.45,
      5,
      delta,
    );
    this.camera.position.z = THREE.MathUtils.damp(
      this.camera.position.z,
      targetCamZ,
      4,
      delta,
    );
    this.camera.lookAt(
      this.currentPointerX * 0.4,
      this.camera.position.y - 0.6,
      -4,
    );

    // Update particle shader uniforms
    this.particleMaterial.uniforms.uTime.value = elapsed;
    this.particleMaterial.uniforms.uPointer.value.set(
      this.currentPointerX,
      this.currentPointerY,
    );

    // Update vertex-displaced wave ribbon uniform
    if (this.waveMaterial.userData.shader) {
      this.waveMaterial.userData.shader.uniforms.uWaveTime.value = elapsed;
    }

    // Animate Hero Gyroscope Group
    this.heroGroup.rotation.y = elapsed * 0.22 + this.currentPointerX * 0.25;
    this.heroGroup.rotation.x =
      Math.sin(elapsed * 0.35) * 0.14 + this.currentPointerY * 0.18;
    this.heroGroup.children.forEach((child, idx) => {
      if (idx >= 2 && idx <= 4) {
        child.rotation.z += delta * (0.18 + idx * 0.08);
        child.rotation.x += delta * 0.12;
      }
    });
    this.heroSatellites.forEach((sat, i) => {
      const a = elapsed * 0.65 + (i / this.heroSatellites.length) * Math.PI * 2;
      sat.position.set(Math.cos(a) * 2.95, Math.sin(a) * 2.95, Math.sin(a * 2) * 0.4);
      sat.rotation.y += delta * 1.4;
    });

    // Animate Mid Torus-Knot Group
    this.midGroup.rotation.y = -elapsed * 0.18;
    this.midGroup.rotation.z = Math.cos(elapsed * 0.28) * 0.2;

    // Animate Lower Constellation Group
    this.lowerGroup.rotation.y = elapsed * 0.2;
    this.lowerGroup.rotation.x = Math.sin(elapsed * 0.25) * 0.22;

    // Animate Dynamic Point Lights along camera depth
    this.violetLight.position.y = this.camera.position.y + 2.5;
    this.cyanLight.position.y = this.camera.position.y - 4.5;

    // Animate Instanced Polyhedra (zero-GC)
    for (let i = 0; i < this.instanceMeta.length; i++) {
      const m = this.instanceMeta[i];
      m.rotX += delta * m.speedX;
      m.rotY += delta * m.speedY;
      const yOffset = Math.sin(elapsed * m.bobSpeed + m.phase) * m.bobAmp;

      _dummy.position.set(m.baseX, m.baseY + yOffset, m.baseZ);
      _dummy.rotation.set(m.rotX, m.rotY, m.rotZ);
      _dummy.scale.setScalar(m.scale);
      _dummy.updateMatrix();
      this.instancedPolyhedra.setMatrixAt(i, _dummy.matrix);
    }
    this.instancedPolyhedra.instanceMatrix.needsUpdate = true;

    this.renderer.render(this.scene, this.camera);

    if (this.isSoftwareGl) {
      this.afterDraw(this.tick);
    } else {
      this.frameId = requestAnimationFrame(this.tick);
    }
  };

  public dispose(): void {
    this.disposed = true;
    cancelAnimationFrame(this.frameId);
    window.clearTimeout(this.frameId);

    window.removeEventListener('resize', this.onResize);
    window.removeEventListener('scroll', this.updateScrollTarget);
    window.removeEventListener('pointermove', this.onPointerMove);
    this.renderer.domElement.removeEventListener(
      'webglcontextlost',
      this.onContextLost,
    );
    this.renderer.domElement.removeEventListener(
      'webglcontextrestored',
      this.onContextRestored,
    );

    this.disposables.forEach((d) => d.dispose());
    this.pmremTexture.dispose();
    this.renderer.dispose();

    if (this.renderer.domElement.parentNode === this.container) {
      this.container.removeChild(this.renderer.domElement);
    }
  }
}
