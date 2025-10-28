	const generateBtn = document.getElementById('generate-btn');
    
    const userScoreEl = document.getElementById('user-score');
    const computerScoreEl = document.getElementById('computer-score');
    
    const userNumberEl = document.getElementById('user-number');
    const computerNumberEl = document.getElementById('computer-number');

    const playerNameEl = document.getElementById('player-name');
    const winnerMessageEl = document.getElementById('winner-message');

    let userScore = 0;
    let computerScore = 0;
    const winningScore = 3;

    let playerName = prompt("Введіть ваше ім'я:", "Гравець");
    if (playerName === null || playerName.trim() === "") {
        playerName = "Гравець";
    }
    playerNameEl.textContent = playerName;

    function playGame() {
        const userNumber = Math.floor(Math.random() * 10) + 1;
        const computerNumber = Math.floor(Math.random() * 10) + 1;

        userNumberEl.textContent = userNumber;
        computerNumberEl.textContent = computerNumber;

        if (userNumber > computerNumber) {
            userScore++;
            userScoreEl.textContent = userScore;
        } else if (computerNumber > userNumber) {
            computerScore++;
            computerScoreEl.textContent = computerScore;
        }

        checkWinner();
    }

    function checkWinner() {
        if (userScore === winningScore) {
            winnerMessageEl.textContent = `${playerName} переміг у грі!`;
            generateBtn.disabled = true;
        } else if (computerScore === winningScore) {
            winnerMessageEl.textContent = "Комп'ютер переміг у грі!";
            generateBtn.disabled = true;
        }
    }
	
    generateBtn.addEventListener('click', playGame);

