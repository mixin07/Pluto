import { useEffect, useRef } from 'react';

const VERT_SRC = `#version 300 es
in vec2 a_pos;
void main() {
  gl_Position = vec4(a_pos, 0.0, 1.0);
}`;

const FRAG_SRC = `#version 300 es
precision highp float;

uniform float u_time;
uniform vec2 u_res;
uniform vec3 u_color1;
uniform vec3 u_color2;
uniform int u_count;
uniform float u_atten;
uniform float u_thick;
uniform float u_r0;
uniform float u_rstep;
uniform float u_scale;
uniform float u_opacity;
uniform float u_noise;
uniform float u_rot;
uniform float u_gap;
uniform float u_fadeIn;
uniform float u_fadeOut;

const float HP = 1.5707963;
const float CYC = 3.45;

float fade(float t) {
  return t < u_fadeIn ? smoothstep(0.0, u_fadeIn, t) : 1.0 - smoothstep(u_fadeOut, CYC - 0.2, t);
}

float ring(vec2 p, float ri, float cut, float t0, float px) {
  float t = mod(u_time + t0, CYC);
  float r = ri + t / CYC * u_scale;
  float d = abs(length(p) - r);
  float a = atan(abs(p.y), abs(p.x)) / HP;
  float th = max(1.0 - a, 0.5) * px * u_thick;
  float h = (1.0 - smoothstep(th, th * 1.5, d)) + 1.0;
  d += pow(cut * a, 3.0) * r;
  return h * exp(-u_atten * d) * fade(t);
}

void main() {
  float px = 1.0 / min(u_res.x, u_res.y);
  vec2 p = (gl_FragCoord.xy - 0.5 * u_res.xy) * px;
  float cr = cos(u_rot), sr = sin(u_rot);
  p = mat2(cr, -sr, sr, cr) * p;
  vec3 c = vec3(0.0);
  float rcf = max(float(u_count) - 1.0, 1.0);
  for (int i = 0; i < 10; i++) {
    if (i >= u_count) break;
    float fi = float(i);
    vec3 rc = mix(u_color1, u_color2, fi / rcf);
    c = mix(c, rc, vec3(ring(p, u_r0 + fi * u_rstep, pow(u_gap, fi), i == 0 ? 0.0 : 2.95 * fi, px)));
  }
  float n = fract(sin(dot(gl_FragCoord.xy + u_time * 100.0, vec2(12.9898, 78.233))) * 43758.5453);
  c += (n - 0.5) * u_noise;
  gl_FragColor = vec4(c, max(c.r, max(c.g, c.b)) * u_opacity);
}`;

function compileShader(gl: WebGL2RenderingContext, type: number, src: string): WebGLShader | null {
  const s = gl.createShader(type);
  if (!s) return null;
  gl.shaderSource(s, src);
  gl.compileShader(s);
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
    console.error('[MagicRings] Shader compile error:', gl.getShaderInfoLog(s));
    gl.deleteShader(s);
    return null;
  }
  return s;
}

function createProgram(gl: WebGL2RenderingContext, vs: WebGLShader, fs: WebGLShader): WebGLProgram | null {
  const p = gl.createProgram();
  if (!p) return null;
  gl.attachShader(p, vs);
  gl.attachShader(p, fs);
  gl.linkProgram(p);
  if (!gl.getProgramParameter(p, gl.LINK_STATUS)) {
    console.error('[MagicRings] Program link error:', gl.getProgramInfoLog(p));
    gl.deleteProgram(p);
    return null;
  }
  return p;
}

function hexToRGB(hex: string): [number, number, number] {
  const h = hex.replace('#', '');
  return [parseInt(h.substring(0, 2), 16) / 255, parseInt(h.substring(2, 4), 16) / 255, parseInt(h.substring(4, 6), 16) / 255];
}

export interface MagicRingsProps {
  color?: string;
  colorTwo?: string;
  speed?: number;
  ringCount?: number;
  attenuation?: number;
  lineThickness?: number;
  baseRadius?: number;
  radiusStep?: number;
  scaleRate?: number;
  opacity?: number;
  noiseAmount?: number;
  rotation?: number;
  ringGap?: number;
  fadeIn?: number;
  fadeOut?: number;
  style?: React.CSSProperties;
}

