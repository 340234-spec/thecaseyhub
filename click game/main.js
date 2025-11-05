let score = 0;
let clickPower = 1;
let upgradeCost = 10;
let autoClickerCost = 50;
let doubleClickCost = 100;
let critClickCost = 250;
let goldenClickCost = 500;
let frenzyCost = 1000;

let critChance = 0;
let goldenBonus = 0;
let frenzyActive = false;
let autoClickerInterval = null;

function updateDisplay() {
  document.getElementById("txt").value = score;
  document.getElementById("upgradeCost").textContent = upgradeCost;
  document.getElementById("autoClickerCost").textContent = autoClickerCost;
  document.getElementById("doubleClickCost").textContent = doubleClickCost;
  document.getElementById("critClickCost").textContent = critClickCost;
  document.getElementById("goldenClickCost").textContent = goldenClickCost;
  document.getElementById("frenzyCost").textContent = frenzyCost;
}

function clickButton() {
  let gain = clickPower + goldenBonus;
  if (Math.random() < critChance) {
    gain *= 5;
  }
  score += gain;
  updateDisplay();
}

function buyUpgrade() {
  if (score >= upgradeCost) {
    score -= upgradeCost;
    clickPower++;
    upgradeCost = Math.floor(upgradeCost * 1.5);
    updateDisplay();
  }
}

function buyAutoClicker() {
  if (score >= autoClickerCost) {
    score -= autoClickerCost;
    autoClickerCost = Math.floor(autoClickerCost * 2);
    if (!autoClickerInterval) {
      autoClickerInterval = setInterval(() => {
        score += clickPower;
        updateDisplay();
      }, 1000);
    }
    updateDisplay();
  }
}

function buyDoubleClick() {
  if (score >= doubleClickCost) {
    score -= doubleClickCost;
    clickPower *= 2;
    doubleClickCost *= 2;
    updateDisplay();
  }
}

function buyCritClick() {
  if (score >= critClickCost) {
    score -= critClickCost;
    critChance += 0.1;
    if (critChance > 1) critChance = 1;
    critClickCost = Math.floor(critClickCost * 2.5);
    updateDisplay();
  }
}

function buyGoldenClick() {
  if (score >= goldenClickCost) {
    score -= goldenClickCost;
    goldenBonus += 10;
    goldenClickCost *= 2;
    updateDisplay();
  }
}

function buyFrenzy() {
  if (score >= frenzyCost && !frenzyActive) {
    score -= frenzyCost;
    frenzyCost *= 3;
    frenzyActive = true;
    clearInterval(autoClickerInterval);
    autoClickerInterval = setInterval(() => {
      score += clickPower;
      updateDisplay();
    }, 200); // 5× faster
    setTimeout(() => {
      clearInterval(autoClickerInterval);
      autoClickerInterval = setInterval(() => {
        score += clickPower;
        updateDisplay();
      }, 1000);
      frenzyActive = false;
    }, 10000); // 10 seconds
    updateDisplay();
  }
}

window.onload = updateDisplay;
