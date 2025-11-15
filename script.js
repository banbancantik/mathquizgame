document.addEventListener('DOMContentLoaded', () => {

    // --- Get references to HTML elements ---
    const gameContainer = document.getElementById('game-container');
    const gameOverContainer = document.getElementById('game-over-container');
    
    const questionEl = document.getElementById('question');
    const answerInput = document.getElementById('answer-input');
    const submitBtn = document.getElementById('submit-btn');
    const feedbackEl = document.getElementById('feedback'); // Keeping this if you want to add feedback back
    
    const scoreEl = document.getElementById('score');
    const timeEl = document.getElementById('time-left');
    
    const finalScoreEl = document.getElementById('final-score');
    const restartBtn = document.getElementById('restart-btn');

    // --- Game State Variables ---
    let score;
    let currentCorrectAnswer;
    let gameTimerId; // Holds the 60-second interval
    let timeLeft;
    
    /**
     * Starts a new game
     */
    function startGame() {
        // Reset state
        score = 0;
        timeLeft = 60;
        scoreEl.textContent = score;
        timeEl.textContent = timeLeft;
        timeEl.classList.remove('timer-low');
        
        // Show the game and hide the game over screen
        gameContainer.classList.remove('hide');
        gameOverContainer.classList.add('hide');

        // Clear any old timer
        if (gameTimerId) {
            clearInterval(gameTimerId);
        }

        // Start the main 60-second game timer
        startTimer();
        
        // Generate the first question
        generateQuestion();
        
        // Focus the input
        answerInput.focus();
    }

    /**
     * Generates a new random math question
     */
    function generateQuestion() {
        // Clear answer
        answerInput.value = '';

        let num1 = Math.floor(Math.random() * 10) + 1;
        let num2 = Math.floor(Math.random() * 10) + 1;
        const operators = ['+', '-', '*'];
        const operator = operators[Math.floor(Math.random() * operators.length)];

        if (operator === '-' && num1 < num2) {
            [num1, num2] = [num2, num1]; // Swap numbers
        }

        switch (operator) {
            case '+':
                currentCorrectAnswer = num1 + num2;
                break;
            case '-':
                currentCorrectAnswer = num1 - num2;
                break;
            case '*':
                currentCorrectAnswer = num1 * num2;
                break;
        }

        questionEl.textContent = `${num1} ${operator} ${num2}`;
    }

    /**
     * Starts and manages the 60-second game timer
     */
    function startTimer() {
        gameTimerId = setInterval(() => {
            timeLeft--;
            timeEl.textContent = timeLeft;

            if (timeLeft <= 10) {
                timeEl.classList.add('timer-low');
            }

            if (timeLeft <= 0) {
                // Time's up!
                endGame();
            }
        }, 1000); // Run every 1 second
    }

    /**
     * Ends the game and shows the final score
     */
    function endGame() {
        clearInterval(gameTimerId); // Stop the timer
        
        // Hide game, show game over screen
        gameContainer.classList.add('hide');
        gameOverContainer.classList.remove('hide');
        
        // Display final score
        finalScoreEl.textContent = score;
    }

    /**
 * Checks the user's answer
 */
function checkAnswer() {
    // Don't check answer if the game is already over
    if (timeLeft <= 0) return;

    const userAnswer = parseInt(answerInput.value);

    // Check if the answer is correct and show feedback
    if (!isNaN(userAnswer) && userAnswer === currentCorrectAnswer) {
        score++;
        scoreEl.textContent = score;
        // --- ADDED FEEDBACK ---
        feedbackEl.textContent = "Correct!";
        feedbackEl.className = "correct";
    } else {
        // --- ADDED FEEDBACK ---
        feedbackEl.textContent = "Wrong!";
        feedbackEl.className = "wrong";
    }

    // Generate the next question *after a short delay* to show feedback
    setTimeout(generateQuestion, 750); // 750ms = 0.75 seconds
}

      /**
 * Generates a new random math question
 */
function generateQuestion() {
    // Clear answer and feedback from previous question
    answerInput.value = '';
    // --- ADDED THIS ---
    feedbackEl.textContent = ''; 
    feedbackEl.className = '';    
    // -------------------
    
    answerInput.focus(); // Focus the input field

    let num1 = Math.floor(Math.random() * 10) + 1;
    let num2 = Math.floor(Math.random() * 10) + 1;
    const operators = ['+', '-', '*'];
    const operator = operators[Math.floor(Math.random() * operators.length)];

    if (operator === '-' && num1 < num2) {
        [num1, num2] = [num2, numInm1]; // Swap numbers
    }

    switch (operator) {
        case '+':
            currentCorrectAnswer = num1 + num2;
            break;
        case '-':
            currentCorrectAnswer = num1 - num2;
            break;
        case '*':
            currentCorrectAnswer = num1 * num2;
            break;
    }

    questionEl.textContent = `${num1} ${operator} ${num2}`;
}

    // --- Event Listeners ---
    submitBtn.addEventListener('click', checkAnswer);
    answerInput.addEventListener('keyup', (event) => {
        if (event.key === 'Enter') {
            checkAnswer();
        }
    });

    // Listen for restart button click
    restartBtn.addEventListener('click', startGame);

    // --- Start the game for the first time ---
    startGame();
});