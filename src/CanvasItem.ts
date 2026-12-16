import Vector2 from './Vector2.js';
import CanvasRenderer from './CanvasRenderer.js';

export default abstract class CanvasItem {
  protected image: HTMLImageElement;

  //Let another instanced class set x and y value in a Vector2 method to return a position.
  protected position: Vector2;

  public constructor(image: HTMLImageElement, position: Vector2) {
    this.image = image;
    this.position = position;
  }

  /**
   * This method is passed down to all things to be rendered.
   * @param canvas The screen.
   */
  public render(canvas: HTMLCanvasElement, width: number, height: number): void {
    CanvasRenderer.drawImage(canvas, this.image, this.position.x, this.position.y, width, height);
  }

  public getPosition(): Vector2 {
    return this.position;
  }

  public getSize(): Vector2 {
    return new Vector2(this.image.width, this.image.height);
  }
}
