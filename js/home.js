document.addEventListener('DOMContentLoaded', () => {
  const container = document.getElementById('latest-six');
  if (!container) return;

  const featuredImages = [
    { src: 'images/A1.png', alt: 'Featured Bexelized creation 1' },
    { src: 'images/A2.webp', alt: 'Featured Bexelized creation 2' },
    { src: 'images/A3.webp', alt: 'Featured Bexelized creation 3' }
  ];

  featuredImages.forEach(item => {
    const card = document.createElement('a');
    card.className = 'latest-six-card';
    card.href = 'collection.html';

    const img = document.createElement('img');
    img.src = item.src;
    img.alt = item.alt;
    img.loading = 'lazy';
    card.appendChild(img);
    container.appendChild(card);
  });
});
