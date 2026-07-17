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

function getHumanChoice(){
  let choice = prompt("Enter your move");
  return choice.toLowerCase();
}

let humanScore = 0;
let computerScore = 0;
let drawScore = 0; 

function playRound(humanChoice, computerChoice){
  if(humanChoice===computerChoice)
  {
    console.log('Draw');
    drawScore++;
  } else if(humanChoice==='rock' && computerChoice==='paper'){
    console.log('You lose');
    computerScore++;
  } else if(humanChoice==='rock' && computerChoice==='scissors'){
    console.log('You win');
    humanScore++;
  } else if(humanChoice==='paper' && computerChoice==='rock'){
    console.log('You win');
    humanScore++;
  } else if(humanChoice==='paper' && computerChoice==='scissors'){
    console.log('You lose');
    computerScore++;
  } else if(humanChoice==='scissors' && computerChoice==='rock'){
    console.log("you lose");
    computerScore++;
  } else if(humanChoice==='scissors' && computerChoice==='paper'){
    console.log("You win");
    humanScore++;
  }
}

function playGame() {
  for(i=1;i<=5;i++){
    const humanChoice = getHumanChoice();
    const computerChoice = getComputerChoice();
    playRound(humanChoice, computerChoice);
    console.log(`Human score: ${humanScore}, Computer score: ${computerScore}, Draw score: ${drawScore}`);
  }
}

playGame();