import { beforeEach, describe, expect, it, vi } from 'vitest';
import CanvasRenderer from '../src/CanvasRenderer.js';
import GravityPad from '../src/GravityPad.js';
import Level from '../src/Level.js';
import Vector2 from '../src/Vector2.js';

// name, gravity force and image that each gravity pad had before the refactoring
const expectedPads: [string, number, string][] = [
  ['Zon', 28.02, 'assets/platform/gravity/Sun.png'],
  ['Mercurius', 0.377, 'assets/platform/gravity/Mercury.png'],
  ['Venus', 0.905, 'assets/platform/gravity/Venus.png'],
  ['Aarde', 1, 'assets/platform/gravity/Earth.png'],
  ['Maan', 0.165, 'assets/platform/gravity/Moon.png'],
  ['Mars', 0.379, 'assets/platform/gravity/Mars.png'],
  ['Jupiter', 2.528, 'assets/platform/gravity/Jupiter.png'],
  ['Saturnus', 1.065, 'assets/platform/gravity/Saturn.png'],
  ['Uranus', 0.886, 'assets/platform/gravity/Uranus.png'],
  ['Neptunus', 1.137, 'assets/platform/gravity/Neptune.png'],
  ['Pluto', 0.063, 'assets/platform/gravity/Pluto.png'],
];

beforeEach(() => {
  // The tests run without a browser, so the image loader and the screen are replaced by fakes.
  vi.spyOn(CanvasRenderer, 'loadNewImage')
    .mockImplementation((source: string) => ({ src: source }) as HTMLImageElement);
  vi.stubGlobal('window', { screen: { width: 1536, height: 864 } });
});

describe('GravityPad', () => {
  it.each(expectedPads)('%s has gravity %d and its own image', (name, gravity, image) => {
    const pad: GravityPad = new GravityPad(new Vector2(0, 0), name);

    expect(pad.celestialBody).toBe(name);
    expect(pad.padGravity).toBe(gravity);
    expect(CanvasRenderer.loadNewImage).toHaveBeenLastCalledWith(image);
  });

  it('uses the gravity and image of Earth when the name is unknown', () => {
    const pad: GravityPad = new GravityPad(new Vector2(0, 0), 'Onbekend');

    expect(pad.celestialBody).toBe('Onbekend');
    expect(pad.padGravity).toBe(1);
    expect(CanvasRenderer.loadNewImage)
      .toHaveBeenLastCalledWith('assets/platform/gravity/Earth.png');
  });
});

describe('Level', () => {
  it('gives the 11 celestial bodies in the same order and with the same gravity', () => {
    const bodies: [string, number][] = new Level().getCelestialBodies()
      .map((body) => [body.name, body.gravityForce]);

    expect(bodies).toEqual(expectedPads.map(([name, gravity]) => [name, gravity]));
  });
});
