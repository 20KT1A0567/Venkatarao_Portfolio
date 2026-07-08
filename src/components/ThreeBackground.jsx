import { useRef, useMemo, useEffect, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

const vertexShader = `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

const fragmentShader = `
uniform float uTime;
uniform vec2 uResolution;
uniform vec2 uMouse;

varying vec2 vUv;

// Simplex 2D noise
vec3 permute(vec3 x) { return mod(((x*34.0)+1.0)*x, 289.0); }
float snoise(vec2 v){
  const vec4 C = vec4(0.211324865405187, 0.366025403784439,
           -0.577350269189626, 0.024390243902439);
  vec2 i  = floor(v + dot(v, C.yy) );
  vec2 x0 = v -   i + dot(i, C.xx);
  vec2 i1;
  i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
  vec4 x12 = x0.xyxy + C.xxzz;
  x12.xy -= i1;
  i = mod(i, 289.0);
  vec3 p = permute( permute( i.y + vec3(0.0, i1.y, 1.0 ))
  + i.x + vec3(0.0, i1.x, 1.0 ));
  vec3 m = max(0.5 - vec3(dot(x0,x0), dot(x12.xy,x12.xy),
    dot(x12.zw,x12.zw)), 0.0);
  m = m*m ;
  m = m*m ;
  vec3 x = 2.0 * fract(p * C.www) - 1.0;
  vec3 h = abs(x) - 0.5;
  vec3 ox = floor(x + 0.5);
  vec3 a0 = x - ox;
  m *= 1.79284291400159 - 0.85373472095314 * ( a0*a0 + h*h );
  vec3 g;
  g.x  = a0.x  * x0.x  + h.x  * x0.y;
  g.yz = a0.yz * x12.xz + h.yz * x12.yw;
  return 130.0 * dot(m, g);
}

void main() {
  vec2 st = gl_FragCoord.xy / uResolution.xy;
  st.x *= uResolution.x / uResolution.y;

  vec2 mouse = uMouse.xy;

  // Add distortion based on mouse
  float dist = distance(st, mouse);
  float force = exp(-dist * 10.0);
  
  vec2 pos = vec2(st * 3.0);
  pos.x += uTime * 0.1;
  pos.y -= uTime * 0.05;

  float n = snoise(pos + force * 2.0);
  float n2 = snoise(pos * 2.0 - uTime * 0.1);

  float mask = smoothstep(0.0, 1.0, n * n2 * 1.5 + 0.5);

  // Deep premium colors (purples/blacks)
  vec3 color1 = vec3(0.02, 0.0, 0.05); // Very dark purple
  vec3 color2 = vec3(0.4, 0.2, 0.8);   // Vibrant purple
  vec3 color3 = vec3(0.1, 0.0, 0.3);

  vec3 finalColor = mix(color1, color2, mask);
  finalColor = mix(finalColor, color3, n2);
  
  // Highlight around mouse
  finalColor += color2 * force * 0.5;

  gl_FragColor = vec4(finalColor, 1.0);
}
`;

function FluidShader() {
  const meshRef = useRef();
  const { size } = useThree();
  const [mouse, setMouse] = useState({ x: 0.5, y: 0.5 });

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uResolution: { value: new THREE.Vector2(size.width, size.height) },
      uMouse: { value: new THREE.Vector2(0.5, 0.5) },
    }),
    []
  );

  useEffect(() => {
    const updateMouse = (e) => {
      setMouse({
        x: e.clientX / window.innerWidth,
        y: 1.0 - e.clientY / window.innerHeight, // WebGL y is inverted
      });
    };
    window.addEventListener('mousemove', updateMouse);
    return () => window.removeEventListener('mousemove', updateMouse);
  }, []);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.material.uniforms.uTime.value = state.clock.getElapsedTime();
      meshRef.current.material.uniforms.uResolution.value.set(size.width, size.height);
      
      // Smoothly interpolate mouse
      meshRef.current.material.uniforms.uMouse.value.x += (mouse.x - meshRef.current.material.uniforms.uMouse.value.x) * 0.05;
      meshRef.current.material.uniforms.uMouse.value.y += (mouse.y - meshRef.current.material.uniforms.uMouse.value.y) * 0.05;
    }
  });

  return (
    <mesh ref={meshRef}>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms}
        depthWrite={false}
      />
    </mesh>
  );
}

export const ThreeBackground = () => {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none bg-[#050014]">
      {/* 
        OrthographicCamera so the plane fills the exact screen regardless of ratio
      */}
      <Canvas orthographic camera={{ position: [0, 0, 1], left: -1, right: 1, top: 1, bottom: -1 }}>
        <FluidShader />
      </Canvas>
    </div>
  );
};
