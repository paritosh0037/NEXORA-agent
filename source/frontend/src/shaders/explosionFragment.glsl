varying vec2 vUv;
varying float vElevation;
uniform float uTime;

void main() {
  float dist = length(vUv - 0.5);
  
  vec3 coreColor = vec3(1.0, 1.0, 1.0);       // White core
  vec3 innerColor = vec3(0.57, 0.2, 0.91);    // #9333ea
  vec3 midColor = vec3(0.34, 0.11, 0.53);     // #581c87
  vec3 outerColor = vec3(0.29, 0.0, 0.5);     // #4a0080
  
  vec3 color = mix(coreColor, innerColor, smoothstep(0.0, 0.1, dist));
  color = mix(color, midColor, smoothstep(0.1, 0.3, dist));
  color = mix(color, outerColor, smoothstep(0.3, 0.5, dist));
  
  float alpha = 1.0 - smoothstep(0.3, 0.5, dist);
  alpha *= 0.8 + 0.2 * sin(uTime * 5.0 + vElevation * 10.0); // Breathing/pulse
  
  gl_FragColor = vec4(color, alpha);
}
