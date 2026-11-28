const STARTING_POINTS = 1;
let balance = STARTING_POINTS;
let debt = 0;

const balanceEl = document.querySelector("#balance");
const resultEl = document.querySelector("#result");
const debtEl = document.querySelector("#debt");

function showBalance() {
  balanceEl.textContent = balance;
}
function showDebt() {
  debtEl.textContent = debt;
}


document.querySelector("#play").addEventListener("click", () => {
  const stake = Number(document.querySelector("#stake").value);
  const pick = Number(document.querySelector("#pick").value);
  let skewroll
  do {
  skewroll = Math.random() * 2 - 1; // range: [-1, 1)
} while (skewroll === 0);
   const skewpick1 = pick + skewroll;
  if (!Number.isInteger(stake) || stake < 1 || stake > 10) {
    resultEl.textContent = "Choose between 1 and 10 points.";
    return;
  }

  if (stake > balance) {
    resultEl.textContent = "Not enough demo points. Luckily, you will take a loan because im so generous.";
    balance = +50
    debt += 50
    showDebt();
    showBalance();
    return;
  }

  const roll = Math.floor(Math.random() * 6) + 1;
  const roll1 = Math.floor(Math.random() * 6) + 1;

  if (skewpick1 === roll) {
    balance += stake;
    resultEl.textContent = `It landed ${roll}. You gained ${stake} demo points.`;
  } else if (pick === roll) {
    balance += stake;
    resultEl.textContent = `It landed ${roll}. You gained ${stake} demo points.`;
  }  else {
    balance -= stake;
    resultEl.textContent = `It landed ${roll}. You lost ${stake} demo points.`;
  }

  showBalance();

   if (pick === roll1) {
    balance += stake;
    resultEl.textContent = `It landed ${roll}. You gained ${stake} demo points.`;
  } else if (pick === roll1) {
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
