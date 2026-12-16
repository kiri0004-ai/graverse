import GameLoop from './GameLoop.js';
import CanvasRenderer from './CanvasRenderer.js';
import KeyListener from './KeyListener.js';
import Player from './Player.js';
import Level from './Level.js';
import Vector2 from './Vector2.js';
import CanvasItem from './CanvasItem.js';
import Laser from './Laser.js';

export default class Graverse extends GameLoop {
  private canvas: HTMLCanvasElement;

  private keyListener: KeyListener;

  private player: Player;

  private score: number;

  private timeLeft: number;

  private level: Level;

  private sectionSize: number;

  private celestialBodies: { name: string, gravityForce: number }[];

  private portalImage: HTMLImageElement;

  //vars to hold the heart images and oxygen tank images
  private fullHeart: HTMLImageElement;

  private emptyHeart: HTMLImageElement;

  private oxygenFull: HTMLImageElement;

  private oxygen75: HTMLImageElement;

  private oxygen50: HTMLImageElement;

  private oxygen25: HTMLImageElement;

  private oxygenEmpty: HTMLImageElement;

  private tutorialPage: number;

  private firstTutorial: HTMLImageElement;

  private secondTutorial: HTMLImageElement;

  private tutorialWidth: number;

  private laser: Laser;

  public constructor(canvas: HTMLCanvasElement) {
    super();
    this.canvas = canvas;
    this.keyListener = new KeyListener();
    this.canvas.height = window.innerHeight;
    this.canvas.width = window.innerWidth;
    this.level = new Level();
    this.laser = new Laser(new Vector2(1460 / 1536 * window.screen.width,
      460 / 915 * window.screen.height));
    this.player = new Player(new Vector2(50, 400), 1, 1);
    this.score = 0;
    this.timeLeft = 60000; // milliseconds
    this.sectionSize = this.canvas.width / 11; // width of a gravity section in pixels
    /**
     * Retrieves the celestial bodies from Level.ts and puts it inside this field
     * for later use.
     */
    this.celestialBodies = this.level.getCelestialBodies();
    this.portalImage = CanvasRenderer.loadNewImage('./assets/levels/portal.png');

    //load the heart images
    this.fullHeart = CanvasRenderer.loadNewImage('./assets/HP/HP.png');
    this.emptyHeart = CanvasRenderer.loadNewImage('./assets/HP/HPhurt.png');
    //load the oxygen tank images
    this.oxygenFull = CanvasRenderer.loadNewImage('./assets/timer/OxygenFull.png');
    this.oxygen75 = CanvasRenderer.loadNewImage('./assets/timer/Oxygen75Percent.png');
    this.oxygen50 = CanvasRenderer.loadNewImage('./assets/timer/Oxygen50Percent.png');
    this.oxygen25 = CanvasRenderer.loadNewImage('./assets/timer/Oxygen25Percent.png');
    this.oxygenEmpty = CanvasRenderer.loadNewImage('./assets/timer/OxygenEmpty.png');
    this.tutorialPage = 1;
    this.firstTutorial = CanvasRenderer.loadNewImage('./assets/levels/Tutorial1.png');
    this.secondTutorial = CanvasRenderer.loadNewImage('./assets/levels/Tutorial2.png');
    this.tutorialWidth = 0.7;
  }

  // TODO: Implement game projectiles

  /**
 * Process all input. Called from the GameLoop.
 */
  public processInput(): void {
    if (this.tutorialPage === 0) {
      if (this.keyListener.isKeyDown(KeyListener.KEY_LEFT)) {
        this.player.setMovingLeft(true);
      }
      if (this.keyListener.isKeyDown(KeyListener.KEY_RIGHT)) {
        this.player.setMovingRight(true);
      }
      if (this.keyListener.isKeyDown(KeyListener.KEY_SPACE)) {
        this.player.setJumping(true);
      }
    } else if (this.tutorialPage === 1) {
      if (this.keyListener.keyPressed(KeyListener.KEY_SPACE)) {
        this.tutorialPage = 2;
      }
    } else if (this.tutorialPage === 2) {
      if (this.keyListener.keyPressed(KeyListener.KEY_SPACE)) {
        this.tutorialPage = 0;
      }
    }
  }

