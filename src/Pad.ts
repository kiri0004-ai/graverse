import CanvasItem from './CanvasItem.js';
import CanvasRenderer from './CanvasRenderer.js';
import Vector2 from './Vector2.js';

export default class Pad extends CanvasItem {
  public constructor(position: Vector2) {
    super(CanvasRenderer.loadNewImage('assets/platform/Platform.png'), position);
  }
}
