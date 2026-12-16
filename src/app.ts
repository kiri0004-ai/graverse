import Graverse from './Graverse.js';

const graverse: Graverse = new Graverse(document.getElementById('game') as HTMLCanvasElement);

window.addEventListener('load', () => {
  graverse.start();
});
