"use client";

import React, { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { OrbitControls, Sky } from "@react-three/drei";
import * as THREE from "three";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import { CITY_WAYPOINTS, CityWaypoint } from "@/data/ai-city/world-manifest";

export interface MoveInput {
  forward: boolean;
  backward: boolean;
  left: boolean;
  right: boolean;
}

interface DpAiCitySceneProps {
  activeWaypoint: CityWaypoint;
  onSelectWaypoint: (wp: CityWaypoint) => void;
  moveInputRef: React.MutableRefObject<MoveInput>;
  onSceneReady?: () => void;
}

function mulberry32(seed: number) {
  return function () {
    let t = (seed += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function getTerrainHeight(x: number, z: number): number {
  const distCenter = Math.hypot(x, z + 4);
  const onCauseway = Math.abs(x) < 5.5 && z > 4 && z < 56;
  const lakeDist = Math.hypot(x + 12, z - 22);
  const lake2Dist = Math.hypot(x - 16, z - 26);

  let h =
    Math.sin(x * 0.045) * Math.cos(z * 0.045) * 1.15 +
    Math.sin(x * 0.11 + z * 0.08) * 0.35;

  const campusBlend = THREE.MathUtils.smoothstep(distCenter, 16, 36);
  h = THREE.MathUtils.lerp(0.25, h, campusBlend);

  if (onCauseway) h = Math.max(h, 0.28);

  if (lakeDist < 28) {
    h -= (1 - THREE.MathUtils.smoothstep(lakeDist, 8, 28)) * 2.5;
  }
  if (lake2Dist < 21) {
    h -= (1 - THREE.MathUtils.smoothstep(lake2Dist, 6, 21)) * 2.1;
  }

  const outer = THREE.MathUtils.smoothstep(Math.hypot(x, z), 55, 118);
  h += outer * 4.2;
  return h;
}

interface CachedTextures {
  stoneTex: THREE.CanvasTexture;
  woodTex: THREE.CanvasTexture;
  waterNormal: THREE.CanvasTexture;
  signTex: THREE.CanvasTexture;
}

let cachedTextures: CachedTextures | null = null;

/** Module-cached procedural PBR textures (fast setup, zero external CDN, preserved across 2D/3D toggles). */
function getArchitecturalTextures(): CachedTextures {
  if (cachedTextures) return cachedTextures;

  const rand = mulberry32(9917);

  // 1. Honed Travertine / Granite Stone (256x256, tiled 8x8)
  const stoneCanvas = document.createElement("canvas");
  stoneCanvas.width = 256;
  stoneCanvas.height = 256;
  const sCtx = stoneCanvas.getContext("2d");
  if (sCtx) {
    sCtx.fillStyle = "#b5aca0";
    sCtx.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 1200; i++) {
      const x = rand() * 256;
      const y = rand() * 256;
      const v = 160 + Math.floor(rand() * 35);
      sCtx.fillStyle = `rgba(${v},${v - 6},${v - 14},0.22)`;
      sCtx.fillRect(x, y, 2 + rand() * 4, 1 + rand() * 2);
    }
    sCtx.strokeStyle = "rgba(85,78,68,0.22)";
    sCtx.lineWidth = 1.5;
    for (let g = 0; g <= 256; g += 64) {
      sCtx.beginPath();
      sCtx.moveTo(0, g);
      sCtx.lineTo(256, g);
      sCtx.stroke();
      sCtx.beginPath();
      sCtx.moveTo(g, 0);
      sCtx.lineTo(g, 256);
      sCtx.stroke();
    }
  }
  const stoneTex = new THREE.CanvasTexture(stoneCanvas);
  stoneTex.wrapS = stoneTex.wrapT = THREE.RepeatWrapping;
  stoneTex.repeat.set(8, 8);
  stoneTex.colorSpace = THREE.SRGBColorSpace;

  // 2. Warm Teak Timber (256x256)
  const woodCanvas = document.createElement("canvas");
  woodCanvas.width = 256;
  woodCanvas.height = 256;
  const wCtx = woodCanvas.getContext("2d");
  if (wCtx) {
    wCtx.fillStyle = "#7c5132";
    wCtx.fillRect(0, 0, 256, 256);
    for (let y = 0; y < 256; y += 2) {
      const shade = Math.sin(y * 0.22) * 14 + (rand() - 0.5) * 12;
      wCtx.fillStyle = `rgb(${Math.round(124 + shade)},${Math.round(81 + shade * 0.65)},${Math.round(50 + shade * 0.4)})`;
      wCtx.fillRect(0, y, 256, 2);
    }
    wCtx.strokeStyle = "rgba(38,22,12,0.35)";
    wCtx.lineWidth = 1.5;
    for (let p = 0; p <= 256; p += 32) {
      wCtx.beginPath();
      wCtx.moveTo(0, p);
      wCtx.lineTo(256, p);
      wCtx.stroke();
    }
  }
  const woodTex = new THREE.CanvasTexture(woodCanvas);
  woodTex.wrapS = woodTex.wrapT = THREE.RepeatWrapping;
  woodTex.repeat.set(4, 2);
  woodTex.colorSpace = THREE.SRGBColorSpace;

  // 3. Water Normal/Ripple Map (128x128 — 4x faster initial generation)
  const waterCanvas = document.createElement("canvas");
  waterCanvas.width = 128;
  waterCanvas.height = 128;
  const waCtx = waterCanvas.getContext("2d");
  if (waCtx) {
    const img = waCtx.createImageData(128, 128);
    for (let y = 0; y < 128; y++) {
      for (let x = 0; x < 128; x++) {
        const idx = (y * 128 + x) * 4;
        const nx = Math.sin(x * 0.25 + y * 0.14) * 0.5 + Math.cos(x * 0.45 - y * 0.2) * 0.5;
        const ny = Math.cos(y * 0.28 + x * 0.12) * 0.5 + Math.sin(y * 0.48 - x * 0.18) * 0.5;
        img.data[idx] = Math.round((nx * 0.25 + 0.5) * 255);
        img.data[idx + 1] = Math.round((ny * 0.25 + 0.5) * 255);
        img.data[idx + 2] = 240;
        img.data[idx + 3] = 255;
      }
    }
    waCtx.putImageData(img, 0, 0);
  }
  const waterNormal = new THREE.CanvasTexture(waterCanvas);
  waterNormal.wrapS = waterNormal.wrapT = THREE.RepeatWrapping;
  waterNormal.repeat.set(16, 12);

  // 4. Architectural Signage CanvasTexture
  const signCanvas = document.createElement("canvas");
  signCanvas.width = 768;
  signCanvas.height = 144;
  const sgCtx = signCanvas.getContext("2d");
  if (sgCtx) {
    sgCtx.fillStyle = "#181614";
    sgCtx.fillRect(0, 0, signCanvas.width, signCanvas.height);
    sgCtx.strokeStyle = "#d5c4ac";
    sgCtx.lineWidth = 2.5;
    sgCtx.strokeRect(8, 8, signCanvas.width - 16, signCanvas.height - 16);
    sgCtx.fillStyle = "#f7f3ec";
    sgCtx.font = "700 48px Inter, system-ui, sans-serif";
    sgCtx.textAlign = "center";
    sgCtx.textBaseline = "middle";
    sgCtx.fillText("DP AI CORP", signCanvas.width / 2, signCanvas.height / 2 - 11);
    sgCtx.fillStyle = "#c9a678";
    sgCtx.font = "500 16px Inter, system-ui, sans-serif";
    sgCtx.fillText("DEFINE PERSPECTIVE  •  DP AI STUDIO", signCanvas.width / 2, signCanvas.height / 2 + 31);
  }
  const signTex = new THREE.CanvasTexture(signCanvas);
  signTex.colorSpace = THREE.SRGBColorSpace;

  cachedTextures = { stoneTex, woodTex, waterNormal, signTex };
  return cachedTextures;
}

/** Lightweight procedural sky/ground IBL for realistic glass & water reflections. */
function ProceduralEnvironment() {
  const { gl, scene } = useThree();

  useEffect(() => {
    const pmrem = new THREE.PMREMGenerator(gl);
    const envScene = new THREE.Scene();
    envScene.background = new THREE.Color("#cde2ea");

    const skyDome = new THREE.Mesh(
      new THREE.SphereGeometry(40, 14, 10),
      new THREE.MeshBasicMaterial({ color: "#b7d8e8", side: THREE.BackSide })
    );
    const sunDisc = new THREE.Mesh(
      new THREE.SphereGeometry(4, 8, 8),
      new THREE.MeshBasicMaterial({ color: "#fff5dc" })
    );
    sunDisc.position.set(30, 22, 18);
    const groundBounce = new THREE.Mesh(
      new THREE.PlaneGeometry(80, 80),
      new THREE.MeshBasicMaterial({ color: "#3d5e37" })
    );
    groundBounce.rotation.x = -Math.PI / 2;
    groundBounce.position.y = -5;

    envScene.add(skyDome, sunDisc, groundBounce);
    const rt = pmrem.fromScene(envScene, 0.04);
    scene.environment = rt.texture;

    return () => {
      scene.environment = null;
      rt.dispose();
      pmrem.dispose();
    };
  }, [gl, scene]);

  return null;
}

function TropicalTerrain() {
  const geometry = useMemo(() => {
    const geo = new THREE.PlaneGeometry(250, 250, 96, 96);
    geo.rotateX(-Math.PI / 2);
    const pos = geo.attributes.position;
    const colors = new Float32Array(pos.count * 3);

    const grassDeep = new THREE.Color("#2d542d");
    const grassSun = new THREE.Color("#4a743d");
    const grassWarm = new THREE.Color("#5a7e44");
    const shoreSand = new THREE.Color("#8a7d63");
    const tmp = new THREE.Color();

    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const z = pos.getZ(i);
      const y = getTerrainHeight(x, z);
      pos.setY(i, y);

      if (y < 0.08) {
        tmp.copy(shoreSand);
      } else {
        const n1 = (Math.sin(x * 0.09) + Math.cos(z * 0.09)) * 0.5 + 0.5;
        const n2 = (Math.sin(x * 0.27 - z * 0.21) + 1) * 0.5;
        tmp.copy(grassDeep).lerp(grassSun, n1 * 0.7).lerp(grassWarm, n2 * 0.25);
      }
      colors[i * 3] = tmp.r;
      colors[i * 3 + 1] = tmp.g;
      colors[i * 3 + 2] = tmp.b;
    }

    geo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    geo.computeVertexNormals();
    return geo;
  }, []);

  useEffect(() => () => geometry.dispose(), [geometry]);

  return (
    <mesh geometry={geometry} receiveShadow>
      <meshStandardMaterial vertexColors roughness={0.94} metalness={0.01} />
    </mesh>
  );
}

function DistantMountainHorizon() {
  const geometry = useMemo(() => {
    const geo = new THREE.CylinderGeometry(165, 195, 22, 96, 3, true);
    const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      const z = pos.getZ(i);
      if (y > 0) {
        const angle = Math.atan2(z, x);
        const ridge =
          Math.sin(angle * 5) * 4.5 +
          Math.cos(angle * 11 + 1.2) * 2.8 +
          Math.sin(angle * 19) * 1.4;
        pos.setY(i, Math.max(1.5, 9 + ridge));
      } else {
        pos.setY(i, -3);
      }
    }
    geo.computeVertexNormals();
    return geo;
  }, []);

  useEffect(() => () => geometry.dispose(), [geometry]);

  return (
    <mesh geometry={geometry}>
      <meshStandardMaterial
        color="#738c88"
        roughness={0.98}
        metalness={0}
        side={THREE.DoubleSide}
      />
    </mesh>
  );
}

function FreshwaterLake({ waterNormal }: { waterNormal: THREE.Texture }) {
  useFrame((_, delta) => {
    waterNormal.offset.x += delta * 0.014;
    waterNormal.offset.y += delta * 0.009;
  });

  return (
    <mesh position={[0, -0.16, 22]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
      <planeGeometry args={[130, 90]} />
      <meshPhysicalMaterial
        color="#23575b"
        roughness={0.08}
        metalness={0.18}
        clearcoat={0.9}
        clearcoatRoughness={0.08}
        normalMap={waterNormal}
        normalScale={new THREE.Vector2(0.18, 0.18)}
        envMapIntensity={1.25}
        transparent
        opacity={0.93}
      />
    </mesh>
  );
}

function CausewayAndPlaza({
  stoneTex,
  woodTex,
  waterNormal,
}: {
  stoneTex: THREE.Texture;
  woodTex: THREE.Texture;
  waterNormal: THREE.Texture;
}) {
  return (
    <group>
      <mesh position={[0, 0.25, 29]} receiveShadow castShadow>
        <boxGeometry args={[7.4, 0.5, 42]} />
        <meshStandardMaterial map={stoneTex} color="#c7bfb4" roughness={0.82} metalness={0.04} />
      </mesh>
      {[-3.55, 3.55].map((xPos, idx) => (
        <mesh key={idx} position={[xPos, 0.56, 29]} receiveShadow castShadow>
          <boxGeometry args={[0.32, 0.22, 42]} />
          <meshStandardMaterial color="#867e72" roughness={0.85} />
        </mesh>
      ))}
      {[-3.45, 3.45].map((xPos, idx) => (
        <mesh key={idx} position={[xPos, 0.96, 29]} castShadow>
          <boxGeometry args={[0.14, 0.14, 41]} />
          <meshStandardMaterial map={woodTex} roughness={0.62} />
        </mesh>
      ))}
      <mesh position={[0, 0.28, 3]} receiveShadow>
        <boxGeometry args={[30, 0.45, 19]} />
        <meshStandardMaterial map={stoneTex} color="#cfc8bd" roughness={0.8} metalness={0.04} />
      </mesh>
      {[-10.2, 10.2].map((xPos, idx) => (
        <mesh key={idx} position={[xPos, 0.52, 4.5]} receiveShadow>
          <boxGeometry args={[6.4, 0.08, 9.4]} />
          <meshPhysicalMaterial
            color="#22555a"
            roughness={0.06}
            clearcoat={0.95}
            metalness={0.18}
            normalMap={waterNormal}
            normalScale={new THREE.Vector2(0.1, 0.1)}
          />
        </mesh>
      ))}
    </group>
  );
}

function TropicalFoliage({ woodTex }: { woodTex: THREE.Texture }) {
  const trunkRef = useRef<THREE.InstancedMesh>(null);
  const canopyMainRef = useRef<THREE.InstancedMesh>(null);
  const canopySideRef = useRef<THREE.InstancedMesh>(null);
  const palmTrunkRef = useRef<THREE.InstancedMesh>(null);
  const palmFrondRef = useRef<THREE.InstancedMesh>(null);

  const { broadTrees, palms } = useMemo(() => {
    const rand = mulberry32(202604);
    const broadList: Array<{ x: number; y: number; z: number; s: number; rot: number }> = [];
    const palmList: Array<{ x: number; y: number; z: number; s: number; rot: number }> = [];

    let attempts = 0;
    while (broadList.length < 70 && attempts < 550) {
      attempts++;
      const angle = rand() * Math.PI * 2;
      const radius = 24 + rand() * 70;
      const x = Math.cos(angle) * radius;
      const z = Math.sin(angle) * radius;
      if (Math.abs(x) < 10 && z > -18 && z < 56) continue;
      const y = getTerrainHeight(x, z);
      if (y < 0.15) continue;
      broadList.push({ x, y, z, s: 0.9 + rand() * 0.75, rot: rand() * Math.PI * 2 });
    }

    attempts = 0;
    while (palmList.length < 32 && attempts < 360) {
      attempts++;
      const isAvenue = palmList.length < 12;
      let x = 0;
      let z = 0;
      if (isAvenue) {
        const side = palmList.length % 2 === 0 ? -6.2 : 6.2;
        x = side + (rand() - 0.5) * 1.1;
        z = 14 + Math.floor(palmList.length / 2) * 6.5;
      } else {
        const angle = rand() * Math.PI * 2;
        const radius = 21 + rand() * 32;
        x = Math.cos(angle) * radius;
        z = 16 + Math.sin(angle) * radius * 0.7;
      }
      const y = getTerrainHeight(x, z);
      if (y < 0.05) continue;
      if (Math.abs(x) < 4.8 && z > 8 && z < 52) continue;
      palmList.push({ x, y, z, s: 0.9 + rand() * 0.45, rot: rand() * Math.PI * 2 });
    }

    return { broadTrees: broadList, palms: palmList };
  }, []);

  const frondsPerPalm = 8;

  useEffect(() => {
    const dummy = new THREE.Object3D();

    broadTrees.forEach((t, i) => {
      dummy.position.set(t.x, t.y + 1.8 * t.s, t.z);
      dummy.scale.set(t.s, t.s, t.s);
      dummy.rotation.set(0, t.rot, 0);
      dummy.updateMatrix();
      trunkRef.current?.setMatrixAt(i, dummy.matrix);

      dummy.position.set(t.x, t.y + 4.4 * t.s, t.z);
      dummy.scale.set(t.s * 2.5, t.s * 1.25, t.s * 2.4);
      dummy.rotation.set(0, t.rot, 0);
      dummy.updateMatrix();
      canopyMainRef.current?.setMatrixAt(i, dummy.matrix);

      dummy.position.set(
        t.x + Math.cos(t.rot) * 1.3 * t.s,
        t.y + 3.9 * t.s,
        t.z + Math.sin(t.rot) * 1.3 * t.s
      );
      dummy.scale.set(t.s * 1.8, t.s * 1.0, t.s * 1.8);
      dummy.updateMatrix();
      canopySideRef.current?.setMatrixAt(i, dummy.matrix);
    });

    palms.forEach((p, i) => {
      dummy.position.set(p.x, p.y + 3.4 * p.s, p.z);
      dummy.rotation.set(0.05, p.rot, 0.04);
      dummy.scale.set(p.s, p.s, p.s);
      dummy.updateMatrix();
      palmTrunkRef.current?.setMatrixAt(i, dummy.matrix);

      const topX = p.x + Math.sin(0.04) * 0.25 * p.s;
      const topY = p.y + 6.7 * p.s;
      const topZ = p.z + Math.sin(0.05) * 0.25 * p.s;

      for (let f = 0; f < frondsPerPalm; f++) {
        const frondAngle = p.rot + (f / frondsPerPalm) * Math.PI * 2;
        dummy.position.set(
          topX + Math.cos(frondAngle) * 1.25 * p.s,
          topY - 0.18 * p.s,
          topZ + Math.sin(frondAngle) * 1.25 * p.s
        );
        dummy.rotation.set(0, -frondAngle, -0.42);
        dummy.scale.set(p.s * 2.6, p.s * 0.14, p.s * 0.65);
        dummy.updateMatrix();
        palmFrondRef.current?.setMatrixAt(i * frondsPerPalm + f, dummy.matrix);
      }
    });

    if (trunkRef.current) trunkRef.current.instanceMatrix.needsUpdate = true;
    if (canopyMainRef.current) canopyMainRef.current.instanceMatrix.needsUpdate = true;
    if (canopySideRef.current) canopySideRef.current.instanceMatrix.needsUpdate = true;
    if (palmTrunkRef.current) palmTrunkRef.current.instanceMatrix.needsUpdate = true;
    if (palmFrondRef.current) palmFrondRef.current.instanceMatrix.needsUpdate = true;
  }, [broadTrees, palms]);

  return (
    <group>
      <instancedMesh ref={trunkRef} args={[undefined, undefined, broadTrees.length]} castShadow>
        <cylinderGeometry args={[0.2, 0.42, 3.8, 8]} />
        <meshStandardMaterial map={woodTex} color="#634834" roughness={0.9} />
      </instancedMesh>
      <instancedMesh ref={canopyMainRef} args={[undefined, undefined, broadTrees.length]} castShadow receiveShadow>
        <sphereGeometry args={[1.35, 10, 8]} />
        <meshStandardMaterial color="#2a562d" roughness={0.86} />
      </instancedMesh>
      <instancedMesh ref={canopySideRef} args={[undefined, undefined, broadTrees.length]} receiveShadow>
        <sphereGeometry args={[1.1, 10, 7]} />
        <meshStandardMaterial color="#366634" roughness={0.84} />
      </instancedMesh>
      <instancedMesh ref={palmTrunkRef} args={[undefined, undefined, palms.length]} castShadow>
        <cylinderGeometry args={[0.13, 0.25, 6.8, 7]} />
        <meshStandardMaterial color="#705944" roughness={0.88} />
      </instancedMesh>
      <instancedMesh ref={palmFrondRef} args={[undefined, undefined, palms.length * frondsPerPalm]}>
        <sphereGeometry args={[1, 8, 5]} />
        <meshStandardMaterial color="#3b6e33" roughness={0.78} />
      </instancedMesh>
    </group>
  );
}

function DpAiCorpHeadquarters({
  stoneTex,
  woodTex,
  signTex,
  onSelectHq,
}: {
  stoneTex: THREE.Texture;
  woodTex: THREE.Texture;
  signTex: THREE.Texture;
  onSelectHq: () => void;
}) {
  return (
    <group
      position={[0, 0.25, -8]}
      onClick={(e) => {
        e.stopPropagation();
        onSelectHq();
      }}
    >
      {/* Granite / Travertine Stepped Plinth */}
      <mesh position={[0, 0.35, 0]} receiveShadow castShadow>
        <boxGeometry args={[29, 0.7, 19]} />
        <meshStandardMaterial map={stoneTex} color="#a49b8e" roughness={0.82} metalness={0.05} />
      </mesh>
      <mesh position={[0, 0.18, 10.1]} receiveShadow>
        <boxGeometry args={[13, 0.36, 2.4]} />
        <meshStandardMaterial map={stoneTex} color="#b4aba0" roughness={0.82} />
      </mesh>

      {/* Warm Interior Atrium Core */}
      <mesh position={[0, 3.4, -0.5]}>
        <boxGeometry args={[20.2, 5.3, 12.0]} />
        <meshStandardMaterial
          color="#d9c3a3"
          emissive="#f4d5a2"
          emissiveIntensity={0.28}
          roughness={0.75}
        />
      </mesh>

      {/* Low-Iron Reflective Architectural Glass Curtain Wall (no expensive per-frame transmission pass) */}
      <mesh position={[0, 3.4, -0.5]} castShadow>
        <boxGeometry args={[21.4, 5.6, 13.0]} />
        <meshPhysicalMaterial
          color="#b7d8e2"
          roughness={0.06}
          metalness={0.18}
          clearcoat={1}
          clearcoatRoughness={0.06}
          transparent
          opacity={0.44}
          envMapIntensity={1.6}
        />
      </mesh>

      {/* Brushed Bronze Curtain-Wall Mullions */}
      {[-8.5, -4.25, 0, 4.25, 8.5].map((xPos, idx) => (
        <mesh key={idx} position={[xPos, 3.4, 6.03]}>
          <boxGeometry args={[0.12, 5.6, 0.12]} />
          <meshStandardMaterial color="#4a4035" roughness={0.4} metalness={0.65} />
        </mesh>
      ))}

      {/* Stone Colonnade Columns */}
      {[-11.2, -5.8, 5.8, 11.2].map((xPos, idx) => (
        <mesh key={idx} position={[xPos, 3.4, 6.9]} castShadow receiveShadow>
          <boxGeometry args={[0.78, 5.8, 0.88]} />
          <meshStandardMaterial map={stoneTex} color="#7d7469" roughness={0.76} metalness={0.08} />
        </mesh>
      ))}

      {/* Upper Cantilevered Studio Wings */}
      <mesh position={[0, 7.6, -0.8]} castShadow receiveShadow>
        <boxGeometry args={[27.2, 3.2, 14.4]} />
        <meshStandardMaterial color="#38332f" roughness={0.58} metalness={0.28} />
      </mesh>

      {/* Upper Glass Ribbon */}
      <mesh position={[0, 7.6, -0.8]}>
        <boxGeometry args={[27.4, 2.1, 14.5]} />
        <meshPhysicalMaterial
          color="#a8cdd9"
          roughness={0.06}
          metalness={0.22}
          clearcoat={1}
          transparent
          opacity={0.72}
          envMapIntensity={1.45}
        />
      </mesh>

      {/* Vertical Teak Brise-Soleil Louvers */}
      {[-12.6, -11.4, -10.2, -9.0, 9.0, 10.2, 11.4, 12.6].map((xPos, idx) => (
        <mesh key={idx} position={[xPos, 7.6, 6.52]} castShadow>
          <boxGeometry args={[0.14, 2.4, 0.35]} />
          <meshStandardMaterial map={woodTex} roughness={0.65} />
        </mesh>
      ))}

      {/* Warm Teak Cantilevered Roof Overhang */}
      <mesh position={[0, 9.5, -0.4]} castShadow receiveShadow>
        <boxGeometry args={[31.2, 0.55, 18.0]} />
        <meshStandardMaterial map={woodTex} roughness={0.62} metalness={0.06} />
      </mesh>

      {/* Landscaped Rooftop Terrace Garden */}
      <mesh position={[0, 9.9, -0.4]} receiveShadow>
        <boxGeometry args={[26.5, 0.35, 13.8]} />
        <meshStandardMaterial color="#356232" roughness={0.9} />
      </mesh>

      {/* Architectural Signage Fascia */}
      <mesh position={[0, 6.1, 6.5]}>
        <planeGeometry args={[8.4, 1.55]} />
        <meshStandardMaterial map={signTex} roughness={0.4} metalness={0.25} />
      </mesh>
    </group>
  );
}

function WaypointPins({
  activeId,
  onSelect,
}: {
  activeId: string;
  onSelect: (wp: CityWaypoint) => void;
}) {
  return (
    <group>
      {CITY_WAYPOINTS.map((wp) => {
        const isActive = wp.id === activeId;
        return (
          <mesh
            key={wp.id}
            position={wp.pinPosition}
            onClick={(e) => {
              e.stopPropagation();
              onSelect(wp);
            }}
          >
            <octahedronGeometry args={[isActive ? 0.52 : 0.36, 0]} />
            <meshStandardMaterial
              color={isActive ? "#d97736" : "#f5f0e8"}
              roughness={0.28}
              metalness={0.45}
            />
          </mesh>
        );
      })}
    </group>
  );
}

function CameraRig({
  activeWaypoint,
  moveInputRef,
  onSceneReady,
}: {
  activeWaypoint: CityWaypoint;
  moveInputRef: React.MutableRefObject<MoveInput>;
  onSceneReady?: () => void;
}) {
  const { camera, size } = useThree();
  const controlsRef = useRef<OrbitControlsImpl>(null);
  const isTransitioning = useRef(true);

  const isMobileAspect = size.width < 640;
  const targetPos = useMemo(() => {
    const [x, y, z] = activeWaypoint.cameraPosition;
    return isMobileAspect
      ? new THREE.Vector3(x * 1.12, y * 1.08, z * 1.15)
      : new THREE.Vector3(x, y, z);
  }, [activeWaypoint, isMobileAspect]);

  const targetLook = useMemo(
    () => new THREE.Vector3(...activeWaypoint.lookAt),
    [activeWaypoint]
  );
  const forwardVec = useMemo(() => new THREE.Vector3(), []);
  const rightVec = useMemo(() => new THREE.Vector3(), []);

  useEffect(() => {
    if (camera instanceof THREE.PerspectiveCamera) {
      const nextFov = isMobileAspect ? 62 : 46;
      if (camera.fov !== nextFov) {
        camera.fov = nextFov;
        camera.updateProjectionMatrix();
      }
    }
  }, [camera, isMobileAspect]);

  useEffect(() => {
    isTransitioning.current = true;
  }, [activeWaypoint]);

  useEffect(() => {
    onSceneReady?.();
  }, [onSceneReady]);

  useFrame((_, delta) => {
    const controls = controlsRef.current;
    if (!controls) return;

    const dt = Math.min(delta, 0.05);

    if (isTransitioning.current) {
      camera.position.lerp(targetPos, 1 - Math.exp(-5.5 * dt));
      controls.target.lerp(targetLook, 1 - Math.exp(-6.0 * dt));
      if (
        camera.position.distanceTo(targetPos) < 0.2 &&
        controls.target.distanceTo(targetLook) < 0.2
      ) {
        camera.position.copy(targetPos);
        controls.target.copy(targetLook);
        isTransitioning.current = false;
      }
    }

    const mv = moveInputRef.current;
    if (mv.forward || mv.backward || mv.left || mv.right) {
      isTransitioning.current = false;
      camera.getWorldDirection(forwardVec);
      forwardVec.y = 0;
      forwardVec.normalize();
      rightVec.crossVectors(forwardVec, camera.up).normalize();

      const speed = 15 * dt;
      const move = new THREE.Vector3();
      if (mv.forward) move.addScaledVector(forwardVec, speed);
      if (mv.backward) move.addScaledVector(forwardVec, -speed);
      if (mv.right) move.addScaledVector(rightVec, speed);
      if (mv.left) move.addScaledVector(rightVec, -speed);

      camera.position.add(move);
      controls.target.add(move);
      const minY = Math.max(1.8, getTerrainHeight(camera.position.x, camera.position.z) + 1.6);
      if (camera.position.y < minY) camera.position.y = minY;
    }

    controls.update();
  });

  return (
    <OrbitControls
      ref={controlsRef}
      enableDamping
      dampingFactor={0.07}
      maxPolarAngle={Math.PI / 2 - 0.04}
      minDistance={5}
      maxDistance={105}
      onStart={() => {
        isTransitioning.current = false;
      }}
    />
  );
}

function SceneContents({
  activeWaypoint,
  onSelectWaypoint,
  moveInputRef,
  onSceneReady,
}: DpAiCitySceneProps) {
  const { stoneTex, woodTex, waterNormal, signTex } = useMemo(
    () => getArchitecturalTextures(),
    []
  );
  const hqWaypoint =
    CITY_WAYPOINTS.find((w) => w.id === "dp-ai-corp-atrium") || CITY_WAYPOINTS[0];

  return (
    <>
      <color attach="background" args={["#d7e5e0"]} />
      <fog attach="fog" args={["#d7e5e0", 65, 235]} />

      <ProceduralEnvironment />

      <Sky
        sunPosition={[68, 36, 42]}
        turbidity={3.0}
        rayleigh={1.15}
        mieCoefficient={0.004}
        mieDirectionalG={0.82}
      />

      <hemisphereLight args={["#e6f2fa", "#4a5f3b", 0.78]} />
      <directionalLight
        position={[60, 48, 38]}
        intensity={2.2}
        color="#fff6e6"
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-camera-left={-48}
        shadow-camera-right={48}
        shadow-camera-top={48}
        shadow-camera-bottom={-48}
        shadow-camera-near={10}
        shadow-camera-far={175}
        shadow-bias={-0.0005}
      />

      <TropicalTerrain />
      <DistantMountainHorizon />
      <FreshwaterLake waterNormal={waterNormal} />
      <CausewayAndPlaza stoneTex={stoneTex} woodTex={woodTex} waterNormal={waterNormal} />
      <TropicalFoliage woodTex={woodTex} />
      <DpAiCorpHeadquarters
        stoneTex={stoneTex}
        woodTex={woodTex}
        signTex={signTex}
        onSelectHq={() => onSelectWaypoint(hqWaypoint)}
      />
      <WaypointPins activeId={activeWaypoint.id} onSelect={onSelectWaypoint} />

      <CameraRig
        activeWaypoint={activeWaypoint}
        moveInputRef={moveInputRef}
        onSceneReady={onSceneReady}
      />
    </>
  );
}

export default function DpAiCityScene(props: DpAiCitySceneProps) {
  return (
    <Canvas
      shadows
      dpr={[1, 1.5]}
      camera={{ position: [0, 8.2, 46], fov: 46, near: 0.2, far: 480 }}
      gl={{
        antialias: true,
        powerPreference: "high-performance",
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.06,
      }}
      className="h-full w-full"
    >
      <SceneContents {...props} />
    </Canvas>
  );
}
