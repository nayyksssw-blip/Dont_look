    function PlayGame() {    
    userInput = document.getElementById("user-input").value;
    console.log(userInput);
    //ahhh math part
    computerInput = Math.floor(Math.random() * 100) % 3;
    console.log(computerInput);
     if (userInput == computerInput) {
        console.log("It's a tie!");
    } else if (userInput == 0 && computerInput == 1) {
        // userInput = rock
        // computerInput = paper
        console.log("Computer wins!");
    } else if (userInput == 1 && computerInput == 2) {
        // userInput = paper
        // computerInput = scissors
        console.log("Computer wins!");
    } else if (userInput == 2 && computerInput == 0) {
        // userInput = scissors
        // computerInput = rock
        console.log("Computer wins!");
    } else {
        // you always win if you don't tie or lose :3
        console.log("You win!");
}
}
