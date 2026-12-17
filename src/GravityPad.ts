import Pad from './Pad.js';
import CanvasRenderer from './CanvasRenderer.js';
import CelestialBody from './CelestialBody.js';
import Vector2 from './Vector2.js';

export default class GravityPad extends Pad {
  public celestialBody: string;

  public padGravity: number;

  public constructor(position: Vector2, celestialBody: string) {
    super(position);
    this.celestialBody = celestialBody;
    const body: CelestialBody = CelestialBody.findByName(celestialBody);
    this.image = CanvasRenderer.loadNewImage(body.getPadImagePath());
    this.padGravity = body.gravityForce;
  }
}
