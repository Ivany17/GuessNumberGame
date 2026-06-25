let attempts = 0;

const checkButton = document.getElementById('checkBtn');
const newGameBtn = document.getElementById('newGameBtn');
const result = document.getElementById('result');
const guessInput = document.getElementById('guessInput');
const tries = document.getElementById('attempts');
tries.textContent = `Attempts: ${attempts}`;

async function handleGuess() {
    try {
        let userGuess = Number(guessInput.value);
        if(!isNaN(userGuess) && userGuess !== ""){
            console.log(userGuess);
            attempts++;
            tries.textContent = `Attempts: ${attempts}`;
        } else {
            console.log("Введіть число!");
            return;
        }
        const response = await fetch("/guess?number=" + userGuess);
        const data = await response.text();
        result.textContent = data;
        guessInput.value = "";
    } catch (error) {
        console.log(error);
    }
}

checkButton.addEventListener('click', () => {
    handleGuess();
});
guessInput.addEventListener('keydown', (event) => {
    if(event.key === 'Enter'){
        handleGuess();
    }
});
newGameBtn.addEventListener('click', async () => {
    result.textContent = "";
    attempts = 0;
    guessInput.value = "";
    tries.textContent = attempts;
    const response = await fetch("/reset");
    const data = await response.text();
});