console.log("running.js loaded");

const boxes = document.querySelectorAll('.box');

const FLEE_RADIUS = 220;
const PUSH_STRENGTH = 80;

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

boxes.forEach(box => {
  const rect = box.getBoundingClientRect();
  box.style.left = rect.left + 'px';
  box.style.top = rect.top + 'px';

  box.dataset.stopped = "false";

  box.addEventListener('click', () => {
    box.dataset.stopped = "true";
    box.style.cursor = "default";
  });
});

window.addEventListener('mousemove', (e) => {
  const mouseX = e.clientX;
  const mouseY = e.clientY;

  boxes.forEach(box => {
    if (box.dataset.stopped === "true") return;

    const rect = box.getBoundingClientRect();

    const boxX = rect.left + rect.width / 2;
    const boxY = rect.top + rect.height / 2;

    const dx = boxX - mouseX;
    const dy = boxY - mouseY;
    const dist = Math.hypot(dx, dy);

    if (dist < FLEE_RADIUS) {
      const nx = dx / (dist || 1);
      const ny = dy / (dist || 1);

      const currentLeft = parseFloat(box.style.left);
      const currentTop  = parseFloat(box.style.top);

      let newLeft = currentLeft + nx * PUSH_STRENGTH;
      let newTop  = currentTop  + ny * PUSH_STRENGTH;

      newLeft = clamp(newLeft, 0, window.innerWidth - rect.width);
      newTop  = clamp(newTop, 0, window.innerHeight - rect.height);

      box.style.left = newLeft + 'px';
      box.style.top  = newTop + 'px';
    }
  });
});




// const boxes = [
//   document.getElementById('box1'),
//   document.getElementById('box2')
// ];

// function moveBox(box) {
//   const x = Math.random() * (window.innerWidth - box.offsetWidth);
//   const y = Math.random() * (window.innerHeight - box.offsetHeight);

//   box.style.left = x + 'px';
//   box.style.top = y + 'px';
// }

// boxes.forEach(box => {
//   box.addEventListener('mouseenter', () => moveBox(box));
// });

// const runawayBtn1 = document.getElementById('runawayBtn1');

// const moveButton = () => {
//   const newX = Math.random() * (window.innerWidth - runawayBtn1.offsetWidth);
//   const newY = Math.random() * (window.innerHeight - runawayBtn1.offsetHeight);

//   runawayBtn1.style.left = `${newX}px`;
//   runawayBtn1.style.top = `${newY}px`;
// };

// runawayBtn1.addEventListener('mouseenter', moveButton);

// runawayBtn1.addEventListener('click', () => {
//   alert('u werent supposed to do that now im mad lol');
//   runawayBtn1.removeEventListener('mouseenter', moveButton);
//   runawayBtn1.style.display = 'none';
// });

