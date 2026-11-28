const STARTING_POINTS = 1;
let balance = STARTING_POINTS;

const balanceEl = document.querySelector("#balance");
const resultEl = document.querySelector("#result");

function showBalance() {
  balanceEl.textContent = balance;
}

document.querySelector("#play").addEventListener("click", () => {
  const stake = Number(document.querySelector("#stake").value);
  const pick = Number(document.querySelector("#pick").value);

  if (!Number.isInteger(stake) || stake < 1 || stake > 10) {
    resultEl.textContent = "Choose between 1 and 10 points.";
    return;
  }

  if (stake > balance) {
    resultEl.textContent = "Not enough demo points. Luckily, you will take a loan because im so generous.";
    balance = +50
    showBalance();
    return;
  }

  const roll = Math.floor(Math.random() * 6) + 1;

  if (pick === roll) {
    balance += stake;
    resultEl.textContent = `It landed ${roll}. You gained ${stake} demo points.`;
  } else {
    balance -= stake;
    resultEl.textContent = `It landed ${roll}. You lost ${stake} demo points.`;
  }

  showBalance();
});

document.querySelector("#reset").addEventListener("click", () => {
  balance = STARTING_POINTS;
  showBalance();
  resultEl.textContent = "Demo reset.";
});

showBalance();
