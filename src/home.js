import { insforge, formatPrice } from './lib/insforge.js';

async function loadFeatured() {
  const { data, error } = await insforge.database
    .from('products')
    .select('name, slug, price, images')
    .eq('featured', true)
    .limit(3);

  if (error || !data) return;

  const container = document.getElementById('featured-products');
  if (!container) return;

  container.innerHTML = data.map(product => `
    <div class="group cursor-pointer" data-slug="${product.slug}">
      <div class="aspect-[3/4] overflow-hidden mb-6 bg-primary-container/20">
        <img class="w-full h-full object-cover grayscale transition-all duration-700 group-hover:grayscale-0 group-hover:scale-105"
             src="${product.images?.[0] || ''}" alt="${product.name}">
      </div>
      <h4 class="font-headline-md text-headline-md mb-2">${product.name}</h4>
      <p class="font-body-md text-body-md text-on-surface-variant">${formatPrice(product.price)}</p>
    </div>
  `).join('');

  container.querySelectorAll('.group').forEach(el => {
    el.addEventListener('click', () => {
      window.location.href = `/producto?slug=${el.dataset.slug}`;
    });
  });
}

document.addEventListener('DOMContentLoaded', loadFeatured);
