let modalEl = null;
let modalBox = null;

async function loadProjects() {
    const container = document.querySelector('.content[data-category="projects"]');
    if (!container) return;

    let data;
    try {
        const response = await fetch('projects.json');
        if (!response.ok) return;
        data = await response.json();
    } catch (e) {
        return;
    }

    setupModal();

    const grid = container.querySelector('.projects-grid') || document.createElement('div');
    grid.className = 'projects-grid';
    grid.innerHTML = '';

    for (const project of data) {
        const card = document.createElement('div');
        card.className = 'project-card';

        const preview = document.createElement('img');
        preview.className = 'preview';
        preview.src = `projects/${project.folder}/${project.images[0]}`;
        preview.alt = project.title;
        preview.loading = 'lazy';

        const name = document.createElement('h2');
        name.className = 'name';
        name.textContent = `[ ${project.title.toLowerCase()} ]`;

        card.appendChild(preview);
        card.appendChild(name);
        card.addEventListener('click', () => openModal(project));

        grid.appendChild(card);
    }

    if (!grid.parentElement) container.appendChild(grid);
}

function setupModal() {
    if (modalEl) return;

    modalEl = document.createElement('div');
    modalEl.className = 'project-modal';

    modalBox = document.createElement('div');
    modalBox.className = 'project-modal-box';

    modalEl.appendChild(modalBox);
    document.body.appendChild(modalEl);

    modalEl.addEventListener('click', (e) => {
        if (e.target === modalEl) closeModal();
    });

    document.addEventListener('keydown', (e) => {
        if (modalEl.classList.contains('open') && e.key === 'Escape') closeModal();
    });
}

function openModal(project) {
    modalBox.innerHTML = '';

    const close = document.createElement('button');
    close.className = 'modal-close';
    close.type = 'button';
    close.setAttribute('aria-label', 'Close');
    close.textContent = '×';
    close.addEventListener('click', closeModal);
    modalBox.appendChild(close);

    const title = document.createElement('h2');
    title.className = 'modal-title';
    title.textContent = `[ ${project.title.toLowerCase()} ]`;
    modalBox.appendChild(title);

    const gallery = document.createElement('div');
    gallery.className = 'modal-gallery';
    for (const filename of project.images) {
        const img = document.createElement('img');
        img.src = `projects/${project.folder}/${filename}`;
        img.alt = '';
        gallery.appendChild(img);
    }
    modalBox.appendChild(gallery);

    if (project.link) {
        const link = document.createElement('a');
        link.className = 'modal-link';
        link.href = project.link;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        link.textContent = '→ visit';
        modalBox.appendChild(link);
    }

    modalEl.classList.add('open');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    modalEl.classList.remove('open');
    document.body.style.overflow = '';
}

loadProjects();
