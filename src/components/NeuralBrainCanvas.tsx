import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

interface NeuralBrainCanvasProps {
  scrollProgress: number;
  reducedMotion: boolean;
}

const _vec3 = new THREE.Vector3();
const _dummy = new THREE.Object3D();

/**
 * Generates a crisp radial bloom sprite texture procedurally on an HTML5 Canvas
 * so synaptic nodes match the bright white-core + ice-blue halo glow of the references.
 */
function createGlowSpriteTexture(): THREE.CanvasTexture {
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const half = size / 2;
    const grad = ctx.createRadialGradient(half, half, 0, half, half, half);
    grad.addColorStop(0.0, 'rgba(255, 255, 255, 1.0)');
    grad.addColorStop(0.16, 'rgba(234, 243, 248, 0.95)');
    grad.addColorStop(0.36, 'rgba(99, 179, 223, 0.55)');
    grad.addColorStop(0.68, 'rgba(52, 125, 165, 0.14)');
    grad.addColorStop(1.0, 'rgba(10, 23, 36, 0.0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Computes the iconic anatomical lateral brain silhouette (Z = front-to-back, Y = up-to-down)
 * with distinct frontal lobe, parietal crown, occipital pole, Sylvian/temporal notch,
 * and temporal lobe overhang.
 * Parameter t in [0, 1] traverses the outer perimeter clockwise from frontal pole.
 */
function sampleCerebrumContour(t: number): [number, number] {
  // Ordered anatomical control points in lateral profile (Z positive = frontal/left in view, Z negative = occipital/right)
  const pts: [number, number][] = [
    [1.36, -0.02],  // Frontal pole
    [1.30, 0.34],   // Inferior frontal convexity
    [1.06, 0.66],   // Superior frontal gyrus
    [0.64, 0.88],   // Precentral crown
    [0.12, 0.98],   // Parietal apex
    [-0.45, 0.94],  // Posterior parietal
    [-0.96, 0.74],  // Parieto-occipital curve
    [-1.32, 0.38],  // Superior occipital
    [-1.42, 0.02],  // Occipital pole
    [-1.24, -0.22], // Inferior occipital
    [-0.82, -0.26], // Pre-occipital notch (above cerebellum)
    [-0.36, -0.34], // Posterior temporal junction
    [-0.02, -0.52], // Inferior temporal lobe
    [0.34, -0.54],  // Anterior temporal convexity
    [0.64, -0.38],  // Temporal pole
    [0.52, -0.18],  // Sylvian / orbital indentation
    [0.92, -0.24],  // Orbital frontal base
    [1.24, -0.18],  // Frontomarginal base
  ];

  const n = pts.length;
  const scaled = ((t % 1) + 1) % 1 * n;
  const i0 = Math.floor(scaled);
  const frac = scaled - i0;

  const p0 = pts[(i0 - 1 + n) % n];
  const p1 = pts[i0 % n];
  const p2 = pts[(i0 + 1) % n];
  const p3 = pts[(i0 + 2) % n];

  // Catmull-Rom interpolation for smooth organic silhouette
  const f2 = frac * frac;
  const f3 = f2 * frac;
  const z =
    0.5 *
    (2 * p1[0] +
      (-p0[0] + p2[0]) * frac +
      (2 * p0[0] - 5 * p1[0] + 4 * p2[0] - p3[0]) * f2 +
      (-p0[0] + 3 * p1[0] - 3 * p2[0] + p3[0]) * f3);
  const y =
    0.5 *
    (2 * p1[1] +
      (-p0[1] + p2[1]) * frac +
      (2 * p0[1] - 5 * p1[1] + 4 * p2[1] - p3[1]) * f2 +
      (-p0[1] + 3 * p1[1] - 3 * p2[1] + p3[1]) * f3);

  return [z, y];
}

/**
 * Builds an authentic, low-poly triangulated 3D cerebral hemisphere
 * by lofting concentric anatomical rings from the outer silhouette toward the lateral convexity.
 */
function buildTriangulatedCerebrumHemisphere(side: -1 | 1): {
  geometry: THREE.BufferGeometry;
  vertices: THREE.Vector3[];
} {
  const perimeterSteps = 34;
  const rings = 5; // 0 = medial rim near fissure, 4 = outer lateral peak
  const vertices: THREE.Vector3[] = [];
  const indices: number[] = [];

  // Medial center anchor inside hemisphere
  const centerZ = 0.04;
  const centerY = 0.14;

  // Deterministic pseudo-random jitter for organic constellation triangulation
  const jitter = (seed: number, amp: number) =>
    Math.sin(seed * 12.9898 + 78.233) * amp;

  for (let r = 0; r < rings; r++) {
    const ringT = r / (rings - 1); // 0 -> outer rim, 1 -> lateral dome
    const radialScale = 1 - ringT * 0.62;
    const domeHeight = Math.sin(ringT * Math.PI * 0.52) * 0.72;

    for (let s = 0; s < perimeterSteps; s++) {
      const u = s / perimeterSteps;
      const [cz, cy] = sampleCerebrumContour(u);

      const jSeed = (r + 1) * 100 + s + (side > 0 ? 500 : 0);
      const jz = jitter(jSeed, r === 0 ? 0.018 : 0.042);
      const jy = jitter(jSeed + 17, r === 0 ? 0.018 : 0.042);

      const z = centerZ + (cz - centerZ) * radialScale + jz;
      const y = centerY + (cy - centerY) * radialScale + jy;

      // Temporal & parietal lateral breadth modulation
      const temporalWidth =
        Math.exp(-Math.pow(z - 0.05, 2) * 1.4) *
        Math.exp(-Math.pow(y + 0.12, 2) * 2.5) *
        0.16;
      const xBase = 0.055 + domeHeight * (0.78 + temporalWidth);
      const x = side * (xBase + jitter(jSeed + 31, 0.025));

      vertices.push(new THREE.Vector3(x, y, z));
    }
  }

  // Lateral apex vertex
  const apexIndex = vertices.length;
  vertices.push(new THREE.Vector3(side * 0.84, 0.18, 0.02));

  // Stitch outer rings with triangles
  for (let r = 0; r < rings - 1; r++) {
    for (let s = 0; s < perimeterSteps; s++) {
      const nextS = (s + 1) % perimeterSteps;
      const a = r * perimeterSteps + s;
      const b = r * perimeterSteps + nextS;
      const c = (r + 1) * perimeterSteps + s;
      const d = (r + 1) * perimeterSteps + nextS;

      if (side === 1) {
        indices.push(a, c, b);
        indices.push(b, c, d);
      } else {
        indices.push(a, b, c);
        indices.push(b, d, c);
      }
    }
  }

  // Stitch top ring to lateral apex
  const lastRingOffset = (rings - 1) * perimeterSteps;
  for (let s = 0; s < perimeterSteps; s++) {
    const nextS = (s + 1) % perimeterSteps;
    const a = lastRingOffset + s;
    const b = lastRingOffset + nextS;
    if (side === 1) {
      indices.push(a, apexIndex, b);
    } else {
      indices.push(a, b, apexIndex);
    }
  }

  // Medial inner wall connecting ring 0 to medial hub so hemisphere is a closed 3D volume
  const medialHubIndex = vertices.length;
  vertices.push(new THREE.Vector3(side * 0.045, 0.12, 0.0));
  for (let s = 0; s < perimeterSteps; s++) {
    const nextS = (s + 1) % perimeterSteps;
    if (side === 1) {
      indices.push(s, nextS, medialHubIndex);
    } else {
      indices.push(s, medialHubIndex, nextS);
    }
  }

  const posArray = new Float32Array(vertices.length * 3);
  vertices.forEach((v, i) => {
    posArray[i * 3] = v.x;
    posArray[i * 3 + 1] = v.y;
    posArray[i * 3 + 2] = v.z;
  });

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();

  return { geometry, vertices };
}

/**
 * Builds low-poly Cerebellum geometry tucked neatly under the occipital lobe.
 */
function buildTriangulatedCerebellum(): {
  geometry: THREE.BufferGeometry;
  vertices: THREE.Vector3[];
} {
  const geo = new THREE.IcosahedronGeometry(0.42, 1);
  const pos = geo.attributes.position;
  const vertices: THREE.Vector3[] = [];

  for (let i = 0; i < pos.count; i++) {
    let x = pos.getX(i) * 1.18;
    let y = pos.getY(i) * 0.72;
    let z = pos.getZ(i) * 0.96;

    // Subtle organic jitter for faceted polygonal look
    x += Math.sin(i * 4.1) * 0.025;
    y += Math.cos(i * 3.7) * 0.022;
    z += Math.sin(i * 5.3) * 0.025;

    // Position right beneath occipital lobe
    y -= 0.56;
    z -= 0.66;

    pos.setXYZ(i, x, y, z);
    vertices.push(new THREE.Vector3(x, y, z));
  }
  geo.computeVertexNormals();
  return { geometry: geo, vertices };
}

/**
 * Builds low-poly tapered Brainstem (pons + medulla) descending cleanly from the base.
 */
function buildTriangulatedBrainstem(): {
  geometry: THREE.BufferGeometry;
  vertices: THREE.Vector3[];
} {
  const stemCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, -0.26, -0.14),
    new THREE.Vector3(0, -0.58, -0.26),
    new THREE.Vector3(0, -0.94, -0.38),
    new THREE.Vector3(0, -1.26, -0.46),
  ]);
  const geo = new THREE.TubeGeometry(stemCurve, 6, 0.14, 7, false);
  const pos = geo.attributes.position;
  const vertices: THREE.Vector3[] = [];

  for (let i = 0; i < pos.count; i++) {
    let x = pos.getX(i);
    const y = pos.getY(i);
    let z = pos.getZ(i);

    // Taper smoothly toward spinal transition
    const t = THREE.MathUtils.clamp((-y - 0.26) / 1.0, 0, 1);
    const taper = 1.12 - t * 0.58;
    const centerZ = -0.14 - t * 0.32;
    x *= taper;
    z = centerZ + (z - centerZ) * taper;

    pos.setXYZ(i, x, y, z);
    vertices.push(new THREE.Vector3(x, y, z));
  }
  geo.computeVertexNormals();
  return { geometry: geo, vertices };
}

