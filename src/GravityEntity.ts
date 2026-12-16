import CanvasItem from './CanvasItem.js';
import Vector2 from './Vector2.js';

export default abstract class GravityEntity extends CanvasItem {
  // Velocity vector to represent the movement in 2D space
  // I think I heard a similar suggestiom yesterday class once...
  protected speed: number;

  protected currentMomentum: Vector2;

  protected smoothTransition: number;

  protected currentGravityForce: number;

  protected currentFallingTime: number;

  protected isInMidAir: boolean;

  public constructor(image: HTMLImageElement, position: Vector2) {
    super(image, position);
    this.speed = 1;
    this.currentMomentum = new Vector2(0, 0);
    this.currentGravityForce = 1; // 1 = Earth gravity (9.81 m/s^2)
    this.currentFallingTime = 0;
    this.isInMidAir = true;
    this.smoothTransition = 1;
  }

  /**
   * This method checks what side the given image is colliding with another image.
   * @param item Contains an instance of CanvasItem which is always an image with a position.
   * @returns Returns a string value which describes what side the image collides with.
   */
  public checkForCollisionSide(item: CanvasItem): string {
    const entityLeft: number = this.position.x;
    const entityRight: number = this.position.x + this.image.width;
    const entityTop: number = this.position.y;
    const entityBottom: number = this.position.y + this.image.height;

    const itemLeft: number = item.getPosition().x;
    const itemRight: number = item.getPosition().x + item.getSize().x;
    const itemTop: number = item.getPosition().y;
    const itemBottom: number = item.getPosition().y + item.getSize().y;

    // No overlap at all
    if (
      entityRight <= itemLeft ||
      entityLeft >= itemRight ||
      entityBottom <= itemTop ||
      entityTop >= itemBottom
    ) {
      return 'none';
    }

    const overlapLeft: number = itemRight - entityLeft;
    const overlapRight: number = entityRight - itemLeft;
    const overlapTop: number = entityBottom - itemTop;
    const overlapBottom: number = itemBottom - entityTop;

    const min: number = Math.min(overlapLeft, overlapRight, overlapTop, overlapBottom);

    switch (min) {
      case overlapLeft:
        return 'left';
      case overlapRight:
        return 'right';
      case overlapTop:
        return 'top';
      case overlapBottom:
        return 'bottom';
    }

    return 'none';
  }

  /**
   * Update the position of the player. If the the movingLeft or movingRight
   * flag has been set, the player will move accordingly.
   * @param delta the number of ms that has passed since the last update
   * @returns scoreUpdater number
   */
  public abstract update(delta: number,
    canvasItems: CanvasItem[],
    canvas: HTMLCanvasElement,
    onScore: (points: number) => void,
    newGravityForce: number
  ): void;

  /**
   * Checks whether the given image is touching any side of another image.
   * @param canvasItems Array containing all instantiable classes for all rendered objects.
   * @returns Returns a new array containing the touched CanvasItems and the string of their sides.
   */
  public getTouchingSides(canvasItems: CanvasItem[]): [CanvasItem, string][] {
    // structure (for example, pads): [[Pad, "left"], [Pad, "top"]]
    const touchingArray: [CanvasItem, string][] = [];

    for (const item of canvasItems) {
      const touchingSide: string = this.checkForCollisionSide(item);

      if (touchingSide !== 'none') {
        touchingArray.push([item, touchingSide]);
      }
    }

    return touchingArray;
  }

  /**
   * This method creates a vector (0, currentGravityForce * delta) and adds it to currentMomentum
   * This makes the object fall faster and faster over time simuilar to the drop games.
   * Earth gravity = 9.81 m/s^2
   * @param delta time in ms elapsed from the GameLoop.
   */
  public applyForces(delta: number): void {
    if (this.isInMidAir) {
      this.currentFallingTime += delta / 1000;
      this.currentMomentum = this.currentMomentum.add(
        new Vector2(0, this.currentGravityForce * 9.81 * this.currentFallingTime ** 2
          * (delta / 1000)));
    } else {
      this.currentFallingTime = 0;
      this.currentMomentum.y = 0;
    }
    // 2. Move the entity based on currentMomentum
    this.position = this.position.add(this.currentMomentum);
  }

  public setCurrentGravityForce(force: number): void {
    this.currentGravityForce = force;
  }
}
