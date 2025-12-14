// 3D Keypad Interaction
const config = {
    one: {
        travel: 26,
        text: 'NokuJob',
        key: 'n',
        hue: 114,
        saturation: 1.4,
        brightness: 1.2,
        buttonElement: document.querySelector('#one'),
        textElement: document.querySelector('#one .key__text'),
    },
    two: {
        travel: 26,
        text: 'MedSense',
        key: 'm',
        hue: 180,
        saturation: 1.2,
        brightness: 1.4,
        buttonElement: document.querySelector('#two'),
        textElement: document.querySelector('#two .key__text'),
    },
    three: {
        travel: 18,
        text: 'PulseTrack',
        key: 'p',
        hue: 200,
        saturation: 1.0,
        brightness: 1.3,
        buttonElement: document.querySelector('#three'),
        textElement: document.querySelector('#three .key__text'),
    },
};

const clickAudio = new Audio('https://cdn.freesound.org/previews/378/378085_6260145-lq.mp3');
clickAudio.muted = false;

const ids = ['one', 'two', 'three'];

for (const id of ids) {
    if (!config[id].buttonElement) continue;
    
    config[id].buttonElement.style.setProperty('--travel', config[id].travel);
    config[id].buttonElement.style.setProperty('--saturate', config[id].saturation);
    config[id].buttonElement.style.setProperty('--hue', config[id].hue);
    config[id].buttonElement.style.setProperty('--brightness', config[id].brightness);
    
    config[id].buttonElement.addEventListener('pointerdown', () => {
        clickAudio.currentTime = 0;
        clickAudio.play().catch(() => {});
    });
}

// Keyboard bindings
window.addEventListener('keydown', (event) => {
    for (const id of ids) {
        if (event.key === config[id].key && config[id].buttonElement) {
            config[id].buttonElement.dataset.pressed = true;
            clickAudio.currentTime = 0;
            clickAudio.play().catch(() => {});
        }
    }
});

window.addEventListener('keyup', (event) => {
    for (const id of ids) {
        if (event.key === config[id].key && config[id].buttonElement) {
            config[id].buttonElement.dataset.pressed = false;
        }
    }
});

// Set keypad opacity
const keypad = document.querySelector('.keypad');
if (keypad) {
    keypad.style.setProperty('opacity', 1);
}

// Form submission
document.querySelector('form')?.addEventListener('submit', event => {
    event.preventDefault();
    alert('Thank you! We will contact you soon.');
});
