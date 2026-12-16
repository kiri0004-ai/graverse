import CanvasItem from './CanvasItem.js';
import CanvasRenderer from './CanvasRenderer.js';
import Vector2 from './Vector2.js';

export default class Loot extends CanvasItem {
  protected score: number;

  private pickedUp: boolean = false;

  /**public constructor(position: Vector2) {
    // Load the coin image here and pass it to 'super'.
    // The parent class (CanvasItem) saves this into 'this.image'.
    super(CanvasRenderer.loadNewImage('assets/loot/coin.png'), new Image(), position);
    this.score = 0;
    // 2. CRITICAL ERROR: This line overwrites 'this.image' with a blank, empty image!
    // This effectively deletes the coin you just loaded.
    this.image = new Image();
  }
**/
  public constructor(position: Vector2) {
    super(CanvasRenderer.loadNewImage('assets/loot/coin.png'), position);
    this.score = 1;
  }

  public getWidth(): number {
    return this.image.width;
  }

  public getHeight(): number {
    return this.image.height;
  }

  public getScore(): number {
    return this.score;
  }

  /**
   * Check to see If this coin is active
   * @returns boolean
   */
  public isPickedUp(): boolean {
    return this.pickedUp;
  }

  /**
   * To collect the coin (I want to hide it from the screen)
  */
  public pickUp(): void {
    this.pickedUp = true;
    this.image = new Image(); // Remove image source so it stops rendering
  }
}
