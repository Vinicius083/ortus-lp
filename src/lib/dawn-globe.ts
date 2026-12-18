import {
  BufferAttribute,
  BufferGeometry,
  Group,
  Line,
  LineBasicMaterial,
  LineLoop,
  Mesh,
  MeshBasicMaterial,
  PerspectiveCamera,
  Points,
  PointsMaterial,
  Scene,
  ShaderMaterial,
  SphereGeometry,
  Vector3,
  WebGLRenderer,
  type Material,
  type Object3D,
} from "three";
import { PONTA_DO_SEIXAS } from "./sun";

/**
 * O globo do amanhecer: pontos quadrados de terra e mar, a grade de meridianos
 * e paralelos (o ângulo reto) e a linha laranja do amanhecer, que chega primeiro
 * à Ponta do Seixas. Ali nascem arcos de luz e aparece o rótulo.
 *
 * Com a rolagem, o dia avança pelo continente. O globo segue o mouse.
 * Com movimento reduzido, o globo aparece parado, já com o amanhecer na Ponta do Seixas.
 */

export type DawnGlobeOptions = {
  canvas: HTMLCanvasElement;
  /** Elemento que dá o tamanho da cena e recebe o mouse. */
  host: HTMLElement;
  /** Rótulo "Ponta do Seixas": a cena só o posiciona e mostra/esconde. */
  label?: HTMLElement | null;
  /** Pontos de terra: [lat*10, lon*10, ...]. */
  points: readonly number[];
  reduce: boolean;
  /** Progresso da rolagem do hero, de 0 a 1. */
  getProgress?: () => number;
};

export type DawnGlobe = {
  setReduce: (reduce: boolean) => void;
  dispose: () => void;
};

const D2R = Math.PI / 180;
const P = { lat: PONTA_DO_SEIXAS.lat, lon: PONTA_DO_SEIXAS.lng };

/** Longitude subsolar em que o amanhecer chega na Ponta do Seixas. */
const LINE_AT = P.lon + 90;
const SUN_START = LINE_AT + 32;
const SUN_END = LINE_AT - 14;
/** Quantos graus o dia avança ao rolar o hero inteiro. */
const SUN_SCROLL = 70;
const INTRO_MS = 4200;
const RING_PERIOD_MS = 3600;
/** Abaixo desta largura o globo vira horizonte na base do hero. */
export const NARROW = 1024;
/** Largura máxima do contêiner de conteúdo (`wrap` em globals.css). */
const CONTAINER = 1440;
/**
 * Horizonte (celular e tablet): raio em fração da largura, com teto, e quanto do
 * raio fica acima do centro. Visível: (1 + HORIZON_RISE) × raio, a partir da base.
 * O hero reserva esse espaço no padding inferior (ver Hero.tsx).
 */
const HORIZON_RADIUS = 0.55;
const HORIZON_MAX = 440;
const HORIZON_RISE = 0.6;
const SEA_DOTS = 2600;

const COLOR = {
  madrugada: 0x171717,
  grid: 0x2a2a2a,
  outline: 0x3a3a3a,
  sol: 0xf25623,
};

function toVec(lat: number, lon: number, r = 1): Vector3 {
  const la = lat * D2R;
  const lo = lon * D2R;
  return new Vector3(r * Math.cos(la) * Math.sin(lo), r * Math.sin(la), r * Math.cos(la) * Math.cos(lo));
}

const easeInOutCubic = (e: number) => (e < 0.5 ? 4 * e * e * e : 1 - Math.pow(-2 * e + 2, 3) / 2);

const vertexShader = /* glsl */ `
  uniform vec3 uSun;
  uniform float uDot;
  uniform float uDist;
  attribute float aKind;
  varying vec3 vColor;

  void main() {
    vec3 n = normalize(position);
    float d = dot(n, uSun);
    float day = smoothstep(-0.03, 0.09, d);
    float band = 1.0 - smoothstep(0.0, 0.11, abs(d - 0.02));

    // aKind: 0 = mar, 1 = terra. Madrugada → Dia, com a faixa de Primeiro Sol no amanhecer.
    vec3 night = mix(vec3(0.141, 0.141, 0.137), vec3(0.337, 0.337, 0.333), aKind);
    vec3 dayc = mix(vec3(0.255, 0.255, 0.251), vec3(0.973, 0.969, 0.957), aKind);
    vec3 c = mix(night, dayc, day);
    c = mix(c, vec3(0.949, 0.337, 0.137), band * mix(0.45, 1.0, aKind));
    vColor = c;

    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    gl_PointSize = uDot * mix(0.55, 1.0, aKind) * (1.0 + band * 0.5) * (uDist / -mv.z);
    gl_Position = projectionMatrix * mv;
  }
`;

