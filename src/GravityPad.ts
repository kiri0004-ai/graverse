import Pad from './Pad.js';
import CanvasRenderer from './CanvasRenderer.js';
import Vector2 from './Vector2.js';

export default class GravityPad extends Pad {
  public celestialBody: string;

  public padGravity: number;

  public constructor(position: Vector2, celestialBody: string) {
    super(position);
    this.celestialBody = celestialBody;
    if (celestialBody === 'Zon') {
      this.image = CanvasRenderer.loadNewImage('assets/platform/gravity/Sun.png');
      this.padGravity = 28.02;
    } else if (celestialBody === 'Mercurius') {
      this.image = CanvasRenderer.loadNewImage('assets/platform/gravity/Mercury.png');
      this.padGravity = 0.377;
    } else if (celestialBody === 'Venus') {
      this.image = CanvasRenderer.loadNewImage('assets/platform/gravity/Venus.png');
      this.padGravity = 0.905;
    } else if (celestialBody === 'Aarde') {
      this.image = CanvasRenderer.loadNewImage('assets/platform/gravity/Earth.png');
      this.padGravity = 1;
    } else if (celestialBody === 'Maan') {
      this.image = CanvasRenderer.loadNewImage('assets/platform/gravity/Moon.png');
      this.padGravity = 0.165;
    } else if (celestialBody === 'Mars') {
      this.image = CanvasRenderer.loadNewImage('assets/platform/gravity/Mars.png');
      this.padGravity = 0.379;
    } else if (celestialBody === 'Jupiter') {
      this.image = CanvasRenderer.loadNewImage('assets/platform/gravity/Jupiter.png');
      this.padGravity = 2.528;
    } else if (celestialBody === 'Saturnus') {
      this.image = CanvasRenderer.loadNewImage('assets/platform/gravity/Saturn.png');
      this.padGravity = 1.065;
    } else if (celestialBody === 'Uranus') {
      this.image = CanvasRenderer.loadNewImage('assets/platform/gravity/Uranus.png');
      this.padGravity = 0.886;
    } else if (celestialBody === 'Neptunus') {
      this.image = CanvasRenderer.loadNewImage('assets/platform/gravity/Neptune.png');
      this.padGravity = 1.137;
    } else if (celestialBody === 'Pluto') {
      this.image = CanvasRenderer.loadNewImage('assets/platform/gravity/Pluto.png');
      this.padGravity = 0.063;
    } else {
      this.image = CanvasRenderer.loadNewImage('assets/platform/gravity/Earth.png');
      this.padGravity = 1;
    }
  }
}
