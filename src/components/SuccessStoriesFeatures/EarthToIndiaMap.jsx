'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import * as THREE from 'three';
import {
  MapPin,
  RotateCcw,
  ZoomIn,
  ArrowLeft,
  Briefcase,
  Layers,
  ExternalLink
} from 'lucide-react';
import '../../styles/earthToIndiaMap.css';
import { CITY_HUBS, ALL_REAL_CLIENTS } from './allClientsData';

// India Mainland SVG path for the 3D extruded map
const INDIA_MAINLAND_PATH = `M 150.5 20.0 L 139.8 25.0 L 132.0 23.6 L 132.7 27.8 L 122.0 27.8 L 108.5 42.1 L 106.3 50.0 L 107.0 57.1 L 125.6 67.8 L 127.7 72.1 L 126.3 79.9 L 121.3 86.3 L 123.4 114.2 L 127.0 122.0 L 142.0 130.6 L 147.0 137.7 L 141.3 144.8 L 140.6 161.2 L 132.7 173.4 L 124.9 177.7 L 115.6 196.2 L 104.9 203.3 L 94.9 219.0 L 76.4 222.6 L 73.5 216.9 L 67.8 216.2 L 52.1 236.9 L 49.2 236.9 L 45.0 247.6 L 47.1 254.0 L 55.7 261.8 L 57.8 271.8 L 67.1 281.8 L 70.6 290.4 L 59.2 296.1 L 35.7 292.5 L 34.3 299.6 L 27.1 299.6 L 24.3 302.5 L 20.0 316.1 L 27.1 328.9 L 35.7 336.0 L 33.6 342.4 L 35.0 351.7 L 57.8 376.7 L 64.9 381.0 L 78.5 382.4 L 100.6 371.7 L 103.5 374.5 L 104.9 381.7 L 101.3 389.5 L 101.3 405.2 L 114.2 475.1 L 134.1 515.1 L 143.4 550.8 L 160.5 580.7 L 160.5 596.4 L 162.0 587.8 L 164.8 592.8 L 163.4 596.4 L 167.7 597.1 L 167.0 605.7 L 175.5 627.8 L 184.8 638.5 L 199.8 644.2 L 211.2 640.6 L 222.6 623.5 L 236.9 617.8 L 239.0 603.5 L 251.8 592.8 L 254.7 582.1 L 252.6 563.6 L 256.8 558.6 L 261.1 544.3 L 257.6 503.0 L 259.0 492.3 L 263.3 488.0 L 273.2 485.1 L 280.4 477.3 L 291.1 475.1 L 299.6 466.6 L 301.8 459.4 L 337.5 430.2 L 356.0 408.8 L 379.5 396.7 L 388.1 383.8 L 388.8 372.4 L 392.4 367.4 L 420.9 365.3 L 428.1 361.0 L 429.5 346.7 L 426.6 327.5 L 419.5 316.8 L 420.2 303.2 L 412.4 294.6 L 422.3 286.8 L 424.5 275.4 L 428.1 275.4 L 430.9 282.5 L 438.8 289.7 L 451.6 292.5 L 470.9 290.4 L 475.8 295.4 L 462.3 303.9 L 458.0 320.3 L 465.9 332.5 L 472.3 334.6 L 477.3 331.7 L 480.8 333.9 L 485.8 348.2 L 490.1 352.4 L 498.7 353.9 L 506.5 348.2 L 507.2 333.9 L 512.2 318.9 L 525.1 309.6 L 530.8 298.9 L 543.6 253.3 L 556.5 242.6 L 568.6 241.9 L 575.0 237.6 L 579.3 215.5 L 575.7 206.2 L 562.9 201.9 L 564.3 200.5 L 557.9 189.1 L 547.9 181.2 L 537.2 189.8 L 527.2 188.4 L 522.2 184.8 L 515.1 189.8 L 510.1 198.3 L 498.0 201.9 L 495.8 206.9 L 487.3 211.9 L 488.0 214.8 L 484.4 218.3 L 473.7 221.2 L 467.3 219.7 L 467.3 225.5 L 463.0 230.4 L 466.6 239.7 L 463.7 241.9 L 423.8 242.6 L 419.5 224.0 L 413.8 215.5 L 402.4 219.7 L 403.1 224.7 L 395.9 234.0 L 395.2 251.1 L 388.8 252.6 L 383.8 248.3 L 377.4 251.8 L 369.6 247.6 L 360.3 248.3 L 357.4 243.3 L 348.9 245.4 L 338.2 239.0 L 337.5 233.3 L 327.5 229.0 L 312.5 230.4 L 311.8 232.6 L 302.5 229.7 L 300.4 225.5 L 283.9 221.9 L 258.3 204.8 L 261.1 196.2 L 269.0 186.9 L 269.0 171.9 L 254.7 164.1 L 254.7 161.2 L 246.1 155.5 L 241.9 156.3 L 230.4 142.0 L 232.6 137.7 L 242.6 132.7 L 245.4 127.0 L 244.7 119.9 L 239.0 112.0 L 239.7 105.6 L 236.2 104.2 L 244.0 98.5 L 258.3 75.6 L 259.0 66.4 L 254.7 52.8 L 249.7 48.5 L 234.0 45.0 L 231.9 47.8 L 219.0 50.0 L 209.8 56.4 L 204.1 56.4 L 201.2 50.7 L 191.9 48.5 L 186.9 40.0 L 171.9 31.4 L 163.4 21.4 L 158.4 22.9 Z`;

