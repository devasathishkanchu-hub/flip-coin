let computerChoice = '';
let userGuess = '';
let result = '';
const score = JSON.parse(localStorage.getItem('score')) || {
  wins:0,
  losses:0
};
function playGame(userGuess)
{
  const randomNumber = Math.random();
  if(randomNumber>=0&&randomNumber<0.5)
    computerChoice = 'heads';
  else
    computerChoice =  'tails';
  if(userGuess === computerChoice)
    result = 'You Win';
  else
    result = 'You Lose';
  if(result === 'You Win')
    score.wins += 1;
  else
    score.losses += 1;
  localStorage.setItem('score',JSON.stringify(score));
  document.querySelector('.js-result')
    .innerHTML = `${result}!`;
  document.querySelector('.js-wins')
    .innerHTML = `Wins: ${score.wins}`;
  document.querySelector('.js-loses')
    .innerHTML = `Losses: ${score.losses}`;
}