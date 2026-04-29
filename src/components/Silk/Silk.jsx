import { useRef, useEffect } from 'react';

/**
 * Silk Background Component
 * Renders a flowing, silk-like wave pattern using HTML5 Canvas.
 * * @param {number} speed - Animation speed (default: 5)
 * @param {number} scale - Wave scale/zoom (default: 1)
 * @param {string} color - Stroke color (default: #7B7481)
 * @param {number} noiseIntensity - Wave distortion amount (default: 1.5)
 * @param {number} rotation - Rotation in degrees (default: 0)
 */
const Silk = ({ 
  speed = 5, 
  scale = 1, 
  color = '#7B7481', 
  noiseIntensity = 1.5, 
  rotation = 0 
}) => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let animationId;
    let time = 0;

    // Handle resizing
    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    
    window.addEventListener('resize', resize);
    resize();

    // Pseudo-random noise function for wave variation
    // Using simple sine superposition for performance vs Perlin noise
    const noise = (x, y, t) => {
      return (
        Math.sin(x * 0.01 * scale + t) + 
        Math.sin(y * 0.01 * scale + t * 0.5) * 0.5 + 
        Math.sin((x + y) * 0.01 * scale + t * 0.2) * 0.25
      );
    };

    const draw = () => {
      ctx.fillStyle = '#000000'; // Dark background to contrast the silk
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.save();
      
      // Apply global rotation
      ctx.translate(canvas.width / 2, canvas.height / 2);
      ctx.rotate((rotation * Math.PI) / 180);
      ctx.translate(-canvas.width / 2, -canvas.height / 2);

      ctx.strokeStyle = color;
      ctx.lineWidth = 1;
      
      // Reduce opacity for "ghostly" silk trail effect
      ctx.globalAlpha = 0.3;

      const lines = 20; // Number of silk threads
      const spacing = canvas.height / lines;

      for (let i = 0; i < lines; i++) {
        ctx.beginPath();
        for (let x = 0; x < canvas.width; x += 10) {
          // Calculate wave height based on noise
          const y = (i * spacing) + 
                    (noise(x, i * spacing, time) * 50 * noiseIntensity);
          
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }

      ctx.restore();

      // Increment time based on speed prop
      time += speed * 0.005;
      
      animationId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationId);
    };
  }, [speed, scale, color, noiseIntensity, rotation]);

  return (
    <canvas 
      ref={canvasRef} 
      style={{ 
        position: 'absolute', 
        top: 0, 
        left: 0, 
        zIndex: 0,
        width: '100%',
        height: '100%',
        background: '#000'
      }} 
    />
  );
};

export default Silk;