// Islands (Andaman & Nicobar, Lakshadweep)
const INDIA_ISLAND_PATHS = [
  'M 505.1 511.5 L 503.7 512.2 L 500.8 516.5 L 500.8 524.4 L 493.7 535.1 L 494.4 546.5 L 493.0 553.6 L 492.3 563.6 L 494.4 572.9 L 493.7 580.7 L 498.7 582.1 L 503.7 575.7 L 503.7 563.6 L 507.9 558.6 L 510.1 548.6 L 508.7 536.5 L 510.8 527.2 L 507.9 520.8 L 506.5 512.9 Z',
  'M 524.4 632.1 L 522.9 635.6 L 524.4 641.4 L 520.8 644.9 L 521.5 650.6 L 526.5 657.0 L 530.8 655.6 L 533.6 649.9 L 532.2 646.3 L 530.8 639.9 L 526.5 632.8 Z',
  'M 144.8 592.1 L 145.6 596.4 L 149.1 596.4 L 150.5 592.1 L 154.1 594.3 L 159.1 596.4 L 159.1 592.1 L 154.8 591.4 L 146.3 590.7 Z',
  'M 519.4 617.1 L 518.6 620.7 L 516.5 624.9 L 517.9 628.5 L 520.8 631.4 L 522.2 629.9 L 521.5 625.7 L 520.1 622.8 L 522.2 620.7 L 520.1 617.1 Z'
];

// Verified photographs for Stage 06 Close-up exploration
const CITY_IMAGE_MAP = {
  pune: {
    photo: '/images/cities/pune.webp',
    officePhoto: '/images/contact/office_pune.webp',
    label: 'Pune, Maharashtra',
    subtitle: 'Auto & CleanTech Corridor'
  },
  jaipur: {
    photo: '/images/cities/jaipur.webp',
    officePhoto: '/images/contact/office_jaipur.webp',
    label: 'Jaipur, Rajasthan',
    subtitle: 'North-West Regional Hub'
  },
  ahmedabad: {
    photo: '/images/cities/ahmedabad.webp',
    officePhoto: '/images/contact/office_ahmedabad.webp',
    label: 'Ahmedabad, Gujarat',
    subtitle: 'West Industrial & Robotics Hub'
  },
  bangalore: {
    photo: '/images/cities/bangalore.webp',
    officePhoto: '/images/contact/office_bengaluru.webp',
    label: 'Bengaluru, Karnataka',
    subtitle: 'South Tech & Infrastructure Hub'
  }
};

