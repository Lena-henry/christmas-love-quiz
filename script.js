'use strict';

const screens = [...document.querySelectorAll('.screen')];
const profileForm = document.querySelector('#profile-form');
const nameInput = document.querySelector('#name');
const snowContainer = document.querySelector('#snow');
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
let sweetheart = 'love';
let birthday = '';
let completed = { one: false, two: false };
let advanceTimer;

function showScreen(id) {
  for (const screen of screens) {
    const active = screen.id === id;
    screen.hidden = !active;
    screen.classList.toggle('active', active);
  }
  if (id === 'question-two') {
    document.querySelector('#reveal').hidden = !completed.two;
    document.querySelector('#question-two-title').hidden = completed.two;
    document.querySelector('.quiz-card .question-hint').hidden = completed.two;
    document.querySelector('.quiz-card .answers').hidden = completed.two;
    document.querySelector('#feedback-two').hidden = completed.two;
    document.querySelector('.quiz-card .text-button').hidden = completed.two;
  }
}

function setSweetheartName(name) {
  document.querySelectorAll('[data-name]').forEach((element) => {
    element.textContent = name;
  });
}

document.querySelectorAll('[data-go]').forEach((button) => {
  button.addEventListener('click', () => showScreen(button.dataset.go));
});

profileForm.addEventListener('submit', (event) => {
  event.preventDefault();
  if (!profileForm.reportValidity()) return;
  sweetheart = nameInput.value.trim();
  birthday = profileForm.elements.birthday.value;
  if (!sweetheart || !birthday) return;
  setSweetheartName(sweetheart);
  showScreen('question-one');
});

document.querySelectorAll('.answer').forEach((button) => {
  button.addEventListener('click', () => {
    const question = button.dataset.question;
    const feedback = document.querySelector(`#feedback-${question}`);
    const buttons = [...document.querySelectorAll(`.answer[data-question="${question}"]`)];
    if (completed[question]) return;
    if (button.dataset.correct === 'true') {
      completed[question] = true;
      buttons.forEach((answer) => { answer.disabled = true; });
      feedback.textContent = question === 'one'
        ? `Exactly, ${sweetheart}. Everything is better with you by my side. ♡`
        : `You got it, ${sweetheart}. You’re all I could ever wish for. ♡`;
      feedback.classList.add('success');
      if (question === 'one') {
        advanceTimer = window.setTimeout(() => showScreen('question-two'), 1300);
      } else {
        window.setTimeout(() => {
          document.querySelector('#question-two-title').hidden = true;
          document.querySelector('.quiz-card .question-hint').hidden = true;
          document.querySelector('.quiz-card .answers').hidden = true;
          feedback.hidden = true;
          document.querySelector('.quiz-card .text-button').hidden = true;
          document.querySelector('#reveal').hidden = false;
          document.querySelector('#reveal').scrollIntoView({ behavior: prefersReducedMotion ? 'instant' : 'smooth', block: 'center' });
          celebrate();
        }, 950);
      }
    } else {
      feedback.textContent = question === 'one'
        ? 'Not quite, sweetheart—try the answer that has my favorite person in it. ♡'
        : 'A lovely thought, but my biggest wish is a lifetime with you. Try again? ♡';
      feedback.classList.remove('success');
    }
  });
});

document.querySelector('#restart').addEventListener('click', () => {
  window.clearTimeout(advanceTimer);
  completed = { one: false, two: false };
  document.querySelectorAll('.answer').forEach((button) => { button.disabled = false; });
  document.querySelectorAll('.feedback').forEach((feedback) => {
    feedback.textContent = '';
    feedback.classList.remove('success');
    feedback.hidden = false;
  });
  document.querySelector('#reveal').hidden = true;
  document.querySelector('#question-two-title').hidden = false;
  document.querySelector('.quiz-card .question-hint').hidden = false;
  document.querySelector('.quiz-card .answers').hidden = false;
  document.querySelector('.quiz-card .text-button').hidden = false;
  showScreen('home');
});

function makeSnow() {
  if (prefersReducedMotion) return;
  const count = window.innerWidth < 600 ? 24 : 42;
  for (let i = 0; i < count; i += 1) {
    const flake = document.createElement('span');
    flake.className = 'snowflake';
    flake.textContent = Math.random() > .5 ? '•' : '❄';
    flake.style.left = `${Math.random() * 100}%`;
    flake.style.opacity = `${.2 + Math.random() * .6}`;
    flake.style.fontSize = `${6 + Math.random() * 9}px`;
    flake.style.animationDuration = `${9 + Math.random() * 13}s`;
    flake.style.animationDelay = `${-Math.random() * 20}s`;
    flake.style.setProperty('--drift', `${Math.random() * 90 - 45}px`);
    snowContainer.append(flake);
  }
}

function celebrate() {
  if (prefersReducedMotion) return;
  const colors = ['#ed6477', '#ffe4c8', '#b9dfc8', '#ffffff'];
  for (let i = 0; i < 32; i += 1) {
    const confetti = document.createElement('span');
    confetti.className = 'snowflake';
    confetti.textContent = i % 3 === 0 ? '♥' : '✦';
    confetti.style.left = `${35 + Math.random() * 30}%`;
    confetti.style.top = '37%';
    confetti.style.color = colors[i % colors.length];
    confetti.style.fontSize = `${8 + Math.random() * 10}px`;
    confetti.style.animationDuration = `${1.6 + Math.random() * 1.8}s`;
    confetti.style.setProperty('--drift', `${Math.random() * 360 - 180}px`);
    snowContainer.append(confetti);
    window.setTimeout(() => confetti.remove(), 3700);
  }
}

const birthdayInput = document.querySelector('#birthday');
birthdayInput.addEventListener('change', () => {
  birthday = birthdayInput.value;
});
document.querySelector('#year').textContent = `© ${new Date().getFullYear()}`;
makeSnow();
