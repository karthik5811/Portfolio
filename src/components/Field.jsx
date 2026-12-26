import poster from "../assets/still.jpg?inline";
import React, { useEffect, useRef, useState } from "react";

// Sweep a variable-width tube along a trefoil. Every frame updates one uniform.
const vertex = `#version 300 es
uniform float phase;
out float ring;
out vec3 normal;
out float depth;
vec3 path(float t){
 float a=2.*t+.52+.12*sin(phase);
 float r=1.9+.6*cos(3.*t)+.1*sin(2.*t-phase);
 return vec3(r*cos(a),r*sin(a),1.1*sin(3.*t)+.17*cos(4.*t+phase));
}
vec3 tilt(vec3 v){
 float a=.43+.29*sin(phase);
 return vec3(v.x, v.y*cos(a)-v.z*sin(a), v.z*cos(a)+v.y*sin(a));
}
void main(){
 float t=float(gl_VertexID/41)*6.283185307/320.;
 float u=float(gl_VertexID%41)*6.283185307/40.;
 vec3 tangent=normalize(path(t+.002)-path(t-.002));
 vec3 side=normalize(cross(tangent,vec3(0,0,1)));
 vec3 n=side*cos(u)+cross(tangent,side)*sin(u);
 float radius=.72+.19*cos(4.*t-phase)+.07*sin(7.*t+2.*phase);
 vec3 p=tilt(path(t)+radius*n);
 normal=tilt(n);
 depth=p.z;
 ring=408.*t/6.283185307+2.2*sin(3.*t-phase)-phase*(6./6.283185307);
 gl_Position=vec4(p.x,-p.y,-p.z,3.55);
}`;
const fragment = `#version 300 es
precision highp float;
in float ring;
in vec3 normal;
in float depth;
uniform float pixelScale;
out vec4 color;
void main(){
 // Isotropic footprint keeps stroke width stable as the rings turn.
 float pitch=max(length(vec2(dFdx(ring),dFdy(ring)))*pixelScale,.001);
 float d=abs(fract(ring+.5)-.5);
 float sigma=.68*pitch;
 float stripe=exp(-.5*d*d/(sigma*sigma));
 // Fade subpixel detail into its average before it can shimmer.
 float density=min(1.704*pitch,.39);
 float filtered=mix(stripe,density,smoothstep(.17,.38,pitch));
 float face=abs(normalize(normal).z);
 float light=clamp(.56+.145*depth+.14*(1.-face),.09,.95);
 float ink=filtered*light;
 color=vec4(mix(vec3(16,16,15),vec3(248,245,233),ink)/255.,1.);
}`;

function sculpture(gl) {
  const program = gl.createProgram();
  for (const [type, source] of [
    [gl.VERTEX_SHADER, vertex],
    [gl.FRAGMENT_SHADER, fragment],
  ]) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS))
    throw Error(gl.getProgramInfoLog(program));
  gl.useProgram(program);
  const phase = gl.getUniformLocation(program, "phase");
  const scale = gl.getUniformLocation(program, "pixelScale");
  const indices = [];
  for (let i = 0; i < 320; i++) {
    for (let j = 0; j <= 40; j++) {
      const v = i * 41 + j;
      indices.push(v, v + 41);
    }
    indices.push(65535);
  }
  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, buffer);
  gl.bufferData(
    gl.ELEMENT_ARRAY_BUFFER,
    new Uint16Array(indices),
    gl.STATIC_DRAW,
  );
  gl.enable(gl.DEPTH_TEST);
  gl.clearColor(16 / 255, 16 / 255, 15 / 255, 1);
  return {
    draw(time, pixelScale) {
      gl.viewport(0, 0, gl.drawingBufferWidth, gl.drawingBufferHeight);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.uniform1f(phase, time);
      gl.uniform1f(scale, pixelScale);
      gl.drawElements(gl.TRIANGLE_STRIP, indices.length, gl.UNSIGNED_SHORT, 0);
    },
    dispose() {
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
    },
  };
}

export default function Field() {
  const canvas = useRef();
  const [paused, pause] = useState(
    () => matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const [fallback, setFallback] = useState(false);
  const playing = useRef(!paused);
  const refresh = useRef();
  useEffect(() => {
    playing.current = !paused;
    refresh.current?.();
  }, [paused]);
  useEffect(() => {
    const el = canvas.current;
    const gl = el.getContext("webgl2", { alpha: false, antialias: true });
    if (!gl) {
      setFallback(true);
      return;
    }
    let model;
    try {
      model = sculpture(gl);
    } catch {
      setFallback(true);
      return;
    }
    let frame,
      last,
      phase = 0,
      visible = true,
      pixelScale = 1;
    function render(now) {
      if (last !== undefined)
        phase = (phase + Math.min(now - last, 65) * 0.00036) % (2 * Math.PI);
      last = now;
      model.draw(phase, pixelScale);
      if (playing.current) frame = requestAnimationFrame(render);
    }
    function restart() {
      cancelAnimationFrame(frame);
      last = undefined;
      if (visible && !document.hidden) frame = requestAnimationFrame(render);
    }
    refresh.current = restart;
    const resize = new ResizeObserver(([entry]) => {
      const size = Math.min(
        1440,
        Math.round(
          entry.contentRect.width *
            Math.min(2.5, Math.max(1.5, devicePixelRatio)),
        ),
      );
      pixelScale = size / Math.max(1, entry.contentRect.width);
      if (el.width !== size || el.height !== size) el.width = el.height = size;
      restart();
    });
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      restart();
    });
    resize.observe(el);
    observer.observe(el);
    document.addEventListener("visibilitychange", restart);
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      observer.disconnect();
      document.removeEventListener("visibilitychange", restart);
      model.dispose();
    };
  }, []);
  return (
    <>
      {fallback ? (
        <img className="field" src={poster} alt="" />
      ) : (
        <canvas className="field" ref={canvas} aria-hidden="true" />
      )}
      {!fallback && (
        <button
          className="motion"
          onClick={() => pause(!paused)}
          aria-label={paused ? "Play animation" : "Pause animation"}
        >
          <span className={paused ? "play" : "pause"} />
        </button>
      )}
    </>
  );
}
