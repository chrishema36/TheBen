import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

const REEL_FRAMES = [
  '/images/stage-arena-gold.webp',
  '/images/crowd-hands-glow.webp',
  '/images/stage-silhouette-smoke.webp',
  '/images/kigali-night-lights.webp',
];

export function HeroPortraitCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [webglReady, setWebglReady] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer | null = null;
    let animationId = 0;
    let disposed = false;
    let resizeObserver: ResizeObserver | null = null;
    let cleanupListeners: (() => void) | null = null;

    // Offscreen live video-reel canvas reflected inside the sunglasses lenses
    const reelCanvas = document.createElement('canvas');
    reelCanvas.width = 512;
    reelCanvas.height = 288;
    const reelCtx = reelCanvas.getContext('2d');

    const loadedImages: HTMLImageElement[] = [];
    REEL_FRAMES.forEach((src) => {
      const img = new Image();
      img.decoding = 'async';
      img.src = src;
      img.onload = () => {
        if (!disposed) loadedImages.push(img);
      };
    });

    // Deterministic bokeh sparks simulating arena lights & phone flashes
    const sparks = Array.from({ length: 28 }, (_, idx) => ({
      x: ((idx * 97) % 100) / 100,
      y: ((idx * 53) % 100) / 100,
      r: 2 + (idx % 5) * 1.4,
      speed: 0.4 + (idx % 4) * 0.25,
      phase: idx * 0.9,
    }));

    const drawReelFrame = (t: number) => {
      if (!reelCtx) return;
      const cw = reelCanvas.width;
      const ch = reelCanvas.height;

      reelCtx.fillStyle = '#0c0905';
      reelCtx.fillRect(0, 0, cw, ch);

      // Smooth cinematic crossfade & pan between concert stage shots
      if (loadedImages.length > 0) {
        const segDuration = 3.8;
        const total = t / segDuration;
        const idxA = Math.floor(total) % loadedImages.length;
        const idxB = (idxA + 1) % loadedImages.length;
        const blend = total - Math.floor(total);
        const crossfade = Math.max(0, Math.min(1, (blend - 0.72) / 0.28));

        const drawKenBurns = (img: HTMLImageElement, alpha: number, seed: number) => {
          if (!img.complete || img.naturalWidth === 0 || alpha <= 0.01) return;
          reelCtx.save();
          reelCtx.globalAlpha = alpha;
          const zoom = 1.12 + 0.08 * Math.sin(t * 0.45 + seed);
          const panX = Math.sin(t * 0.5 + seed * 1.7) * 24;
          const panY = Math.cos(t * 0.4 + seed) * 14;
          const iw = img.naturalWidth;
          const ih = img.naturalHeight;
          const scale = Math.max(cw / iw, ch / ih) * zoom;
          const dw = iw * scale;
          const dh = ih * scale;
          const dx = (cw - dw) * 0.5 + panX;
          const dy = (ch - dh) * 0.42 + panY;
          reelCtx.drawImage(img, dx, dy, dw, dh);
          reelCtx.restore();
        };

        drawKenBurns(loadedImages[idxA], 1 - crossfade * 0.9, idxA);
        if (crossfade > 0.01) {
          drawKenBurns(loadedImages[idxB], crossfade, idxB + 3);
        }
      }

      // Sweeping golden concert stage spotlight beams
      reelCtx.save();
      reelCtx.globalCompositeOperation = 'screen';
      const beamX = cw * (0.5 + 0.38 * Math.sin(t * 0.95));
      const grad = reelCtx.createLinearGradient(beamX, 0, cw * 0.5, ch);
      grad.addColorStop(0, 'rgba(255, 224, 130, 0.58)');
      grad.addColorStop(0.55, 'rgba(229, 178, 68, 0.22)');
      grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
      reelCtx.fillStyle = grad;
      reelCtx.beginPath();
      reelCtx.moveTo(beamX - 45, 0);
      reelCtx.lineTo(beamX + 45, 0);
      reelCtx.lineTo(cw * 0.78, ch);
      reelCtx.lineTo(cw * 0.22, ch);
      reelCtx.closePath();
      reelCtx.fill();

      // Secondary cool-ivory counter strobe
      const beam2X = cw * (0.5 - 0.34 * Math.cos(t * 0.78));
      const grad2 = reelCtx.createLinearGradient(beam2X, 0, cw * 0.5, ch);
      grad2.addColorStop(0, 'rgba(255, 248, 225, 0.35)');
      grad2.addColorStop(1, 'rgba(0, 0, 0, 0)');
      reelCtx.fillStyle = grad2;
      reelCtx.beginPath();
      reelCtx.moveTo(beam2X - 28, 0);
      reelCtx.lineTo(beam2X + 28, 0);
      reelCtx.lineTo(cw * 0.85, ch);
      reelCtx.lineTo(cw * 0.15, ch);
      reelCtx.closePath();
      reelCtx.fill();

      // Twinkling arena phone lights & golden embers
      for (const s of sparks) {
        const pulse = 0.25 + 0.75 * Math.pow(0.5 + 0.5 * Math.sin(t * s.speed * 2.8 + s.phase), 2);
        const px = ((s.x + t * 0.025 * s.speed) % 1) * cw;
        const py = ((s.y - t * 0.018 * s.speed + 10) % 1) * ch;
        reelCtx.fillStyle = `rgba(255, 232, 168, ${(pulse * 0.65).toFixed(2)})`;
        reelCtx.beginPath();
        reelCtx.arc(px, py, s.r * (0.7 + pulse * 0.5), 0, Math.PI * 2);
        reelCtx.fill();
      }
      reelCtx.restore();
    };

    try {
      const width = container.clientWidth || window.innerWidth;
      const height = container.clientHeight || window.innerHeight;

      const scene = new THREE.Scene();
      const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 10);
      camera.position.z = 1;

      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        premultipliedAlpha: false,
        powerPreference: 'high-performance',
      });
      renderer.setClearColor(0x000000, 0);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(width, height);
      renderer.domElement.className =
        'absolute inset-0 size-full pointer-events-none select-none';
      container.appendChild(renderer.domElement);

      const pointer = { x: 0, y: 0, tx: 0, ty: 0 };

      const reelTexture = new THREE.CanvasTexture(reelCanvas);
      reelTexture.colorSpace = THREE.SRGBColorSpace;
      reelTexture.minFilter = THREE.LinearFilter;
      reelTexture.magFilter = THREE.LinearFilter;

      const loader = new THREE.TextureLoader();

      Promise.all([
        new Promise<THREE.Texture>((resolve, reject) =>
          loader.load('/images/theben-cutout.webp', resolve, undefined, reject)
        ),
        new Promise<THREE.Texture>((resolve, reject) =>
          loader.load('/images/theben-lenses-mask.webp', resolve, undefined, reject)
        ),
      ])
        .then(([portraitTex, lensMaskTex]) => {
          if (disposed || !renderer) return;

          portraitTex.colorSpace = THREE.SRGBColorSpace;
          portraitTex.minFilter = THREE.LinearFilter;
          portraitTex.magFilter = THREE.LinearFilter;

          lensMaskTex.minFilter = THREE.LinearFilter;
          lensMaskTex.magFilter = THREE.LinearFilter;

          drawReelFrame(0.4);
          reelTexture.needsUpdate = true;

          const uniforms = {
            uMap: { value: portraitTex },
            uLensMask: { value: lensMaskTex },
            uReflectionMap: { value: reelTexture },
            uPointer: { value: new THREE.Vector2(0, 0) },
            uTime: { value: 0 },
            uResolution: {
              value: new THREE.Vector2(
                container.clientWidth || width,
                container.clientHeight || height
              ),
            },
            uImageAspect: {
              value: portraitTex.image.width / portraitTex.image.height,
            },
          };

          const material = new THREE.ShaderMaterial({
            transparent: true,
            depthTest: false,
            depthWrite: false,
            uniforms,
            vertexShader: `
              varying vec2 vUv;
              void main() {
                vUv = uv;
                gl_Position = vec4(position, 1.0);
              }
            `,
            fragmentShader: `
              uniform sampler2D uMap;
              uniform sampler2D uLensMask;
              uniform sampler2D uReflectionMap;
              uniform vec2 uPointer;
              uniform float uTime;
              uniform vec2 uResolution;
              uniform float uImageAspect;
              varying vec2 vUv;

              void main() {
                float viewAspect = uResolution.x / max(1.0, uResolution.y);
                vec2 uv = vUv;

                // Keep portrait anchored cleanly bottom-center across mobile, desktop, and 4K
                float scaleY = viewAspect < 0.85 ? 0.72 : 0.90;
                float targetW = scaleY * uImageAspect / viewAspect;
                if (targetW > 0.96) {
                  float shrink = 0.96 / targetW;
                  targetW *= shrink;
                  scaleY *= shrink;
                }

                vec2 mappedUv;
                mappedUv.x = (uv.x - 0.5) / max(0.001, targetW) + 0.5;
                mappedUv.y = uv.y / scaleY;

                // Subtle 3D head parallax shift
                float centerWeight = smoothstep(0.0, 1.0, mappedUv.y);
                mappedUv.x -= uPointer.x * 0.015 * centerWeight;
                mappedUv.y -= uPointer.y * 0.008 * centerWeight;

                if (mappedUv.x < 0.0 || mappedUv.x > 1.0 || mappedUv.y < 0.0 || mappedUv.y > 1.0) {
                  discard;
                }

                vec4 tex = texture2D(uMap, mappedUv);
                if (tex.a < 0.02) discard;

                // Portrait subtle rim & ambient sheen
                float rim = smoothstep(0.15, 0.8, tex.a) * (1.0 - smoothstep(0.8, 0.98, tex.a));
                float sheen = 0.025 * sin(uTime * 0.85 + mappedUv.y * 4.0) + 0.03 * dot(uPointer, vec2(0.7, 0.7));
                vec3 warmGold = vec3(0.92, 0.78, 0.42);
                vec3 col = clamp(tex.rgb + warmGold * rim * 0.10 + vec3(sheen * 0.2), 0.0, 1.0);

                // Animated live stage video reflection exclusively inside sunglasses lenses
                // Note: WebGL texture v=0 is bottom, while mask PNG y=0 is top; TextureLoader flips Y by default, so mappedUv aligns directly
                float lensMask = texture2D(uLensMask, mappedUv).r;
                if (lensMask > 0.01) {
                  // Map both lenses symmetrically to the concert video frame with subtle curvature & pointer reflection shift
                  float isRightLens = step(0.642, mappedUv.x);
                  vec2 lensCenter = mix(vec2(0.574, 0.697), vec2(0.701, 0.700), isRightLens);
                  vec2 lensScale = mix(vec2(0.115, 0.070), vec2(0.072, 0.070), isRightLens);

                  vec2 localUv = (mappedUv - lensCenter) / lensScale + 0.5;
                  // Slight convex lens warp + pointer specular parallax
                  vec2 centered = localUv - 0.5;
                  float r2 = dot(centered, centered);
                  vec2 videoUv = localUv + centered * r2 * 0.16 + vec2(-uPointer.x * 0.07, uPointer.y * 0.05);
                  videoUv = clamp(videoUv, 0.02, 0.98);

                  vec3 videoColor = texture2D(uReflectionMap, videoUv).rgb;
                  // Enhance contrast and warm glass sheen matching reference shades reflection
                  vec3 gradedVideo = pow(videoColor, vec3(0.88)) * vec3(1.16, 1.06, 0.90);

                  // Diagonal glass Fresnel highlight
                  float glassStreak = smoothstep(0.32, 0.65, localUv.x * 0.65 + localUv.y * 0.45 + uPointer.x * 0.12) * 0.18;
                  // Preserve subtle eye silhouette underneath while making stage reel crisp & vivid
                  vec3 composite = mix(col * 0.58 + gradedVideo * 0.85, gradedVideo + vec3(glassStreak), 0.68);
                  col = mix(col, clamp(composite, 0.0, 1.0), lensMask * 0.92);
                }

                gl_FragColor = vec4(col, tex.a);
              }
            `,
          });

          const geometry = new THREE.PlaneGeometry(2, 2);
          const mesh = new THREE.Mesh(geometry, material);
          scene.add(mesh);

          renderer.render(scene, camera);
          setWebglReady(true);

          const onPointerMove = (e: PointerEvent) => {
            pointer.tx = (e.clientX / Math.max(1, window.innerWidth) - 0.5) * 2;
            pointer.ty = (e.clientY / Math.max(1, window.innerHeight) - 0.5) * 2;
          };

          const updateSize = () => {
            if (!container || !renderer) return;
            const nw = container.clientWidth || window.innerWidth;
            const nh = container.clientHeight || window.innerHeight;
            renderer.setSize(nw, nh);
            uniforms.uResolution.value.set(nw, nh);
          };

          window.addEventListener('pointermove', onPointerMove, { passive: true });
          window.addEventListener('resize', updateSize, { passive: true });

          if (typeof ResizeObserver !== 'undefined') {
            resizeObserver = new ResizeObserver(updateSize);
            resizeObserver.observe(container);
          }

          cleanupListeners = () => {
            window.removeEventListener('pointermove', onPointerMove);
            window.removeEventListener('resize', updateSize);
            resizeObserver?.disconnect();
          };

          const clock = new THREE.Clock();
          let lastReelDraw = -1;
          const renderLoop = () => {
            if (disposed || !renderer) return;
            const elapsed = clock.getElapsedTime();
            pointer.x += (pointer.tx - pointer.x) * 0.07;
            pointer.y += (pointer.ty - pointer.y) * 0.07;
            uniforms.uPointer.value.set(pointer.x, pointer.y);
            uniforms.uTime.value = elapsed;

            // Update live reflection texture at ~30fps to save battery while staying buttery smooth
            if (elapsed - lastReelDraw > 0.032) {
              drawReelFrame(elapsed);
              reelTexture.needsUpdate = true;
              lastReelDraw = elapsed;
            }

            renderer.render(scene, camera);
            animationId = requestAnimationFrame(renderLoop);
          };
          renderLoop();
        })
        .catch(() => {
          setWebglReady(false);
        });
    } catch {
      setWebglReady(false);
    }

    return () => {
      disposed = true;
      cancelAnimationFrame(animationId);
      cleanupListeners?.();
      if (renderer) {
        renderer.dispose();
        if (renderer.domElement.parentNode === container) {
          container.removeChild(renderer.domElement);
        }
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="pointer-events-none absolute inset-0 z-[6] flex items-end justify-center origin-bottom"
      style={{
        transform: 'scale(calc(1 - var(--jj-wipe, 0) * 0.18))',
      }}
    >
      <img
        src="/images/theben-cutout.webp"
        alt="The Ben studio portrait with sunglasses and acoustic guitar"
        fetchPriority="high"
        decoding="async"
        className={`h-[76svh] max-h-[820px] w-auto max-w-[96vw] object-contain object-bottom select-none transition-opacity duration-300 lg:h-[90svh] ${
          webglReady ? 'opacity-0' : 'opacity-100'
        }`}
      />
    </div>
  );
}
