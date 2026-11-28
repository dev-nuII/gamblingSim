const STARTING_POINTS = 1;
let balance = STARTING_POINTS;
let debt = 0;

const balanceEl = document.querySelector("#balance");
const resultEl = document.querySelector("#result");
const debtEl = document.querySelector("#debt");
const bonus = 0
let combined

function showBalance() {
  balanceEl.textContent = balance;
}
function showDebt() {
  debtEl.textContent = debt;
}


document.querySelector("#play").addEventListener("click", () => {
  const stake = Number(document.querySelector("#stake").value);
  const pick = document.querySelector("#pick").value;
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

  if (roll + roll1 === 7) {
    balance += stake;
    resultEl.textContent = `It landed ${roll + roll1}. You gained ${stake} demo points.`;
  } else if (roll + roll1 === 11) {
    balance += stake;
    resultEl.textContent = `It landed ${roll + roll1}. You gained ${stake} demo points.`;
  }  else {
    balance -= stake;
    resultEl.textContent = `It landed ${roll}. You lost ${stake} demo points.`;
  }

  showBalance();
  combined = roll1 + roll
  if (pick === "odd") {
  if (combined % 2 !== 0) {
  balance += stake
  resultEl.textContent = `You gained ${stake} demo points.`;
  } else {
  balance -= stake
  resultEl.textContent = `You lost ${stake} demo points.`;
  }} else if (pick === "even") {
  if (combined % 2 === 0) {
  balance += stake
    resultEl.textContent = `You gained ${stake} demo points.`;
  } else {
  balance -= stake
  resultEl.textContent = `You lost ${stake} demo points.`;
  }} else if (pick === "7") {
  if (combined == 7) {
  balance += stake
  resultEl.textContent = `You gained ${stake} demo points.`;
  } else {
  balance -= stake
  resultEl.textContent = `You lost ${stake} demo points.`;
  }} else if (pick === "11") {
  if (combined === 11) {
  balance += stake
  resultEl.textContent = `You gained ${stake} demo points.`;
  } else {
  balance -= stake
  resultEl.textContent = `You lost ${stake} demo points.`;
  }} else {
  pass
  }; 
  showBalance();


});

document.querySelector("#reset").addEventListener("click", () => {
  balance = STARTING_POINTS;
  showBalance();
  resultEl.textContent = "Demo reset.";
});

showBalance();
