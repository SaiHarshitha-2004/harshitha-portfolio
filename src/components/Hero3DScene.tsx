import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { ArrowUpRight, ChevronLeft, ChevronRight, Layers, RotateCcw } from 'lucide-react';

interface ImpactPillar {
  id: string;
  tag: string;
  metric: string;
  title: string;
  proof: string;
  targetId: string;
  basePos: [number, number, number];
  color: number;
  isCore?: boolean;
}

const IMPACT_PILLARS: ImpactPillar[] = [
  {
    id: 'ai-eval',
    tag: '66% → 100%',
    metric: '66% → 100% Eval Accuracy',
    title: 'Reliable Conversational AI',
    proof:
      'Lifted multi-turn agent evaluation pass rate from 66% to 100% using deterministic guardrails and typed tools.',
    targetId: 'project-snappy',
    basePos: [1.56, 0.56, 0.48],
    color: 0x818cf8,
  },
  {
    id: 'qa-velocity',
    tag: '~80% Faster QA',
    metric: '~80% Manual QA Reduced',
    title: 'LLM Automation & API Scale',
    proof:
      'Built GPT-4o test generation workflows, shipped 30+ REST APIs, and improved query speed by ~20%.',
    targetId: 'exp-inncircles',
    basePos: [-1.52, 0.62, 0.46],
    color: 0xa5b4fc,
  },
  {
    id: 'decoupled-ai',
    tag: 'Multimodal AI',
    metric: 'Decoupled FastAPI Services',
    title: 'Property Intelligence & Vision',
    proof:
      'Moved heavy AI synthesis out of frontend routes into clean Python/FastAPI services with grounded Q&A.',
    targetId: 'project-property-intel',
    basePos: [1.3, -0.64, -0.88],
    color: 0x6366f1,
  },
  {
    id: 'onboarding',
    tag: '20+ Onboarded',
    metric: '20+ Customers Onboarded',
    title: 'Event-Driven Automation',
    proof:
      'Automated inbound lead verification, account provisioning, and routing with zero manual handoffs.',
    targetId: 'project-lead-pipeline',
    basePos: [-1.3, -0.58, -0.9],
    color: 0xc7d2fe,
  },
  {
    id: 'fundamentals',
    tag: '9.01 CGPA · 450+',
    metric: '9.01 CGPA · 450+ LeetCode',
    title: 'CS Fundamentals Core',
    proof:
      'B.Tech CSE (9.01/10), 450+ LeetCode problems solved, 3-Star CodeChef, and 4x HackerRank certified.',
    targetId: 'achievements',
    basePos: [0, 0, 0],
    color: 0x6366f1,
    isCore: true,
  },
];

const SATELLITE_PILLARS = IMPACT_PILLARS.filter((p) => !p.isCore);

interface Hero3DSceneProps {
  onInspectSection: (targetId: string) => void;
}

// Reusable module-scope math helpers for zero GC in animation loop
const _pointer = new THREE.Vector2();
const _targetPos = new THREE.Vector3();
const _projVec = new THREE.Vector3();

function createContactShadowTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(
      size / 2,
      size / 2,
      size * 0.05,
      size / 2,
      size / 2,
      size * 0.48
    );
    grad.addColorStop(0, 'rgba(99, 102, 241, 0.34)');
    grad.addColorStop(0.45, 'rgba(15, 23, 42, 0.25)');
    grad.addColorStop(1, 'rgba(9, 9, 11, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function Hero3DScene({ onInspectSection }: Hero3DSceneProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const labelRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const [exploded, setExploded] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [webglUnavailable, setWebglUnavailable] = useState(false);

  const explodedRef = useRef(exploded);
  explodedRef.current = exploded;

  const selectedPillar = IMPACT_PILLARS[selectedIndex];
  const selectedIdRef = useRef(selectedPillar.id);
  selectedIdRef.current = selectedPillar.id;

  const resetCameraFnRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const isSoftwareGl = (() => {
      try {
        const probeCanvas = document.createElement('canvas');
        const gl = probeCanvas.getContext('webgl2') || probeCanvas.getContext('webgl');
        if (!gl) return true;
        const ext = gl.getExtension('WEBGL_debug_renderer_info');
        const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
        const gpu = String(gl.getParameter(param));
        gl.getExtension('WEBGL_lose_context')?.loseContext();
        return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
      } catch {
        return true;
      }
    })();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglUnavailable(true);
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2));
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    const initWidth = Math.max(container.clientWidth, 320);
    const initHeight = Math.max(container.clientHeight, 320);
    renderer.setSize(initWidth, initHeight);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.touchAction = 'pan-y';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x09090b, 0.06);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTexture = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTexture;
    pmremGenerator.dispose();

    const camera = new THREE.PerspectiveCamera(40, initWidth / initHeight, 0.1, 50);
    const defaultCamPos = new THREE.Vector3(0, 0.45, 5.8);
    camera.position.copy(defaultCamPos);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableZoom = false;
    controls.enablePan = false;
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.06;
    controls.minPolarAngle = Math.PI * 0.25;
    controls.maxPolarAngle = Math.PI * 0.74;
    controls.rotateSpeed = 0.75;

    // 3-Point Studio Lighting Rig
    const hemiLight = new THREE.HemisphereLight(0xc7d2fe, 0x18181b, 0.85);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff7ed, 2.2);
    keyLight.position.set(4.5, 5.5, 4.5);
    if (!isSoftwareGl) {
      keyLight.castShadow = true;
      keyLight.shadow.mapSize.set(1024, 1024);
      keyLight.shadow.camera.near = 1;
      keyLight.shadow.camera.far = 16;
      keyLight.shadow.camera.left = -3;
      keyLight.shadow.camera.right = 3;
      keyLight.shadow.camera.top = 3;
      keyLight.shadow.camera.bottom = -3;
      keyLight.shadow.bias = -0.0005;
      keyLight.shadow.normalBias = 0.02;
    }
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x818cf8, 2.1);
    rimLight.position.set(-4.5, 2.2, -3.5);
    scene.add(rimLight);

    const disposables: Array<{ dispose: () => void }> = [envTexture];

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    const obsidianMat = new THREE.MeshStandardMaterial({
      color: 0x14141a,
      roughness: 0.28,
      metalness: 0.86,
      flatShading: true,
    });
    const titaniumMat = new THREE.MeshStandardMaterial({
      color: 0xa1a1aa,
      roughness: 0.22,
      metalness: 0.94,
    });
    const indigoCoreMat = new THREE.MeshPhysicalMaterial({
      color: 0x6366f1,
      emissive: 0x3730a3,
      emissiveIntensity: 0.8,
      roughness: 0.14,
      metalness: 0.25,
      clearcoat: 1.0,
      clearcoatRoughness: 0.1,
    });
    const edgeLineMat = new THREE.LineBasicMaterial({
      color: 0x818cf8,
      transparent: true,
      opacity: 0.45,
    });
    const tetherLineMat = new THREE.LineBasicMaterial({
      color: 0x6366f1,
      transparent: true,
      opacity: 0.4,
    });
    disposables.push(obsidianMat, titaniumMat, indigoCoreMat, edgeLineMat, tetherLineMat);

    // Core Shell (splits open gently on Explode to reveal Inner Nucleus)
    const coreGeo = new THREE.IcosahedronGeometry(0.74, 1);
    const coreMesh = new THREE.Mesh(coreGeo, obsidianMat);
    coreMesh.castShadow = !isSoftwareGl;
    coreMesh.receiveShadow = !isSoftwareGl;
    rootGroup.add(coreMesh);
    disposables.push(coreGeo);

    const cageGeo = new THREE.IcosahedronGeometry(0.9, 0);
    const cageEdges = new THREE.EdgesGeometry(cageGeo);
    const cageMesh = new THREE.LineSegments(cageEdges, edgeLineMat);
    rootGroup.add(cageMesh);
    disposables.push(cageGeo, cageEdges);

    // Inner Nucleus (clickable for CS Fundamentals)
    const nucleusGeo = new THREE.OctahedronGeometry(0.4, 0);
    const nucleusMesh = new THREE.Mesh(nucleusGeo, indigoCoreMat);
    nucleusMesh.layers.set(1);
    nucleusMesh.userData.pillarIndex = IMPACT_PILLARS.findIndex((p) => p.isCore);
    rootGroup.add(nucleusMesh);
    disposables.push(nucleusGeo);

    // Axial Collars
    const lathePoints = [
      new THREE.Vector2(0.18, 0),
      new THREE.Vector2(0.44, 0.03),
      new THREE.Vector2(0.4, 0.12),
      new THREE.Vector2(0.24, 0.15),
    ];
    const collarGeo = new THREE.LatheGeometry(lathePoints, 24);
    const topCollar = new THREE.Mesh(collarGeo, titaniumMat);
    topCollar.position.y = 0.84;
    const bottomCollar = new THREE.Mesh(collarGeo, titaniumMat);
    bottomCollar.rotation.x = Math.PI;
    bottomCollar.position.y = -0.84;
    rootGroup.add(topCollar, bottomCollar);
    disposables.push(collarGeo);

    // Orthogonal Gimbal Rings
    const ringGeoA = new THREE.TorusGeometry(1.32, 0.02, 16, 80);
    const ringMeshA = new THREE.Mesh(ringGeoA, titaniumMat);
    ringMeshA.rotation.x = Math.PI * 0.36;
    ringMeshA.rotation.y = Math.PI * 0.14;
    rootGroup.add(ringMeshA);

    const ringGeoB = new THREE.TorusGeometry(1.58, 0.015, 14, 96);
    const ringMeshB = new THREE.Mesh(ringGeoB, titaniumMat);
    ringMeshB.rotation.x = -Math.PI * 0.28;
    ringMeshB.rotation.z = Math.PI * 0.24;
    rootGroup.add(ringMeshB);
    disposables.push(ringGeoA, ringGeoB);

    // Instanced Calibration Markers
    const markerCount = 24;
    const markerGeo = new THREE.BoxGeometry(0.035, 0.035, 0.07);
    const markerInstanced = new THREE.InstancedMesh(markerGeo, indigoCoreMat, markerCount);
    const dummy = new THREE.Object3D();
    for (let i = 0; i < markerCount; i++) {
      const angle = (i / markerCount) * Math.PI * 2;
      dummy.position.set(Math.cos(angle) * 1.58, Math.sin(angle) * 1.58, 0);
      dummy.rotation.set(0, 0, angle);
      dummy.updateMatrix();
      markerInstanced.setMatrixAt(i, dummy.matrix);
    }
    markerInstanced.instanceMatrix.needsUpdate = true;
    markerInstanced.computeBoundingSphere();
    ringMeshB.add(markerInstanced);
    disposables.push(markerGeo);

    // 4 Satellite Proof Nodes
    const satBodyGeo = new THREE.OctahedronGeometry(0.2, 0);
    const satHaloGeo = new THREE.TorusGeometry(0.28, 0.012, 12, 36);
    const hitProxyGeo = new THREE.SphereGeometry(0.38, 12, 12);
    const hitProxyMat = new THREE.MeshBasicMaterial({ visible: false });
    disposables.push(satBodyGeo, satHaloGeo, hitProxyGeo, hitProxyMat);

    const satellites: Array<{
      pillar: ImpactPillar;
      pillarIndex: number;
      group: THREE.Group;
      bodyMat: THREE.MeshStandardMaterial;
      halo: THREE.Mesh;
      baseVec: THREE.Vector3;
      linePositions: Float32Array;
      lineGeo: THREE.BufferGeometry;
    }> = [];

    const hitTargets: THREE.Object3D[] = [nucleusMesh];

    SATELLITE_PILLARS.forEach((pillar) => {
      const pillarIndex = IMPACT_PILLARS.findIndex((p) => p.id === pillar.id);
      const group = new THREE.Group();
      const baseVec = new THREE.Vector3(...pillar.basePos);
      group.position.copy(baseVec);

      const bodyMat = new THREE.MeshStandardMaterial({
        color: pillar.color,
        emissive: pillar.color,
        emissiveIntensity: 0.3,
        roughness: 0.24,
        metalness: 0.65,
      });
      disposables.push(bodyMat);

      const body = new THREE.Mesh(satBodyGeo, bodyMat);
      body.castShadow = !isSoftwareGl;
      group.add(body);

      const halo = new THREE.Mesh(satHaloGeo, titaniumMat);
      halo.rotation.x = Math.PI * 0.4;
      group.add(halo);

      const hitProxy = new THREE.Mesh(hitProxyGeo, hitProxyMat);
      hitProxy.layers.set(1);
      hitProxy.userData.pillarIndex = pillarIndex;
      group.add(hitProxy);
      hitTargets.push(hitProxy);

      rootGroup.add(group);

      const linePositions = new Float32Array([0, 0, 0, baseVec.x, baseVec.y, baseVec.z]);
      const lineGeo = new THREE.BufferGeometry();
      lineGeo.setAttribute('position', new THREE.BufferAttribute(linePositions, 3));
      const line = new THREE.Line(lineGeo, tetherLineMat);
      rootGroup.add(line);
      disposables.push(lineGeo);

      satellites.push({
        pillar,
        pillarIndex,
        group,
        bodyMat,
        halo,
        baseVec,
        linePositions,
        lineGeo,
      });
    });

    // Contact Shadow Grounding
    const shadowTex = createContactShadowTexture();
    const shadowGeo = new THREE.PlaneGeometry(4.4, 4.4);
    const shadowMat = new THREE.MeshBasicMaterial({
      map: shadowTex,
      transparent: true,
      depthWrite: false,
      opacity: 0.72,
    });
    const shadowPlane = new THREE.Mesh(shadowGeo, shadowMat);
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.y = -1.78;
    scene.add(shadowPlane);
    disposables.push(shadowTex, shadowGeo, shadowMat);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Raycasting
    const raycaster = new THREE.Raycaster();
    raycaster.layers.set(1);
    let hoveredId: string | null = null;
    let lastRaycast = 0;

    const updatePointer = (event: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      _pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      _pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
    };

    const onPointerMove = (event: PointerEvent) => {
      const now = performance.now();
      if (now - lastRaycast < 45) return;
      lastRaycast = now;

      updatePointer(event);
      raycaster.setFromCamera(_pointer, camera);
      const hits = raycaster.intersectObjects(hitTargets, false);
      if (hits.length > 0) {
        const idx = hits[0].object.userData.pillarIndex as number;
        hoveredId = IMPACT_PILLARS[idx]?.id ?? null;
        renderer.domElement.style.cursor = 'pointer';
      } else {
        hoveredId = null;
        renderer.domElement.style.cursor = 'grab';
      }
    };

    const onPointerDown = (event: PointerEvent) => {
      updatePointer(event);
      raycaster.setFromCamera(_pointer, camera);
      const hits = raycaster.intersectObjects(hitTargets, false);
      if (hits.length > 0) {
        const idx = hits[0].object.userData.pillarIndex as number;
        if (typeof idx === 'number' && idx >= 0) {
          setSelectedIndex(idx);
        }
      }
    };

    renderer.domElement.style.cursor = 'grab';
    renderer.domElement.addEventListener('pointermove', onPointerMove);
    renderer.domElement.addEventListener('pointerdown', onPointerDown);

    let resettingCamera = false;
    resetCameraFnRef.current = () => {
      resettingCamera = true;
    };
    const onControlStart = () => {
      resettingCamera = false;
    };
    controls.addEventListener('start', onControlStart);

    const onContextLost = (e: Event) => {
      e.preventDefault();
      setWebglUnavailable(true);
    };
    const onContextRestored = () => {
      setWebglUnavailable(false);
    };
    renderer.domElement.addEventListener('webglcontextlost', onContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', onContextRestored);

    let viewportWidth = initWidth;
    let viewportHeight = initHeight;
    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        viewportWidth = Math.max(entry.contentRect.width, 280);
        viewportHeight = Math.max(entry.contentRect.height, 280);
        camera.aspect = viewportWidth / viewportHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(viewportWidth, viewportHeight);
      }
    });
    resizeObserver.observe(container);

    let frameId = 0;
    let disposed = false;
    const clock = new THREE.Clock();

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (typeof gl.fenceSync === 'function') {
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
      } else {
        frameId = window.setTimeout(cb, 80);
      }
    }

    const tick = () => {
      if (disposed) return;
      const delta = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.getElapsedTime();
      const isExploded = explodedRef.current;
      const currentSelectedId = selectedIdRef.current;

      if (resettingCamera) {
        camera.position.x = THREE.MathUtils.damp(camera.position.x, defaultCamPos.x, 6, delta);
        camera.position.y = THREE.MathUtils.damp(camera.position.y, defaultCamPos.y, 6, delta);
        camera.position.z = THREE.MathUtils.damp(camera.position.z, defaultCamPos.z, 6, delta);
        controls.target.x = THREE.MathUtils.damp(controls.target.x, 0, 6, delta);
        controls.target.y = THREE.MathUtils.damp(controls.target.y, 0, 6, delta);
        controls.target.z = THREE.MathUtils.damp(controls.target.z, 0, 6, delta);
        if (camera.position.distanceTo(defaultCamPos) < 0.02) {
          camera.position.copy(defaultCamPos);
          resettingCamera = false;
        }
      }

      if (!reducedMotion) {
        rootGroup.rotation.y += delta * 0.14;
        cageMesh.rotation.y -= delta * 0.22;
        cageMesh.rotation.x += delta * 0.1;
        nucleusMesh.rotation.y += delta * 0.5;
        ringMeshA.rotation.z += delta * 0.14;
        ringMeshB.rotation.y -= delta * 0.12;
      }

      // Explode separates outer shell & collars to expose inner CS Fundamentals nucleus
      const explodeFactor = isExploded ? 1.38 : 1.0;
      const collarTargetY = isExploded ? 1.34 : 0.84;
      topCollar.position.y = THREE.MathUtils.damp(topCollar.position.y, collarTargetY, 6, delta);
      bottomCollar.position.y = THREE.MathUtils.damp(
        bottomCollar.position.y,
        -collarTargetY,
        6,
        delta
      );

      const coreScale = isExploded ? 0.58 : 1.0;
      const nextCoreScale = THREE.MathUtils.damp(coreMesh.scale.x, coreScale, 6, delta);
      coreMesh.scale.setScalar(nextCoreScale);

      const cageScale = isExploded ? 1.18 : 1.0;
      const nextCageScale = THREE.MathUtils.damp(cageMesh.scale.x, cageScale, 6, delta);
      cageMesh.scale.setScalar(nextCageScale);

      const nucleusSelected = currentSelectedId === 'fundamentals' || hoveredId === 'fundamentals';
      const nextNucleusScale = THREE.MathUtils.damp(
        nucleusMesh.scale.x,
        isExploded || nucleusSelected ? 1.35 : 0.9,
        6,
        delta
      );
      nucleusMesh.scale.setScalar(nextNucleusScale);

      satellites.forEach((sat, idx) => {
        const hoverFloat = reducedMotion ? 0 : Math.sin(elapsed * 1.3 + idx * 1.5) * 0.05;
        _targetPos.copy(sat.baseVec).multiplyScalar(explodeFactor);
        _targetPos.y += hoverFloat;

        sat.group.position.x = THREE.MathUtils.damp(sat.group.position.x, _targetPos.x, 7, delta);
        sat.group.position.y = THREE.MathUtils.damp(sat.group.position.y, _targetPos.y, 7, delta);
        sat.group.position.z = THREE.MathUtils.damp(sat.group.position.z, _targetPos.z, 7, delta);

        const isFocused = hoveredId === sat.pillar.id || currentSelectedId === sat.pillar.id;
        const targetScale = isFocused ? 1.26 : 1.0;
        const nextScale = THREE.MathUtils.damp(sat.group.scale.x, targetScale, 8, delta);
        sat.group.scale.setScalar(nextScale);

        sat.bodyMat.emissiveIntensity = THREE.MathUtils.damp(
          sat.bodyMat.emissiveIntensity,
          isFocused ? 0.95 : 0.28,
          8,
          delta
        );

        if (!reducedMotion) {
          sat.halo.rotation.z += delta * 0.85;
        }

        sat.linePositions[3] = sat.group.position.x;
        sat.linePositions[4] = sat.group.position.y;
        sat.linePositions[5] = sat.group.position.z;
        sat.lineGeo.attributes.position.needsUpdate = true;
      });

      controls.update();
      renderer.render(scene, camera);

      // Project 3D satellite positions to DOM callout tags (zero React re-renders!)
      rootGroup.updateMatrixWorld();
      satellites.forEach((sat) => {
        const labelEl = labelRefs.current[sat.pillar.id];
        if (!labelEl) return;

        sat.group.getWorldPosition(_projVec);
        _projVec.project(camera);

        if (_projVec.z > 1) {
          labelEl.style.opacity = '0';
          labelEl.style.pointerEvents = 'none';
          return;
        }

        const x = ((_projVec.x + 1) / 2) * viewportWidth;
        const y = ((-_projVec.y + 1) / 2) * viewportHeight;

        const clampedX = Math.min(Math.max(x, 56), viewportWidth - 56);
        const clampedY = Math.min(Math.max(y, 24), viewportHeight - 24);

        labelEl.style.opacity = '1';
        labelEl.style.pointerEvents = 'auto';
        labelEl.style.transform = `translate3d(${clampedX.toFixed(1)}px, ${clampedY.toFixed(
          1
        )}px, 0) translate(-50%, -135%)`;
      });

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = window.requestAnimationFrame(tick);
      }
    };

    tick();

    return () => {
      disposed = true;
      window.cancelAnimationFrame(frameId);
      window.clearTimeout(frameId);
      resizeObserver.disconnect();
      controls.removeEventListener('start', onControlStart);
      controls.dispose();
      renderer.domElement.removeEventListener('pointermove', onPointerMove);
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', onContextRestored);
      disposables.forEach((d) => d.dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  const handlePrev = () => {
    setSelectedIndex((prev) => (prev - 1 + IMPACT_PILLARS.length) % IMPACT_PILLARS.length);
  };

  const handleNext = () => {
    setSelectedIndex((prev) => (prev + 1) % IMPACT_PILLARS.length);
  };

  return (
    <div className="relative flex h-full min-h-[440px] w-full flex-col overflow-hidden rounded-xl border border-zinc-800/90 bg-[#0b0b0e]">
      {/* Top Bar: Clear Purpose & Controls */}
      <div className="relative z-10 flex items-center justify-between gap-3 border-b border-zinc-900 px-4 py-3">
        <div>
          <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-indigo-300">
            Interactive Impact Explorer
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setExploded((prev) => !prev)}
            className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-md border px-2.5 py-1 text-[11px] font-medium transition-colors cursor-pointer ${
              exploded
                ? 'border-indigo-500/60 bg-indigo-500/15 text-indigo-200'
                : 'border-zinc-800 bg-[#101014] text-zinc-300 hover:border-zinc-700 hover:text-white'
            }`}
          >
            <Layers className="h-3 w-3" />
            <span>{exploded ? 'Collapse Core' : 'Reveal Layers'}</span>
          </button>

          <button
            type="button"
            onClick={() => resetCameraFnRef.current?.()}
            aria-label="Reset 3D camera"
            title="Reset View"
            className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-zinc-800 bg-[#101014] text-zinc-300 transition-colors hover:border-zinc-700 hover:text-white cursor-pointer"
          >
            <RotateCcw className="h-3 w-3" />
          </button>
        </div>
      </div>

      {/* 3D Viewport + Live Projected Node Labels */}
      <div className="relative flex-1 min-h-[270px] w-full">
        {webglUnavailable ? (
          <div className="flex h-full flex-col items-center justify-center gap-2 px-6 py-12 text-center">
            <div className="h-16 w-16 rounded-full border border-indigo-500/40 bg-indigo-500/10" />
            <p className="mt-2 text-sm font-medium text-zinc-200">{selectedPillar.metric}</p>
            <p className="text-xs text-zinc-400">Use Next/Prev below to browse key outcomes.</p>
          </div>
        ) : (
          <>
            <div ref={mountRef} className="absolute inset-0 h-full w-full" />

            {/* Projected 3D Callout Tags (solid surfaces, zero backdrop-blur over WebGL) */}
            <div className="pointer-events-none absolute inset-0 overflow-hidden">
              {SATELLITE_PILLARS.map((pillar) => {
                const idx = IMPACT_PILLARS.findIndex((p) => p.id === pillar.id);
                const isSelected = selectedPillar.id === pillar.id;
                return (
                  <button
                    key={pillar.id}
                    ref={(el) => {
                      labelRefs.current[pillar.id] = el;
                    }}
                    type="button"
                    onClick={() => setSelectedIndex(idx)}
                    style={{ opacity: 0 }}
                    className={`pointer-events-auto absolute top-0 left-0 whitespace-nowrap rounded-md border px-2 py-1 font-mono text-[10px] font-medium transition-colors cursor-pointer ${
                      isSelected
                        ? 'border-indigo-400 bg-[#17192b] text-indigo-100 shadow-lg'
                        : 'border-zinc-800 bg-[#0d0d11]/95 text-zinc-300 hover:border-indigo-500/50 hover:text-white'
                    }`}
                  >
                    {pillar.tag}
                  </button>
                );
              })}
            </div>
          </>
        )}
      </div>

      {/* Recruiter Insight Reveal Panel */}
      <div className="relative z-10 border-t border-zinc-800/90 bg-[#0d0d11] p-4">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-zinc-500 tabular-nums">
              0{selectedIndex + 1} / 0{IMPACT_PILLARS.length}
            </span>
            <span className="text-zinc-700" aria-hidden="true">
              ·
            </span>
            <span className="font-mono text-xs font-semibold text-indigo-300">
              {selectedPillar.metric}
            </span>
          </div>

          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous engineering highlight"
              className="inline-flex h-7 w-7 items-center justify-center rounded border border-zinc-800 bg-[#101014] text-zinc-300 transition-colors hover:border-zinc-700 hover:text-white cursor-pointer"
            >
              <ChevronLeft className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next engineering highlight"
              className="inline-flex h-7 w-7 items-center justify-center rounded border border-zinc-800 bg-[#101014] text-zinc-300 transition-colors hover:border-zinc-700 hover:text-white cursor-pointer"
            >
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        <h3 className="mt-2 text-sm font-semibold text-zinc-100">{selectedPillar.title}</h3>
        <p className="mt-1 text-xs leading-relaxed text-zinc-400">{selectedPillar.proof}</p>

        <div className="mt-3 flex items-center justify-between gap-3">
          <span className="font-mono text-[10.5px] text-zinc-500">
            {exploded
              ? 'Core exposed: CS fundamentals + production impact'
              : 'Click any 3D node or drag to inspect'}
          </span>

          <button
            type="button"
            onClick={() => onInspectSection(selectedPillar.targetId)}
            className="inline-flex items-center gap-1 whitespace-nowrap rounded-md bg-indigo-500/15 border border-indigo-500/40 px-3 py-1.5 text-xs font-medium text-indigo-200 transition-colors hover:bg-indigo-500/25 hover:text-white cursor-pointer"
          >
            <span>View Proof</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
