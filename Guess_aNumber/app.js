// Random number generate (1 to 100)
let randomNumber = parseInt(Math.random() * 100 + 1);

// Select elements
const submit = document.querySelector('#subt');
const userInput = document.querySelector('#guessField');
const guessSlot = document.querySelector('.guesses');
const remaining = document.querySelector('.lastResult');
const lowOrHi = document.querySelector('.lowOrHi');

let prevGuess = [];
let numGuess = 1;
let playGame = true;

if (playGame) {
    submit.addEventListener('click', function (e) {
        e.preventDefault();

        const guess = parseInt(userInput.value);
        validateGuess(guess);
    });
}

// Validate input
function validateGuess(guess) {
    if (isNaN(guess)) {
        alert('Please enter a valid number');
    } else if (guess < 1) {
        alert('Please enter number more than 1');
    } else if (guess > 100) {
        alert('Please enter number less than 100');
    } else {
        prevGuess.push(guess);

        if (numGuess === 11) {
            displayGuess(guess);
            displayMessage(`Game Over! Random number was ${randomNumber}`);
            endGame();
        } else {
            displayGuess(guess);
            checkGuess(guess);
        }
    }
}

// Check guess
function checkGuess(guess) {
    if (guess === randomNumber) {
        displayMessage(`🎉 You guessed it right!`);
        endGame();
    } else if (guess < randomNumber) {
        displayMessage(`📉 Too low`);
    } else if (guess > randomNumber) {
        displayMessage(`📈 Too high`);
    }
}

// Show previous guesses
function displayGuess(guess) {
    userInput.value = '';
    guessSlot.innerHTML += `${guess} `;
    numGuess++;
    remaining.innerHTML = `${11 - numGuess}`;
}

// Show message
function displayMessage(message) {
    lowOrHi.innerHTML = `<h3>${message}</h3>`;
}

// End game
function endGame() {
    userInput.value = '';
    userInput.setAttribute('disabled', '');
    
    const p = document.createElement('p');
    p.classList.add('button');
    p.innerHTML = `<h2 id="newGame">Start New Game</h2>`;
    
    document.querySelector('#wrapper').appendChild(p);
    playGame = false;

    newGame();
}

// Restart game
function newGame() {
    const newGameButton = document.querySelector('#newGame');

    newGameButton.addEventListener('click', function () {
        randomNumber = parseInt(Math.random() * 100 + 1);
        prevGuess = [];
        numGuess = 1;

        guessSlot.innerHTML = '';
        remaining.innerHTML = '10';
        lowOrHi.innerHTML = '';

        userInput.removeAttribute('disabled');

        document.querySelector('.button').remove();
        playGame = true;
    });
}