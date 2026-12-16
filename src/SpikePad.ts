import Pad from './Pad.js';
import CanvasRenderer from './CanvasRenderer.js';
import Vector2 from './Vector2.js';

export default class SpikePad extends Pad {
  public constructor(position: Vector2) {
    super(position);
    this.image = CanvasRenderer.loadNewImage('assets/platform/PlatformSpikes.png');
  }
}
