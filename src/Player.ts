import CanvasRenderer from './CanvasRenderer.js';
import GravityEntity from './GravityEntity.js';
import Vector2 from './Vector2.js';
import CanvasItem from './CanvasItem.js';
import Pad from './Pad.js';
import SpikePad from './SpikePad.js';
import Loot from './Loot.js';
import GravityPad from './GravityPad.js';
import Thief from './Thief.js';
export default class Player extends GravityEntity {
  private movingRight: boolean;

  private movingLeft: boolean;

  private jumping: boolean;

  private jump: number;

  private health: number;

  private damageDelay: number;

  private canTakeDamage: boolean;

  private hasNormalGravity: boolean;

  private gravityDelay: number;

  private caughtThief: boolean;

  public constructor(position: Vector2, speed: number, jump: number) {
    super(CanvasRenderer.loadNewImage('assets/character/player/PlayerFront.png'), position);
    this.speed = speed;
    this.jump = jump;
    this.movingRight = false;
    this.movingLeft = false;
    this.jumping = false;
    this.health = 3;
    this.damageDelay = 1000; // milliseconds (cuz we will forget)
    this.canTakeDamage = true;
    this.hasNormalGravity = true;
    this.gravityDelay = 1000; // milliseconds aka 1 second.
    this.caughtThief = false;
  }

  public setMovingLeft(movingLeft: boolean): void {
    this.movingLeft = movingLeft;
  }

  public setMovingRight(movingRight: boolean): void {
    this.movingRight = movingRight;
  }

  public setJumping(jumping: boolean): void {
    this.jumping = jumping;
  }

  public getHealth(): number {
    return this.health;
  }

  public getCaughtThief(): boolean {
    return this.caughtThief;
  }

  public getCurrentGravityForce(): number {
    return this.currentGravityForce;
  }

  /**
   * Method to apply damage to the player.
   * @param amount How much damage should be applied to the player?
   */
  public takeDamage(amount: number): void {
    this.health -= amount;
    if (this.health < 0) {
      this.health = 0;
    }
  }

