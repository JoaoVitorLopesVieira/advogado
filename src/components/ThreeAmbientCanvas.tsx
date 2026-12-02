import {useEffect, useRef} from 'react';
import * as THREE from 'three';
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';

const _targetMouse = new THREE.Vector2(0, 0);
const _currentMouse = new THREE.Vector2(0, 0);

function detectSoftwareWebGL(): boolean {
  try {
    const probe = document.createElement('canvas');
    const gl = probe.getContext('webgl2') || probe.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

function createSoftGoldParticleTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 64;
  canvas.height = 64;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
    grad.addColorStop(0, 'rgba(242, 217, 138, 1)');
    grad.addColorStop(0.35, 'rgba(214, 180, 91, 0.55)');
    grad.addColorStop(1, 'rgba(214, 180, 91, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 64, 64);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

export function ThreeAmbientCanvas() {
  const mountRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isSoftwareGl = detectSoftwareWebGL();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x080808, 0.045);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTarget = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envTarget.texture;
    pmremGenerator.dispose();

    const camera = new THREE.PerspectiveCamera(
      45,
      window.innerWidth / window.innerHeight,
      0.1,
      60,
    );
    camera.position.set(0, 0, 14);

    // 3-point warm/cool institutional lighting
    const hemiLight = new THREE.HemisphereLight(0xcbd5e1, 0x1a150c, 0.45);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xf2d98a, 1.8);
    keyLight.position.set(6, 7, 8);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xd6b45b, 0.9);
    rimLight.position.set(-7, -4, 4);
    scene.add(rimLight);

    // Composite 3D architectural brushed-gold orbital astrolabe / equilibrium rings
    const sculptureGroup = new THREE.Group();
    sculptureGroup.position.set(3.8, 0.4, -3.5);

    const brushedGoldMat = new THREE.MeshPhysicalMaterial({
      color: 0xd6b45b,
      metalness: 0.94,
      roughness: 0.22,
      clearcoat: 0.4,
      transparent: true,
      opacity: 0.36,
    });

    const champagneAccentMat = new THREE.MeshPhysicalMaterial({
      color: 0xf2d98a,
      metalness: 0.96,
      roughness: 0.16,
      transparent: true,
      opacity: 0.28,
    });

    const obsidianTrimMat = new THREE.MeshStandardMaterial({
      color: 0x151515,
      metalness: 0.55,
      roughness: 0.48,
      transparent: true,
      opacity: 0.72,
    });

    const outerRingGeo = new THREE.TorusGeometry(3.6, 0.022, 16, 120);
    const outerRing = new THREE.Mesh(outerRingGeo, brushedGoldMat);
    outerRing.rotation.x = Math.PI * 0.28;
    outerRing.rotation.y = -Math.PI * 0.14;
    sculptureGroup.add(outerRing);

    const midRingGeo = new THREE.TorusGeometry(2.75, 0.016, 14, 100);
    const midRing = new THREE.Mesh(midRingGeo, champagneAccentMat);
    midRing.rotation.x = -Math.PI * 0.34;
    midRing.rotation.z = Math.PI * 0.22;
    sculptureGroup.add(midRing);

    const innerRingGeo = new THREE.TorusGeometry(1.9, 0.032, 16, 90);
    const innerRing = new THREE.Mesh(innerRingGeo, obsidianTrimMat);
    innerRing.rotation.y = Math.PI * 0.3;
    sculptureGroup.add(innerRing);

    const pillarGeo = new THREE.CylinderGeometry(0.015, 0.015, 7.6, 16);
    const pillarMesh = new THREE.Mesh(pillarGeo, brushedGoldMat);
    pillarMesh.rotation.z = Math.PI * 0.08;
    sculptureGroup.add(pillarMesh);

    scene.add(sculptureGroup);

    // Subtle floating golden dust particles
    const particleCount = 140;
    const positions = new Float32Array(particleCount * 3);
    const phases = new Float32Array(particleCount);
    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 24;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 16;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 10 - 2;
      phases[i] = Math.random() * Math.PI * 2;
    }

    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));

    const particleTex = createSoftGoldParticleTexture();
    const particleMat = new THREE.PointsMaterial({
      size: 0.14,
      map: particleTex,
      transparent: true,
      opacity: 0.52,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    let scrollRatio = 0;
    const onPointerMove = (e: PointerEvent) => {
      _targetMouse.x = (e.clientX / window.innerWidth) * 2 - 1;
      _targetMouse.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    const onScroll = () => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      scrollRatio = Math.min(1, Math.max(0, window.scrollY / maxScroll));
    };
    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
      renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    };

    window.addEventListener('pointermove', onPointerMove, {passive: true});
    window.addEventListener('scroll', onScroll, {passive: true});
    window.addEventListener('resize', onResize, {passive: true});

    let frameId = 0;
    let disposed = false;
    const clock = new THREE.Clock();

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (!gl || typeof gl.fenceSync !== 'function') {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) return;
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    function renderFrame() {
      if (disposed) return;
      const delta = Math.min(clock.getDelta(), 0.1);
      const elapsed = clock.getElapsedTime();

      _currentMouse.x = THREE.MathUtils.damp(_currentMouse.x, _targetMouse.x, 4, delta);
      _currentMouse.y = THREE.MathUtils.damp(_currentMouse.y, _targetMouse.y, 4, delta);

      if (!prefersReducedMotion) {
        outerRing.rotation.z = elapsed * 0.055;
        midRing.rotation.y = elapsed * 0.08;
        innerRing.rotation.x = elapsed * 0.045;

        sculptureGroup.rotation.y = _currentMouse.x * 0.16 + scrollRatio * 0.45;
        sculptureGroup.rotation.x = _currentMouse.y * 0.1 - scrollRatio * 0.2;
        sculptureGroup.position.y = THREE.MathUtils.damp(
          sculptureGroup.position.y,
          0.4 - scrollRatio * 2.4,
          4,
          delta,
        );

        particles.rotation.y = elapsed * 0.014 + _currentMouse.x * 0.04;
        particles.rotation.x = _currentMouse.y * 0.03;
      }

      renderer.render(scene, camera);

      if (prefersReducedMotion) {
        return;
      }
      if (isSoftwareGl) {
        afterDraw(renderFrame);
      } else {
        frameId = requestAnimationFrame(renderFrame);
      }
    }

    renderFrame();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);

      outerRingGeo.dispose();
      midRingGeo.dispose();
      innerRingGeo.dispose();
      pillarGeo.dispose();
      brushedGoldMat.dispose();
      champagneAccentMat.dispose();
      obsidianTrimMat.dispose();
      particleGeo.dispose();
      particleMat.dispose();
      particleTex.dispose();
      envTarget.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden opacity-85"
    />
  );
}
