document.addEventListener('DOMContentLoaded', () => {
    const grid = document.getElementById('photo-gallery');
    let layout;
    const error = document.getElementById('photo-error');
    const showError = message => {
        error.textContent = message;
        error.hidden = false;
        console.error(message);
    };
    document.querySelectorAll('.photo-item img, .photo-album-cover img').forEach(image => {
        const reportError = () => showError('Some photographs could not load. Their image URLs may be unavailable or require permission.');
        const useNaturalSize = () => {
            if (image.naturalWidth > 0 && image.naturalHeight > 0) {
                image.width = image.naturalWidth;
                image.height = image.naturalHeight;
                image.closest('.photo-item')?.classList.remove('photo-item--unmeasured');
                layout?.layout();
            }
        };
        image.addEventListener('error', reportError);
        image.addEventListener('load', useNaturalSize);
        if (image.complete && image.naturalWidth === 0) {
            reportError();
        } else if (image.complete) {
            useNaturalSize();
        }
    });

    if (!grid) {
        return;
    }

    if (typeof Masonry === 'undefined') {
        const message = 'The gallery tools could not load. Refresh to try again, or open a photograph directly.';
        showError(message);
        return;
    }

    layout = new Masonry(grid, {
        itemSelector: '.photo-item',
        columnWidth: '.photo-grid-sizer',
        gutter: '.photo-gutter-sizer',
        percentPosition: true
    });

    if (!grid.querySelector('a[data-pswp-width][data-pswp-height]')) {
        return;
    }
    if (typeof PhotoSwipe === 'undefined' || typeof PhotoSwipeLightbox === 'undefined') {
        showError('The photo viewer could not load. Open a photograph directly, or refresh to try again.');
        return;
    }

    const lightbox = new PhotoSwipeLightbox({
        gallery: '#photo-gallery',
        children: 'a[data-pswp-width][data-pswp-height]',
        pswpModule: PhotoSwipe,
        bgOpacity: 0.95,
        padding: { top: 48, bottom: 24, left: 16, right: 16 },
        preload: [0, 0],
        preloadFirstSlide: false,
        initialZoomLevel: zoomLevels => Math.min(
            zoomLevels.panAreaSize.x / zoomLevels.elementSize.x,
            zoomLevels.panAreaSize.y / zoomLevels.elementSize.y
        ),
        secondaryZoomLevel: zoomLevels => zoomLevels.initial * 2,
        maxZoomLevel: zoomLevels => zoomLevels.initial * 4,
        errorMsg: 'The photograph could not be loaded. Please try again.'
    });
    // PhotoSwipe mounts neighbouring slides for swiping even with preloading off.
    const deferredImages = new WeakSet();
    lightbox.on('contentLoadImage', event => {
        const { content } = event;
        if (content.slide && !content.slide.isActive) {
            event.preventDefault();
            content.element.src = content.data.msrc;
            deferredImages.add(content);
        }
    });
    lightbox.on('contentActivate', ({ content }) => {
        if (deferredImages.delete(content)) {
            content.loadImage(false);
        }
    });
    lightbox.on('uiRegister', () => {
        lightbox.pswp.ui.registerElement({
            name: 'download',
            order: 7,
            isButton: true,
            tagName: 'a',
            title: 'Download original photograph',
            ariaLabel: 'Download original photograph',
            html: 'Download',
            onInit: (element, pswp) => {
                element.setAttribute('download', '');
                pswp.on('change', () => {
                    element.href = pswp.getItemData(pswp.currIndex).element.dataset.downloadUrl;
                });
            }
        });
        lightbox.pswp.ui.registerElement({
            name: 'original',
            order: 8,
            isButton: true,
            tagName: 'a',
            title: 'Open original photograph in a new tab',
            ariaLabel: 'Open original photograph in a new tab',
            html: '<svg class="pswp__icn" viewBox="0 0 32 32" aria-hidden="true"><path d="M16 5v15m-6-6 6 6 6-6M7 23v4h18v-4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
            onInit: (element, pswp) => {
                element.target = '_blank';
                element.rel = 'noopener noreferrer';
                pswp.on('change', () => {
                    element.href = pswp.getItemData(pswp.currIndex).element.dataset.originalUrl;
                });
            }
        });
    });
    lightbox.init();
});
