// Mosaic Slideshow Animation
(function() {
    // 24 professional tech/business images (local paths)
    const images = [
        'images/mosaic/mosaic-1.jpg',
        'images/mosaic/mosaic-2.jpg',
        'images/mosaic/mosaic-3.jpg',
        'images/mosaic/mosaic-4.jpg',
        'images/mosaic/mosaic-5.jpg',
        'images/mosaic/mosaic-6.jpg',
        'images/mosaic/mosaic-7.jpg',
        'images/mosaic/mosaic-8.jpg',
        'images/mosaic/mosaic-9.jpg',
        'images/mosaic/mosaic-10.jpg',
        'images/mosaic/mosaic-11.jpg',
        'images/mosaic/mosaic-12.jpg',
        'images/mosaic/mosaic-13.jpg',
        'images/mosaic/mosaic-14.jpg',
        'images/mosaic/mosaic-15.jpg',
        'images/mosaic/mosaic-16.jpg',
        'images/mosaic/mosaic-17.jpg',
        'images/mosaic/mosaic-18.jpg',
        'images/mosaic/mosaic-19.jpg',
        'images/mosaic/mosaic-20.jpg',
        'images/mosaic/mosaic-21.jpg',
        'images/mosaic/mosaic-22.jpg',
        'images/mosaic/mosaic-23.jpg',
        'images/mosaic/mosaic-24.jpg'
    ];

    const tiles = document.querySelectorAll('.tile');
    
    if (tiles.length === 0) return;

    let index = 0;

    // Shuffle array function
    function shuffleArray(array) {
        let arr = array.slice();
        for (let i = arr.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [arr[i], arr[j]] = [arr[j], arr[i]];
        }
        return arr;
    }

    // Animate single tile
    function animateTile(tile, imgIndex, delay) {
        setTimeout(() => {
            tile.style.backgroundImage = `url(${images[imgIndex % images.length]})`;
            tile.classList.add('show');
            setTimeout(() => tile.classList.remove('show'), 2500); // fade out
        }, delay);
    }

    // Continuous grid animation
    function animateGridContinuously() {
        const order = shuffleArray([...Array(tiles.length).keys()]);
        order.forEach((i, idx) => {
            animateTile(tiles[i], index + idx, idx * 500); // faster overlap
        });
        index = (index + tiles.length) % images.length;
    }

    // Start continuous animation
    setInterval(animateGridContinuously, 2000);
    animateGridContinuously();
})();
