import { useEffect, useRef } from "react";

export function ShaderBg({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const gl = canvas.getContext("webgl", { alpha: false, antialias: false });
    if (!gl) return;

    const vs = `attribute vec2 a_position; varying vec2 v_uv; void main(){ v_uv = a_position * 0.5 + 0.5; gl_Position = vec4(a_position,0.0,1.0); }`;
    const fs = `precision highp float; uniform float u_time; uniform vec2 u_res; uniform vec2 u_mouse; varying vec2 v_uv;
    void main(){
      vec2 uv = v_uv;
      float dist = distance(uv, vec2(0.5));
      float pulse = sin(u_time * 0.45 + dist * 10.0) * 0.04;
      vec3 c1 = vec3(0.055, 0.059, 0.012);
      vec3 c2 = vec3(0.141, 0.145, 0.102);
      float noise = sin(uv.x * 18.0 + u_time * 0.18) * cos(uv.y * 16.0 - u_time * 0.22);
      vec3 col = mix(c1, c2, (noise * 0.5 + 0.5) * (1.0 - dist) + pulse);
      vec2 m = u_mouse / max(u_res, vec2(1.0));
      float h = 0.08 / max(distance(uv, m), 0.08);
      col += h * vec3(0.83, 0.68, 0.21) * 0.045;
      gl_FragColor = vec4(col, 1.0);
    }`;

    function compile(type: number, src: string) {
      const s = gl!.createShader(type)!;
      gl!.shaderSource(s, src);
      gl!.compileShader(s);
      return s;
    }
    const prog = gl.createProgram()!;
    gl.attachShader(prog, compile(gl.VERTEX_SHADER, vs));
    gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, fs));
    gl.linkProgram(prog);
    gl.useProgram(prog);
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const pos = gl.getAttribLocation(prog, "a_position");
    gl.enableVertexAttribArray(pos);
    gl.vertexAttribPointer(pos, 2, gl.FLOAT, false, 0, 0);
    const uTime = gl.getUniformLocation(prog, "u_time");
    const uRes = gl.getUniformLocation(prog, "u_res");
    const uMouse = gl.getUniformLocation(prog, "u_mouse");
    let mouse = { x: 0.5, y: 0.5 };
    const onMove = (e: MouseEvent) => {
      const r = canvas.getBoundingClientRect();
      mouse = { x: (e.clientX - r.left) / r.width, y: 1 - (e.clientY - r.top) / r.height };
    };
    window.addEventListener("mousemove", onMove);
    let raf = 0;
    const sync = () => {
      const w = canvas.clientWidth || 1280;
      const h = canvas.clientHeight || 720;
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
    };
    const ro = new ResizeObserver(sync);
    ro.observe(canvas);
    sync();
    const start = performance.now();
    const render = (t: number) => {
      sync();
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform1f(uTime, reduce ? 0 : (t - start) * 0.001);
      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.uniform2f(uMouse, mouse.x * canvas.width, mouse.y * canvas.height);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      raf = requestAnimationFrame(render);
    };
    raf = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMove);
      ro.disconnect();
    };
  }, []);

  return <canvas ref={ref} className={className} aria-hidden />;
}