export const NeuralBrainCanvas: React.FC<NeuralBrainCanvasProps> = ({
  scrollProgress,
  reducedMotion,
}) => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const scrollRef = useRef(scrollProgress);
  const [webglUnavailable, setWebglUnavailable] = useState(false);
  const [preferStatic, setPreferStatic] = useState(false);

  useEffect(() => {
    scrollRef.current = scrollProgress;
  }, [scrollProgress]);

  useEffect(() => {
    if (reducedMotion || preferStatic) return;
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = (() => {
      const probe = document.createElement('canvas').getContext('webgl2');
      if (!probe) return true;
      const ext = probe.getExtension('WEBGL_debug_renderer_info');
      const param = ext ? ext.UNMASKED_RENDERER_WEBGL : probe.RENDERER;
      const gpu = String(probe.getParameter(param));
      probe.getExtension('WEBGL_lose_context')?.loseContext();
      return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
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
    renderer.toneMappingExposure = 1.18;
    renderer.setPixelRatio(
      isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2)
    );
    renderer.setSize(container.clientWidth, container.clientHeight);
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      setWebglUnavailable(true);
    };
    const handleContextRestored = () => {
      setWebglUnavailable(false);
    };
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost);
    renderer.domElement.addEventListener(
      'webglcontextrestored',
      handleContextRestored
    );

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x0a1724, 0.065);

    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTexture = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTexture;
    pmrem.dispose();

    const camera = new THREE.PerspectiveCamera(
      38,
      container.clientWidth / Math.max(container.clientHeight, 1),
      0.1,
      50
    );
    camera.position.set(0, -0.05, 4.65);

    // Three-point studio lighting to catch polygonal facets
    const hemi = new THREE.HemisphereLight(0x93d1f4, 0x0a1724, 1.05);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xeaf3f8, 1.85);
    keyLight.position.set(3.2, 4.0, 3.6);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x63b3df, 2.4);
    rimLight.position.set(-3.4, 1.2, -2.8);
    scene.add(rimLight);

    const brainGroup = new THREE.Group();
    // Classic 3/4 lateral profile orientation where frontal, temporal, cerebellum & brainstem read clearly
    brainGroup.rotation.y = -Math.PI * 0.44;
    brainGroup.position.set(0, 0.1, 0);
    scene.add(brainGroup);

    // Build anatomical low-poly components
    const leftHemi = buildTriangulatedCerebrumHemisphere(-1);
    const rightHemi = buildTriangulatedCerebrumHemisphere(1);
    const cerebellum = buildTriangulatedCerebellum();
    const brainstem = buildTriangulatedBrainstem();

    // 1. Translucent polygonal optical-glass facets (matches Images 2 & 3)
    const facetMaterial = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(0x1f628a),
      emissive: new THREE.Color(0x0d2b40),
      emissiveIntensity: 0.45,
      roughness: 0.24,
      metalness: 0.12,
      clearcoat: 1.0,
      clearcoatRoughness: 0.15,
      flatShading: true,
      transparent: true,
      opacity: 0.24,
      side: THREE.DoubleSide,
      depthWrite: false,
    });

    const leftMesh = new THREE.Mesh(leftHemi.geometry, facetMaterial);
    const rightMesh = new THREE.Mesh(rightHemi.geometry, facetMaterial);
    const cerebMesh = new THREE.Mesh(cerebellum.geometry, facetMaterial);
    const stemMesh = new THREE.Mesh(brainstem.geometry, facetMaterial);
    brainGroup.add(leftMesh, rightMesh, cerebMesh, stemMesh);

    // 2. Crisp glowing neural wireframe edges (matches Images 1, 2 & 3)
    const wireMat = new THREE.LineBasicMaterial({
      color: 0x7bc6ed,
      transparent: true,
      opacity: 0.58,
      depthWrite: false,
    });
    const leftWireGeo = new THREE.WireframeGeometry(leftHemi.geometry);
    const rightWireGeo = new THREE.WireframeGeometry(rightHemi.geometry);
    const cerebWireGeo = new THREE.WireframeGeometry(cerebellum.geometry);
    const stemWireGeo = new THREE.WireframeGeometry(brainstem.geometry);

    brainGroup.add(
      new THREE.LineSegments(leftWireGeo, wireMat),
      new THREE.LineSegments(rightWireGeo, wireMat),
      new THREE.LineSegments(cerebWireGeo, wireMat),
      new THREE.LineSegments(stemWireGeo, wireMat)
    );

    // 3. Internal sulcal fissures / dendritic branching silhouettes (matches Images 2 & 3)
    const sulciCurves = [
      // Sylvian fissure curve (right & left)
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(0.54, -0.18, 0.56),
        new THREE.Vector3(0.62, -0.02, 0.12),
        new THREE.Vector3(0.56, 0.18, -0.34),
      ]),
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(-0.54, -0.18, 0.56),
        new THREE.Vector3(-0.62, -0.02, 0.12),
        new THREE.Vector3(-0.56, 0.18, -0.34),
      ]),
      // Central sulcus branch
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(0.28, 0.72, 0.08),
        new THREE.Vector3(0.48, 0.44, 0.02),
        new THREE.Vector3(0.58, 0.16, 0.1),
      ]),
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(-0.28, 0.72, 0.08),
        new THREE.Vector3(-0.48, 0.44, 0.02),
        new THREE.Vector3(-0.58, 0.16, 0.1),
      ]),
      // Frontal dendritic fissure
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(0.42, 0.22, 0.76),
        new THREE.Vector3(0.52, 0.36, 0.44),
        new THREE.Vector3(0.36, 0.58, 0.46),
      ]),
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(-0.42, 0.22, 0.76),
        new THREE.Vector3(-0.52, 0.36, 0.44),
        new THREE.Vector3(-0.36, 0.58, 0.46),
      ]),
    ];

    const sulciMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.36,
      depthWrite: false,
    });
    const sulciGeometries: THREE.TubeGeometry[] = [];
    sulciCurves.forEach((curve) => {
      const sGeo = new THREE.TubeGeometry(curve, 18, 0.016, 6, false);
      sulciGeometries.push(sGeo);
      brainGroup.add(new THREE.Mesh(sGeo, sulciMat));
    });

    // 4. Internal Synaptic Constellation Web connecting volume vertices (matches Images 1 & 2)
    const allNodes: THREE.Vector3[] = [
      ...leftHemi.vertices,
      ...rightHemi.vertices,
      ...cerebellum.vertices,
      ...brainstem.vertices,
    ];

    const webPositions: number[] = [];
    const internalTracts: THREE.CatmullRomCurve3[] = [];
    // Sample subset of nodes for crisp non-muddy interior connections
    const sampleStep = 3;
    for (let i = 0; i < allNodes.length; i += sampleStep) {
      const a = allNodes[i];
      let links = 0;
      for (let j = i + sampleStep; j < allNodes.length; j += sampleStep) {
        const b = allNodes[j];
        const d = a.distanceTo(b);
        if (d > 0.28 && d < 0.72) {
          webPositions.push(a.x, a.y, a.z, b.x, b.y, b.z);
          if (internalTracts.length < 28 && (i + j) % 5 === 0) {
            internalTracts.push(new THREE.CatmullRomCurve3([a.clone(), b.clone()]));
          }
          links++;
          if (links >= 2) break;
        }
      }
    }

    const webGeo = new THREE.BufferGeometry();
    webGeo.setAttribute(
      'position',
      new THREE.Float32BufferAttribute(webPositions, 3)
    );
    const webMat = new THREE.LineBasicMaterial({
      color: 0xbfe7fb,
      transparent: true,
      opacity: 0.22,
      depthWrite: false,
    });
    brainGroup.add(new THREE.LineSegments(webGeo, webMat));

    // 5. Luminous Glowing Synaptic Nodes (White cores + ice-blue radial halos)
    const glowSprite = createGlowSpriteTexture();
    const nodePositions: number[] = [];
    const majorHubPositions: number[] = [];

    allNodes.forEach((v, idx) => {
      if (idx % 2 === 0) {
        nodePositions.push(v.x, v.y, v.z);
      }
      if (idx % 9 === 0) {
        majorHubPositions.push(v.x, v.y, v.z);
      }
    });

    const smallNodesGeo = new THREE.BufferGeometry();
    smallNodesGeo.setAttribute(
      'position',
      new THREE.Float32BufferAttribute(nodePositions, 3)
    );
    const smallNodesMat = new THREE.PointsMaterial({
      map: glowSprite,
      color: 0xeaf3f8,
      size: 0.11,
      transparent: true,
      opacity: 0.88,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      sizeAttenuation: true,
    });
    brainGroup.add(new THREE.Points(smallNodesGeo, smallNodesMat));

    const majorNodesGeo = new THREE.BufferGeometry();
    majorNodesGeo.setAttribute(
      'position',
      new THREE.Float32BufferAttribute(majorHubPositions, 3)
    );
    const majorNodesMat = new THREE.PointsMaterial({
      map: glowSprite,
      color: 0xffffff,
      size: 0.22,
      transparent: true,
      opacity: 0.96,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      sizeAttenuation: true,
    });
    brainGroup.add(new THREE.Points(majorNodesGeo, majorNodesMat));

    // 6. Animated Synaptic Impulse Sparks traveling along neural lines
    const impulseCount = Math.max(internalTracts.length * 2, 16);
    const impulseGeo = new THREE.SphereGeometry(0.016, 8, 8);
    const impulseMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.95,
    });
    const impulseMesh = new THREE.InstancedMesh(
      impulseGeo,
      impulseMat,
      impulseCount
    );
    impulseMesh.frustumCulled = false;
    brainGroup.add(impulseMesh);

    const impulseSeeds = Array.from({ length: impulseCount }, (_, i) => ({
      tractIdx: i % Math.max(internalTracts.length, 1),
      phase: (i / impulseCount) + (i % 3) * 0.31,
      speed: 0.25 + (i % 4) * 0.06,
    }));

    // 7. Ambient Floating Neural Dust Particles in background (matches all 3 images)
    const dustCount = 180;
    const dustPositions = new Float32Array(dustCount * 3);
    for (let i = 0; i < dustCount; i++) {
      const r = 1.65 + Math.random() * 2.1;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      dustPositions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      dustPositions[i * 3 + 1] = r * Math.cos(phi) * 0.85;
      dustPositions[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
    }
    const dustGeo = new THREE.BufferGeometry();
    dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPositions, 3));
    const dustMat = new THREE.PointsMaterial({
      map: glowSprite,
      color: 0x63b3df,
      size: 0.065,
      transparent: true,
      opacity: 0.65,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      sizeAttenuation: true,
    });
    const dustPoints = new THREE.Points(dustGeo, dustMat);
    scene.add(dustPoints);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Pointer parallax & drag-to-inspect while keeping the iconic lateral brain silhouette clear
    const pointerTarget = { x: 0, y: 0 };
    const pointerCurrent = { x: 0, y: 0 };
    let dragYawOffset = 0;
    let isDragging = false;
    let lastDragX = 0;

    const handlePointerDown = (e: PointerEvent) => {
      isDragging = true;
      lastDragX = e.clientX;
    };
    const handlePointerUp = () => {
      isDragging = false;
    };
    const handlePointerMove = (e: PointerEvent) => {
      if (isDragging) {
        const dx = e.clientX - lastDragX;
        lastDragX = e.clientX;
        dragYawOffset += dx * 0.008;
      }
      const rect = container.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
      pointerTarget.x = Math.max(-1, Math.min(1, nx)) * 0.24;
      pointerTarget.y = Math.max(-1, Math.min(1, ny)) * 0.14;
    };

    const domEl = renderer.domElement;
    domEl.addEventListener('pointerdown', handlePointerDown);
    window.addEventListener('pointerup', handlePointerUp);
    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = Math.max(container.clientHeight, 1);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    let isInView = true;
    const observer = new IntersectionObserver(
      ([entry]) => {
        isInView = entry.isIntersecting;
      },
      { threshold: 0.02 }
    );
    observer.observe(container);

    const clock = new THREE.Clock();
    let frameId = 0;
    let disposed = false;

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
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

    const baseLateralYaw = -Math.PI * 0.44;
    const tick = () => {
      if (disposed) return;
      const dt = Math.min(clock.getDelta(), 0.1);
      const elapsed = clock.getElapsedTime();

      if (isInView) {
        pointerCurrent.x = THREE.MathUtils.damp(
          pointerCurrent.x,
          pointerTarget.x,
          4.5,
          dt
        );
        pointerCurrent.y = THREE.MathUtils.damp(
          pointerCurrent.y,
          pointerTarget.y,
          4.5,
          dt
        );

        // Return drag gently toward iconic lateral 3/4 view when released
        if (!isDragging) {
          dragYawOffset = THREE.MathUtils.damp(dragYawOffset, 0, 1.4, dt);
        }

        const s = scrollRef.current;
        const targetZ = 4.75 - s * 0.9;
        camera.position.z = THREE.MathUtils.damp(
          camera.position.z,
          targetZ,
          5,
          dt
        );

        // Graceful 3D oscillation around the unmistakable lateral brain silhouette
        const gentleSweep = Math.sin(elapsed * 0.35) * 0.28;
        brainGroup.rotation.y =
          baseLateralYaw + gentleSweep + pointerCurrent.x + dragYawOffset + s * 0.22;
        brainGroup.rotation.x = 0.06 + pointerCurrent.y;
        brainGroup.position.y = 0.1 + Math.sin(elapsed * 0.7) * 0.03;

        // Subtle pulse on synaptic node glow
        majorNodesMat.size = 0.21 + Math.sin(elapsed * 2.1) * 0.025;
        dustPoints.rotation.y = elapsed * 0.035;

        if (internalTracts.length > 0) {
          for (let i = 0; i < impulseCount; i++) {
            const seed = impulseSeeds[i];
            const u = (elapsed * seed.speed + seed.phase) % 1;
            internalTracts[seed.tractIdx].getPointAt(u, _vec3);
            const scale = 0.55 + Math.sin(u * Math.PI) * 0.85;
            _dummy.position.copy(_vec3);
            _dummy.scale.setScalar(scale);
            _dummy.updateMatrix();
            impulseMesh.setMatrixAt(i, _dummy.matrix);
          }
          impulseMesh.instanceMatrix.needsUpdate = true;
        }

        renderer.render(scene, camera);
      }

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    };

    if (isSoftwareGl) {
      renderer.render(scene, camera);
      afterDraw(tick);
    } else {
      frameId = requestAnimationFrame(tick);
    }

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      observer.disconnect();
      domEl.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('pointerup', handlePointerUp);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('resize', handleResize);
      domEl.removeEventListener('webglcontextlost', handleContextLost);
      domEl.removeEventListener('webglcontextrestored', handleContextRestored);

      leftHemi.geometry.dispose();
      rightHemi.geometry.dispose();
      cerebellum.geometry.dispose();
      brainstem.geometry.dispose();
      leftWireGeo.dispose();
      rightWireGeo.dispose();
      cerebWireGeo.dispose();
      stemWireGeo.dispose();
      sulciGeometries.forEach((g) => g.dispose());
      webGeo.dispose();
      smallNodesGeo.dispose();
      majorNodesGeo.dispose();
      impulseGeo.dispose();
      dustGeo.dispose();

      facetMaterial.dispose();
      wireMat.dispose();
      sulciMat.dispose();
      webMat.dispose();
      smallNodesMat.dispose();
      majorNodesMat.dispose();
      impulseMat.dispose();
      dustMat.dispose();
      glowSprite.dispose();
      envTexture.dispose();
      renderer.dispose();
    };
  }, [reducedMotion, preferStatic]);

  const showStaticFallback = reducedMotion || webglUnavailable || preferStatic;

  return (
    <div className="relative h-full w-full min-h-[380px] lg:min-h-[540px] flex items-center justify-center">
      {showStaticFallback ? (
        <div className="relative w-full max-w-[540px] aspect-[5/4] overflow-hidden rounded-3xl border border-white/10 bg-[#0A1724] flex items-center justify-center p-6">
          <StaticPolygonalBrainSvg />
        </div>
      ) : (
        <div
          ref={mountRef}
          aria-label="Representação tridimensional interativa do cérebro humano em malha neural luminosa"
          className="h-full w-full min-h-[380px] lg:min-h-[540px] cursor-grab active:cursor-grabbing"
        />
      )}

      <div className="absolute bottom-3 left-0 right-0 flex items-center justify-between px-4 text-xs text-[#C5CFD8]/75 pointer-events-auto">
        <span>Ilustração conceitual · Arraste para girar</span>
        {!reducedMotion && !webglUnavailable && (
          <button
            type="button"
            onClick={() => setPreferStatic((prev) => !prev)}
            className="text-xs text-[#C5CFD8]/80 underline decoration-[#63B3DF]/40 underline-offset-4 hover:text-white transition-colors focus-visible:outline-2 focus-visible:outline-[#63B3DF] rounded px-1 py-0.5 whitespace-nowrap"
          >
            {preferStatic ? 'Ativar visualização 3D' : 'Alternar para imagem estática'}
          </button>
        )}
      </div>
    </div>
  );
};

