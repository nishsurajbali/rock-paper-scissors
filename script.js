let cpu_score = 0
let player_score = 0    


function getComputerChoice() {
    cpu_choice = Math.floor(Math.random() * 3)
    switch(cpu_choice) {
        case 0:
            return "rock";
            break;
        case 1:
            return "paper";
            break;
        case 2:
            return "scissors";
            break;    
    }
    
}

function getHumanChoice() {
    player_choice = prompt("Choose between 'Rock', 'Paper' and 'Scissors'");
    return player_choice;
}

function playRound(humanChoice, ComputerChoice){
    if (humanChoice == ComputerChoice) {
        alert("It's a draw!");
    } else if (humanChoice == "rock" && ComputerChoice == "scissors") {
        alert("You win!");
        player_score++;
    } else if (humanChoice == "paper" && ComputerChoice == "rock") {
        alert("You win!");
        player_score++;
    } else if (humanChoice == "scissors" && ComputerChoice == "paper") {
        alert("You win!");
        player_score++;
    } else {
        alert("You lose!");
        cpu_score++;
    }
}

function playGame() {
    for (i=0; i < 5; i++){
        const humanSelection = getHumanChoice().toLowerCase()
        const ComputerSelection = getComputerChoice()
        playRound(humanSelection, ComputerSelection)
    }
    if (player_score == cpu_score) {
        console.log(`Final scores! \n CPU score: ${cpu_score}  \n Player score: ${player_score}. \n It's a draw!`)
    } else if (player_score > cpu_score) {
        console.log(`Final scores! \n CPU score: ${cpu_score}  \n Player score: ${player_score}. \n You win!`)
    } else {
        console.log(`Final scores! \n CPU score: ${cpu_score}  \n Player score: ${player_score}. \n You lose!`)
    }
}

playGame()