  /**
   * Update game state. Called from the GameLoop.
   * @param delta time in ms elapsed from the GameLoop
   * @returns true if the game should continue
   */
  public update(delta: number): boolean {
    if (this.tutorialPage === 0) {
      this.timeLeft -= delta;
      this.laser.update(delta);
      if (this.player.checkForCollisionSide(this.laser) !== 'none') {
        this.player.takeDamage(1);
        this.laser = new Laser(new Vector2(1460 / 1536 * window.screen.width,
          460 / 915 * window.screen.height));
      }
      if (this.laser.isExpired()) {
        this.laser = new Laser(new Vector2(1460 / 1536 * window.screen.width,
          460 / 915 * window.screen.height));
      }
      /**
       * The index of the section is determined by doing the following:
       * get player's x position
       * divide this x position by the width of a section, aka sectionSize
       * round this result down to get the index as integer
       */
      let sectionIndex: number = Math.floor(this.player.getPosition().x / this.sectionSize);

      // Index should never surpass 10
      if (sectionIndex > 10) {
        sectionIndex = 10;
      }

      /**
       * Retrieves the specific object from the celestial bodies array using the index.
       * I used undefined as possible value here, because typescript doesn't seem to
       * know that it won't ever be undefined. The reason it does that however,
       * is because technically retrieving the value using an index *could*
       * return undefined in some cases so it requires it. Dont change!!!
       */
      const sectionObject: { name: string, gravityForce: number } | undefined =
        this.celestialBodies[sectionIndex];

      /**
       * Because of this thing with undefined being there, sectionObject needs a
       * question mark after it as according to syntax rules. It needs 'as number'
       * because of that too so it always treats it as a number.
       */
      const newGravityForce: number = sectionObject?.gravityForce as number;

      // FIXED: We pass an arrow function that updates 'this.score'
      this.player.update(
        delta,
        this.level.getCanvasItems(),
        this.canvas,
        (points: number) => {
          // This code runs when the player calls onScore()
          this.score += points;
          if (this.score < 0) {
            this.score = 0;
          }
        },
        newGravityForce
      );
      return this.timeLeft > 0 &&
        this.player.getHealth() > 0 &&
        this.player.getCaughtThief() === false; // Game continues while there is time
    } else {
      return true;
    }
  }

