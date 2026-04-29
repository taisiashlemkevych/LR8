const game = document.getElementById('game');
const info = document.getElementById('info');
const timerEl = document.getElementById('timer');

let first = null;
let second = null;
let lock = false;

let moves = 0;
let timer;
let timeLeft;

let currentPlayer = 1;
let scores = {1: 0, 2: 0};
let totalPairs = 0;
let foundPairs = 0;

let playersCount = 1;
let rounds = 1;
let currentRound = 1;

const shuffle = (arr) => [...arr].sort(() => Math.random() - 0.5);

const generateCards = (count) => {
  const values = [];
  for (let i = 0; i < count / 2; i++) {
    values.push(i);
  }
  return shuffle([...values, ...values]);
};

const render = (cards, cols) => {
  game.innerHTML = '';
  game.style.gridTemplateColumns = `repeat(${cols}, 80px)`;

  cards.forEach(val => {
    const card = document.createElement('div');
    card.className = 'card';
    card.dataset.value = val;

    card.innerHTML = `
      <div class="front"></div>
      <div class="back">${val}</div>
    `;

    game.appendChild(card);
  });
};

const updateInfo = () => {
  const p1 = document.getElementById('p1').value;
  const p2 = document.getElementById('p2').value;

  if (playersCount === 1) {
    info.textContent = `Ходи: ${moves}`;
  } else {
    const currentName = currentPlayer === 1 ? p1 : p2;

    info.textContent =
      `Зараз ходить: ${currentName} | Рахунок: ${p1} (${scores[1]}) - ${p2} (${scores[2]})`;
  }
};

const checkMatch = () => {
  const match = first.dataset.value === second.dataset.value;

  if (match) {
    foundPairs++;
    scores[currentPlayer]++;
    resetTurn();
  } else {
    setTimeout(() => {
      first.classList.remove('flip');
      second.classList.remove('flip');

      if (playersCount === 2) {
        currentPlayer = currentPlayer === 1 ? 2 : 1;
      }

      resetTurn();
    }, 800);
  }

  updateInfo();
  checkWin();
};

const resetTurn = () => {
  [first, second, lock] = [null, null, false];
};

game.addEventListener('click', (e) => {
  const card = e.target.closest('.card');
  if (!card || lock || card.classList.contains('flip')) return;

  card.classList.add('flip');

  if (!first) {
    first = card;
    return;
  }

  second = card;
  lock = true;
  moves++;

  checkMatch();
});

const startTimer = () => {
  timer = setInterval(() => {
    timeLeft--;
    timerEl.textContent = `Час: ${timeLeft}`;

    if (timeLeft <= 0) {
      clearInterval(timer);
      alert("Час вийшов!");
    }
  }, 1000);
};

const checkWin = () => {
  if (foundPairs === totalPairs) {
    clearInterval(timer);

    if (currentRound < rounds) {
      currentRound++;
      alert("Новий раунд!");
      startGame();
    } else {
      const winner =
        scores[1] === scores[2]
          ? "Нічия"
          : scores[1] > scores[2]
          ? document.getElementById('p1').value
          : document.getElementById('p2').value;

      alert(`Гру завершено! Переможець: ${winner}`);
    }
  }
};

const startGame = () => {
  clearInterval(timer);

const rows = +document.getElementById('rows').value;
const cols = +document.getElementById('cols').value;

if (rows < 4 || cols < 4) {
  alert("Мінімальний розмір поля 4x4");
  return;
}

if ((rows * cols) % 2 !== 0) {
  alert("Кількість клітинок має бути парною!");
  return;
}

  playersCount = +document.getElementById('players').value;
  rounds = +document.getElementById('rounds').value;

  timeLeft = +document.getElementById('difficulty').value;

  moves = 0;
  scores = {1: 0, 2: 0};
  currentPlayer = 1;
  foundPairs = 0;

  const total = rows * cols;
  totalPairs = total / 2;

  const cards = generateCards(total);
  render(cards, cols);

  updateInfo();
  startTimer();
};

document.getElementById('reset').addEventListener('click', () => {
  document.getElementById('rows').value = 4;
  document.getElementById('cols').value = 4;
  document.getElementById('difficulty').value = 180;
  document.getElementById('players').value = 1;
  document.getElementById('rounds').value = 1;
});

document.getElementById('start').addEventListener('click', startGame);