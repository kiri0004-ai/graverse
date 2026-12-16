import CanvasItem from './CanvasItem.js';
import CanvasRenderer from './CanvasRenderer.js';
import Vector2 from './Vector2.js';

export default class Thief extends CanvasItem {
  public constructor(position: Vector2) {
    super(CanvasRenderer.loadNewImage('assets/character/thief/ThiefLeft3Red.png'), position);
  }
}