  /**
   * Render the game. Called from the GameLoop
   */
  public render(): void {
    if (this.tutorialPage === 0) {
      CanvasRenderer.clearCanvas(this.canvas);
      this.level.render(this.canvas, this.canvas.width, this.canvas.height);

      this.level.getCanvasItems().forEach((item: CanvasItem) => {
        item.render(this.canvas, item.getSize().x, item.getSize().y);
      });

      for (let i: number = 1; i < 11; i++) {
        CanvasRenderer.drawImage(
          this.canvas, this.portalImage,
          i * this.sectionSize,
          0,
          10,
          this.canvas.height
        );
      }

      CanvasRenderer.writeText(this.canvas,
        `Score: ${this.score}`,
        50,
        190,
        'left',
        'sans-serif',
        50,
        'white'
      );
      CanvasRenderer.writeText(this.canvas,
        `Tijd over: ${Math.ceil(this.timeLeft / 1000)}`,
        160,
        130,
        'left',
        'sans-serif',
        50,
        'white'
      );

      CanvasRenderer.writeText(this.canvas, 'Levens over:', 50, 240, 'left', 'sans-serif', 50, 'white');

      //calculate how much time is left as a percentage (0 to 100)
      // total time - 60s
      const maxTime: number = 60000;
      const percentage: number = (this.timeLeft / maxTime) * 100;

      // determine which image to show based on the percentage
      let oxygenImage: HTMLImageElement;

      if (percentage > 75) {
        oxygenImage = this.oxygenFull;
      } else if (percentage > 50) {
        oxygenImage = this.oxygen75;
      } else if (percentage > 25) {
        oxygenImage = this.oxygen50;
      } else if (percentage > 0) {
        oxygenImage = this.oxygen25;
      } else {
        oxygenImage = this.oxygenEmpty;
      }

      CanvasRenderer.drawImage(
        this.canvas,
        oxygenImage,
        50,
        90,
        100,
        50
      );

      const maxHearts: number = 3;
      const startX: number = 350;
      const startY: number = 205;

      // Loop 0, 1, 2 to draw 3 hearts
      for (let i: number = 0; i < maxHearts; i++) {
        // If the loop index 'i" is lower than our health, it means this heart is "alive" red.
        let imageToDraw: HTMLImageElement;

        if (i < this.player.getHealth()) {
          imageToDraw = this.fullHeart;
        } else {
          imageToDraw = this.emptyHeart;
        }

        // We shift every heart 50 pixels to the
        // right so they don't stack on top of each other hopefully.
        const currentX: number = startX + (i * 50);

        CanvasRenderer.drawImage(
          this.canvas, // The screen,  The specific heart image selected above
          imageToDraw, // X Position, Y Position, Width - 40px and  Height , 40px
          currentX,
          startY,
          40,
          40
        );
      }

      const celestialBodies: {
        name: string,
        gravityForce: number
      }[] = this.level.getCelestialBodies();

      for (let i: number = 0; i < 11; i++) {
        CanvasRenderer.writeText(
          this.canvas,
          `${celestialBodies[i]?.name}`, this.sectionSize / 2 + i * this.sectionSize, 50, 'center', 'sans-serif', 20, 'cyan');
      }

      CanvasRenderer.writeText(this.canvas, `Zwaartekracht: ${this.player.getCurrentGravityForce()}`, 50, 300, 'left', 'sans-serif', 50, 'white');
      this.player.render(this.canvas, this.player.getSize().x, this.player.getSize().y);

      if (this.player.getHealth() <= 0 || this.timeLeft <= 0) {
        const finalScore: number = this.calculateFinalScore();
        CanvasRenderer.writeText(this.canvas, 'GAME OVER', this.canvas.width / 2, this.canvas.height / 2, 'center', 'sans-serif', 100, 'yellow');
        CanvasRenderer.writeText(this.canvas, `Score: ${finalScore}`, this.canvas.width / 2, this.canvas.height / 2 + 50, 'center', 'sans-serif', 50, 'white');
        CanvasRenderer.writeText(this.canvas, `Tijd over: ${Math.ceil(this.timeLeft / 1000)}`, this.canvas.width / 2, this.canvas.height / 2 + 100, 'center', 'sans-serif', 50, 'white');
        CanvasRenderer.writeText(this.canvas, `Levens over: ${this.player.getHealth()}/3`, this.canvas.width / 2, this.canvas.height / 2 + 150, 'center', 'sans-serif', 50, 'white');
        CanvasRenderer.writeText(this.canvas, 'Druk op "F5" om opnieuw te beginnen.', this.canvas.width / 2, this.canvas.height / 2 + 200, 'center', 'sans-serif', 30, 'white');
      }
      if (this.player.getCaughtThief()) {
        CanvasRenderer.clearCanvas(this.canvas);
        this.level.render(this.canvas, this.canvas.width, this.canvas.height);
        const finalScore: number = this.calculateFinalScore();
        CanvasRenderer.writeText(this.canvas, 'GEWONNEN!', this.canvas.width / 2, this.canvas.height / 2, 'center', 'sans-serif', 100, 'yellow');
        CanvasRenderer.writeText(this.canvas, `Score: ${finalScore}`, this.canvas.width / 2, this.canvas.height / 2 + 50, 'center', 'sans-serif', 50, 'white');
        CanvasRenderer.writeText(this.canvas, `Tijd over: ${Math.ceil(this.timeLeft / 1000)}`, this.canvas.width / 2, this.canvas.height / 2 + 100, 'center', 'sans-serif', 50, 'white');
        CanvasRenderer.writeText(this.canvas, `Levens over: ${this.player.getHealth()}/3`, this.canvas.width / 2, this.canvas.height / 2 + 150, 'center', 'sans-serif', 50, 'white');
        CanvasRenderer.writeText(this.canvas, 'Druk op "F5" om opnieuw te beginnen.', this.canvas.width / 2, this.canvas.height / 2 + 200, 'center', 'sans-serif', 30, 'white');
      }
      this.laser.render(this.canvas, this.laser.getSize().x, this.laser.getSize().y);
    } else if (this.tutorialPage === 1) {
      CanvasRenderer.clearCanvas(this.canvas);
      CanvasRenderer.drawImage(this.canvas,
        this.firstTutorial,
        (this.canvas.width - this.canvas.width * this.tutorialWidth) / 2,
        0,
        this.canvas.width * this.tutorialWidth,
        this.canvas.height
      );
    } else if (this.tutorialPage === 2) {
      CanvasRenderer.clearCanvas(this.canvas);
      CanvasRenderer.drawImage(this.canvas,
        this.secondTutorial,
        (this.canvas.width - this.canvas.width * this.tutorialWidth) / 2,
        0,
        this.canvas.width * this.tutorialWidth,
        this.canvas.height
      );
    }
  }

  /**
   * Calculates the final score by adding a time based bonus to the
   * original score the one for collecting items
   * @returns the  new  final score as a number
   */
  private calculateFinalScore(): number {
    const percentageLeft: number = (this.timeLeft / 60000);
    // Calculate the bonus based on time left(the oxygen timer)
    const bonus: number = Math.round(this.score * percentageLeft);
    const newResult: number = this.score + bonus;

    return newResult;
  }
}
