const tabBtns = document.querySelectorAll('.menu-tabs button[data-focus]');
for (const btn of tabBtns) {
  btn.addEventListener('click', () => {
    tabBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const target = document.getElementById(btn.dataset.focus);
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
}
