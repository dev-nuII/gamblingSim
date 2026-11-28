const STARTING_POINTS = 100;
let balance = STARTING_POINTS;

const balanceEl = document.querySelector("#balance");
const resultEl = document.querySelector("#result");

function showBalance() {
  balanceEl.textContent = balance;
}

document.querySelector("#play").addEventListener("click", () => {
  const stake = Number(document.querySelector("#stake").value);
  const pick = document.querySelector("#pick").value;

  if (!Number.isInteger(stake) || stake < 1 || stake > 10) {
    resultEl.textContent = "Choose between 1 and 10 points.";
    return;
  }

  if (stake > balance) {
    resultEl.textContent = "Not enough demo points. Reset the demo to start over.";
    return;
  }

  const rollthedice = Math.random() < 0.166666667 ? "1" : "2" : "3" : "4" : "5" : "6";

  if (pick === flip) {
    balance += stake;
    resultEl.textContent =
      `It landed ${flip}. You gained ${stake} demo points.`;
  } else {
    balance -= stake;
    resultEl.textContent =
      `It landed ${flip}. You lost ${stake} demo points.`;
  }

  showBalance();
});

document.querySelector("#reset").addEventListener("click", () => {
  balance = STARTING_POINTS;
  showBalance();
  resultEl.textContent = "Demo reset.";
});

showBalance();