export const MagicRings: React.FC<MagicRingsProps> = ({
  color = '#5696C7',
  colorTwo = '#8AB4F8',
  speed = 0.15,
  ringCount = 5,
  attenuation = 4,
  lineThickness = 3,
  baseRadius = 0.3,
  radiusStep = 0.08,
  scaleRate = 0.08,
  opacity = 0.65,
  noiseAmount = 0.02,
  rotation = 0,
  ringGap = 1.5,
  fadeIn = 0.7,
  fadeOut = 0.5,
  style,
}) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const propsRef = useRef({ color, colorTwo, speed, ringCount, attenuation, lineThickness, baseRadius, radiusStep, scaleRate, opacity, noiseAmount, rotation, ringGap, fadeIn, fadeOut });
  propsRef.current = { color, colorTwo, speed, ringCount, attenuation, lineThickness, baseRadius, radiusStep, scaleRate, opacity, noiseAmount, rotation, ringGap, fadeIn, fadeOut };

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount || typeof window === 'undefined') return;

    const canvas = document.createElement('canvas');
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.style.display = 'block';
    canvas.setAttribute('aria-hidden', 'true');

    const gl = canvas.getContext('webgl2', { alpha: true, premultipliedAlpha: false, antialias: false });
    if (!gl) {
      console.error('[MagicRings] WebGL2 not available');
      return;
    }

    mount.appendChild(canvas);

    const vs = compileShader(gl, gl.VERTEX_SHADER, VERT_SRC);
    const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAG_SRC);
    if (!vs || !fs) return;

    const prog = createProgram(gl, vs, fs);
    if (!prog) return;

    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);

    const aPos = gl.getAttribLocation(prog, 'a_pos');
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    const loc: Record<string, WebGLUniformLocation | null> = {};
    const names = ['u_time', 'u_res', 'u_color1', 'u_color2', 'u_count', 'u_atten', 'u_thick', 'u_r0', 'u_rstep', 'u_scale', 'u_opacity', 'u_noise', 'u_rot', 'u_gap', 'u_fadeIn', 'u_fadeOut'];
    for (const n of names) loc[n] = gl.getUniformLocation(prog, n);

    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);

    let raf = 0;
    let disposed = false;
    let isVisible = true;
    let isPageVisible = !document.hidden;
    const startTime = performance.now();

    const resize = () => {
      if (disposed) return;
      const rect = mount.getBoundingClientRect();
      const w = Math.round(rect.width);
      const h = Math.round(rect.height);
      if (w <= 0 || h <= 0) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      gl.viewport(0, 0, canvas.width, canvas.height);
    };

    const render = (now: number) => {
      if (disposed) return;
      const p = propsRef.current;
      const t = (now - startTime) * 0.001 * p.speed;
      const c1 = hexToRGB(p.color);
      const c2 = hexToRGB(p.colorTwo);

      gl.uniform1f(loc.u_time, t);
      gl.uniform2f(loc.u_res, canvas.width, canvas.height);
      gl.uniform3f(loc.u_color1, c1[0], c1[1], c1[2]);
      gl.uniform3f(loc.u_color2, c2[0], c2[1], c2[2]);
      gl.uniform1i(loc.u_count, p.ringCount);
      gl.uniform1f(loc.u_atten, p.attenuation);
      gl.uniform1f(loc.u_thick, p.lineThickness);
      gl.uniform1f(loc.u_r0, p.baseRadius);
      gl.uniform1f(loc.u_rstep, p.radiusStep);
      gl.uniform1f(loc.u_scale, p.scaleRate);
      gl.uniform1f(loc.u_opacity, p.opacity);
      gl.uniform1f(loc.u_noise, p.noiseAmount);
      gl.uniform1f(loc.u_rot, (p.rotation * Math.PI) / 180);
      gl.uniform1f(loc.u_gap, p.ringGap);
      gl.uniform1f(loc.u_fadeIn, p.fadeIn);
      gl.uniform1f(loc.u_fadeOut, p.fadeOut);

      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.drawArrays(gl.TRIANGLES, 0, 3);

      raf = requestAnimationFrame(render);
    };

    const loop = (now: number) => {
      if (disposed) return;
      render(now);
    };

    const tryStart = () => {
      if (isVisible && isPageVisible && raf === 0) {
        raf = requestAnimationFrame(loop);
      }
    };
    const tryStop = () => {
      if (raf !== 0) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
    };

    const ro = new ResizeObserver(() => resize());
    ro.observe(mount);

    const io = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        isVisible ? tryStart() : tryStop();
      },
      { threshold: 0 },
    );
    io.observe(mount);

    const onVis = () => {
      isPageVisible = !document.hidden;
      isPageVisible ? tryStart() : tryStop();
    };
    document.addEventListener('visibilitychange', onVis);

    resize();
    tryStart();

    return () => {
      disposed = true;
      tryStop();
      io.disconnect();
      ro.disconnect();
      document.removeEventListener('visibilitychange', onVis);
      if (canvas.parentNode === mount) mount.removeChild(canvas);
      gl.getExtension('WEBGL_lose_context')?.loseContext();
    };
  }, []);

  return (
    <div
      ref={mountRef}
      style={{
        position: 'absolute',
        right: '-5%',
        top: 0,
        width: '55%',
        height: '100%',
        zIndex: 1,
        pointerEvents: 'none',
        ...style,
      }}
    />
  );
};
