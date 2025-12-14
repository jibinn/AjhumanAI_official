// Tubes Cursor Effect - Simplified version
const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const tubes = [];
const tubeCount = 3;
const colors = ['#0d4f54', '#16666d', '#1a7d85'];

class Tube {
    constructor(color) {
        this.points = [];
        this.color = color;
        this.targetX = Math.random() * canvas.width;
        this.targetY = Math.random() * canvas.height;
        this.currentX = canvas.width / 2;
        this.currentY = canvas.height / 2;
        
        for (let i = 0; i < 50; i++) {
            this.points.push({
                x: canvas.width / 2,
                y: canvas.height / 2
            });
        }
    }
    
    update(mouseX, mouseY) {
        this.targetX = mouseX;
        this.targetY = mouseY;
        
        this.currentX += (this.targetX - this.currentX) * 0.1;
        this.currentY += (this.targetY - this.currentY) * 0.1;
        
        this.points.unshift({
            x: this.currentX,
            y: this.currentY
        });
        
        if (this.points.length > 50) {
            this.points.pop();
        }
    }
    
    draw() {
        ctx.beginPath();
        ctx.moveTo(this.points[0].x, this.points[0].y);
        
        for (let i = 1; i < this.points.length - 1; i++) {
            const xc = (this.points[i].x + this.points[i + 1].x) / 2;
            const yc = (this.points[i].y + this.points[i + 1].y) / 2;
            ctx.quadraticCurveTo(this.points[i].x, this.points[i].y, xc, yc);
        }
        
        ctx.strokeStyle = this.color;
        ctx.lineWidth = 20;
        ctx.lineCap = 'round';
        ctx.globalAlpha = 0.3;
        ctx.stroke();
    }
}

// Initialize tubes
for (let i = 0; i < tubeCount; i++) {
    tubes.push(new Tube(colors[i]));
}

let mouseX = canvas.width / 2;
let mouseY = canvas.height / 2;

document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
});

document.addEventListener('touchmove', (e) => {
    mouseX = e.touches[0].clientX;
    mouseY = e.touches[0].clientY;
});

function animate() {
    ctx.fillStyle = 'rgba(255, 255, 255, 0.1)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    tubes.forEach((tube, index) => {
        const offsetX = Math.sin(Date.now() * 0.001 + index) * 50;
        const offsetY = Math.cos(Date.now() * 0.001 + index) * 50;
        tube.update(mouseX + offsetX, mouseY + offsetY);
        tube.draw();
    });
    
    requestAnimationFrame(animate);
}

animate();

window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});