const fragmentShader = /* glsl */ `
  varying vec3 vColor;
  void main() { gl_FragColor = vec4(vColor, 1.0); }
`;

export function createDawnGlobe(options: DawnGlobeOptions): DawnGlobe {
  const { canvas, host, label, points, getProgress } = options;
  let reduce = options.reduce;

  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "low-power" });
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  renderer.setPixelRatio(dpr);

  const scene = new Scene();
  const camera = new PerspectiveCamera(28, 1, 0.1, 100);
  camera.position.set(0, 0, 10);

  const globe = new Group();
  scene.add(globe);

  // Esfera que esconde o lado de trás
  const occluder = new Mesh(new SphereGeometry(0.994, 96, 64), new MeshBasicMaterial({ color: COLOR.madrugada }));
  occluder.renderOrder = 0;
  globe.add(occluder);

  // Grade: meridianos e paralelos
  const gridMaterial = new LineBasicMaterial({ color: COLOR.grid });
  for (let lon = -180; lon < 180; lon += 20) {
    const pts: Vector3[] = [];
    for (let lat = -90; lat <= 90; lat += 3) pts.push(toVec(lat, lon, 1.001));
    globe.add(new Line(new BufferGeometry().setFromPoints(pts), gridMaterial));
  }
  for (let lat = -60; lat <= 60; lat += 20) {
    const pts: Vector3[] = [];
    for (let lon = -180; lon <= 180; lon += 3) pts.push(toVec(lat, lon, 1.001));
    globe.add(new Line(new BufferGeometry().setFromPoints(pts), gridMaterial));
  }

  // Pontos quadrados: oceano (esparso, malha de Fibonacci) + terra
  const landCount = Math.floor(points.length / 2);
  const total = landCount + SEA_DOTS;
  const positions = new Float32Array(total * 3);
  const kinds = new Float32Array(total);
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < SEA_DOTS; i++) {
    const y = 1 - ((i + 0.5) / SEA_DOTS) * 2;
    const r = Math.sqrt(1 - y * y);
    const th = golden * i;
    positions.set([Math.cos(th) * r * 1.002, y * 1.002, Math.sin(th) * r * 1.002], i * 3);
  }
  for (let i = 0; i < landCount; i++) {
    const v = toVec(points[i * 2] / 10, points[i * 2 + 1] / 10, 1.004);
    const k = SEA_DOTS + i;
    positions.set([v.x, v.y, v.z], k * 3);
    kinds[k] = 1;
  }
  const dotGeometry = new BufferGeometry();
  dotGeometry.setAttribute("position", new BufferAttribute(positions, 3));
  dotGeometry.setAttribute("aKind", new BufferAttribute(kinds, 1));
  const uniforms = {
    uSun: { value: new Vector3(1, 0, 0) },
    uDot: { value: 4 },
    uDist: { value: 10 },
  };
  const dots = new Points(dotGeometry, new ShaderMaterial({ uniforms, vertexShader, fragmentShader }));
  dots.renderOrder = 2;
  globe.add(dots);

  // A linha do amanhecer (só a metade da manhã)
  const dawnGeometry = new BufferGeometry().setFromPoints(Array.from({ length: 91 }, () => new Vector3()));
  const dawn = new Line(dawnGeometry, new LineBasicMaterial({ color: COLOR.sol, transparent: true, opacity: 0.9 }));
  dawn.renderOrder = 3;
  globe.add(dawn);

  // Ponta do Seixas: marcador, feixe e arcos de luz
  globe.add(
    new Line(
      new BufferGeometry().setFromPoints([toVec(P.lat, P.lon, 1.004), toVec(P.lat, P.lon, 1.11)]),
      new LineBasicMaterial({ color: COLOR.sol }),
    ),
  );
  globe.add(
    new Points(
      new BufferGeometry().setFromPoints([toVec(P.lat, P.lon, 1.11)]),
      new PointsMaterial({ color: COLOR.sol, size: 9, sizeAttenuation: false }),
    ),
  );

  const normal = toVec(P.lat, P.lon, 1.006).normalize();
  const e1 = new Vector3(0, 1, 0).cross(normal).normalize();
  const e2 = normal.clone().cross(e1).normalize();
  const rings = [0, 1, 2].map(() => {
    const ring = new Line(
      new BufferGeometry().setFromPoints(Array.from({ length: 97 }, () => new Vector3())),
      new LineBasicMaterial({ color: COLOR.sol, transparent: true, opacity: 0 }),
    );
    ring.renderOrder = 3;
    globe.add(ring);
    return ring;
  });

  function setRing(ring: Line<BufferGeometry, LineBasicMaterial>, angle: number) {
    const attr = ring.geometry.getAttribute("position") as BufferAttribute;
    const arr = attr.array as Float32Array;
    const ca = Math.cos(angle);
    const sa = Math.sin(angle);
    for (let j = 0; j <= 96; j++) {
      const t = (j / 96) * Math.PI * 2;
      const c = Math.cos(t);
      const s = Math.sin(t);
      arr[j * 3] = (normal.x * ca + sa * (c * e1.x + s * e2.x)) * 1.005;
      arr[j * 3 + 1] = (normal.y * ca + sa * (c * e1.y + s * e2.y)) * 1.005;
      arr[j * 3 + 2] = (normal.z * ca + sa * (c * e1.z + s * e2.z)) * 1.005;
    }
    attr.needsUpdate = true;
  }

  // Contorno da esfera, sempre de frente para a câmera
  const outline = new LineLoop(
    new BufferGeometry().setFromPoints(
      Array.from({ length: 160 }, (_, j) => {
        const t = (j / 160) * Math.PI * 2;
        return new Vector3(Math.cos(t), Math.sin(t), 0);
      }),
    ),
    new LineBasicMaterial({ color: COLOR.outline }),
  );
  scene.add(outline);

  let width = 1;
  let height = 1;
  let mouseX = 0;
  let mouseY = 0;
  let rotX = 0;
  let rotY = 0;
  let raf = 0;
  let visible = true;
  let sunLon = reduce ? SUN_END : SUN_START;
  let introStart = 0;
  let crossedAt = reduce ? 0 : -1;

  function setSun(lon: number) {
    uniforms.uSun.value.copy(toVec(0, lon));
    const attr = dawnGeometry.getAttribute("position") as BufferAttribute;
    const arr = attr.array as Float32Array;
    for (let j = 0; j <= 90; j++) {
      const p = toVec(-90 + j * 2, lon - 90, 1.006);
      arr[j * 3] = p.x;
      arr[j * 3 + 1] = p.y;
      arr[j * 3 + 2] = p.z;
    }
    attr.needsUpdate = true;
  }

  /**
   * Posiciona o globo. No desktop ele se alinha ao contêiner de conteúdo (até 1440px),
   * não à tela inteira: em monitores largos fica junto do texto, sem fugir para a borda.
   * Abaixo de 1024px nasce na base do hero, como um horizonte.
   */
  function place() {
    width = host.clientWidth || 1;
    height = host.clientHeight || 1;
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();

    const k = (2 * Math.tan((camera.fov * D2R) / 2) * camera.position.z) / height;
    // Mesma media query do CSS (lg), para o globo e o texto trocarem de layout juntos
    const narrow = !window.matchMedia(`(min-width: ${NARROW}px)`).matches;
    const container = Math.min(width, CONTAINER);
    const containerLeft = (width - container) / 2;
    const radiusPx = narrow
      ? Math.min(width * HORIZON_RADIUS, HORIZON_MAX)
      : Math.min(height * 0.46, container * 0.28);
    const cx = narrow ? width * 0.5 : containerLeft + container * 0.76;
    const cy = narrow ? height - radiusPx * HORIZON_RISE : height * 0.54;
    const base = radiusPx * k;

    globe.scale.setScalar(base);
    globe.position.set((cx - width / 2) * k, (height / 2 - cy) * k, 0);

    const dist = globe.position.distanceTo(camera.position);
    uniforms.uDist.value = dist;
    uniforms.uDot.value = Math.max(2, Math.min(6, radiusPx * 0.0105)) * dpr;

    const silhouette = base * Math.sqrt(1 - Math.pow(base / dist, 2));
    const dir = camera.position.clone().sub(globe.position).normalize();
    outline.position.copy(globe.position).add(dir.multiplyScalar((base * base) / dist));
    outline.lookAt(camera.position);
    outline.scale.setScalar(silhouette * 1.001);
  }

  const tmp = new Vector3();
  const camDir = new Vector3();
  const anchor = toVec(P.lat, P.lon, 1.11);
  const surface = toVec(P.lat, P.lon);

  function pose(now: number) {
    rotX += (mouseY - rotX) * 0.05;
    rotY += (mouseX - rotY) * 0.05;
    // Frente do globo: o Brasil, com a Ponta do Seixas um pouco à direita
    globe.rotation.set((-12 - rotX * 6) * D2R, -(P.lon + 14 + rotY * 10) * D2R, 0);

    if (!reduce) {
      if (!introStart) introStart = now;
      sunLon = SUN_START + (SUN_END - SUN_START) * easeInOutCubic(Math.min(1, (now - introStart) / INTRO_MS));
    }
    const progress = reduce ? 0 : (getProgress?.() ?? 0);
    const lon = sunLon - progress * SUN_SCROLL;
    setSun(lon);
    if (crossedAt < 0 && lon <= LINE_AT) crossedAt = now;

    // Arcos de luz saindo da Ponta do Seixas
    rings.forEach((ring, j) => {
      let phase = crossedAt >= 0 && !reduce ? (now - crossedAt) / RING_PERIOD_MS - j * 0.33 : -1;
      if (phase < 0) {
        ring.material.opacity = 0;
        return;
      }
      phase %= 1;
      setRing(ring, (1 + phase * 34) * D2R);
      ring.material.opacity = (1 - phase) * 0.85;
    });

    globe.updateMatrixWorld();
    if (label) {
      tmp.copy(anchor).applyMatrix4(globe.matrixWorld);
      camDir.copy(camera.position).sub(tmp).normalize();
      const facing = surface.clone().applyQuaternion(globe.quaternion).dot(camDir);
      tmp.project(camera);
      const x = ((tmp.x + 1) / 2) * width;
      const y = ((1 - tmp.y) / 2) * height;
      label.style.transform = `translate(${Math.round(x)}px, ${Math.round(y)}px)`;
      label.style.opacity = facing > 0.15 && crossedAt >= 0 ? "1" : "0";
    }
  }

  function frame(now: number) {
    raf = requestAnimationFrame(frame);
    pose(now);
    renderer.render(scene, camera);
  }

  function start() {
    cancelAnimationFrame(raf);
    if (!reduce && visible) raf = requestAnimationFrame(frame);
  }

  /** Quadro parado: o amanhecer já na Ponta do Seixas, sem loop. */
  function still() {
    cancelAnimationFrame(raf);
    sunLon = SUN_END;
    crossedAt = 0;
    rotX = mouseY;
    rotY = mouseX;
    pose(performance.now());
    renderer.render(scene, camera);
  }

  place();

  const resizeObserver = new ResizeObserver(() => {
    place();
    if (reduce) still();
  });
  resizeObserver.observe(host);

  // Pausa o loop quando o hero sai da tela
  const intersectionObserver = new IntersectionObserver(
    ([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
      else cancelAnimationFrame(raf);
    },
    { threshold: 0 },
  );
  intersectionObserver.observe(host);

  function onPointerMove(ev: PointerEvent) {
    const r = host.getBoundingClientRect();
    mouseX = ((ev.clientX - r.left) / r.width - 0.5) * 2;
    mouseY = ((ev.clientY - r.top) / r.height - 0.5) * 2;
  }
  host.addEventListener("pointermove", onPointerMove, { passive: true });

  if (reduce) still();
  else start();

  return {
    setReduce(next) {
      reduce = next;
      if (reduce) still();
      else {
        introStart = 0;
        sunLon = SUN_START;
        crossedAt = -1;
        start();
      }
    },
    dispose() {
      cancelAnimationFrame(raf);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      host.removeEventListener("pointermove", onPointerMove);
      scene.traverse((obj: Object3D) => {
        const { geometry, material } = obj as Partial<Mesh>;
        geometry?.dispose();
        const materials: Material[] = Array.isArray(material) ? material : material ? [material] : [];
        materials.forEach((m) => m.dispose());
      });
      renderer.dispose();
    },
  };
}
