import CanvasItem from './CanvasItem.js';
import CanvasRenderer from './CanvasRenderer.js';
import Vector2 from './Vector2.js';
import Pad from './Pad.js';
import SpikePad from './SpikePad.js';
import GravityPad from './GravityPad.js';
import Loot from './Loot.js';
import Thief from './Thief.js';
export default class Level extends CanvasItem {
  private canvasItems: CanvasItem[] = [];

  //Attribute celestialBodies is defined as an object inside an array.
  public celestialBodies: {name: string, gravityForce: number}[];

  /**
   * constructor
   */
  public constructor() {
    super(CanvasRenderer.loadNewImage('assets/levels/level.png'), new Vector2(0, 0));

    this.canvasItems = [
      new Thief(new Vector2(1460 / 1536 * window.screen.width, 460 / 915 * window.screen.height)),
      new Pad(new Vector2(50 / 1536 * window.screen.width, 500 / 864 * window.screen.height)),
      new Pad(new Vector2(100 / 1536 * window.screen.width, 500 / 864 * window.screen.height)),
      new Pad(new Vector2(160 / 1536 * window.screen.width, 600 / 864 * window.screen.height)),
      new Loot(new Vector2(200 / 1536 * window.screen.width, 500 / 864 * window.screen.height)),
      new Loot(new Vector2(300 / 1536 * window.screen.width, 500 / 864 * window.screen.height)),
      new SpikePad(new Vector2(200 / 1536 * window.screen.width, 560 / 864 * window.screen.height)),
      new Pad(new Vector2(240 / 1536 * window.screen.width, 600 / 864 * window.screen.height)),
      new GravityPad(new Vector2(300 / 1536 * window.screen.width, 600 / 864 * window.screen.height), 'Mars'),
      new Pad(new Vector2(380 / 1536 * window.screen.width, 550 / 864 * window.screen.height)),
      new Pad(new Vector2(460 / 1536 * window.screen.width, 500 / 864 * window.screen.height)),
      new Pad(new Vector2(500 / 1536 * window.screen.width, 450 / 864 * window.screen.height)),
      new Pad(new Vector2(600 / 1536 * window.screen.width, 480 / 864 * window.screen.height)),
      new SpikePad(new Vector2(650 / 1536 * window.screen.width, 430 / 864 * window.screen.height)),
      new Pad(new Vector2(720 / 1536 * window.screen.width, 600 / 864 * window.screen.height)),
      new Loot(new Vector2(720 / 1536 * window.screen.width, 510 / 864 * window.screen.height)),
      new Pad(new Vector2(790 / 1536 * window.screen.width, 540 / 864 * window.screen.height)),
      new GravityPad(new Vector2(870 / 1536 * window.screen.width, 600 / 864 * window.screen.height), 'Aarde'),
      new Pad(new Vector2(940 / 1536 * window.screen.width, 600 / 864 * window.screen.height)),
      new Pad(new Vector2(990 / 1536 * window.screen.width, 580 / 864 * window.screen.height)),
      new SpikePad(new Vector2(1040 / 1536 * window.screen.width,
        560 / 864 * window.screen.height)),
      new Loot(new Vector2(1040 / 1536 * window.screen.width, 510 / 864 * window.screen.height)),
      new Pad(new Vector2(1080 / 1536 * window.screen.width, 540 / 864 * window.screen.height)),
      new Loot(new Vector2(1140 / 1536 * window.screen.width, 450 / 864 * window.screen.height)),
      new GravityPad(new Vector2(1180 / 1536 * window.screen.width, 500 / 864 * window.screen.height), 'Mercurius'),
      new Pad(new Vector2(1300 / 1536 * window.screen.width, 500 / 864 * window.screen.height)),
      new Pad(new Vector2(1340 / 1536 * window.screen.width, 460 / 864 * window.screen.height)),
      new Pad(new Vector2(1460 / 1536 * window.screen.width, 460 / 864 * window.screen.height))
    ];

    this.celestialBodies = [
      {name: 'Zon', gravityForce: 28.02},
      {name: 'Mercurius', gravityForce: 0.377},
      {name: 'Venus', gravityForce: 0.905},
      {name: 'Aarde', gravityForce: 1},
      {name: 'Maan', gravityForce: 0.165},
      {name: 'Mars', gravityForce: 0.379},
      {name: 'Jupiter', gravityForce: 2.528},
      {name: 'Saturnus', gravityForce: 1.065},
      {name: 'Uranus', gravityForce: 0.886},
      {name: 'Neptunus', gravityForce: 1.137},
      {name: 'Pluto', gravityForce: 0.063}
    ];
  } //Sets the value to the one passed from the constructor's parameter, which gets from other class

  /**
   * Getter for getting all items to be drawn on the canvas except the player and the level.
   * @returns Array containing all instances of Pad, SpikePad, GravityPad and Loot.
   */
  public getCanvasItems(): CanvasItem[] {
    return this.canvasItems;
  }

  public getCelestialBodies(): {name: string, gravityForce: number}[] {
    return this.celestialBodies;
  }
}
