import { createClient } from '@insforge/sdk';

export const insforge = createClient({
  baseUrl: 'https://df72h8w5.eu-central.insforge.app',
  anonKey: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3OC0xMjM0LTU2NzgtOTBhYi1jZGVmMTIzNDU2NzgiLCJlbWFpbCI6ImFub25AaW5zZm9yZ2UuY29tIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzg4NTQxOTB9.lWTNL2tNnXrfdzV-g9NeaPBozE9tLN2-lLovMklO3dY'
});

export function formatPrice(price, currency = 'USD') {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency
  }).format(price);
}

export function renderStars() {
  return '<span class="text-tertiary">★</span>'.repeat(5);
}
