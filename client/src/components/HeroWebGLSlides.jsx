import React, { useEffect, useRef, useState, useCallback } from 'react';
import { Capacitor } from '@capacitor/core';

const SLIDE_DURATION = 3000; // 3 seconds industry standard

const getSlides = (isNative) => [
  {
    id: 'notes',
    tag: 'CORE CURRICULUM • 8 SUBJECTS',
    title: 'Complete B.Tech Semester Notes',
    desc: 'Structured lecture notes, Mermaid flowcharts & schematics for BEEE, Maths I/II, Physics, C, Python, DSA & AI/ML.',
    cta: 'Browse Subjects →',
    action: 'catalog',
    colorHex: 0x00f0ff,
    colorCss: '#00f0ff',
    shape: 'icosa'
  },
  {
    id: 'ai',
    tag: "BHAVYA'S AI STUDIO • SMART ROUTER",
    title: 'Generate Custom Study Notes & Slides',
    desc: 'Interactive text/diagram sliders, AI Tutor chat, KaTeX derivations & 16:9 study slides synced to your account.',
    cta: 'Open AI Studio →',
    action: 'ai-studio',
    colorHex: 0xff2a6d,
    colorCss: '#ff2a6d',
    shape: 'torusKnot'
  },
  {
    id: 'papers',
    tag: '2026 EXAM READY • SOLVED PYQS',
    title: 'Expected Sessional & End-Sem Papers',
    desc: 'Official 30-Mark & 60-Mark 4-section question papers with complete step-by-step model solutions & marking keys.',
    cta: 'View Exam Papers →',
    action: 'question-papers',
    colorHex: 0xffaa00,
    colorCss: '#ffaa00',
    shape: 'octa'
  },
  {
    id: 'revision',
    tag: 'FAST-TRACK CRAM • KATEX ENGINE',
    title: 'Crisp Exam Revision & Formula Decks',
    desc: 'High-yield unit cram cards, stacked textbook formulas and instant cross-subject search (Ctrl+K).',
    cta: 'Start Fast Revision →',
    action: 'short-notes',
    colorHex: 0xc084fc,
    colorCss: '#c084fc',
    shape: 'dodeca'
  },
  {
    id: 'labs',
    tag: isNative ? '55+ LABS • OFFLINE PDFS READY' : '55+ LABS & SIGNED APK v2.1',
    title: isNative ? 'Verified Lab Codes & Viva Bank' : 'Verified Lab Codes & Mobile App',
    desc: isNative
      ? 'Standalone C, Python & BEEE practical codes with outputs, algorithms and examiner Viva Q&As.'
      : 'Standalone C, Python & BEEE practical codes with outputs, Viva bank & lightweight Campus Notes Android APK.',
    cta: 'Open Lab Manuals →',
    action: 'downloads-lab',
    colorHex: 0x05ffa1,
    colorCss: '#05ffa1',
    shape: 'torus'
  }
];

