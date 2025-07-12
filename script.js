'use strict';

/**
 * @author Okello Sam
 */

let secretNumber = Math.trunc(Math.random() * 20) + 1;

let score = 20;
let highscore = 0;

const displayMessage = function (message) {
    document.querySelector('.message').textContent = message;
}
// Handling click events
document.querySelector('.check').addEventListener('click', function () {
    const guess = Number(document.querySelector('.guess').value);
    console.log(guess, typeof guess);
    // Implementing the game logic

    // when there is no input
    if (!guess) {
        displayMessage('No Number');
    }
    //when the guess is right
    else if (guess === secretNumber) {

        displayMessage('correct Number!');

        document.querySelector('.number').textContent = secretNumber;

        document.querySelector('body').style.backgroundColor = '#60b347';

        document.querySelector('.number').style.width = '30rem';

        // Implementing Highscore logic
        if (score > highscore) {
            highscore = score;
            document.querySelector('.highscore').textContent = highscore;
        }
    }
    // when guess is wrong
    else if (guess !== secretNumber) {
        if (score > 1) {

            displayMessage(guess > secretNumber ? '📈 Too high!' : '📉 Too Low');
            score--;
            document.querySelector('.score').textContent = score;
        } else {

            displayMessage('💥 Busted!!! You lost!');
        }

    }
})

// Implement a game rest functionality, so that the player can make a new guess!
document.querySelector('.again').addEventListener('click', function () {
    score = 20;
    secretNumber = Math.trunc(Math.random() * 20) + 1;

    displayMessage('Start guessing....');

    document.querySelector('.score').textContent = score;
    document.querySelector('.number').textContent = '?';
    document.querySelector('.guess').value = '';


    document.querySelector('body').style.backgroundColor = '#222';

    document.querySelector('.number').style.width = '15rem';
})

