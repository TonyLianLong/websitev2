const filters = document.querySelector('#filters');
const papers = document.querySelectorAll('.publication-item');

function showPapers(filter) {
    for (const paper of papers) {
        paper.hidden = filter === 'selected' && !paper.classList.contains('selected');
    }
    for (const button of filters.querySelectorAll('button')) {
        button.setAttribute('aria-pressed', button.dataset.filter === filter);
    }
}

if (filters) {
    filters.hidden = false;
    showPapers('selected');
    for (const button of filters.querySelectorAll('button')) {
        button.addEventListener('click', () => showPapers(button.dataset.filter));
    }
}

for (const button of document.querySelectorAll('.publication-links button')) {
    const excerpt = document.getElementById(button.getAttribute('aria-controls'));
    button.hidden = false;
    button.addEventListener('click', () => {
        excerpt.hidden = !excerpt.hidden;
        button.setAttribute('aria-expanded', !excerpt.hidden);
    });
}

const viewer = document.querySelector('#image-viewer');
if (viewer && typeof viewer.showModal === 'function') {
    const image = viewer.querySelector('img');
    const scroller = viewer.querySelector('.image-scroll');
    const zoom = viewer.querySelector('button[type="button"]');

    let opener;
    let originalTop;

    function setZoom(active, x = 0.5, y = 0.5) {
        viewer.classList.toggle('zoomed', active);
        zoom.setAttribute('aria-pressed', active);
        zoom.textContent = active ? 'Fit image' : 'Zoom in';
        scroller.scrollLeft = x * image.width - scroller.clientWidth / 2;
        scroller.scrollTop = y * image.height - scroller.clientHeight / 2;
    }

    for (const link of document.querySelectorAll('.cover-image')) {
        link.setAttribute('aria-haspopup', 'dialog');
        link.addEventListener('click', event => {
            if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
            event.preventDefault();
            opener = link;
            originalTop = link.getBoundingClientRect().top;
            image.src = link.href;
            image.alt = link.closest('article').querySelector('h3').textContent;
            viewer.showModal();
        });
    }
    zoom.addEventListener('click', () => setZoom(!viewer.classList.contains('zoomed')));
    image.addEventListener('click', event => {
        setZoom(!viewer.classList.contains('zoomed'), event.offsetX / image.width, event.offsetY / image.height);
    });
    viewer.addEventListener('click', event => {
        if (event.target === viewer) viewer.close();
    });
    viewer.addEventListener('close', () => {
        setZoom(false);
        image.removeAttribute('src');
        // Preserve the reading position even if the viewport resized while open.
        const rect = opener.getBoundingClientRect();
        const target = Math.min(originalTop, window.innerHeight - Math.min(rect.height, 100));
        window.scrollBy(0, rect.top - target);
    });
}
