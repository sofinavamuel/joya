import { insforge, formatPrice } from './lib/insforge.js';

async function loadProduct() {
  const params = new URLSearchParams(window.location.search);
  const slug = params.get('slug');

  if (!slug) {
    document.getElementById('product-main').innerHTML =
      '<p class="text-center py-32 text-on-surface-variant">Product not found</p>';
    return;
  }

  const { data, error } = await insforge.database
    .from('products')
    .select('*, categories(name)')
    .eq('slug', slug)
    .single();

  if (error || !data) {
    document.getElementById('product-main').innerHTML =
      '<p class="text-center py-32 text-on-surface-variant">Product not found</p>';
    return;
  }

  const product = data;
  const image = product.images?.[0] || '';
  const categoryName = product.categories?.name || 'Collection';

  document.getElementById('product-main').innerHTML = `
    <section class="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop mb-section-gap">
      <div class="grid grid-cols-1 md:grid-cols-12 gap-gutter items-end">
        <div class="md:col-span-8 aspect-[4/5] overflow-hidden relative">
          <img alt="${product.name}" class="w-full h-full object-cover grayscale-[20%] hover:grayscale-0 transition-all duration-700 ease-in-out scale-100 hover:scale-105" src="${image}">
        </div>
        <div class="md:col-span-4 hidden md:flex flex-col gap-gutter">
          ${(product.images?.[1] ? `<div class="aspect-square overflow-hidden bg-primary-container/30"><img class="w-full h-full object-cover" src="${product.images[1]}" alt="${product.name} detail"></div>` : '')}
          ${(product.images?.[2] ? `<div class="aspect-square overflow-hidden bg-primary-container/30"><img class="w-full h-full object-cover" src="${product.images[2]}" alt="${product.name} detail"></div>` : '')}
        </div>
      </div>
    </section>

    <section class="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop mb-section-gap">
      <div class="max-w-2xl mx-auto text-center">
        <p class="font-label-sm text-label-sm uppercase tracking-widest text-primary mb-4">${categoryName}</p>
        <h2 class="font-display-lg text-display-lg-mobile md:text-display-lg mb-8">${product.name}</h2>
        <div class="h-px w-12 bg-on-surface/20 mx-auto mb-12"></div>
        <p class="font-body-lg text-body-lg text-on-surface-variant mb-12 leading-relaxed">${product.description || ''}</p>
        <div class="flex flex-col md:flex-row items-center justify-center gap-8 mb-16">
          ${product.material ? `<div class="text-left border-b border-on-surface/10 pb-2 w-full md:w-auto"><span class="font-label-sm text-label-sm uppercase text-secondary/60">Material</span><p class="font-body-md text-body-md mt-1">${product.material}</p></div>` : ''}
          ${product.origin ? `<div class="text-left border-b border-on-surface/10 pb-2 w-full md:w-auto"><span class="font-label-sm text-label-sm uppercase text-secondary/60">Origin</span><p class="font-body-md text-body-md mt-1">${product.origin}</p></div>` : ''}
          <div class="text-left border-b border-on-surface/10 pb-2 w-full md:w-auto">
            <span class="font-label-sm text-label-sm uppercase text-secondary/60">Price</span>
            <p class="font-body-md text-body-md mt-1">${formatPrice(product.price)}</p>
          </div>
        </div>
        <button class="w-full md:w-80 h-14 border border-on-surface font-button text-button uppercase tracking-widest hover:bg-on-surface hover:text-surface transition-all duration-400 ease-in-out active:scale-95">
          Add to Bag
        </button>
      </div>
    </section>
  `;
}

document.addEventListener('DOMContentLoaded', loadProduct);
