const initCatalogTabs = () => {
    document.querySelectorAll('.catalog__country').forEach((tabsBtn) => {
        tabsBtn.addEventListener('click', (event) => {
            const path = event.currentTarget.dataset.path;
            const target = document.querySelector(`.catalog__panel[data-target="${path}"]`);

            if (!target) {
                return;
            }

            document.querySelectorAll('.catalog__panel').forEach((tabsContent) => {
                tabsContent.classList.remove('catalog__panel--active');
            });

            document.querySelectorAll('.catalog__country').forEach((el) => {
                el.classList.remove('catalog__country--active');
            });

            target.classList.add('catalog__panel--active');
            tabsBtn.classList.add('catalog__country--active');
        });
    });

    document.querySelectorAll('.catalog__content-text').forEach((tabsBtn) => {
        tabsBtn.addEventListener('click', (event) => {
            const path = event.currentTarget.dataset.path;
            const target = document.querySelector(`.catalog__portrait[data-target="${path}"]`);

            if (!target) {
                return;
            }

            document.querySelectorAll('.catalog__portrait').forEach((tabsContent) => {
                tabsContent.classList.remove('catalog__portrait--active');
            });

            document.querySelectorAll('.catalog__content-text').forEach((el) => {
                el.classList.remove('catalog__content-text--active');
            });

            target.classList.add('catalog__portrait--active');
            tabsBtn.classList.add('catalog__content-text--active');

            if (document.documentElement.clientWidth < 667) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
};

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initCatalogTabs);
} else {
    initCatalogTabs();
}

