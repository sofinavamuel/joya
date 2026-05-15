import { insforge, formatPrice } from './lib/insforge.js';

async function loadProducts() {
  const { data, error } = await insforge.database
    .from('products')
    .select('*, categories(name, slug)')
    .order('featured', { ascending: false })
    .order('created_at', { ascending: false });

  if (error) {
    document.getElementById('product-grid').innerHTML =
      '<p class="text-error col-span-full text-center py-20">Error loading products</p>';
    return;
  }

  const grid = document.getElementById('product-grid');
  grid.innerHTML = data.map(product => {
    const badge = product.featured
      ? '<div class="absolute top-4 right-4"><span class="bg-surface/90 px-3 py-1 font-label-sm text-[10px] tracking-widest uppercase">New</span></div>'
      : '';
    return `
      <article class="group cursor-pointer" data-slug="${product.slug}">
        <div class="aspect-[3/4] overflow-hidden bg-primary-container mb-6 relative">
          <img class="w-full h-full object-cover transition-transform duration-700 ease-in-out group-hover:scale-105"
               src="${product.images?.[0] || ''}" alt="${product.name}">
          ${badge}
        </div>
        <div class="flex flex-col gap-1">
          <h3 class="font-headline-md text-headline-md text-on-surface">${product.name}</h3>
          <p class="font-body-md text-body-md text-on-surface-variant">${formatPrice(product.price)}</p>
        </div>
        <a class="mt-4 font-button text-button uppercase tracking-widest text-on-surface inline-block border-b border-on-surface/20 group-hover:border-on-surface transition-all duration-400"
           href="/producto?slug=${product.slug}">
          View Details
        </a>
      </article>
    `;
  }).join('');

  document.querySelectorAll('#product-grid article').forEach(el => {
    el.addEventListener('click', () => {
      window.location.href = `/producto?slug=${el.dataset.slug}`;
    });
  });
}

document.addEventListener('DOMContentLoaded', loadProducts);
