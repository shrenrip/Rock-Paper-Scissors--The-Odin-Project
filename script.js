function getComputerChoice(){
  let choice = Math.random();
  if(choice <= 0.3){
    return 'rock';
  } else if(choice <= 0.6)
  {
    return 'paper';
  } else {
    return 'scissors';
  }
}

let humanScore = 0;
let computerScore = 0;
let drawScore = 0; 

function playRound(humanChoice){
  let computerChoice = getComputerChoice();
  if(humanChoice===computerChoice)
  {
    drawScore++;
  } else if(humanChoice==='rock' && computerChoice==='paper'){
    computerScore++;
  } else if(humanChoice==='rock' && computerChoice==='scissors'){
    humanScore++;
  } else if(humanChoice==='paper' && computerChoice==='rock'){
    humanScore++;
  } else if(humanChoice==='paper' && computerChoice==='scissors'){
    computerScore++;
  } else if(humanChoice==='scissors' && computerChoice==='rock'){
    computerScore++;
  } else if(humanChoice==='scissors' && computerChoice==='paper'){
    humanScore++;
  }
  updateResult(humanChoice, computerChoice);
  updateScore();
}

function updateResult(humanChoice, computerChoice){
  let result=document.querySelector('.result');
  result.innerHTML = `You chose: ${humanChoice}    Computer chose: ${computerChoice}`;
}

function updateScore(){
  let scoreboard = document.querySelector('.scoreboard');
  scoreboard.innerHTML = `Win: ${humanScore}    Loss: ${computerScore}    Draw: ${drawScore}`;
}
  