'use strict';
/**
 * @author Okello Sam
 */

alert("Game Rules: A player only wins if the score is greater or equal to 100. If a Player rolls 1, His current score resets to 0 and the next player plays");
// Selecting Elements
const player0El = document.querySelector('.player--0 ');
const player1El = document.querySelector('.player--1 ');
const score0El = document.getElementById('score--0');
const score1El = document.getElementById('score--1');
const current0El = document.getElementById('current--0');
const current1El = document.getElementById('current--1');
const diceEl = document.querySelector('.dice');
const btnNew = document.querySelector('.btn--new');
const btnRoll = document.querySelector('.btn--roll');
const btnHold = document.querySelector('.btn--hold');

let currentScore, playing, activePlayer, scores;

// starting conditions
const Game = function () {
    scores = [0, 0];
    currentScore = 0;
    activePlayer = 0;
    playing = true;

    score0El.textContent = 0;
    score1El.textContent = 0;
    current0El.textContent = 0;
    current1El.textContent = 0;

    diceEl.classList.add('hidden');
    player0El.classList.remove('player--winner');
    player1El.classList.remove('player--winner');
    player0El.classList.add('player--active');
    player1El.classList.remove('player--active');
};
Game();

// Switch Player Function
const switchPlayer = function () {
    activePlayer = activePlayer === 0 ? 1 : 0;
    currentScore = 0;
    player0El.classList.toggle('player--active');
    player1El.classList.toggle('player--active');
}

// Rolling dice functionality

btnRoll.addEventListener('click', function () {
    if (playing) {
        /**
         * 1) Generate Random dice Role
         * 2) Display dice
         * 3) Check for rolled 1: if true,switch to next player
         */

        // 1
        const dice = Math.trunc(Math.random() * 6) + 1;
        // 2
        diceEl.classList.remove('hidden');
        diceEl.src = `dice-${dice}.png`;
        // 3
        if (dice !== 1) {
            // Add dice to current Score
            currentScore += dice;
            document.getElementById(`current--${activePlayer}`).textContent = currentScore;

        } else {
            //    reset the scores to 0 when dice roll =1
            document.getElementById(`current--${activePlayer}`).textContent = 0;
            //    Switch to next player
            switchPlayer();
        }
    }
});

// Holding Current Score
btnHold.addEventListener('click', function () {
    if (playing) {
        /**
         * 1) Add current score to active players score
         * 2) Check if active players score is >=100... if true => finish Game
         * 3) else Switch palyer
         */


        scores[activePlayer] += currentScore;
        document.getElementById(`score--${activePlayer}`).textContent = scores[activePlayer];

        if (scores[activePlayer] >= 100) {
            // finish game
            alert(`Hurrayy.... Player ${activePlayer} wins!!!`);
            playing = false;
            diceEl.classList.add('hidden');
            document.querySelector(`.player--${activePlayer}`).classList.add('player--winner');
            document.querySelector(`.player--${activePlayer}`).classList.add('player--active');
        } else {
            // switch Player
            switchPlayer();
        }
    }
});

// Resetting the Game

btnNew.addEventListener('click', Game);
