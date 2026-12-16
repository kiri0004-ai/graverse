import CanvasRenderer from './CanvasRenderer.js';
import CanvasItem from './CanvasItem.js';
import Vector2 from './Vector2.js';

export default class Laser extends CanvasItem {
  public constructor(position: Vector2) {
    super(CanvasRenderer.loadNewImage('./assets/laser/laser.png'), position);
  }

  /**
   * Update position of laser
   * @param delta the elapsed time from the Game
   */
  public update(delta: number): void {
    this.position.x -= delta * .25;
  }

  /**
   * Check if the laser has expired meaning it has been on the screen for too long
   * @returns  true if the laser has expired and should be removed from the game, false otherwise
   */
  public isExpired(): boolean {
    return this.position.x + this.image.width <= 0;
  }
}
