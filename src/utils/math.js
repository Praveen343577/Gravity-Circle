/**
 * Utility functions for physics calculations and value normalization.
 */

/**
 * Generates a random floating-point number between min and max.
 * @param {number} min 
 * @param {number} max 
 * @returns {number}
 */
export const randomRange = (min, max) => {
  return Math.random() * (max - min) + min;
};

/**
 * Maps a value from one range to another (Linear Interpolation).
 * Essential for converting device tilt (degrees) to gravity vector (-1 to 1).
 * @param {number} value - The incoming value
 * @param {number} inMin - Lower bound of input
 * @param {number} inMax - Upper bound of input
 * @param {number} outMin - Lower bound of output
 * @param {number} outMax - Upper bound of output
 * @returns {number}
 */
export const mapRange = (value, inMin, inMax, outMin, outMax) => {
  return ((value - inMin) * (outMax - outMin)) / (inMax - inMin) + outMin;
};

/**
 * Clamps a number between a minimum and maximum limit.
 * Used to keep particles within screen bounds or limit opacity.
 * @param {number} value 
 * @param {number} min 
 * @param {number} max 
 * @returns {number}
 */
export const clamp = (value, min, max) => {
  return Math.max(min, Math.min(value, max));
};

/**
 * Converts degrees to radians.
 * Useful if rotation calculations require trig functions.
 * @param {number} degrees 
 * @returns {number}
 */
export const toRadians = (degrees) => {
  return degrees * (Math.PI / 180);
};