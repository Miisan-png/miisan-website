const buttons = document.querySelectorAll('.category-btn');
const contents = document.querySelectorAll('.content');

for (const btn of buttons) {
    btn.addEventListener('click', () => {
        const category = btn.dataset.category;
        for (const b of buttons) {
            b.classList.toggle('active', b === btn);
        }
        for (const c of contents) {
            c.hidden = c.dataset.category !== category;
        }
    });
}
