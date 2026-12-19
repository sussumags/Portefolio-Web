
 document.addEventListener('DOMContentLoaded', () => {
  const book   = document.getElementById('book');
  const leaves = [...book.querySelectorAll('.leaf')];
  const prev   = document.getElementById('prev');
  const next   = document.getElementById('next');
  let current = 0;
  let busy = false;

  function update() {
    leaves.forEach((leaf, i) => {
      leaf.classList.toggle('flipped', i < current);
      leaf.style.zIndex = i < current ? i : leaves.length - i;
    });
  }

  function go(delta) {
    if (busy) return;
    const target = current + delta;
    if (target < 0 || target > leaves.length) return;
    busy = true;
    current = target;
    update();
    setTimeout(() => busy = false, 700);
  }

  next.addEventListener('click', () => go(1));
  prev.addEventListener('click', () => go(-1));
  update();
});