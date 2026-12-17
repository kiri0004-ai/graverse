/**
 * A planet, moon or star with its own gravity.
 * This class is the only place where the gravity values are stored.
 */
export default class CelestialBody {
  private static readonly EARTH: CelestialBody = new CelestialBody('Aarde', 1, 'Earth.png');

  public static readonly ALL: CelestialBody[] = [
    new CelestialBody('Zon', 28.02, 'Sun.png'),
    new CelestialBody('Mercurius', 0.377, 'Mercury.png'),
    new CelestialBody('Venus', 0.905, 'Venus.png'),
    CelestialBody.EARTH,
    new CelestialBody('Maan', 0.165, 'Moon.png'),
    new CelestialBody('Mars', 0.379, 'Mars.png'),
    new CelestialBody('Jupiter', 2.528, 'Jupiter.png'),
    new CelestialBody('Saturnus', 1.065, 'Saturn.png'),
    new CelestialBody('Uranus', 0.886, 'Uranus.png'),
    new CelestialBody('Neptunus', 1.137, 'Neptune.png'),
    new CelestialBody('Pluto', 0.063, 'Pluto.png')
  ];

  public readonly name: string;

  public readonly gravityForce: number;

  private readonly imageFile: string;

  private constructor(name: string, gravityForce: number, imageFile: string) {
    this.name = name;
    this.gravityForce = gravityForce;
    this.imageFile = imageFile;
  }

  /**
   * Finds a celestial body by its name.
   * @param name the Dutch name of the celestial body
   * @returns the celestial body with that name, or Earth if the name is unknown
   */
  public static findByName(name: string): CelestialBody {
    return CelestialBody.ALL.find((body: CelestialBody) => body.name === name)
      ?? CelestialBody.EARTH;
  }

  public getPadImagePath(): string {
    return `assets/platform/gravity/${this.imageFile}`;
  }
}
