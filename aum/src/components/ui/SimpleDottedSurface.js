import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export function SimpleDottedSurface({ className, ...props }) {
  console.log('SimpleDottedSurface: Component rendering');
  const containerRef = useRef(null);

  useEffect(() => {
    console.log('SimpleDottedSurface: useEffect called, containerRef.current:', containerRef.current);
    if (!containerRef.current) {
      console.log('SimpleDottedSurface: No container ref, returning');
      return;
    }

    // Create scene
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x111827);

    // Create camera
    const camera = new THREE.PerspectiveCamera(
      75,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    camera.position.z = 5;

    // Create renderer
    const renderer = new THREE.WebGLRenderer({ alpha: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x111827, 0);
    containerRef.current.appendChild(renderer.domElement);

    // Create simple dots
    const dots = [];
    const geometry = new THREE.BufferGeometry();
    const positions = [];
    const colors = [];

    // Create a grid of dots
    for (let i = 0; i < 100; i++) {
      const x = (Math.random() - 0.5) * 10;
      const y = (Math.random() - 0.5) * 10;
      const z = (Math.random() - 0.5) * 10;
      
      positions.push(x, y, z);
      colors.push(1, 0.4, 0.2); // Orange color
    }

    geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));

    const material = new THREE.PointsMaterial({
      size: 0.1,
      vertexColors: true,
      transparent: true,
      opacity: 0.8
    });

    const points = new THREE.Points(geometry, material);
    scene.add(points);

    // Animation
    function animate() {
      requestAnimationFrame(animate);
      
      // Rotate the points
      points.rotation.x += 0.01;
      points.rotation.y += 0.01;
      
      renderer.render(scene, camera);
    }
    animate();

    // Handle resize
    function handleResize() {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    }
    window.addEventListener('resize', handleResize);

    // Cleanup
    return () => {
      window.removeEventListener('resize', handleResize);
      if (containerRef.current && renderer.domElement) {
        containerRef.current.removeChild(renderer.domElement);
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
        pointerEvents: 'none',
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        zIndex: -10,
        ...props.style
      }}
      {...props}
    />
  );
}
