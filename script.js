// ===== DOM =====
const screens = document.querySelectorAll('.screen');
const bgMusic = document.getElementById('bgMusic');
const particlesCanvas = document.getElementById('particlesCanvas');
const ctx = particlesCanvas.getContext('2d');

const btnStart = document.getElementById('btnStart');
const btnNext1 = document.getElementById('btnNext1');
const btnNext2 = document.getElementById('btnNext2');
const btnNext3 = document.getElementById('btnNext3');
const btnYes = document.getElementById('btnYes');
const btnNo = document.getElementById('btnNo');

let currentScreen = 0;

// ===== PARTICLES =====
function initParticles() {
    particlesCanvas.width = window.innerWidth;
    particlesCanvas.height = window.innerHeight;

    const particles = [];
    for (let i = 0; i < 50; i++) {
        particles.push({
            x: Math.random() * particlesCanvas.width,
            y: Math.random() * particlesCanvas.height,
            size: Math.random() * 2 + 0.5,
            speedX: (Math.random() - 0.5) * 0.4,
            speedY: (Math.random() - 0.5) * 0.4,
            opacity: Math.random() * 0.4 + 0.1,
            hue: Math.random() > 0.5 ? 340 : 45
        });
    }

    function animate() {
        ctx.clearRect(0, 0, particlesCanvas.width, particlesCanvas.height);
        particles.forEach(p => {
            p.x += p.speedX;
            p.y += p.speedY;
            if (p.x < 0) p.x = particlesCanvas.width;
            if (p.x > particlesCanvas.width) p.x = 0;
            if (p.y < 0) p.y = particlesCanvas.height;
            if (p.y > particlesCanvas.height) p.y = 0;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            ctx.fillStyle = `hsla(${p.hue}, 80%, 70%, ${p.opacity})`;
            ctx.fill();
        });
        requestAnimationFrame(animate);
    }
    animate();

    window.addEventListener('resize', () => {
        particlesCanvas.width = window.innerWidth;
        particlesCanvas.height = window.innerHeight;
    });
}

// ===== FLOATING EMOJIS =====
function createFloatingHeart() {
    const container = document.getElementById('heartsContainer');
    const heart = document.createElement('span');
    const emojis = ['🌸', '✨', '💐', '🤍', '💕', '🌹'];
    heart.textContent = emojis[Math.floor(Math.random() * emojis.length)];
    heart.classList.add('floating-heart');
    heart.style.left = Math.random() * 100 + '%';
    heart.style.fontSize = (Math.random() * 16 + 10) + 'px';
    heart.style.animationDuration = (Math.random() * 6 + 7) + 's';
    heart.style.animationDelay = Math.random() * 2 + 's';
    container.appendChild(heart);
    setTimeout(() => heart.remove(), 15000);
}
setInterval(createFloatingHeart, 1200);

// ===== NAVIGATION =====
function goToScreen(index) {
    screens.forEach(s => s.classList.remove('active'));
    screens[index].classList.add('active');
    currentScreen = index;

    if (index === 1) {
        setTimeout(() => startTypewriter('typewriter1', 'Ei, bonita 😍'), 500);
    }
    if (index === 4) {
        setTimeout(() => startTypewriter('finalQuestion', 'Eu Posso? 🥺'), 500);
    }
    if (index === 5) {
        launchConfetti();
    }
}

// ===== TYPEWRITER =====
function startTypewriter(elementId, text) {
    const el = document.getElementById(elementId);
    el.textContent = '';
    let i = 0;
    const cursor = document.createElement('span');
    cursor.classList.add('typewriter-cursor');
    el.appendChild(cursor);

    function type() {
        if (i < text.length) {
            el.insertBefore(document.createTextNode(text.charAt(i)), cursor);
            i++;
            setTimeout(type, 80);
        } else {
            setTimeout(() => cursor.remove(), 2000);
        }
    }
    setTimeout(type, 300);
}

// ===== CONFETTI =====
function launchConfetti() {
    const container = document.getElementById('confettiContainer');
    const colors = ['#ff6b9d', '#ff2d7a', '#ffd700', '#a855f7', '#25d366', '#fff'];
    for (let i = 0; i < 60; i++) {
        setTimeout(() => {
            const piece = document.createElement('div');
            piece.classList.add('confetti-piece');
            piece.style.left = Math.random() * 100 + '%';
            piece.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            piece.style.animationDuration = (Math.random() * 2 + 2) + 's';
            piece.style.width = (Math.random() * 8 + 5) + 'px';
            piece.style.height = (Math.random() * 8 + 5) + 'px';
            piece.style.borderRadius = Math.random() > 0.5 ? '50%' : '2px';
            container.appendChild(piece);
            setTimeout(() => piece.remove(), 5000);
        }, i * 30);
    }
}

// ===== BOTÃO "NÃO" FUGINDO =====
let noClickCount = 0;
const noTexts = ['Haha, erra! 😜', 'Tenta de novo 😂', 'Desiste! 😎', 'Não vai conseguir 🤭', 'Aceita logo 😏'];

function dodgeButton() {
    const btn = document.getElementById('btnNo');
    const maxX = window.innerWidth - btn.offsetWidth - 20;
    const maxY = window.innerHeight - btn.offsetHeight - 20;
    btn.style.position = 'fixed';
    btn.style.left = Math.random() * maxX + 'px';
    btn.style.top = Math.random() * maxY + 'px';
    btn.style.zIndex = '999';
    btn.style.transition = 'all 0.3s ease';
    btn.querySelector('span').textContent = noTexts[noClickCount % noTexts.length];
    noClickCount++;

    if (noClickCount >= 5) {
        btn.style.opacity = '0.2';
        btn.style.fontSize = '0.6rem';
        btn.style.padding = '6px 12px';
    }
}

// ===== EVENTS =====
btnStart.addEventListener('click', () => {
    bgMusic.volume = 0.4;
    bgMusic.play().catch(() => {});
    goToScreen(1);
});

btnNext1.addEventListener('click', () => goToScreen(2));
btnNext2.addEventListener('click', () => goToScreen(3));
btnNext3.addEventListener('click', () => goToScreen(4));

btnYes.addEventListener('click', () => goToScreen(5));

btnNo.addEventListener('mouseenter', dodgeButton);
btnNo.addEventListener('click', dodgeButton);
btnNo.addEventListener('touchstart', (e) => { e.preventDefault(); dodgeButton(); });

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
    initParticles();
    for (let i = 0; i < 4; i++) setTimeout(createFloatingHeart, i * 600);
});
