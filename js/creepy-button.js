// Creepy Button Eye Tracking
(() => {
    const btn = document.getElementById('cta-btn');
    if (!btn) return;
    
    const eyesRef = document.getElementById('eyes');
    const pupil1 = document.getElementById('pupil1');
    const pupil2 = document.getElementById('pupil2');
    
    const updateEyes = (e) => {
        const userEvent = e.touches ? e.touches[0] : e;
        const eyesRect = eyesRef.getBoundingClientRect();
        const eyes = {
            x: eyesRect.left + eyesRect.width / 2,
            y: eyesRect.top + eyesRect.height / 2
        };
        const cursor = {
            x: userEvent.clientX,
            y: userEvent.clientY
        };
        
        const dx = cursor.x - eyes.x;
        const dy = cursor.y - eyes.y;
        const angle = Math.atan2(-dy, dx) + Math.PI / 2;
        
        const visionRangeX = 180;
        const visionRangeY = 75;
        const distance = Math.hypot(dx, dy);
        const x = Math.sin(angle) * distance / visionRangeX;
        const y = Math.cos(angle) * distance / visionRangeY;
        
        const translateX = `${-50 + x * 50}%`;
        const translateY = `${-50 + y * 50}%`;
        
        pupil1.style.transform = `translate(${translateX}, ${translateY})`;
        pupil2.style.transform = `translate(${translateX}, ${translateY})`;
    };
    
    btn.addEventListener('mousemove', updateEyes);
    btn.addEventListener('touchmove', updateEyes);
})();
