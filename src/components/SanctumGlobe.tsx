import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { MOOD_META } from '../data/worldRegions';
import { Coordinates, StoryEntry } from '../types/sanctum';
import { generateWorldTextures } from '../utils/worldMapGenerator';

interface SanctumGlobeProps {
  stories: StoryEntry[];
  selectedStoryId: string | null;
  draftCoordinates: Coordinates | null;
  isPinningMode: boolean;
  focusCoordinates: Coordinates | null;
  autoRotate: boolean;
  onSelectStory: (story: StoryEntry) => void;
  onHoverCoordinates: (coords: Coordinates | null) => void;
  onPickCoordinates: (coords: Coordinates) => void;
}

const GLOBE_RADIUS = 2.2;

function latLngToVector3(lat: number, lng: number, radius: number): THREE.Vector3 {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lng + 180) * (Math.PI / 180);
  const x = -radius * Math.sin(phi) * Math.cos(theta);
  const z = radius * Math.sin(phi) * Math.sin(theta);
  const y = radius * Math.cos(phi);
  return new THREE.Vector3(x, y, z);
}

function vector3ToLatLng(point: THREE.Vector3): Coordinates {
  const normalized = point.clone().normalize();
  const lat = 90 - Math.acos(THREE.MathUtils.clamp(normalized.y, -1, 1)) * (180 / Math.PI);
  const theta = Math.atan2(normalized.z, -normalized.x);
  let lng = theta * (180 / Math.PI) - 180;
  if (lng < -180) lng += 360;
  if (lng > 180) lng -= 360;
  return {
    lat: Number(lat.toFixed(2)),
    lng: Number(lng.toFixed(2)),
  };
}

