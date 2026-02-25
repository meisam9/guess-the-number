'use strict';
let message = document.querySelector('.message');
let score = document.querySelector('.score');
let highscore = document.querySelector('.highscore');
let number = document.querySelector('.number');
let guess = document.querySelector('.guess');
let check = document.querySelector('.check');
let again = document.querySelector('.again');

let secretNumer = Math.trunc(Math.random() * 20) + 1;
let scoreValue = 20;
let highscoreValue = 0;

check.addEventListener('click', function () {
  let guesValue = Number(document.querySelector('.guess').value);
  if (!guesValue) {
    message.textContent = 'No number!';
  } else if (guesValue !== secretNumer) {
    if (scoreValue > 1) {
      message.textContent = `${guesValue > secretNumer ? 'Too high' : 'Too low'}`;
      scoreValue--;
      score.textContent = scoreValue;
    } else {
      message.textContent = 'You lust!💥';
      score.textContent = 0;
      check.disabled = true;
    }
  } else if (guesValue === secretNumer) {
    message.textContent = 'You Won✨';
    number.textContent = guesValue;
    number.style.width = '30rem';
    document.querySelector('body').style.backgroundColor = '#60b347';
    check.disabled = true;
    if (scoreValue > highscoreValue) {
      highscoreValue = scoreValue;
      highscore.textContent = highscoreValue;
    }
  }
});
again.addEventListener('click', () => {
  number.style.width = '15rem';
  document.querySelector('body').style.backgroundColor = '#222';
  scoreValue = 20;
  score.textContent = scoreValue;
  check.disabled = false;
  number.textContent = '?';
  guess.value = '';
});
