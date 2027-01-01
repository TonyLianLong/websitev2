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
