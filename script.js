'use strict';
const score0El = document.querySelector('#score--0');
const score1El = document.getElementById('score--1');
const diceEl = document.querySelector('.dice');
const btnNew = document.querySelector('.btn--new');
const btnRoll = document.querySelector('.btn--roll');
const btnHold = document.querySelector('.btn--hold');
const player0El = document.querySelector('.player--0');
const player1El = document.querySelector('.player--1');
let current = 0;
//starting the game
score0El.textContent = 0;
score1El.textContent = 0;
diceEl.classList.add('hidden');
let activePlayer = 0;
let scores = [0, 0];
let playing = true;
// initilze the game
function init() {
  scores = [0, 0];
  activePlayer = 0;
  playing = true;
  diceEl.classList.add('hidden');
  document.getElementById(`score--${activePlayer}`).textContent = 0;
  document.getElementById(`score--1`).textContent = scores[activePlayer];
  document.getElementById(`current--${activePlayer}`).textContent = 0;
  document.getElementById(`current--${activePlayer}`).textContent = 0;
  player0El.classList.remove('player--winner');
  player1El.classList.remove('player--winner');
}
//when reload the game
init();

function switchPlayer() {
  document.getElementById(`current--${activePlayer}`).textContent = 0;
  activePlayer = activePlayer === 0 ? 1 : 0;
  player0El.classList.toggle('player--active');
  player1El.classList.toggle('player--active');
}
// roll button
btnRoll.addEventListener('click', function () {
  if (playing) {
    //1. Generating a random dice roll
    const dice = Math.trunc(Math.random() * 6) + 1;
    //2. Display dice
    diceEl.classList.remove('hidden');
    diceEl.src = `dice-${dice}.png`;
    //3. Check for rolled 1: if true, switch to next player
    if (dice !== 1) {
      current += dice;
      console.log(current);
      document.getElementById(`current--${activePlayer}`).textContent = current;
    } else {
      switchPlayer();
    }
  }
});
// Hold Button

btnHold.addEventListener('click', function () {
  console.log('Hold button clicked');
  //1. Add current score to active player's  score
  scores[activePlayer] += current;
  document.getElementById(`score--${activePlayer}`).textContent =
    scores[activePlayer];
  //2. Check if the score is >= 100
  if (scores[activePlayer] >= 100) {
    playing = false;
    diceEl.classList.add('hidden');

    document
      .querySelector(`.player--${activePlayer}`)
      .classList.add('player--winner');

    document
      .querySelector(`.player--${activePlayer}`)
      .classList.remove('player--active');
  } else {
    //3. Switch to the next player
    switchPlayer();
  }
});
// New Game Button
btnNew.addEventListener('click', init);
