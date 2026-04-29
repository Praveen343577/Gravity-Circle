import { PHYSICS, DIMENSIONS, VISUALS } from '../../constants/config';
import { randomRange } from '../../utils/math';

export class GravityParticle {
  constructor(canvasWidth, canvasHeight) {
    this.init(canvasWidth, canvasHeight);
  }

  /**
   * Initialize or Reset particle state
   */
  init(width, height) {
    // 1. Position: Random placement on screen
    this.x = randomRange(0, width);
    this.y = randomRange(0, height);

    // 2. Velocity: Start with zero or slight drift
    this.vx = randomRange(-0.5, 0.5);
    this.vy = randomRange(-0.5, 0.5);

    // 3. Properties: Random radius determines "mass" behavior
    this.radius = randomRange(DIMENSIONS.MIN_RADIUS, DIMENSIONS.MAX_RADIUS);
    
    // 4. "Anti-Physics" Factor: 
    // Calculate how much gravity affects this particle.
    // Smaller radius = Higher multiplier = Faster movement.
    // We normalize this against the MAX_RADIUS so the largest circles act as the baseline (1x).
    this.massFactor = (DIMENSIONS.MAX_RADIUS / this.radius) * PHYSICS.ACCELERATION_SCALAR;

    // 5. Visuals
    // Randomize alpha to create depth perception
    this.alpha = randomRange(VISUALS.MIN_OPACITY, VISUALS.MAX_OPACITY);
    this.color = `hsla(${VISUALS.COLOR_HUE}, ${VISUALS.COLOR_SAT}%, ${VISUALS.COLOR_LIT}%, ${this.alpha})`;
  }

  /**
   * Update position based on global gravity vector
   * @param {Object} gravity - {x, y} normalized vector (-1 to 1)
   * @param {number} width - Canvas width
   * @param {number} height - Canvas height
   */
  update(gravity, width, height) {
    // A. Apply Acceleration
    // Force = Gravity Vector * Global Sensitivity * Inverse Mass Factor
    const ax = gravity.x * PHYSICS.GRAVITY_SENSITIVITY * this.massFactor;
    const ay = gravity.y * PHYSICS.GRAVITY_SENSITIVITY * this.massFactor;

    // B. Update Velocity
    this.vx += ax;
    this.vy += ay;

    // C. Apply Friction (Damping)
    this.vx *= PHYSICS.FRICTION;
    this.vy *= PHYSICS.FRICTION;

    // D. Clamp Speed (Terminal Velocity) to prevent glitching
    // We scale max speed by massFactor so small particles can actually reach higher speeds
    const currentMaxSpeed = PHYSICS.MAX_SPEED * (this.massFactor * 0.5);
    this.vx = Math.max(Math.min(this.vx, currentMaxSpeed), -currentMaxSpeed);
    this.vy = Math.max(Math.min(this.vy, currentMaxSpeed), -currentMaxSpeed);

    // E. Update Position
    this.x += this.vx;
    this.y += this.vy;

    // F. Boundary Handling (Pac-Man Style Wrapping)
    // If it goes off the right, appear on the left, etc.
    // We add/subtract radius to ensure it fully clears the screen before wrapping.
    if (this.x - this.radius > width) {
      this.x = -this.radius;
    } else if (this.x + this.radius < 0) {
      this.x = width + this.radius;
    }

    if (this.y - this.radius > height) {
      this.y = -this.radius;
    } else if (this.y + this.radius < 0) {
      this.y = height + this.radius;
    }
  }

  /**
   * Render the particle
   * @param {CanvasRenderingContext2D} ctx 
   */
  draw(ctx) {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
    ctx.fillStyle = this.color;
    ctx.fill();
    ctx.closePath();
  }
}