// Cinematic cubic bezier easing function
const easeInOutCubic = (t) => {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
};

export const EarthToIndiaMap = ({
  selectedHubId = 'pune',
  onSelectHub,
  onExploreCity
}) => {
  // Animation Phase State Machine:
  // 1. EARTH_VIEW (0 - 1.5s)
  // 2. ZOOM_TO_INDIA (1.5 - 3.0s)
  // 3. INDIA_REVEAL (3.0 - 3.5s)
  // 4. NETWORK_REVEAL (3.5 - 4.5s)
  // 5. CITY_FOCUS (interactive on click)
  // 6. LOCATION_CLOSEUP (interactive modal/vignette)
  const [animStage, setAnimStage] = useState('EARTH_VIEW');
  const [isCloseupOpen, setIsCloseupOpen] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
  const [revealedPins, setRevealedPins] = useState([]);
  const [routeProgress, setRouteProgress] = useState(0);

  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const threeStateRef = useRef(null);
  const startTimeRef = useRef(0);
  const animFrameIdRef = useRef(null);
  const mouseParallaxRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });
  const hasCompletedIntroRef = useRef(false);

  // Viewport IntersectionObserver (starts animation when >= 35% visible)
  useEffect(() => {
    if (!containerRef.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasStarted && !hasCompletedIntroRef.current) {
          setHasStarted(true);
          startTimeRef.current = performance.now();
        }
      },
      { threshold: 0.35 }
    );
    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, [hasStarted]);

  // Mouse Parallax Listener
  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      mouseParallaxRef.current.targetX = x * 0.4;
      mouseParallaxRef.current.targetY = y * 0.4;
    };

    const node = containerRef.current;
    if (node) {
      node.addEventListener('mousemove', handleMouseMove, { passive: true });
    }
    return () => {
      if (node) node.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  // Initialize Three.js 3D Earth Scene
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const width = canvas.clientWidth || 440;
    const height = canvas.clientHeight || 460;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.set(0, 0, 3.4);

    const renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance'
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    // Warm Ambient and Directional Sunlight
    const ambientLight = new THREE.AmbientLight(0xfff5ea, 1.2);
    scene.add(ambientLight);

    const sunLight = new THREE.DirectionalLight(0xffedd9, 2.4);
    sunLight.position.set(5, 3, 5);
    scene.add(sunLight);

    // Warm atmospheric rim light (signature Growthora orange glow)
    const rimLight = new THREE.DirectionalLight(0xff6b00, 1.8);
    rimLight.position.set(-5, -2, -3);
    scene.add(rimLight);

    // Earth Sphere Group
    const earthGroup = new THREE.Group();
    scene.add(earthGroup);

    // Texture Loader
    const textureLoader = new THREE.TextureLoader();
    const dayMap = textureLoader.load('/images/earth/earth_daymap.jpg');
    const normalMap = textureLoader.load('/images/earth/earth_normal.jpg');
    const specMap = textureLoader.load('/images/earth/earth_specular.jpg');
    const cloudsMap = textureLoader.load('/images/earth/earth_clouds.png');

    // 1. Realistic Earth Surface Mesh
    const earthGeo = new THREE.SphereGeometry(1.0, 64, 64);
    const earthMat = new THREE.MeshPhongMaterial({
      map: dayMap,
      normalMap: normalMap,
      specularMap: specMap,
      specular: new THREE.Color(0x333333),
      shininess: 15
    });
    const earthMesh = new THREE.Mesh(earthGeo, earthMat);
    earthGroup.add(earthMesh);

    // 2. Translucent Cloud Layer
    const cloudsGeo = new THREE.SphereGeometry(1.018, 64, 64);
    const cloudsMat = new THREE.MeshLambertMaterial({
      map: cloudsMap,
      transparent: true,
      opacity: 0.42,
      blending: THREE.NormalBlending
    });
    const cloudsMesh = new THREE.Mesh(cloudsGeo, cloudsMat);
    earthGroup.add(cloudsMesh);

    // 3. Signature Warm Atmospheric Halo (Growthora Orange Glow)
    const atmosphereGeo = new THREE.SphereGeometry(1.09, 48, 48);
    const atmosphereMat = new THREE.ShaderMaterial({
      transparent: true,
      side: THREE.BackSide,
      blending: THREE.AdditiveBlending,
      uniforms: {
        glowColor: { value: new THREE.Color(0xff6b00) }
      },
      vertexShader: `
        varying vec3 vNormal;
        void main() {
          vNormal = normalize(normalMatrix * normal);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        varying vec3 vNormal;
        uniform vec3 glowColor;
        void main() {
          float intensity = pow(0.65 - dot(vNormal, vec3(0, 0, 1.0)), 2.8);
          gl_FragColor = vec4(glowColor, intensity * 0.85);
        }
      `
    });
    const atmosphereMesh = new THREE.Mesh(atmosphereGeo, atmosphereMat);
    earthGroup.add(atmosphereMesh);

    // Initial orientation: Slowly spinning globe
    earthGroup.rotation.y = 0.5;
    earthGroup.rotation.x = 0.15;

    threeStateRef.current = {
      scene,
      camera,
      renderer,
      earthGroup,
      cloudsMesh,
      atmosphereMesh,
      earthMat
    };

    // Resize Handler
    const handleResize = () => {
      if (!canvas || !canvas.parentElement) return;
      const w = canvas.parentElement.clientWidth || 440;
      const h = canvas.parentElement.clientHeight || 460;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      if (animFrameIdRef.current) cancelAnimationFrame(animFrameIdRef.current);
      renderer.dispose();
      earthGeo.dispose();
      earthMat.dispose();
      cloudsGeo.dispose();
      cloudsMat.dispose();
      atmosphereGeo.dispose();
      atmosphereMat.dispose();
      dayMap.dispose();
      normalMap.dispose();
      specMap.dispose();
      cloudsMap.dispose();
    };
  }, []);

  // Main 60 FPS Cinematic Animation Loop (0 - 4.5s Timeline)
  useEffect(() => {
    if (!hasStarted) return;

    // Target Orientation to center on India:
    // India Lat: ~20.6°N to 22°N, Lon: ~79°E
    // Rotating around Y and X to face camera directly
    const targetRotY = -((79.0 + 90.0 + 26.0) * (Math.PI / 180));
    const targetRotX = 22.0 * (Math.PI / 180);

    const animate = (currentTime) => {
      const elapsed = (currentTime - startTimeRef.current) / 1000; // in seconds
      const threeState = threeStateRef.current;

      // Mouse Parallax Smoothing
      mouseParallaxRef.current.x +=
        (mouseParallaxRef.current.targetX - mouseParallaxRef.current.x) * 0.08;
      mouseParallaxRef.current.y +=
        (mouseParallaxRef.current.targetY - mouseParallaxRef.current.y) * 0.08;

      if (threeState) {
        const { camera, earthGroup, cloudsMesh, renderer, scene } = threeState;

        // Clouds slowly orbit independently
        if (cloudsMesh) cloudsMesh.rotation.y += 0.0006;

        // --- STAGE 01: 3D EARTH VIEW (0 - 1.5s) ---
        if (elapsed < 1.5) {
          setAnimStage('EARTH_VIEW');
          const p = Math.min(1, elapsed / 1.5);
          const eased = easeInOutCubic(p);

          // Scale from 0.65 to 1.0
          const scale = 0.65 + 0.35 * eased;
          earthGroup.scale.set(scale, scale, scale);

          // Gentle continuous vertical rotation
          earthGroup.rotation.y = 0.5 + elapsed * 0.45;
          earthGroup.rotation.x = 0.15 + mouseParallaxRef.current.y * 0.2;
          camera.position.z = 3.4;
        }

        // --- STAGE 02: ZOOM TO INDIA (1.5 - 3.0s) ---
        else if (elapsed >= 1.5 && elapsed < 3.0) {
          setAnimStage('ZOOM_TO_INDIA');
          const p = (elapsed - 1.5) / 1.5;
          const eased = easeInOutCubic(p);

          // Smoothly rotate Earth to position India at front-center
          const startRotY = 0.5 + 1.5 * 0.45;
          const diffY = ((targetRotY - startRotY) % (Math.PI * 2));
          earthGroup.rotation.y = startRotY + diffY * eased;
          earthGroup.rotation.x = 0.15 + (targetRotX - 0.15) * eased;

          // Camera zooms smoothly in towards India (3.4 -> 1.55)
          camera.position.z = 3.4 - 1.85 * eased;

          // Subtle parallax tracking
          camera.position.x = mouseParallaxRef.current.x * 0.3;
          camera.position.y = -mouseParallaxRef.current.y * 0.3;
        }

        // --- STAGE 03: INDIA MAP REVEAL (3.0 - 3.5s) ---
        else if (elapsed >= 3.0 && elapsed < 3.5) {
          setAnimStage('INDIA_REVEAL');
          const p = (elapsed - 3.0) / 0.5;
          const eased = easeInOutCubic(p);

          // Earth fades and scales as 3D branded India map settles in
          earthGroup.scale.set(1.0 + 0.3 * eased, 1.0 + 0.3 * eased, 1.0 + 0.3 * eased);
          camera.position.z = 1.55 - 0.25 * eased;
        }

        // --- STAGE 04: NETWORK REVEAL (3.5 - 4.5s) ---
        else if (elapsed >= 3.5 && elapsed < 4.5) {
          setAnimStage('NETWORK_REVEAL');
          const p = (elapsed - 3.5) / 1.0;
          setRouteProgress(Math.min(1, p * 1.2));

          // Sequentially reveal 4 pins: Jaipur -> Ahmedabad -> Pune -> Bengaluru
          const pins = [];
          if (p >= 0.1) pins.push('jaipur');
          if (p >= 0.35) pins.push('ahmedabad');
          if (p >= 0.6) pins.push('pune');
          if (p >= 0.85) pins.push('bangalore');
          setRevealedPins(pins);
        }

        // --- STAGE 05: INTERACTIVE CITY FOCUS / SETTLED (4.5s+) ---
        else {
          setAnimStage('CITY_FOCUS');
          setRevealedPins(['jaipur', 'ahmedabad', 'pune', 'bangalore']);
          setRouteProgress(1);
          hasCompletedIntroRef.current = true;
        }

        renderer.render(scene, camera);
      }

      // Keep rendering during intro or when closeup is closed
      if (elapsed < 4.6 || animStage === 'EARTH_VIEW' || animStage === 'ZOOM_TO_INDIA') {
        animFrameIdRef.current = requestAnimationFrame(animate);
      }
    };

    animFrameIdRef.current = requestAnimationFrame(animate);
    return () => {
      if (animFrameIdRef.current) cancelAnimationFrame(animFrameIdRef.current);
    };
  }, [hasStarted, animStage]);

  // Restart 3D Intro Experience
  const handleReplay = useCallback(() => {
    setIsCloseupOpen(false);
    setHasStarted(true);
    setRevealedPins([]);
    setRouteProgress(0);
    hasCompletedIntroRef.current = false;
    startTimeRef.current = performance.now();
  }, []);

  // Handle City Selection
  const handlePinClick = (hubId) => {
    if (onSelectHub) onSelectHub(hubId);
  };

  // Open Stage 06 Close-Up Exploration
  const handleOpenCloseup = () => {
    setIsCloseupOpen(true);
  };

  const handleCloseCloseup = () => {
    setIsCloseupOpen(false);
  };

  const selectedCityData = CITY_IMAGE_MAP[selectedHubId] || CITY_IMAGE_MAP.pune;
  const activeHubInfo = CITY_HUBS.find((h) => h.id === selectedHubId) || CITY_HUBS[0];

  // Dynamic zoom pan offsets based on selected hub
  const getCityTransform = () => {
    if (animStage !== 'CITY_FOCUS') {
      return 'translate(0px, 0px) scale(0.96)';
    }
    switch (selectedHubId) {
      case 'jaipur':
        return 'translate(18px, 20px) scale(1.05)';
      case 'ahmedabad':
        return 'translate(30px, 0px) scale(1.05)';
      case 'pune':
        return 'translate(22px, -18px) scale(1.05)';
      case 'bangalore':
        return 'translate(-5px, -35px) scale(1.05)';
      default:
        return 'translate(0px, 0px) scale(0.96)';
    }
  };

  return (
    <div
      className="e2i-root"
      ref={containerRef}
      role="region"
      aria-label="Interactive 3D Earth to India Success Map"
    >
      {/* 3D WebGL Canvas for Realistic Earth (Stages 01 & 02) */}
      <canvas
        ref={canvasRef}
        className={`e2i-webgl-canvas ${
          animStage === 'EARTH_VIEW' || animStage === 'ZOOM_TO_INDIA'
            ? 'is-active'
            : 'is-faded'
        }`}
      />

      {/* Pulsing India Boundary Glow Overlay on Globe during Stage 02 */}
      {animStage === 'ZOOM_TO_INDIA' && (
        <div className="e2i-india-globe-glow" aria-hidden="true">
          <div className="e2i-glow-ring ring-1" />
          <div className="e2i-glow-ring ring-2" />
          <span className="e2i-glow-label">Targeting India</span>
        </div>
      )}

      {/* 3D Extruded Branded India Map (Stages 03, 04, 05) */}
      <div
        className={`e2i-india-map-container ${
          animStage === 'INDIA_REVEAL' ||
          animStage === 'NETWORK_REVEAL' ||
          animStage === 'CITY_FOCUS'
            ? 'is-visible'
            : 'is-hidden'
        }`}
        style={{
          transform: getCityTransform(),
          transition: 'transform 0.85s cubic-bezier(0.16, 1, 0.3, 1)'
        }}
      >
        <svg
          viewBox="-15 -20 650 710"
          className="e2i-india-svg"
          xmlns="http://www.w3.org/2000/svg"
          aria-label="3D India Map with Growthora Network Hubs"
        >
          <defs>
            {/* 3D Extrusion Side Wall Gradients */}
            <linearGradient id="e2iExtrusionGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFA870" />
              <stop offset="40%" stopColor="#FF7826" />
              <stop offset="100%" stopColor="#E65100" />
            </linearGradient>

            <linearGradient id="e2iDeepBaseGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#FF701E" />
              <stop offset="100%" stopColor="#C93F00" />
            </linearGradient>

            {/* Clean Ivory Top Surface Gradient */}
            <linearGradient id="e2iTopSurfaceGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="70%" stopColor="#FFFDFC" />
              <stop offset="100%" stopColor="#FFF6EE" />
            </linearGradient>

            {/* Pin Shadows */}
            <filter id="e2iPinShadow" x="-50%" y="-50%" width="200%" height="200%">
              <feDropShadow dx="0" dy="2.5" stdDeviation="3" floodColor="#351044" floodOpacity="0.25" />
            </filter>

            <filter id="e2iPinActiveGlow" x="-60%" y="-60%" width="220%" height="220%">
              <feDropShadow dx="0" dy="3.5" stdDeviation="5" floodColor="#FF6B00" floodOpacity="0.55" />
            </filter>
          </defs>

          {/* 1. LAYER: Ambient Drop Shadow */}
          <path
            d={INDIA_MAINLAND_PATH}
            fill="rgba(53, 16, 68, 0.08)"
            transform="translate(12, 20)"
            className="e2i-ambient-shadow"
          />

          {/* 2. LAYER: 3D Extruded Deep Base */}
          <path
            d={INDIA_MAINLAND_PATH}
            fill="url(#e2iDeepBaseGrad)"
            transform="translate(8, 13)"
          />

          {/* 3. LAYER: 3D Extruded Mid Wall */}
          <path
            d={INDIA_MAINLAND_PATH}
            fill="url(#e2iExtrusionGrad)"
            transform="translate(4, 8)"
          />

          {/* 4. LAYER: 3D Top Bevel Edge */}
          <path
            d={INDIA_MAINLAND_PATH}
            fill="#FFAE7B"
            transform="translate(2, 3)"
          />

          {/* 5. LAYER: Top Surface Map (Warm Ivory) */}
          <path
            d={INDIA_MAINLAND_PATH}
            fill="url(#e2iTopSurfaceGrad)"
            stroke="#FFC2A1"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />

          {/* Island Layers */}
          {INDIA_ISLAND_PATHS.map((islandPath, iIdx) => (
            <g key={`island-${iIdx}`}>
              <path
                d={islandPath}
                fill="url(#e2iExtrusionGrad)"
                transform="translate(3, 6)"
              />
              <path
                d={islandPath}
                fill="url(#e2iTopSurfaceGrad)"
                stroke="#FFC2A1"
                strokeWidth="1.2"
              />
            </g>
          ))}

          {/* Animated Progressive Dotted Network Connection Route */}
          {/* Jaipur (166.5, 239) -> Ahmedabad (105.1, 322.6) -> Pune (129.6, 419.4) -> Bengaluru (201.1, 538.6) */}
          <path
            id="e2iNetworkRoute"
            d="M 166.5 239.0 C 130 265, 108 290, 105.1 322.6 C 102 360, 116 385, 129.6 419.4 C 148 465, 185 495, 201.1 538.6"
            fill="none"
            stroke="#FF6B00"
            strokeWidth="2.4"
            strokeDasharray="5 5"
            strokeLinecap="round"
            className="e2i-network-path"
            style={{
              strokeDashoffset: (1 - routeProgress) * 400,
              opacity: routeProgress > 0 ? 1 : 0
            }}
          />

          {/* Interactive City Hub Pins */}
          {CITY_HUBS.map((hub) => {
            const isSelected = selectedHubId === hub.id;
            const isRevealed =
              hasCompletedIntroRef.current || revealedPins.includes(hub.id);

            const pillOffsets = {
              jaipur: { x: 16, y: -12, w: 68 },
              ahmedabad: { x: 16, y: -12, w: 96 },
              pune: { x: 16, y: -12, w: 64 },
              bangalore: { x: 16, y: -12, w: 86 }
            };
            const pill = pillOffsets[hub.id] || { x: 16, y: -12, w: 72 };

            return (
              <g
                key={hub.id}
                className={`e2i-hub-pin-group ${isSelected ? 'is-selected' : ''} ${
                  isRevealed ? 'is-revealed' : 'is-hidden-pin'
                }`}
                onClick={() => handlePinClick(hub.id)}
                role="button"
                tabIndex={0}
                aria-label={`Select ${hub.name} Hub`}
                style={{ cursor: 'pointer' }}
              >
                {/* Concentric Ground Ripple Waves */}
                <ellipse
                  cx={hub.cx}
                  cy={hub.cy}
                  rx={isSelected ? 26 : 16}
                  ry={isSelected ? 13 : 8}
                  className={`e2i-ripple outer ${isSelected ? 'active' : ''}`}
                />
                <ellipse
                  cx={hub.cx}
                  cy={hub.cy}
                  rx={isSelected ? 15 : 9}
                  ry={isSelected ? 7.5 : 4.5}
                  className={`e2i-ripple inner ${isSelected ? 'active' : ''}`}
                />

                {/* Teardrop Pin Graphic */}
                <g
                  transform={`translate(${hub.cx}, ${hub.cy})`}
                  filter={isSelected ? 'url(#e2iPinActiveGlow)' : 'url(#e2iPinShadow)'}
                  className="e2i-pin-marker"
                >
                  <path
                    d="M 0 0 C -4 -4.8 -8 -10 -8 -15 A 8 8 0 1 1 8 -15 C 8 -10 4 -4.8 0 0 Z"
                    fill="#FF6B00"
                    stroke="#FFFFFF"
                    strokeWidth="1.6"
                    strokeLinejoin="round"
                  />
                  <circle cx="0" cy="-15" r="3" fill="#FFFFFF" />
                </g>

                {/* Pill Label Tag */}
                <g
                  transform={`translate(${hub.cx + pill.x}, ${hub.cy + pill.y - 12})`}
                  className={`e2i-pill-tag ${isSelected ? 'selected' : ''}`}
                >
                  <rect
                    x="0"
                    y="0"
                    width={pill.w}
                    height="24"
                    rx="12"
                    fill={isSelected ? '#FF6B00' : '#351044'}
                    stroke={isSelected ? '#FFFFFF' : 'rgba(255, 255, 255, 0.25)'}
                    strokeWidth={isSelected ? '1.5' : '0.8'}
                    filter="drop-shadow(0 2px 6px rgba(53, 16, 68, 0.25))"
                  />
                  <text
                    x={pill.w / 2}
                    y="16"
                    fill="#FFFFFF"
                    fontSize="11.5"
                    fontWeight="700"
                    textAnchor="middle"
                    fontFamily="inherit"
                  >
                    {hub.name}
                  </text>
                </g>
              </g>
            );
          })}
        </svg>
      </div>

      {/* STAGE 06: Circular Location Close-up Vignette (On Exploration Click) */}
      {isCloseupOpen && (
        <div className="e2i-closeup-overlay" role="dialog" aria-modal="true">
          <div className="e2i-closeup-card">
            <button
              type="button"
              className="e2i-closeup-back-btn"
              onClick={handleCloseCloseup}
              aria-label="Back to India Map"
            >
              <ArrowLeft size={16} />
              <span>Back to India Map</span>
            </button>

            {/* Circular Vignette Frame matching Reference Stage 06 */}
            <div className="e2i-circular-portal">
              <div className="e2i-portal-pin-badge" aria-hidden="true">
                <MapPin size={18} />
              </div>
              <img
                src={selectedCityData.photo}
                alt={`${selectedCityData.label} city view`}
                className="e2i-portal-img"
              />
              <div className="e2i-portal-gradient" aria-hidden="true" />
              <div className="e2i-portal-caption">
                <h4 className="e2i-portal-city">{selectedCityData.label}</h4>
                <span className="e2i-portal-sub">{selectedCityData.subtitle}</span>
              </div>
            </div>

            {/* Quick Metrics & Close-up CTA */}
            <div className="e2i-closeup-footer">
              <div className="e2i-closeup-meta-row">
                <span className="e2i-meta-pill">
                  <Briefcase size={13} />
                  <span>{activeHubInfo.storiesCount || '8+'} Success Stories</span>
                </span>
                <span className="e2i-meta-pill">
                  <Layers size={13} />
                  <span>{activeHubInfo.industriesCount || '3+'} Industries</span>
                </span>
              </div>
              <button
                type="button"
                className="e2i-closeup-explore-btn"
                onClick={() => {
                  handleCloseCloseup();
                  if (onExploreCity) onExploreCity(selectedHubId);
                }}
              >
                <span>View {activeHubInfo.cityName} Case Records</span>
                <ExternalLink size={14} />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Floating Action Bar: Replay Intro & Deep City Zoom Trigger */}
      <div className="e2i-controls-bar">
        <button
          type="button"
          className="e2i-btn-ctrl"
          onClick={handleReplay}
          title="Replay 3D Earth-to-India Animation"
          aria-label="Replay 3D Earth-to-India Animation"
        >
          <RotateCcw size={13} />
          <span>Replay 3D Intro</span>
        </button>

        {animStage === 'CITY_FOCUS' && !isCloseupOpen && (
          <button
            type="button"
            className="e2i-btn-ctrl e2i-btn-highlight"
            onClick={handleOpenCloseup}
            title={`Explore ${activeHubInfo.cityName} close-up view`}
            aria-label={`Explore ${activeHubInfo.cityName} close-up view`}
          >
            <ZoomIn size={13} />
            <span>{activeHubInfo.cityName} View</span>
          </button>
        )}
      </div>
    </div>
  );
};

export default EarthToIndiaMap;