/**
 * Clean polygonal neural brain SVG fallback matching the 3 reference images
 * for reduced-motion users and non-WebGL environments.
 */
export const StaticPolygonalBrainSvg: React.FC = () => (
  <svg
    viewBox="0 0 480 390"
    role="img"
    aria-label="Ilustração conceitual de um cérebro humano formado por malha neural e sinapses luminosas"
    className="h-full w-full"
  >
    <defs>
      <radialGradient id="nodeGlow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#FFFFFF" stopOpacity="1" />
        <stop offset="35%" stopColor="#93D1F4" stopOpacity="0.7" />
        <stop offset="100%" stopColor="#347DA5" stopOpacity="0" />
      </radialGradient>
      <linearGradient id="facetFill" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#63B3DF" stopOpacity="0.22" />
        <stop offset="100%" stopColor="#102231" stopOpacity="0.1" />
      </linearGradient>
    </defs>

    {/* Outer brain anatomical wireframe & translucent polygonal facets */}
    <g stroke="#63B3DF" strokeWidth="1.1" strokeOpacity="0.65" fill="url(#facetFill)">
      {/* Cerebrum polygons */}
      <polygon points="78,175 112,115 162,138" />
      <polygon points="112,115 182,78 162,138" />
      <polygon points="182,78 262,64 236,125 162,138" />
      <polygon points="262,64 342,84 304,138 236,125" />
      <polygon points="342,84 398,136 346,168 304,138" />
      <polygon points="398,136 406,198 346,168" />
      <polygon points="406,198 372,248 318,225 346,168" />
      <polygon points="78,175 162,138 148,205 92,226" />
      <polygon points="162,138 236,125 224,192 148,205" />
      <polygon points="236,125 304,138 286,204 224,192" />
      <polygon points="304,138 346,168 318,225 286,204" />
      {/* Temporal lobe */}
      <polygon points="148,205 224,192 246,246 178,256" />
      <polygon points="224,192 286,204 318,225 246,246" />
      {/* Cerebellum */}
      <polygon points="286,250 356,248 368,288 314,302" />
      <polygon points="286,250 314,302 268,284" />
      {/* Brainstem */}
      <polygon points="238,252 276,252 288,314 256,314" />
      <polygon points="256,314 288,314 306,356 278,358" />
    </g>

    {/* Glowing synaptic nodes */}
    {[
      [78, 175, 11],
      [112, 115, 13],
      [182, 78, 14],
      [262, 64, 14],
      [342, 84, 12],
      [398, 136, 12],
      [406, 198, 13],
      [162, 138, 16],
      [236, 125, 15],
      [304, 138, 13],
      [346, 168, 14],
      [148, 205, 14],
      [224, 192, 17],
      [286, 204, 15],
      [318, 225, 13],
      [178, 256, 12],
      [246, 246, 15],
      [356, 248, 12],
      [314, 302, 12],
      [278, 358, 11],
    ].map(([cx, cy, r], i) => (
      <g key={i}>
        <circle cx={cx} cy={cy} r={r} fill="url(#nodeGlow)" />
        <circle cx={cx} cy={cy} r={2.2} fill="#FFFFFF" />
      </g>
    ))}
  </svg>
);
