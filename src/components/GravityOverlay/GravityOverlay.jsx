import { useEffect, useRef } from 'react';
import useGravity from '../../hooks/useGravity';
import { GravityParticle } from './GravityParticle';
import { PHYSICS } from '../../constants/config';

const GravityOverlay = () => {
  const canvasRef = useRef(null);
  const gravity = useGravity();
  
  // Store gravity in a ref so the animation loop can access the latest value
  // without needing to be re-instantiated on every sensor update.
  const gravityRef = useRef(gravity);

  // Sync the hook data to the ref
  useEffect(() => {
    gravityRef.current = gravity;
  }, [gravity]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let animationFrameId;
    let particles = [];

    // --- Initialization ---
    const init = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;

      particles = [];
      for (let i = 0; i < PHYSICS.PARTICLE_COUNT; i++) {
        particles.push(new GravityParticle(canvas.width, canvas.height));
      }
    };

    // --- Render Loop ---
    const render = () => {
      // 1. Clear Screen
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // 2. Get latest physics vector
      const currentGravity = gravityRef.current;

      // 3. Update & Draw all particles
      particles.forEach(particle => {
        particle.update(currentGravity, canvas.width, canvas.height);
        particle.draw(ctx);
      });

      // 4. Loop
      animationFrameId = requestAnimationFrame(render);
    };

    // --- Event Listeners ---
    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      // Re-initialize particles on resize to ensure they stay on screen
      // Or just let them be and they will wrap eventually. 
      // Re-init is safer to prevent disappearing.
      init(); 
    };

    window.addEventListener('resize', handleResize);

    // Start
    init();
    render();

    // Cleanup
    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []); // Empty dependency array = run once on mount

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none', // Let clicks pass through to background if needed
        zIndex: 10 // Ensure it sits above the background
      }}
    />
  );
};

export default GravityOverlay;