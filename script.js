let humanScore = 0;
let computerScore = 0;
let currentRoundNumber = 1;

// Write your code below:
function generateTarget(){
    return Math.floor(Math.random() * 10)
}

function compareGuesses(user, comp, target){
    hum_dif = Math.abs(user - target)
    com_dif = Math.abs(comp - target)
    if (com_dif < hum_dif){
        return false
    } else {
        return true
    }
}

function updateScore(winner){
    if (winner === 'human'){
        humanScore++
    } else {
        computerScore++
    }
}

function advanceRound(){
    currentRoundNumber++
}