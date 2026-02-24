/* Drag Window */
document.querySelectorAll('.window').forEach(win => {
  const bar = win.querySelector('.title-bar');
  bar.addEventListener('mousedown', e => {
    win.classList.add('active');
    let shiftX = e.clientX - win.offsetLeft;
    let shiftY = e.clientY - win.offsetTop;

    function move(e) {
      win.style.left = e.clientX - shiftX + 'px';
      win.style.top = e.clientY - shiftY + 'px';
    }

    document.addEventListener('mousemove', move);
    document.addEventListener('mouseup', () => {
      document.removeEventListener('mousemove', move);
    }, { once: true });
  });
});

/* Close Window */
document.querySelectorAll('.close').forEach(btn => {
  btn.onclick = () => btn.closest('.window').style.display = 'none';
});

/* Start Menu */
const startBtn = document.getElementById('start-btn');
const startMenu = document.getElementById('start-menu');

startBtn.onclick = () => {
  startMenu.style.display =
    startMenu.style.display === 'block' ? 'none' : 'block';
};

document.addEventListener('click', e => {
  if (!startBtn.contains(e.target) && !startMenu.contains(e.target)) {
    startMenu.style.display = 'none';
  }
});

/* Clock */
function updateClock() {
  const now = new Date();
  document.getElementById('clock').textContent =
    now.getHours().toString().padStart(2, '0') + ':' +
    now.getMinutes().toString().padStart(2, '0');
}
setInterval(updateClock, 1000);
updateClock();