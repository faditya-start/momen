// Card mengelilingi satu lingkaran, animasi floating smooth, draggable & hover effect

const images = [
  "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=facearea&w=240&q=80",
  "https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=facearea&w=240&q=80",
  "https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=facearea&w=240&q=80",
  "https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=facearea&w=240&q=80",
  "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=facearea&w=240&q=80",
  "https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=facearea&w=240&q=80",
  "https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=facearea&w=240&q=80",
  "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=facearea&w=240&q=80",
  "https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=facearea&w=240&q=80",
  "https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=facearea&w=240&q=80",
  "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=facearea&w=240&q=80",
  "https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=facearea&w=240&q=80"
];

const stackContainer = document.getElementById('stack-container');
const centerX = window.innerWidth / 2;
const centerY = window.innerHeight / 2.1;
const stackRadius = 260;
const stackCount = 12;

const cards = [];

for (let i = 0; i < stackCount; i++) {
  const angle = (i / stackCount) * Math.PI * 2;
  const src = images[i % images.length];
  const img = document.createElement('img');
  img.src = src;
  img.className = 'stack-card';
  img.style.opacity = '0.32';
  img.style.zIndex = 2 + i;
  img.style.cursor = 'grab';
  stackContainer.appendChild(img);

  // Simpan properti animasi untuk tiap card
  cards.push({
    img,
    baseAngle: angle,
    floatPhase: Math.random() * Math.PI * 2,
    floatSpeed: 0.7 + Math.random() * 0.5,
    floatRadius: 16 + Math.random() * 10,
    rotateBase: Math.random() * 30 - 15,
    dragging: false,
    dragOffset: {x: 0, y: 0},
    dragPos: {x: 0, y: 0}
  });


  // Drag & drop
  img.addEventListener('mousedown', (e) => {
    e.preventDefault();
    cards[i].dragging = true;
    img.style.cursor = 'grabbing';
    img.style.opacity = '0.95';
    // Hitung offset mouse ke tengah card
    const rect = img.getBoundingClientRect();
    cards[i].dragOffset.x = e.clientX - rect.left - rect.width/2;
    cards[i].dragOffset.y = e.clientY - rect.top - rect.height/2;
    cards[i].dragPos.x = rect.left + rect.width/2;
    cards[i].dragPos.y = rect.top + rect.height/2;
  });
}

document.addEventListener('mousemove', (e) => {
  cards.forEach(card => {
    if (card.dragging) {
      card.dragPos.x = e.clientX - card.dragOffset.x;
      card.dragPos.y = e.clientY - card.dragOffset.y;
      card.img.style.left = `${card.dragPos.x - 36}px`;
      card.img.style.top = `${card.dragPos.y - 48}px`;
      card.img.style.transition = 'none';
    }
  });
});

document.addEventListener('mouseup', () => {
  cards.forEach(card => {
    if (card.dragging) {
      card.dragging = false;
      card.img.style.cursor = 'grab';
      card.img.style.opacity = '0.32';
      card.img.style.transition = 'left 0.7s cubic-bezier(.7,1.7,.3,1), top 0.7s cubic-bezier(.7,1.7,.3,1), opacity 0.2s';
      // Setelah dilepas, biarkan animasi utama mengembalikan ke posisi semula
    }
  });
});

// Animasi floating smooth
function animateCards(time) {
  cards.forEach((card, i) => {
    if (!card.dragging) {
      // Sudut utama + sedikit rotasi searah waktu
      const t = time * 0.00025 * card.floatSpeed;
      const angle = card.baseAngle + Math.sin(t + card.floatPhase) * 0.08;
      const radius = stackRadius + Math.sin(t * 1.2 + card.floatPhase) * card.floatRadius;
      const x = centerX + Math.cos(angle) * radius - 36;
      const y = centerY + Math.sin(angle) * radius - 48;
      const rot = card.rotateBase + Math.sin(t * 1.5 + card.floatPhase) * 8;

      card.img.style.left = `${x}px`;
      card.img.style.top = `${y}px`;
      card.img.style.transform = `rotate(${rot}deg) scale(1)`;
      card.img.style.transition = 'left 0.7s cubic-bezier(.7,1.7,.3,1), top 0.7s cubic-bezier(.7,1.7,.3,1), opacity 0.2s';
    }
  });
  requestAnimationFrame(animateCards);
}
requestAnimationFrame(animateCards);

// Badge word animation
const words = ["photographers", "designers", "creators", "travelers", "dreamers", "artists", "everyone"];
let wordIdx = 0;
const badge = document.getElementById('badge-word');

setInterval(() => {
  wordIdx = (wordIdx + 1) % words.length;
  badge.style.opacity = 0;
  setTimeout(() => {
    badge.textContent = words[wordIdx];
    badge.style.opacity = 1;
  }, 250);
}, 1800);