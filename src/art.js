async function loadArt() {
    const container = document.querySelector('.content[data-category="art"]');
    if (!container) return;

    let files;
    try {
        const response = await fetch('art/manifest.json');
        if (!response.ok) return;
        files = await response.json();
    } catch (e) {
        return;
    }

    const grid = document.createElement('div');
    grid.className = 'art-grid';

    for (const filename of files) {
        const cell = document.createElement('div');
        cell.className = 'art-cell';

        const img = document.createElement('img');
        img.src = `art/${filename}`;
        const niceName = filename.replace(/\.[^.]+$/, '').replace(/[_-]/g, ' ');
        img.alt = niceName;
        img.title = niceName;
        img.loading = 'lazy';

        cell.appendChild(img);
        grid.appendChild(cell);
    }

    container.appendChild(grid);
}

loadArt();
