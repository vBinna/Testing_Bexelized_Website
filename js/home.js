document.addEventListener('DOMContentLoaded', () => {
  const container = document.getElementById('latest-six');
  if (!container || typeof products === 'undefined') return;
  // Keep the existing product order and source images intact; show the first six entries as the current featured set.
  products.slice(0, 6).forEach(product => {
    const image = product.variants?.[0]?.image || product.image;
    const card = document.createElement('a');
    card.className = 'latest-six-card';
    card.href = 'collection.html';
    const img = document.createElement('img'); img.src = image; img.alt = product.name; img.loading = 'lazy';
    const name = document.createElement('span'); name.textContent = product.name;
    card.append(img, name); container.appendChild(card);
  });
});
