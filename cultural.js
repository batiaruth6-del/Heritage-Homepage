
// Heritage Vault - Gallery Category Filter

document.addEventListener('DOMContentLoaded', () => {

    const filterButtons = document.querySelectorAll('[data-filter]');
    const galleryItems = document.querySelectorAll('.gallery-item');

    filterButtons.forEach((button) => {

        button.addEventListener('click', () => {

            const selectedCategory = button.dataset.filter;

            // Update the active button
            filterButtons.forEach((item) => {
                const isActive = item === button;

                item.classList.toggle('filter-pill--active', isActive);
                item.setAttribute('aria-pressed', String(isActive));
            });

            // Show only pictures in the selected category
            galleryItems.forEach((photo) => {

                const matches =
                    selectedCategory === 'all' ||
                    photo.dataset.category === selectedCategory;

                photo.hidden = !matches;

            });

        });

    });

});
