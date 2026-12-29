document.addEventListener('DOMContentLoaded', () => {
  if (typeof products === 'undefined') return;

  const grid = document.getElementById('collection-grid');
  const count = document.getElementById('collection-count');
  const empty = document.getElementById('collection-empty');
  const search = document.getElementById('collection-search');
  const categoryInputs = [...document.querySelectorAll('input[name="category"]')];
  const styleInputs = [...document.querySelectorAll('input[name="style"]')];
  const clear = document.getElementById('clear-filters');

  const PAGE_SIZE = 9;
  let visibleCount = PAGE_SIZE;
  let filteredProducts = [];

  const showMore = document.createElement('button');
  showMore.type = 'button';
  showMore.id = 'show-more-products';
  showMore.className = 'show-more-button';
  showMore.textContent = 'Show more';
  showMore.addEventListener('click', () => {
    visibleCount += PAGE_SIZE;
    renderCards();
  });
  grid.insertAdjacentElement('afterend', showMore);

  function getFilteredProducts() {
    const categories = categoryInputs.filter(input => input.checked).map(input => input.value);
    const styles = styleInputs.filter(input => input.checked).map(input => input.value);
    const query = search.value.trim().toLowerCase();

    return products.filter(product => {
      const matchesCategory = !categories.length || categories.includes(product.category);
      const matchesStyle = !styles.length || styles.includes(product.style);
      const matchesSearch = !query ||
        `${product.name} ${product.category} ${product.style}`.toLowerCase().includes(query);
      return matchesCategory && matchesStyle && matchesSearch;
    });
  }

  function renderCards() {
    const visibleProducts = filteredProducts.slice(0, visibleCount);
    grid.innerHTML = '';

    visibleProducts.forEach(product => {
      const card = document.createElement('article');
      card.className = 'product-card';

      const photo = document.createElement('div');
      photo.className = 'product-photo';
      const img = document.createElement('img');
      img.src = product.variants?.[0]?.image || product.image;
      img.alt = product.name;
      img.loading = 'lazy';
      photo.appendChild(img);

      const info = document.createElement('div');
      info.className = 'product-info';
      const name = document.createElement('h3');
      name.textContent = product.name;
      const tag = document.createElement('span');
      tag.className = 'product-tag';
      tag.textContent = product.style;
      info.append(name, tag);

      card.append(photo);

      if (product.variants?.length) {
        const swatches = document.createElement('div');
        swatches.className = 'product-swatches';
        product.variants.forEach((variant, index) => {
          const swatch = document.createElement('button');
          swatch.type = 'button';
          swatch.className = 'color-swatch' + (index === 0 ? ' active' : '');
          swatch.style.backgroundColor = variant.color;
          swatch.title = variant.name;
          swatch.setAttribute('aria-label', `${product.name}: ${variant.name}`);
          swatch.addEventListener('click', () => {
            img.src = variant.image;
            img.alt = `${product.name} - ${variant.name}`;
            swatches.querySelectorAll('.color-swatch').forEach(item => item.classList.remove('active'));
            swatch.classList.add('active');
          });
          swatches.appendChild(swatch);
        });
        card.append(swatches);
      }

      card.append(info);
      grid.appendChild(card);
    });

    showMore.hidden = visibleCount >= filteredProducts.length || filteredProducts.length === 0;
    count.textContent = `${filteredProducts.length} ${filteredProducts.length === 1 ? 'design' : 'designs'}`;
    empty.hidden = filteredProducts.length > 0;
  }

  function render(reset = true) {
    filteredProducts = getFilteredProducts();
    if (reset) visibleCount = PAGE_SIZE;
    renderCards();
  }

  [...categoryInputs, ...styleInputs].forEach(input => input.addEventListener('change', () => render()));
  search.addEventListener('input', () => render());
  clear.addEventListener('click', () => {
    [...categoryInputs, ...styleInputs].forEach(input => input.checked = false);
    search.value = '';
    render();
  });

  render();
});
