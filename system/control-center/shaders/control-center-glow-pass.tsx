"use client";

import { useEffect, useRef } from "react";
import type { PointerField } from "@/types/neural-os";

interface ControlCenterGlowPassProps {
  enabled: boolean;
  openness: number;
  pointer: PointerField;
  shaderScale: number;
}

export function ControlCenterGlowPass({
  enabled,
  openness,
  pointer,
  shaderScale,
}: ControlCenterGlowPassProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerRef = useRef(pointer);
  const opennessRef = useRef(openness);

  useEffect(() => {
    pointerRef.current = pointer;
    opennessRef.current = openness;
  }, [openness, pointer]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !enabled || shaderScale <= 0) {
      return;
    }

    const gl = canvas.getContext("webgl", {
      alpha: true,
      antialias: false,
      depth: false,
      powerPreference: "high-performance",
      premultipliedAlpha: true,
      stencil: false,
    });

    if (!gl) {
      return;
    }

    const program = createProgram(gl, vertexShaderSource, fragmentShaderSource);
    if (!program) {
      return;
    }

    const positionLocation = gl.getAttribLocation(program, "a_position");
    const resolutionLocation = gl.getUniformLocation(program, "u_resolution");
    const timeLocation = gl.getUniformLocation(program, "u_time");
    const pointerLocation = gl.getUniformLocation(program, "u_pointer");
    const opennessLocation = gl.getUniformLocation(program, "u_openness");

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW,
    );

    let frame = 0;
    let start = performance.now();

    const resize = (): void => {
      const ratio = Math.min(window.devicePixelRatio || 1, 1.5) * shaderScale;
      const width = Math.max(Math.floor(canvas.clientWidth * ratio), 1);
      const height = Math.max(Math.floor(canvas.clientHeight * ratio), 1);

      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
      }

      gl.viewport(0, 0, gl.drawingBufferWidth, gl.drawingBufferHeight);
    };

    const render = (): void => {
      resize();
      gl.useProgram(program);
      gl.enableVertexAttribArray(positionLocation);
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
      gl.vertexAttribPointer(positionLocation, 2, gl.FLOAT, false, 0, 0);
      gl.uniform2f(
        resolutionLocation,
        gl.drawingBufferWidth,
        gl.drawingBufferHeight,
      );
      gl.uniform1f(timeLocation, (performance.now() - start) * 0.001);
      gl.uniform2f(
        pointerLocation,
        pointerRef.current.x / Math.max(canvas.clientWidth, 1),
        1 - pointerRef.current.y / Math.max(canvas.clientHeight, 1),
      );
      gl.uniform1f(opennessLocation, opennessRef.current);
      gl.drawArrays(gl.TRIANGLES, 0, 6);

      frame = requestAnimationFrame(render);
    };

    start = performance.now();
    frame = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(frame);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
    };
  }, [enabled, shaderScale]);

  return <canvas ref={canvasRef} className="cc-glow-pass" aria-hidden="true" />;
}

function createProgram(
  gl: WebGLRenderingContext,
  vertexSource: string,
  fragmentSource: string,
): WebGLProgram | null {
  const vertexShader = compileShader(gl, gl.VERTEX_SHADER, vertexSource);
  const fragmentShader = compileShader(gl, gl.FRAGMENT_SHADER, fragmentSource);

  if (!vertexShader || !fragmentShader) {
    return null;
  }

  const program = gl.createProgram();
  if (!program) {
    return null;
  }

  gl.attachShader(program, vertexShader);
  gl.attachShader(program, fragmentShader);
  gl.linkProgram(program);
  gl.deleteShader(vertexShader);
  gl.deleteShader(fragmentShader);

  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program);
    return null;
  }

  return program;
}

function compileShader(
  gl: WebGLRenderingContext,
  type: number,
  source: string,
): WebGLShader | null {
  const shader = gl.createShader(type);

  if (!shader) {
    return null;
  }

  gl.shaderSource(shader, source);
  gl.compileShader(shader);

  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }

  return shader;
}

const vertexShaderSource = `
  attribute vec2 a_position;

  void main() {
    gl_Position = vec4(a_position, 0.0, 1.0);
  }
`;

const fragmentShaderSource = `
  precision mediump float;

  uniform vec2 u_resolution;
  uniform vec2 u_pointer;
  uniform float u_time;
  uniform float u_openness;

  float noise(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  void main() {
    vec2 uv = gl_FragCoord.xy / u_resolution.xy;
    vec2 p = uv - vec2(0.5);
    p.x *= u_resolution.x / u_resolution.y;

    vec2 pointer = u_pointer - vec2(0.5);
    pointer.x *= u_resolution.x / u_resolution.y;

    float pulse = 0.5 + 0.5 * sin(u_time * 1.4 + length(p) * 8.0);
    float field = smoothstep(0.85, 0.0, length(p - pointer));
    float orbit = smoothstep(0.72, 0.12, abs(length(p) - 0.34));
    float grain = noise(uv * 180.0 + u_time * 0.18) * 0.045;

    vec3 cyan = vec3(0.49, 0.98, 1.0);
    vec3 rose = vec3(1.0, 0.48, 0.71);
    vec3 amber = vec3(1.0, 0.82, 0.4);
    vec3 emerald = vec3(0.56, 1.0, 0.8);
    vec3 color = mix(cyan, rose, uv.x);
    color = mix(color, amber, pulse * 0.28);
    color = mix(color, emerald, field * 0.35);

    float alpha = (field * 0.3 + orbit * 0.12 + grain) * u_openness;
    gl_FragColor = vec4(color, alpha);
  }
`;
