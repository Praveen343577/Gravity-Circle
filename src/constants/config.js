/**
 * Global Configuration for Gravity Physics Simulation
 */

export const PHYSICS = {
  // Number of circles on screen
  PARTICLE_COUNT: 100,
  
  // Damping factor (0.0 - 1.0). Lower = more "syrup", Higher = more slide.
  // 0.98 provides a smooth, air-like resistance.
  FRICTION: 0.98,
  
  // How strongly the tilt affects acceleration.
  // Higher values make particles react more violently to movement.
  GRAVITY_SENSITIVITY: 0.2,
  
  // Base acceleration factor used in a = F/m calculation.
  // Since mass is proportional to radius, this balances the speed.
  ACCELERATION_SCALAR: 0.5,
  
  // Terminal velocity to prevent tunneling through boundaries
  MAX_SPEED: 15,
};

export const DIMENSIONS = {
  MIN_RADIUS: 15, // Smallest circle (moves fastest)
  MAX_RADIUS: 85, // Largest circle (moves slowest)
};

export const VISUALS = {
  // HSLA Base: Hue (0-360), Saturation (%), Lightness (%)
  // Alpha will be randomized per particle for depth effect
  COLOR_HUE: 0,    // White/Grey base
  COLOR_SAT: 0,
  COLOR_LIT: 100, 
  MIN_OPACITY: 0.1,
  MAX_OPACITY: 0.4,
};

export const INPUT = {
  // Default gravity vector if sensors are inactive [x, y]
  // 0 means no gravity, positive Y means falling down
  DEFAULT_GRAVITY: [0, 0.5], 
  
  // Threshold to consider device flat (deadzone)
  TILT_THRESHOLD: 0.05,
};