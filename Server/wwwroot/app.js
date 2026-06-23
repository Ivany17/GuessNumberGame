const checkButton = document.getElementById('checkBtn');


checkButton.addEventListener('click', async () => {
    try {
        let userGuess = Number(guessInput.value);
        if(!isNaN(userGuess) && userGuess !== ""){
            console.log(userGuess);
        } else {
            console.log("Введіть число!");
        }
        const response = await fetch("/guess?number=" + userGuess);
        const data = await response.text();
        console.log(data);
    } catch (error) {
        console.log(error);
    }
});

const guessInput = document.getElementById('guessInput');