export const SanctumGlobe: React.FC<SanctumGlobeProps> = ({
  stories,
  selectedStoryId,
  draftCoordinates,
  isPinningMode,
  focusCoordinates,
  autoRotate,
  onSelectStory,
  onHoverCoordinates,
  onPickCoordinates,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);

  // Refs for latest callbacks & state inside Three.js animation loop
  const callbacksRef = useRef({
    onSelectStory,
    onHoverCoordinates,
    onPickCoordinates,
  });
  callbacksRef.current = {
    onSelectStory,
    onHoverCoordinates,
    onPickCoordinates,
  };

  const pinningModeRef = useRef(isPinningMode);
  pinningModeRef.current = isPinningMode;

  const autoRotateRef = useRef(autoRotate);
  autoRotateRef.current = autoRotate;

  const storiesRef = useRef(stories);
  storiesRef.current = stories;

  const sceneRefs = useRef<{
    scene: THREE.Scene;
    camera: THREE.PerspectiveCamera;
    controls: OrbitControls;
    globeMesh: THREE.Mesh;
    pinsGroup: THREE.Group;
    draftPinGroup: THREE.Group;
    reticleMesh: THREE.Mesh;
    flyTarget: THREE.Vector3 | null;
  } | null>(null);

  // Initialize Three.js Scene once
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth;
    const height = container.clientHeight;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#14161B');

    const isPortrait = width < height;
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 1.3, isPortrait ? 7.2 : 5.6);

    const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    container.appendChild(renderer.domElement);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.enablePan = false;
    controls.minDistance = 3.05;
    controls.maxDistance = 9.2;
    controls.rotateSpeed = 0.65;
    controls.zoomSpeed = 0.85;
    controls.touches = {
      ONE: THREE.TOUCH.ROTATE,
      TWO: THREE.TOUCH.DOLLY_ROTATE,
    };

    // Warm Japanese Paper Lighting
    const ambientLight = new THREE.AmbientLight('#FFF7EA', 1.35);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight('#FFF0D6', 1.25);
    keyLight.position.set(6, 5, 6);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight('#93A8C4', 0.55);
    rimLight.position.set(-6, -3, -5);
    scene.add(rimLight);

    // Generate Illustrated Japanese World Textures
    const { colorCanvas, bumpCanvas } = generateWorldTextures(2048, 1024);
    const colorTexture = new THREE.CanvasTexture(colorCanvas);
    colorTexture.colorSpace = THREE.SRGBColorSpace;
    colorTexture.anisotropy = 8;

    const bumpTexture = new THREE.CanvasTexture(bumpCanvas);

    const globeGeo = new THREE.SphereGeometry(GLOBE_RADIUS, 96, 64);
    const globeMat = new THREE.MeshStandardMaterial({
      map: colorTexture,
      bumpMap: bumpTexture,
      bumpScale: 0.032,
      roughness: 0.88,
      metalness: 0.04,
    });
    const globeMesh = new THREE.Mesh(globeGeo, globeMat);
    scene.add(globeMesh);

    // Subtle Atmosphere Glow
    const atmosGeo = new THREE.SphereGeometry(GLOBE_RADIUS * 1.045, 64, 48);
    const atmosMat = new THREE.ShaderMaterial({
      transparent: true,
      side: THREE.BackSide,
      depthWrite: false,
      vertexShader: `
        varying vec3 vNormal;
        void main() {
          vNormal = normalize(normalMatrix * normal);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        varying vec3 vNormal;
        void main() {
          float intensity = pow(0.62 - dot(vNormal, vec3(0.0, 0.0, 1.0)), 2.5);
          gl_FragColor = vec4(0.88, 0.78, 0.60, 0.35) * intensity;
        }
      `,
    });
    scene.add(new THREE.Mesh(atmosGeo, atmosMat));

    // Delicate Celestial Astrolabe Rings (Tenmongaku style)
    const ringGeo1 = new THREE.RingGeometry(GLOBE_RADIUS * 1.26, GLOBE_RADIUS * 1.264, 128);
    const ringMat1 = new THREE.MeshBasicMaterial({
      color: '#B68D40',
      transparent: true,
      opacity: 0.22,
      side: THREE.DoubleSide,
    });
    const ring1 = new THREE.Mesh(ringGeo1, ringMat1);
    ring1.rotation.x = Math.PI / 2.25;
    ring1.rotation.y = 0.2;
    scene.add(ring1);

    const ringGeo2 = new THREE.RingGeometry(GLOBE_RADIUS * 1.34, GLOBE_RADIUS * 1.343, 128);
    const ringMat2 = new THREE.MeshBasicMaterial({
      color: '#C84B31',
      transparent: true,
      opacity: 0.14,
      side: THREE.DoubleSide,
    });
    const ring2 = new THREE.Mesh(ringGeo2, ringMat2);
    ring2.rotation.x = Math.PI / 1.75;
    ring2.rotation.y = -0.35;
    scene.add(ring2);

    // Subtle Starfield Dust
    const starCount = 650;
    const starPositions = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      const r = 14 + Math.random() * 20;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      starPositions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      starPositions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      starPositions[i * 3 + 2] = r * Math.cos(phi);
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
    const starMat = new THREE.PointsMaterial({
      color: '#E8DEC8',
      size: 0.055,
      transparent: true,
      opacity: 0.45,
    });
    scene.add(new THREE.Points(starGeo, starMat));

    // Groups for pins & draft pin
    const pinsGroup = new THREE.Group();
    scene.add(pinsGroup);

    const draftPinGroup = new THREE.Group();
    scene.add(draftPinGroup);

    // Hover Reticle Ring
    const reticleGeo = new THREE.RingGeometry(0.032, 0.048, 32);
    const reticleMat = new THREE.MeshBasicMaterial({
      color: '#C84B31',
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.85,
    });
    const reticleMesh = new THREE.Mesh(reticleGeo, reticleMat);
    reticleMesh.visible = false;
    scene.add(reticleMesh);

    sceneRefs.current = {
      scene,
      camera,
      controls,
      globeMesh,
      pinsGroup,
      draftPinGroup,
      reticleMesh,
      flyTarget: null,
    };

    // Raycasting & Pointer Interactions
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let pointerDownPos = { x: 0, y: 0 };

    const updatePointer = (e: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    };

    const handlePointerDown = (e: PointerEvent) => {
      pointerDownPos = { x: e.clientX, y: e.clientY };
      if (sceneRefs.current) {
        sceneRefs.current.flyTarget = null;
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      updatePointer(e);
      raycaster.setFromCamera(pointer, camera);

      // Check pins first
      const pinHits = raycaster.intersectObjects(pinsGroup.children, true);
      if (pinHits.length > 0) {
        renderer.domElement.style.cursor = 'pointer';
        reticleMesh.visible = false;
        return;
      }

      // Check globe surface
      const globeHits = raycaster.intersectObject(globeMesh);
      if (globeHits.length > 0) {
        const hitPoint = globeHits[0].point;
        const coords = vector3ToLatLng(hitPoint);
        callbacksRef.current.onHoverCoordinates(coords);

        const normal = hitPoint.clone().normalize();
        reticleMesh.position.copy(normal.multiplyScalar(GLOBE_RADIUS + 0.012));
        reticleMesh.lookAt(hitPoint.clone().multiplyScalar(2));
        reticleMesh.visible = true;
        renderer.domElement.style.cursor = pinningModeRef.current ? 'crosshair' : 'grab';
      } else {
        reticleMesh.visible = false;
        callbacksRef.current.onHoverCoordinates(null);
        renderer.domElement.style.cursor = 'default';
      }
    };

    const handlePointerUp = (e: PointerEvent) => {
      const dist = Math.hypot(e.clientX - pointerDownPos.x, e.clientY - pointerDownPos.y);
      if (dist > 6) return; // Was a drag, not a click

      updatePointer(e);
      raycaster.setFromCamera(pointer, camera);

      // 1. Clicked on an existing story pin?
      const pinHits = raycaster.intersectObjects(pinsGroup.children, true);
      if (pinHits.length > 0) {
        let obj: THREE.Object3D | null = pinHits[0].object;
        while (obj && !obj.userData.storyId) {
          obj = obj.parent;
        }
        if (obj?.userData.storyId) {
          const found = storiesRef.current.find((s) => s.id === obj?.userData.storyId);
          if (found) {
            callbacksRef.current.onSelectStory(found);
            return;
          }
        }
      }

      // 2. Clicked on globe surface in pinning mode?
      if (pinningModeRef.current) {
        const globeHits = raycaster.intersectObject(globeMesh);
        if (globeHits.length > 0) {
          const coords = vector3ToLatLng(globeHits[0].point);
          callbacksRef.current.onPickCoordinates(coords);
        }
      }
    };

    renderer.domElement.addEventListener('pointerdown', handlePointerDown);
    renderer.domElement.addEventListener('pointermove', handlePointerMove);
    renderer.domElement.addEventListener('pointerup', handlePointerUp);

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    // Animation Loop
    let animId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();

      if (sceneRefs.current?.flyTarget) {
        camera.position.lerp(sceneRefs.current.flyTarget, 0.065);
        if (camera.position.distanceTo(sceneRefs.current.flyTarget) < 0.04) {
          sceneRefs.current.flyTarget = null;
        }
      } else if (autoRotateRef.current) {
        controls.autoRotate = true;
        controls.autoRotateSpeed = 0.45;
      } else {
        controls.autoRotate = false;
      }

      // Gentle breathing animation on story lanterns
      pinsGroup.children.forEach((pin, idx) => {
        const halo = pin.getObjectByName('pin-halo');
        if (halo) {
          const s = 1 + Math.sin(elapsed * 2.4 + idx) * 0.16;
          halo.scale.set(s, s, s);
        }
      });

      // Draft pin pulse
      if (draftPinGroup.children.length > 0) {
        const ring = draftPinGroup.getObjectByName('draft-ring');
        if (ring) {
          const s = 1 + Math.sin(elapsed * 4.0) * 0.25;
          ring.scale.set(s, s, s);
        }
      }

      controls.update();
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
      renderer.domElement.removeEventListener('pointerdown', handlePointerDown);
      renderer.domElement.removeEventListener('pointermove', handlePointerMove);
      renderer.domElement.removeEventListener('pointerup', handlePointerUp);
      controls.dispose();
      renderer.dispose();
      colorTexture.dispose();
      bumpTexture.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  // Sync Story Pins whenever stories or selectedStoryId change
  useEffect(() => {
    const refs = sceneRefs.current;
    if (!refs) return;
    const { pinsGroup } = refs;

    while (pinsGroup.children.length > 0) {
      pinsGroup.remove(pinsGroup.children[0]);
    }

    stories.forEach((story) => {
      const isSelected = story.id === selectedStoryId;
      const moodColor = MOOD_META[story.mood].color;
      const pos = latLngToVector3(story.coordinates.lat, story.coordinates.lng, GLOBE_RADIUS);
      const normal = pos.clone().normalize();

      const pinContainer = new THREE.Group();
      pinContainer.position.copy(pos);
      pinContainer.lookAt(pos.clone().multiplyScalar(2));
      pinContainer.userData = { storyId: story.id };

      // Base surface ring
      const ringGeo = new THREE.RingGeometry(
        isSelected ? 0.045 : 0.025,
        isSelected ? 0.068 : 0.038,
        24
      );
      const ringMat = new THREE.MeshBasicMaterial({
        color: isSelected ? '#C84B31' : moodColor,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: isSelected ? 0.95 : 0.7,
      });
      const ring = new THREE.Mesh(ringGeo, ringMat);
      ring.name = 'pin-halo';
      ring.position.z = 0.008;
      pinContainer.add(ring);

      // Vertical lantern stem
      const stemHeight = isSelected ? 0.17 : 0.11;
      const stemGeo = new THREE.CylinderGeometry(0.004, 0.004, stemHeight, 8);
      stemGeo.rotateX(Math.PI / 2);
      const stemMat = new THREE.MeshBasicMaterial({ color: '#2B2520' });
      const stem = new THREE.Mesh(stemGeo, stemMat);
      stem.position.z = stemHeight / 2;
      pinContainer.add(stem);

      // Glowing Lantern Orb
      const orbGeo = new THREE.SphereGeometry(isSelected ? 0.044 : 0.03, 16, 16);
      const orbMat = new THREE.MeshStandardMaterial({
        color: isSelected ? '#C84B31' : moodColor,
        emissive: isSelected ? '#E05A3C' : moodColor,
        emissiveIntensity: isSelected ? 1.1 : 0.55,
        roughness: 0.3,
      });
      const orb = new THREE.Mesh(orbGeo, orbMat);
      orb.position.z = stemHeight + 0.015;
      pinContainer.add(orb);

      // Invisible slightly larger hit target for easy clicking
      const hitGeo = new THREE.SphereGeometry(0.08, 8, 8);
      const hitMat = new THREE.MeshBasicMaterial({ visible: false });
      const hitMesh = new THREE.Mesh(hitGeo, hitMat);
      hitMesh.position.z = stemHeight * 0.7;
      pinContainer.add(hitMesh);

      // Slight offset outward along normal
      pinContainer.position.addScaledVector(normal, 0.002);
      pinsGroup.add(pinContainer);
    });
  }, [stories, selectedStoryId]);

  // Sync Draft Coordinate Pin
  useEffect(() => {
    const refs = sceneRefs.current;
    if (!refs) return;
    const { draftPinGroup } = refs;

    while (draftPinGroup.children.length > 0) {
      draftPinGroup.remove(draftPinGroup.children[0]);
    }

    if (!draftCoordinates) return;

    const pos = latLngToVector3(draftCoordinates.lat, draftCoordinates.lng, GLOBE_RADIUS);
    const pin = new THREE.Group();
    pin.position.copy(pos);
    pin.lookAt(pos.clone().multiplyScalar(2));

    const ringGeo = new THREE.RingGeometry(0.04, 0.068, 32);
    const ringMat = new THREE.MeshBasicMaterial({
      color: '#C84B31',
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.9,
    });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.name = 'draft-ring';
    ring.position.z = 0.01;
    pin.add(ring);

    const orbGeo = new THREE.SphereGeometry(0.038, 16, 16);
    const orbMat = new THREE.MeshStandardMaterial({
      color: '#E5A93C',
      emissive: '#C84B31',
      emissiveIntensity: 0.9,
    });
    const orb = new THREE.Mesh(orbGeo, orbMat);
    orb.position.z = 0.14;
    pin.add(orb);

    const stemGeo = new THREE.CylinderGeometry(0.005, 0.005, 0.14, 8);
    stemGeo.rotateX(Math.PI / 2);
    const stem = new THREE.Mesh(stemGeo, new THREE.MeshBasicMaterial({ color: '#C84B31' }));
    stem.position.z = 0.07;
    pin.add(stem);

    draftPinGroup.add(pin);
  }, [draftCoordinates]);

  // Smooth Camera Fly-To when focusCoordinates changes
  useEffect(() => {
    const refs = sceneRefs.current;
    if (!refs || !focusCoordinates) return;
    const currentDist = refs.camera.position.length();
    const targetDist = Math.min(currentDist, 4.3);
    refs.flyTarget = latLngToVector3(focusCoordinates.lat, focusCoordinates.lng, targetDist);
  }, [focusCoordinates]);

  return (
    <div
      ref={containerRef}
      className="w-full h-full relative select-none touch-none"
      aria-label="Peta Dunia 3D Sanctum"
    />
  );
};
