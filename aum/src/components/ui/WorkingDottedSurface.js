import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export function WorkingDottedSurface() {
  const containerRef = useRef(null);
  const mountRef = useRef(null);

  useEffect(() => {
    if (!containerRef.current) return;

    console.log('WorkingDottedSurface: Starting Three.js setup');

    // Scene
    const scene = new THREE.Scene();
    scene.fog = new THREE.Fog(0x111827, 1, 1000);

    // Camera
    const camera = new THREE.PerspectiveCamera(
      75,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    camera.position.z = 100;

    // Renderer
    const renderer = new THREE.WebGLRenderer({ 
      alpha: true, 
      antialias: true 
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x111827, 0);
    
    // Mount the renderer
    containerRef.current.appendChild(renderer.domElement);
    mountRef.current = renderer.domElement;

    // Create particles
    const particleCount = 1000;
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3;
      
      // Position
      positions[i3] = (Math.random() - 0.5) * 200;
      positions[i3 + 1] = (Math.random() - 0.5) * 200;
      positions[i3 + 2] = (Math.random() - 0.5) * 200;
      
      // Color (AUM orange)
      colors[i3] = 1.0;     // R
      colors[i3 + 1] = 0.42; // G
      colors[i3 + 2] = 0.21; // B
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    // Material
    const material = new THREE.PointsMaterial({
      size: 2,
      vertexColors: true,
      transparent: true,
      opacity: 0.8,
      sizeAttenuation: true
    });

    // Points
    const points = new THREE.Points(geometry, material);
    scene.add(points);

    // Animation
    let animationId;
    const animate = () => {
      animationId = requestAnimationFrame(animate);
      
      // Rotate points
      points.rotation.x += 0.001;
      points.rotation.y += 0.002;
      
      // Update positions for wave effect
      const positionAttribute = geometry.attributes.position;
      const positions = positionAttribute.array;
      
      for (let i = 0; i < particleCount; i++) {
        const i3 = i * 3;
        positions[i3 + 1] += Math.sin(Date.now() * 0.001 + i * 0.01) * 0.1;
      }
      
      positionAttribute.needsUpdate = true;
      
      renderer.render(scene, camera);
    };

    // Handle resize
    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener('resize', handleResize);
    animate();

    console.log('WorkingDottedSurface: Three.js setup complete');

    // Cleanup
    return () => {
      console.log('WorkingDottedSurface: Cleaning up');
      window.removeEventListener('resize', handleResize);
      
      if (animationId) {
        cancelAnimationFrame(animationId);
      }
      
      if (mountRef.current && containerRef.current) {
        containerRef.current.removeChild(mountRef.current);
      }
      
      renderer.dispose();
      geometry.dispose();
      material.dispose();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        zIndex: -10,
        pointerEvents: 'none'
      }}
    />
  );
}