export default function HeroWebGLSlides({ onNavigate, onScrollToCatalog }) {
  const isNative = Capacitor.isNativePlatform();
  const slides = React.useMemo(() => getSlides(isNative), [isNative]);

  const [activeSlide, setActiveSlide] = useState(0);
  const [transitioning, setTransitioning] = useState(false);

  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const fillRefs = useRef([]);
  const isHoveredRef = useRef(false);
  const isVisibleRef = useRef(true);
  const slideStartRef = useRef(performance.now());
  const activeSlideRef = useRef(0);
  const targetColorHexRef = useRef(slides[0].colorHex);
  const targetColorRef = useRef(null);
  const targetShapeRef = useRef(slides[0].shape);
  const mouseNDCRef = useRef({ x: 0, y: 0 });
  const coreMeshRef = useRef(null);
  const shapesRef = useRef(null);

  const goToSlide = useCallback((nextIdx) => {
    const normalized = (nextIdx + slides.length) % slides.length;
    activeSlideRef.current = normalized;
    slideStartRef.current = performance.now();
    setTransitioning(true);

    setTimeout(() => {
      setActiveSlide(normalized);
      const s = slides[normalized];
      targetColorHexRef.current = s.colorHex;
      if (targetColorRef.current) {
        targetColorRef.current.setHex(s.colorHex);
      }
      targetShapeRef.current = s.shape;
      if (coreMeshRef.current && shapesRef.current?.[s.shape]) {
        coreMeshRef.current.geometry = shapesRef.current[s.shape];
      }
      setTransitioning(false);
    }, 170);

    fillRefs.current.forEach((el, idx) => {
      if (el && idx !== normalized) el.style.width = '0%';
    });
  }, [slides]);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    let disposed = false;
    let cleanupScene = () => {};

    // Slide progress fallback ticker runs smoothly immediately before Three.js async chunk completes
    let tickerId = 0;
    let webglActive = false;
    const tickSlidesOnly = () => {
      if (webglActive || disposed) return;
      tickerId = requestAnimationFrame(tickSlidesOnly);
      if (document.hidden || !isVisibleRef.current || isHoveredRef.current) return;
      const elapsed = performance.now() - slideStartRef.current;
      const pct = Math.min(100, (elapsed / SLIDE_DURATION) * 100);
      const curFill = fillRefs.current[activeSlideRef.current];
      if (curFill) curFill.style.width = `${pct}%`;
      if (elapsed >= SLIDE_DURATION) {
        goToSlide(activeSlideRef.current + 1);
      }
    };
    tickerId = requestAnimationFrame(tickSlidesOnly);

    import('three').then((THREE) => {
      if (disposed) return;

      let renderer;
      try {
        renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
        renderer.setClearColor(0x040711, 1);
      } catch {
        return;
      }

      webglActive = true;
      cancelAnimationFrame(tickerId);
      targetColorRef.current = new THREE.Color(targetColorHexRef.current);

      const scene = new THREE.Scene();
      scene.fog = new THREE.FogExp2(0x040711, 0.048);

      const camera = new THREE.PerspectiveCamera(46, 1, 0.1, 100);
      camera.position.set(0, 1.1, 11.5);

      const waveUniforms = {
        uTime: { value: 0 },
        uColor: { value: new THREE.Color(targetColorHexRef.current) }
      };

      const waveGeo = new THREE.PlaneGeometry(36, 18, 52, 26);
      const waveMat = new THREE.ShaderMaterial({
        uniforms: waveUniforms,
        wireframe: true,
        transparent: true,
        vertexShader: `
          uniform float uTime;
          varying float vH;
          void main() {
            vec3 p = position;
            float h = sin(p.x * 0.48 + uTime * 1.9) * cos(p.y * 0.45 + uTime * 1.4) * 0.65
                    + sin(p.x * 0.9 - uTime * 2.4) * 0.22;
            p.z += h;
            vH = h;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
          }
        `,
        fragmentShader: `
          uniform vec3 uColor;
          varying float vH;
          void main() {
            float k = clamp((vH + 0.8) / 1.6, 0.0, 1.0);
            vec3 base = vec3(0.08, 0.10, 0.25);
            gl_FragColor = vec4(mix(base, uColor, k), 0.18 + k * 0.55);
          }
        `
      });
      const waveMesh = new THREE.Mesh(waveGeo, waveMat);
      waveMesh.rotation.x = -Math.PI * 0.44;
      waveMesh.position.set(0, -2.0, -2);
      scene.add(waveMesh);

      const stageGroup = new THREE.Group();
      scene.add(stageGroup);

      const shapes = {
        icosa: new THREE.IcosahedronGeometry(1.55, 1),
        torusKnot: new THREE.TorusKnotGeometry(1.05, 0.34, 72, 12),
        octa: new THREE.OctahedronGeometry(1.65, 1),
        dodeca: new THREE.DodecahedronGeometry(1.5, 0),
        torus: new THREE.TorusGeometry(1.3, 0.42, 14, 48)
      };
      shapesRef.current = shapes;

      const coreMat = new THREE.MeshBasicMaterial({
        color: targetColorHexRef.current,
        wireframe: true,
        transparent: true,
        opacity: 0.72
      });
      const coreMesh = new THREE.Mesh(shapes[targetShapeRef.current] || shapes.icosa, coreMat);
      coreMeshRef.current = coreMesh;
      stageGroup.add(coreMesh);

      const innerGlowMat = new THREE.MeshBasicMaterial({
        color: targetColorHexRef.current,
        transparent: true,
        opacity: 0.14
      });
      const sphereGeo = new THREE.SphereGeometry(0.95, 24, 24);
      stageGroup.add(new THREE.Mesh(sphereGeo, innerGlowMat));

      const ring1Geo = new THREE.TorusGeometry(2.35, 0.025, 12, 80);
      const ring1Mat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.45 });
      const ring1 = new THREE.Mesh(ring1Geo, ring1Mat);
      ring1.rotation.x = Math.PI * 0.35;
      stageGroup.add(ring1);

      const ring2Geo = new THREE.TorusGeometry(2.75, 0.02, 12, 80);
      const ring2Mat = new THREE.MeshBasicMaterial({ color: targetColorHexRef.current, transparent: true, opacity: 0.65 });
      const ring2 = new THREE.Mesh(ring2Geo, ring2Mat);
      ring2.rotation.x = -Math.PI * 0.38;
      stageGroup.add(ring2);

      const P_COUNT = 650;
      const pPos = new Float32Array(P_COUNT * 3);
      for (let i = 0; i < P_COUNT; i++) {
        pPos[i * 3] = (Math.random() - 0.5) * 30;
        pPos[i * 3 + 1] = (Math.random() - 0.5) * 14;
        pPos[i * 3 + 2] = (Math.random() - 0.5) * 26 - 4;
      }
      const pGeo = new THREE.BufferGeometry();
      pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
      const pMat = new THREE.PointsMaterial({
        color: targetColorHexRef.current,
        size: 0.09,
        transparent: true,
        opacity: 0.78,
        blending: THREE.AdditiveBlending
      });
      scene.add(new THREE.Points(pGeo, pMat));

      const handleResize = () => {
        const w = container.clientWidth;
        const h = container.clientHeight;
        if (!w || !h) return;
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
      };
      handleResize();

      const ro = new ResizeObserver(handleResize);
      ro.observe(container);

      const io = new IntersectionObserver(
        ([entry]) => {
          isVisibleRef.current = entry ? entry.isIntersecting : true;
          if (isVisibleRef.current) slideStartRef.current = performance.now();
        },
        { threshold: 0.05 }
      );
      io.observe(container);

      const clock = new THREE.Clock();
      let rafId = 0;
      let morphScale = 1;

      const animate = () => {
        rafId = requestAnimationFrame(animate);
        if (document.hidden || !isVisibleRef.current) return;

        const t = clock.getElapsedTime();
        waveUniforms.uTime.value = t;

        const targetCol = targetColorRef.current;
        waveUniforms.uColor.value.lerp(targetCol, 0.06);
        coreMat.color.lerp(targetCol, 0.06);
        innerGlowMat.color.lerp(targetCol, 0.06);
        ring2Mat.color.lerp(targetCol, 0.06);
        pMat.color.lerp(targetCol, 0.06);

        const isMob = container.clientWidth < 500;
        const targetX = isMob ? 2.0 : 3.9;
        const targetY = isMob ? 0.85 : 0.25;
        const targetScale = isMob ? 0.65 : 1.05;

        stageGroup.position.x += (targetX - stageGroup.position.x) * 0.08;
        stageGroup.position.y += (targetY + Math.sin(t * 1.4) * 0.16 - stageGroup.position.y) * 0.08;
        morphScale += (targetScale - morphScale) * 0.08;
        stageGroup.scale.setScalar(morphScale);

        coreMesh.rotation.y = t * 0.55;
        coreMesh.rotation.x = t * 0.32;
        ring1.rotation.z = t * 0.9;
        ring2.rotation.z = -t * 0.7;

        const m = mouseNDCRef.current;
        camera.position.x += (m.x * 1.2 + Math.sin(t * 0.4) * 0.35 - camera.position.x) * 0.06;
        camera.position.y += (m.y * 0.65 + 1.05 - camera.position.y) * 0.06;
        camera.lookAt(0, 0, 0);

        const pos = pGeo.attributes.position.array;
        for (let i = 0; i < P_COUNT; i++) {
          pos[i * 3 + 2] += 0.045;
          if (pos[i * 3 + 2] > 10) pos[i * 3 + 2] = -16;
        }
        pGeo.attributes.position.needsUpdate = true;

        if (!isHoveredRef.current) {
          const elapsed = performance.now() - slideStartRef.current;
          const pct = Math.min(100, (elapsed / SLIDE_DURATION) * 100);
          const curFill = fillRefs.current[activeSlideRef.current];
          if (curFill) curFill.style.width = `${pct}%`;
          if (elapsed >= SLIDE_DURATION) {
            goToSlide(activeSlideRef.current + 1);
          }
        }

        renderer.render(scene, camera);
      };

      rafId = requestAnimationFrame(animate);

      cleanupScene = () => {
        cancelAnimationFrame(rafId);
        ro.disconnect();
        io.disconnect();
        Object.values(shapes).forEach((g) => g.dispose());
        waveGeo.dispose();
        waveMat.dispose();
        sphereGeo.dispose();
        innerGlowMat.dispose();
        ring1Geo.dispose();
        ring1Mat.dispose();
        ring2Geo.dispose();
        ring2Mat.dispose();
        pGeo.dispose();
        pMat.dispose();
        coreMat.dispose();
        renderer.dispose();
      };
    }).catch(() => {});

    return () => {
      disposed = true;
      cancelAnimationFrame(tickerId);
      cleanupScene();
    };
  }, [slides, goToSlide]);

  const current = slides[activeSlide] || slides[0];

  const handleAction = () => {
    if (current.action === 'catalog') {
      onScrollToCatalog?.();
    } else {
      onNavigate?.(current.action);
    }
  };

  return (
    <div
      ref={containerRef}
      className="hybrid-webgl-banner"
      style={{ '--slide-accent': current.colorCss }}
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        mouseNDCRef.current.x = ((e.clientX - r.left) / r.width) * 2 - 1;
        mouseNDCRef.current.y = -((e.clientY - r.top) / r.height) * 2 + 1;
      }}
      onMouseEnter={() => { isHoveredRef.current = true; }}
      onMouseLeave={() => {
        isHoveredRef.current = false;
        slideStartRef.current = performance.now();
        mouseNDCRef.current = { x: 0, y: 0 };
      }}
    >
      <canvas ref={canvasRef} className="hybrid-webgl-canvas" />
      <div className="hybrid-webgl-scrim" />

      <div className="hybrid-slide-overlay">
        <div className={`hybrid-slide-content ${transitioning ? 'transitioning' : ''}`}>
          <div className="hybrid-slide-tag">{current.tag}</div>
          <h2 className="hybrid-slide-title">{current.title}</h2>
          <p className="hybrid-slide-desc">{current.desc}</p>
          <button type="button" className="hybrid-slide-cta" onClick={handleAction}>
            {current.cta}
          </button>
        </div>
      </div>

      <div className="hybrid-slide-controls">
        <div className="hybrid-dots-row">
          {slides.map((s, idx) => (
            <button
              key={s.id}
              type="button"
              aria-label={`Slide ${idx + 1}: ${s.title}`}
              className={`hybrid-dot-btn ${idx === activeSlide ? 'active' : ''}`}
              onClick={() => goToSlide(idx)}
            >
              <span
                ref={(el) => { fillRefs.current[idx] = el; }}
                className="hybrid-dot-fill"
              />
            </button>
          ))}
        </div>
        <div className="hybrid-arrow-pair">
          <button
            type="button"
            className="hybrid-mini-arrow"
            aria-label="Previous Slide"
            onClick={() => goToSlide(activeSlide - 1)}
          >
            ‹
          </button>
          <button
            type="button"
            className="hybrid-mini-arrow"
            aria-label="Next Slide"
            onClick={() => goToSlide(activeSlide + 1)}
          >
            ›
          </button>
        </div>
      </div>
    </div>
  );
}
