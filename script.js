// Part 1: Animate box on button click
const animateBtn = document.getElementById('animateBtn');
const box = document.getElementById('box');

animateBtn.addEventListener('click', () => {
  box.classList.add('animate');
  box.addEventListener('animationend', () => {
    box.classList.remove('animate');
}, { once: true});
});

// Part 3: Start/stop loading spinner
const spinner = document.getElementById('spinner');
const startBtn = document.getElementById('startLoading');
const stopBtn = document.getElementById('stopLoading');

startBtn.addEventListener('click', () => {
  spinner.classList.add('spin');
});

stopBtn.addEventListener('click', () => {
  spinner.classList.remove('spin');
});