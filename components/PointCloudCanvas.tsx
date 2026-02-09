import React, { useRef, useEffect, useState } from 'react';

interface PointCloudCanvasProps {
  density?: 'low' | 'high';
  active?: boolean;
  color?: string;
}

const PointCloudCanvas: React.FC<PointCloudCanvasProps> = ({ density = 'low', active = true, color = '#00f0ff' }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [rotation, setRotation] = useState(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    const numPoints = density === 'high' ? 2000 : 800;
    
    // Generate simulated point cloud (a noisy sphere/torus shape)
    const points: { x: number; y: number; z: number; size: number }[] = [];
    for (let i = 0; i < numPoints; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos((Math.random() * 2) - 1);
      const radius = 100 + (Math.random() - 0.5) * 20; // Radius with noise
      
      points.push({
        x: radius * Math.sin(phi) * Math.cos(theta),
        y: radius * Math.sin(phi) * Math.sin(theta),
        z: radius * Math.cos(phi),
        size: Math.random() * 1.5 + 0.5
      });
    }

    const render = () => {
      if (!active) return;
      
      // Update dimensions
      canvas.width = canvas.parentElement?.clientWidth || 300;
      canvas.height = canvas.parentElement?.clientHeight || 200;
      
      const cx = canvas.width / 2;
      const cy = canvas.height / 2;

      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = color;

      // Auto rotate
      setRotation(prev => (prev + 0.005) % (Math.PI * 2));
      const cosR = Math.cos(rotation);
      const sinR = Math.sin(rotation);

      points.forEach(p => {
        // Simple 3D projection
        // Rotate around Y axis
        const x1 = p.x * cosR - p.z * sinR;
        const z1 = p.z * cosR + p.x * sinR;
        
        // Perspective
        const scale = 300 / (300 + z1);
        const x2D = cx + x1 * scale;
        const y2D = cy + p.y * scale;

        const alpha = Math.max(0.1, (z1 + 100) / 200); // Depth cueing
        
        ctx.globalAlpha = alpha;
        ctx.beginPath();
        ctx.arc(x2D, y2D, p.size * scale, 0, Math.PI * 2);
        ctx.fill();
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => cancelAnimationFrame(animationFrameId);
  }, [density, active, color, rotation]);

  return <canvas ref={canvasRef} className="w-full h-full block" />;
};

export default PointCloudCanvas;