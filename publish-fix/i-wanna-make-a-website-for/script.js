const cursorFlower = document.getElementById('cursorFlower');
const pageFlowerRain = document.getElementById('pageFlowerRain');

const birthdayGate = document.getElementById('birthdayGate');
if (birthdayGate) {
  // 12:00 AM IST on December 8, 2026 (India is UTC+05:30).
  const birthdayUnlock = new Date('2026-12-07T18:30:00Z').getTime();
  const countdown = document.getElementById('birthdayCountdown');
  const gateCopy = document.getElementById('gateCopy');
  const gateConfetti = document.getElementById('gateConfetti');
  const clock = {
    hours: document.getElementById('countHours'),
    minutes: document.getElementById('countMinutes'),
    seconds: document.getElementById('countSeconds')
  };
  let hasUnlocked = false;

  function unlockBirthday() {
    if (hasUnlocked) return;
    hasUnlocked = true;
    birthdayGate.classList.add('is-celebrating');
    gateCopy.textContent = 'Happy birthday, Blush! Your little world is ready ♡';
    countdown.hidden = true;
    const symbols = ['✿', '❀', '✦', '♡', '✧'];
    const colors = ['#cf8db8', '#b69ad2', '#f1c0d2', '#e8bb74'];
    for (let i = 0; i < 40; i += 1) {
      const piece = document.createElement('span');
      piece.className = 'gate-confetti-piece';
      piece.textContent = symbols[i % symbols.length];
      piece.style.setProperty('--gate-x', (Math.random() * 100) + 'vw');
      piece.style.setProperty('--gate-drift', ((Math.random() - 0.5) * 150) + 'px');
      piece.style.setProperty('--gate-color', colors[i % colors.length]);
      piece.style.setProperty('--gate-delay', (Math.random() * 650) + 'ms');
      gateConfetti.appendChild(piece);
    }
    window.setTimeout(function () {
      birthdayGate.classList.add('is-opening');
      document.body.classList.add('birthday-is-unlocked');
    }, 2200);
    window.setTimeout(function () { birthdayGate.remove(); }, 3400);
  }

  function updateCountdown() {
    const remaining = birthdayUnlock - Date.now();
    if (remaining <= 0) {
      unlockBirthday();
      return;
    }
    const totalSeconds = Math.floor(remaining / 1000);
    clock.hours.textContent = String(Math.floor(totalSeconds / 3600)).padStart(2, '0');
    clock.minutes.textContent = String(Math.floor((totalSeconds % 3600) / 60)).padStart(2, '0');
    clock.seconds.textContent = String(totalSeconds % 60).padStart(2, '0');
  }

  updateCountdown();
  window.setInterval(updateCountdown, 1000);
}

if (pageFlowerRain) {
  const petals = ['✿', '❀', '✽'];
  const colors = ['#cf8db8', '#b69ad2', '#f1c0d2'];
  for (let i = 0; i < 7; i += 1) {
    const flower = document.createElement('span');
    flower.className = 'page-falling-flower';
    flower.textContent = petals[i % petals.length];
    flower.style.setProperty('--flower-left', (2 + Math.random() * 96) + '%');
    flower.style.setProperty('--flower-color', colors[i % colors.length]);
    flower.style.setProperty('--flower-size', (10 + Math.random() * 9) + 'px');
    flower.style.setProperty('--flower-duration', (12 + Math.random() * 10) + 's');
    flower.style.setProperty('--flower-delay', (-Math.random() * 22) + 's');
    pageFlowerRain.appendChild(flower);
  }
}

function prepareLetterWords() {
  let wordIndex = 0;
  document.querySelectorAll('#letterPaper .paper-greeting, #letterPaper .phrase-list p').forEach(function (paragraph) {
    const originalNodes = Array.from(paragraph.childNodes);
    paragraph.textContent = '';
    originalNodes.forEach(function (node) {
      if (node.nodeType !== Node.TEXT_NODE) return;
      node.textContent.split(/(\s+)/).forEach(function (part) {
        if (!part) return;
        if (/^\s+$/.test(part)) {
          paragraph.appendChild(document.createTextNode(part));
          return;
        }
        const word = document.createElement('span');
        word.className = 'typewriter-word';
        word.style.setProperty('--word-delay', (wordIndex * 180) + 'ms');
        word.textContent = part;
        paragraph.appendChild(word);
        wordIndex += 1;
      });
    });
  });
}

const openLetter = document.getElementById('openLetter');
if (openLetter) {
  openLetter.addEventListener('click', function () {
    const paper = document.getElementById('letterPaper');
    if (paper.hidden) prepareLetterWords();
    paper.hidden = false;
    requestAnimationFrame(function () { paper.classList.add('is-open'); });
    this.textContent = 'Your birthday note is open';
  });
}

const makeWish = document.getElementById('makeWish');
if (makeWish) {
  const message = document.getElementById('birthdayMessage');
  const confetti = document.getElementById('birthdayConfetti');
  const cake = document.querySelector('.birthday-cake-wrap');
  const confettiSymbols = ['✿', '❀', '✦', '♡', '✧', '✽'];
  const confettiColors = ['#cf8db8', '#b69ad2', '#f1c0d2', '#e8bb74', '#8c6aad'];

  makeWish.addEventListener('click', function () {
    if (makeWish.disabled) return;
    makeWish.disabled = true;
    makeWish.textContent = 'Wish made! ✨';
    cake.classList.add('is-celebrating');
    message.hidden = false;

    for (let i = 0; i < 34; i += 1) {
      const piece = document.createElement('span');
      piece.className = 'birthday-confetti-piece';
      piece.textContent = confettiSymbols[i % confettiSymbols.length];
      piece.style.setProperty('--confetti-x', (Math.random() * 100) + 'vw');
      piece.style.setProperty('--confetti-y', (Math.random() * 40 + 15) + 'vh');
      piece.style.setProperty('--confetti-drift', ((Math.random() - 0.5) * 180) + 'px');
      piece.style.setProperty('--confetti-color', confettiColors[i % confettiColors.length]);
      piece.style.setProperty('--confetti-size', (12 + Math.random() * 14) + 'px');
      piece.style.setProperty('--confetti-delay', (Math.random() * 420) + 'ms');
      piece.addEventListener('animationend', function () { piece.remove(); }, { once: true });
      confetti.appendChild(piece);
    }
  });
}

if (cursorFlower) {
  window.addEventListener('pointermove', function (event) {
    if (event.pointerType === 'touch') return;
    cursorFlower.style.setProperty('--cursor-x', event.clientX + 'px');
    cursorFlower.style.setProperty('--cursor-y', event.clientY + 'px');
    cursorFlower.classList.add('is-visible');
  });

  window.addEventListener('pointerdown', function () {
    cursorFlower.classList.add('is-clicking');
    window.setTimeout(function () { cursorFlower.classList.remove('is-clicking'); }, 220);
  });
}
