import { useState, useEffect } from 'react';
import { mapRange, clamp } from '../utils/math';
import { INPUT } from '../constants/config';

/**
 * Custom Hook: Calculates a 2D gravity vector based on device input.
 * Priority: Device Orientation (Mobile) -> Mouse Position (Desktop) -> Default
 * * @returns {Object} gravity - { x: number, y: number } (Range: -1.0 to 1.0)
 */
const useGravity = () => {
  const [gravity, setGravity] = useState({ 
    x: INPUT.DEFAULT_GRAVITY[0], 
    y: INPUT.DEFAULT_GRAVITY[1] 
  });

  useEffect(() => {
    let isOrientationAvailable = false;

    // --- Handler 1: Mobile/Tablet Gyroscope ---
    const handleOrientation = (event) => {
      const { beta, gamma } = event;
      
      // Null check for devices without sensors
      if (beta === null || gamma === null) return;

      isOrientationAvailable = true;

      // Beta (X-axis tilt): -180 to 180. Range relevant for gravity: -90 (up) to 90 (down)
      // Gamma (Y-axis tilt): -90 (left) to 90 (right)
      
      const x = mapRange(gamma, -90, 90, -1, 1);
      const y = mapRange(beta, -90, 90, -1, 1);

      // Clamp to ensure we don't exceed max gravity forces
      setGravity({
        x: clamp(x, -1, 1),
        y: clamp(y, -1, 1)
      });
    };

    // --- Handler 2: Desktop Mouse Fallback ---
    const handleMouseMove = (event) => {
      if (isOrientationAvailable) return; // Ignore mouse if gyro works

      const { clientX, clientY } = event;
      const { innerWidth, innerHeight } = window;

      // Calculate center of screen
      // const centerX = innerWidth / 2;
      // const centerY = innerHeight / 2;

      // Map mouse position relative to center to -1 -> 1 range
      const x = mapRange(clientX, 0, innerWidth, -1, 1);
      const y = mapRange(clientY, 0, innerHeight, -1, 1);

      setGravity({ x, y });
    };

    // --- Registration ---
    window.addEventListener('deviceorientation', handleOrientation);
    window.addEventListener('mousemove', handleMouseMove);

    // --- Cleanup ---
    return () => {
      window.removeEventListener('deviceorientation', handleOrientation);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return gravity;
};

export default useGravity;