  /**
   * Method that applies movement to the player based on input flags.
   * @param delta time difference between frames in milliseconds.
   * @param canvas The HTML canvas element where the game is rendered.
   */
  public applyMovement(
    delta: number,
    canvas: HTMLCanvasElement,
    touchingSides: [CanvasItem, string][],
    onScore: (points: number) => void,
  ): void {
    let top: boolean = false;
    let bottom: boolean = false;
    let left: boolean = false;
    let right: boolean = false;

    if (!this.canTakeDamage) {
      this.damageDelay -= delta;
      if (this.damageDelay <= 0) {
        this.canTakeDamage = true;
        this.damageDelay = 1000;
      }
    }

    if (!this.hasNormalGravity) {
      this.gravityDelay -= delta;
      if (this.gravityDelay <= 0) {
        this.hasNormalGravity = true;
        this.gravityDelay = 1000;
      }
    }

    touchingSides.forEach((item: [CanvasItem, string]) => {
      if (item[0] instanceof Pad) {
        if (item[1] === 'top') {
          top = true;
        } else if (item[1] === 'bottom') {
          bottom = true;
        } else if (item[1] === 'left') {
          left = true;
        } else if (item[1] === 'right') {
          right = true;
        }
      }

      if (item[0] instanceof SpikePad && item[1] === 'top') {
        if (this.canTakeDamage) {
          this.takeDamage(1);
        }
        this.canTakeDamage = false;
        this.currentMomentum.y = -this.jump;
      }

      if (item[0] instanceof Loot) {
        const coin: Loot = item[0] as Loot;
        // Only collect if it hasn't been picked up yet
        if (!coin.isPickedUp()) {
          coin.pickUp(); // Hide it
          onScore(coin.getScore()); // pls send points to Graverse
        }
      }

      if (item[0] instanceof GravityPad && item[1] === 'top') {
        // Apply the pad's gravity right after upon contact
        this.currentGravityForce = item[0].padGravity;
        // Disable normal gravity updates (so Graverse doesn't overwrite this, pls )
        this.hasNormalGravity = false;
        // Reset the timer so the effect lasts 1 second after leaving the pad
        this.gravityDelay = 1000;
      }

      if (item[0] instanceof Thief) {
        this.caughtThief = true;
      }
    });

    if (top) {
      if (this.jumping === true) {
        this.jumping = false;
        // Cool Flappy Bird yoooo
        // this.currentMomentum.y = this.jump;
        this.isInMidAir = true;
        this.currentMomentum.y = -this.jump;
      } else {
        this.isInMidAir = false;
        this.currentMomentum.y = 0;
      }
    } else {
      this.isInMidAir = true;
    }

    if (bottom) {
      this.isInMidAir = true;

      // if the player is moving upwards (current y momentum is negative) then...
      // set current y momentum to 0 (aka it stops moving upwards)
      // when going downwards this if statement doesnt run at all
      if (this.currentMomentum.y < 0) {
        this.currentMomentum.y = 0;
      }
    }

    if (left && this.currentMomentum.x < 0 || right && this.currentMomentum.x > 0) {
      this.currentMomentum.x = 0;
    }

    if (this.movingLeft === this.movingRight) {
      this.movingLeft = false;
      this.movingRight = false;
      this.currentMomentum.x += (0 - this.currentMomentum.x) * this.smoothTransition
        * delta / 1000;
    } else if (this.movingRight === true) {
      this.movingRight = false;
      this.currentMomentum.x += (this.speed - this.currentMomentum.x) * this.smoothTransition
        * delta / 1000;
    } else if (this.movingLeft === true) {
      this.movingLeft = false;
      this.currentMomentum.x += (-this.speed - this.currentMomentum.x) * this.smoothTransition
        * delta / 1000;
    }

    this.checkOutOfBounds(canvas);
  }

  /**
   * Method to check whether the player is out of bounds and do something about it or prevent it.
   * @param canvas The level. Always set parameter to canvas when invoking this method.
   */
  public checkOutOfBounds(canvas: HTMLCanvasElement): void {
    // Out of bound check Y when player is jumping or falling.
    if (this.isInMidAir) {
      // Out of bound check Y down. Ends the game by setting player health to zero. Skill issue.
      if (this.position.y > canvas.height) {
        this.health = 0;
      }
      // Out of bound check Y up.
      if (this.position.y < 0) {
        this.position.y = 0;
        if (this.currentMomentum.y < 0) {
          this.currentMomentum.y = 0;
        }
      }
    }

    // Out of bound check X left.
    if (this.position.x < 0) {
      this.position.x = 0;
      this.currentMomentum.x = 0;
    }
    // Out of bound check X right.
    if (this.position.x > canvas.width - this.image.width) {
      this.position.x = canvas.width - this.image.width;
      this.currentMomentum.x = 0;
    }
  }

  /**
   * Method that changes the player's position and apply effects on touching specific objects.
   * @param delta Gametick expressed in milliseconds by the refresh rate difference.
   * @param canvasItems Array containing all instantiable classes for all rendered objects.
   */
  public update(
    delta: number,
    canvasItems: CanvasItem[],
    canvas: HTMLCanvasElement,
    onScore: (points: number) => void,
    newGravityForce: number
  ): void {
    //this.currentGravityForce = newGravityForce;
    // Only apply the section's gravity if we aren't using a special pad's gravity
    if (this.hasNormalGravity) {
      this.currentGravityForce = newGravityForce;
    }
    const touchingSides: [CanvasItem, string][] = this.getTouchingSides(canvasItems);

    //this.applyMovement(delta, canvas, touchingSides, new Graverse(canvas));
    this.applyMovement(delta, canvas, touchingSides, onScore);
    this.applyForces(delta);
  }
}
