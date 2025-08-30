import promp from "./promp.js";
import data from "./data.js";

const word = data[Math.floor(Math.random() * data.length)];
const maxAttempts = word.word.length;
let attempts = 0;
let wrongGuesses = 0;

async function runGame() {
  const answer = await promp(`${word.question} `);

  if (answer.toLowerCase() === word.word) {
    console.log("Congratulations! You've guessed the word correctly.");
    return;
  } else {
    wrongGuesses++;
    attempts++;

    const progress = word.word
      .split("")
      .map((char, i) => (i < wrongGuesses ? char.toUpperCase() : "_"))
      .join(" ");
    console.log(`Wrong guess! Progress: ${progress}`);

    if (attempts === maxAttempts - 1) {
      console.log(`Hint: ${word.hint}`);
    }

    if (attempts >= maxAttempts) {
      console.log(`Game over! The correct word was: ${word.word.toUpperCase()}`);
      return;
    }
  }

  return runGame();
}

runGame();
